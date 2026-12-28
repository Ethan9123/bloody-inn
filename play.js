// Presentation only. Query the same costs, ownership and capacity checks as the turn engine.
(() => {
    'use strict';
    const $ = selector => document.querySelector(selector);
    const screen = $('#game-screen');
    const dock = $('#table-dock');
    const action = $('#player-action-box');
    const account = $('#accounts');
    const strip = $('#seat-order');
    const mobile = matchMedia('(max-width: 950px)');
    const zones = {
        rooms: $('.inn-board-container'), hand: $('.player-hand-section'),
        assets: $('#player-annexes').parentElement, rivals: $('#extra-uncles'), log: $('.log-panel-box')
    };
    const moveNames = {bribe: '拉拢', build: '建造', kill: '刺杀', bury: '埋葬'};
    const binding = new WeakMap();
    const speedButton = $('#ai-speed');
    let speed = 1;
    function setSpeed(value) {
        speed = [1,2,3].includes(value) ? value : 1;
        speedButton.textContent = `AI ${speed}×`;
        speedButton.setAttribute('aria-label', `电脑行动 ${speed} 倍速，切换到 ${speed % 3 + 1} 倍速`);
    }
    let initialSpeed;
    try { initialSpeed = Number(localStorage.getItem('inn.aiSpeed')); } catch {}
    setSpeed(initialSpeed);
    speedButton.onclick = () => {
        setSpeed(speed % 3 + 1);
        try { localStorage.setItem('inn.aiSpeed', String(speed)); } catch {}
        playSound('pick');
    };

    function portrait(key) {
        if (key === 'player' && !spectatorMode) return '<span class="portrait my-sign">' + sealArt('first') + '</span>';
        return `<span class="portrait" style="--face:${DIFF_KEYS.indexOf(actorSeat(key).difficulty) * 25}%"></span>`;
    }

    function seats() {
        const playing = currentPhase.startsWith('action');
        const order = turnOrder.slice(firstActorIdx).concat(turnOrder.slice(0, firstActorIdx));
        strip.dataset.size = order.length;
        const details = [];
        const buttons = order.map((key, i) => {
            const seat = actorSeat(key);
            const active = playing ? currentActor() === key : currentPhase === 'welcome' && i === 0;
            const mine = key === 'player';
            const name = mine && !spectatorMode ? '你' : actorName(key);
            const tag = mine ? 'P' : 'U' + (key + 1);
            const total = seat.cash + 10 * seat.checks;
            const balances = `现金 ${seat.cash}F · 支票 ${seat.checks} 张`;
            const host = i === 0 ? '主理人' : '';
            const flags = [host, active && (playing ? '行动中' : '迎客')].filter(Boolean).join(' · ');
            const label = `${tag} ${name} ${flags}，总资产 ${total}F，${balances}。查看全桌账本`;
            const info = `<span class="seat-tag">${tag}</span>${name}`;
            details.push(`<article data-balance="${tag}">
                ${portrait(key)}<div><strong>${info}</strong> ${mine && !spectatorMode ? '' : DIFF_LABELS[seat.difficulty]}
                    <span>${balances}</span></div><b>${total}F</b>
                <meter min="0" max="40" value="${seat.cash}" aria-label="现金 ${seat.cash}F，上限 40F"></meter>
                <small>手牌 ${seat.hand.length} · 别馆 ${seat.annexes.length} · 已埋 ${annexBuriedCount(seat)} · 待埋 ${seat.corpses.length}</small>
                </article>`);
            return `<button type="button" class="seat-entry ${mine ? 'player-wealth-box' : 'ai-wealth-box'}" data-seat="${key}"
                data-tag="${tag}" aria-label="${label}" aria-haspopup="dialog" aria-current="${active}">
                ${portrait(key)}
                <span class="seat-id"><strong>${info}</strong><small>${balances}</small></span>
                <span class="seat-sum"><b>${total}<small>F</small></b><em>${flags}</em></span>
            </button>`;
        });
        // Preserve the focused seat when an AI action updates the balance.
        const focusKey = document.activeElement?.dataset?.seat;
        strip.innerHTML = buttons.join('');
        if (focusKey) strip.querySelector(`[data-seat="${focusKey}"]`)?.focus({preventScroll:true});
        $('#balance-list').innerHTML = details.join('');
    }

    strip.addEventListener('click', e => {
        const button = e.target.closest('[data-seat]');
        if (!button) return;
        account.dataset.selected = button.dataset.tag;
        account.showModal();
        account.querySelector(`[data-balance="${button.dataset.tag}"]`).scrollIntoView({block:'nearest'});
    });

    const free = $('#free-move');
    function confirmFree(resolve) {
        const move = pendingAction;
        const {type, targets} = move;
        const names = targets.map(c => type === 'build' ? annexLabel(c) : cardName(c)).join('、');
        const room = move.buildRoom ? ` · ${move.buildRoom.id} 号房` : '';
        const title = moveNames[type] + ' ' + names + room;
        $('#free-heading').textContent = title;
        $('#free-target').textContent = `无需帮工，确认后将用掉本轮第 ${actionNumber} 次行动。`;
        free.returnValue = '';
        free.onclose = () => {
            if (move !== pendingAction) return;
            if (free.returnValue === 'commit') resolve();
            else {
                cancelPendingAction();
                // Cancelling re-renders the room that opened the dialog.
                $(`#main-actions [data-move="${type}"]`)?.focus({preventScroll:true});
            }
        };
        free.showModal();
    }
    $('#free-confirm').onclick = () => free.close('commit');
    $('#free-back').onclick = () => free.close();

    function canBury(card) {
        return player.annexes.some(a => canReserveBurial(a, card, true, [])) ||
            aiUncles.some(u => u.annexes.some(a => canReserveBurial(a, card, false, [])));
    }

    function quote(type, card, group = []) {
        const target = group.includes(card) ? group : group.concat(card);
        const cost = actionCostForTargets(type, target);
        const available = player.hand.length - Number(type === 'build' && player.hand.includes(card));
        const shortage = cost - available;
        let problem = '';
        if (shortage > 0) problem = `差 ${shortage} 张`;
        else if (type === 'bury' && !canBury(card)) problem = '无空位';
        return {cost, problem};
    }

    function moves() {
        const guests = allOccupiedSpots().map(spot => spot.occupant);
        const options = {
            bribe: guests, kill: guests.filter(c => !c.hasCoffee),
            build: player.hand.concat(guests).filter(validBuildTarget), bury: player.corpses
        };
        const empty = { bribe: '暂无旅客或农民可拉拢。', build: '先拉拢能建造别馆的旅客。农民和警察没有别馆。',
            kill: '暂无可刺杀的旅客。', bury: '还没有待埋葬的尸体。' };
        for (const btn of document.querySelectorAll('[data-move]')) {
            const key = btn.dataset.move;
            const hint = btn.querySelector('.move-stat');
            if (key === 'launder') {
                hint.textContent = `${player.cash}F · ${player.checks} 票`;
                continue;
            }
            const cards = options[key];
            let count = cards.filter(c => !quote(key,c).problem).length;
            if (bistro.length && (key === 'bribe' || key === 'kill')) count++;
            const reason = !cards.length ? empty[key] :
                key === 'bury' && !cards.some(canBury) ? '没有能容纳这些尸体的别馆。' :
                key === 'build' ? '帮工不足。建造目标本身不能支付费用。' : '帮工不足，先拉拢旅客或农民。';
            hint.textContent = count ? `可选 ${count}` : !cards.length ? '暂无' : key === 'bury' && !cards.some(canBury) ? '无空位' : '缺帮工';
            btn.setAttribute('aria-disabled', String(!count));
            btn.title = count ? '可选目标数（小酒馆按一处计算）' : reason;
        }
    }

    function bindTarget(el, card) {
        if (isAwaitingPayment() || pendingAction.roomChoices || !moveNames[pendingAction.type]) return;
        el.dataset.quote = '';
        binding.set(el,card);
    }

    function prices() {
        const {type, targets} = pendingAction;
        const bistroLocked = !!targets.length;
        for (const button of document.querySelectorAll('#peasant-bribe-list button')) {
            button.disabled = bistroLocked;
            button.title = bistroLocked ? '取消已选旅客后再选农民' : '';
        }
        for (const el of screen.querySelectorAll('[data-quote]')) {
            const card = binding.get(el);
            const selected = targets.includes(card);
            const {cost,problem} = quote(type,card,targets);
            const price = selected ? '已选' : problem || (targets.length ? `合计 ${cost} 张` : cost ? `${cost} 张帮工` : '免帮工');
            el.dataset.quote = price;
            el.setAttribute('aria-pressed', String(selected));
            el.setAttribute('aria-description', price);
            el.setAttribute('aria-disabled', String(!selected && !!problem));
            el.classList.toggle('too-costly', !selected && !!problem);
            el.classList.toggle('quoted-choice', selected);
        }
    }

    screen.addEventListener('click', e => {
        const blocked = e.target.closest('[data-move][aria-disabled="true"], .too-costly');
        if (!blocked) return;
        e.stopPropagation();
        e.preventDefault();
        hideCardTip();
        action.classList.add('move-warning');
        $('#action-box-desc').textContent = blocked.dataset.move ? blocked.title :
            blocked.dataset.quote === '无空位' ? '没有能容纳这具尸体的别馆。' :
            `还${blocked.dataset.quote}帮工，请改选目标。`;
    }, true);

    // Bring valid targets into the usable part of the page. On large screens the two lanes scroll independently.
    function viewport(el) {
        const pane = mobile.matches ? null : el.closest('.left-panel, .right-panel');
        const bounds = pane?.getBoundingClientRect();
        const sticky = getComputedStyle(action).position === 'sticky' && (!pane || pane.contains(action));
        const top = (bounds?.top || 0) + (sticky ? action.offsetHeight : 0) + 10;
        const bottom = (bounds?.bottom || innerHeight - dock.offsetHeight) - 10;
        return {pane, top, bottom};
    }
    function scrollToZone(el, alignStart = false, smooth = false) {
        const {pane, top, bottom} = viewport(el);
        const rect = el.getBoundingClientRect();
        const margin = alignStart ? 0 : Math.min(40, Math.max(0, (bottom - top - rect.height) / 2));
        (pane || window).scrollBy({top: rect.top - top - margin, behavior: smooth && !document.documentElement.classList.contains('quiet-table') ? 'smooth' : 'instant'});
    }
    function reveal(elements) {
        const usable = elements.filter(el => el.offsetWidth && !el.disabled && !el.classList.contains('too-costly'));
        let nearest, best = Infinity;
        for (const el of usable) {
            const {top,bottom} = viewport(el);
            const rect = el.getBoundingClientRect();
            const distance = Math.max(0, top - rect.top, Math.min(rect.bottom - bottom, rect.top - top));
            if (distance < 1) return;
            if (distance < best) { best = distance; nearest = el; }
        }
        if (nearest) scrollToZone(nearest);
    }
    // Native Tab navigation can leave the switch behind the sticky action panel.
    $('#commentary-box .cast-switch').addEventListener('focus', ({target}) => {
        if (target.matches(':focus-visible') && !screen.classList.contains('spectating')) reveal([target]);
    });
    const density = $('#room-density');
    function setCompact(value) {
        screen.classList.toggle('compact-rooms', value);
        density.setAttribute('aria-pressed', String(value));
        density.querySelector('span').textContent = value ? '完整牌面' : '精简牌面';
    }
    let saved;
    try { saved = localStorage.getItem('inn.compactRooms'); } catch {}
    setCompact(saved === 'on');
    density.onclick = () => {
        const compact = !screen.classList.contains('compact-rooms');
        setCompact(compact);
        try { localStorage.setItem('inn.compactRooms', compact ? 'on' : 'off'); } catch {}
        playSound('flip');
    };

    const zoneButtons = Array.from(dock.children);
    let ticking = false;
    function indicateZone() {
        ticking = false;
        if (!mobile.matches || screen.classList.contains('hidden')) return;
        const line = viewport(zones.rooms).top + 58;
        let nearest, best = Infinity;
        for (const btn of zoneButtons) {
            const rect = zones[btn.dataset.zone].getBoundingClientRect();
            if (!rect.height) continue;
            const distance = Math.max(0, rect.top-line, line-rect.bottom);
            if (distance < best) { nearest = btn; best = distance; }
        }
        if (window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2) nearest = zoneButtons.at(-1);
        for (const btn of zoneButtons) btn.setAttribute('aria-current', String(nearest === btn));
    }
    function scheduleIndicator() {
        if (!ticking && mobile.matches && !screen.classList.contains('hidden')) {
            ticking = true;
            requestAnimationFrame(indicateZone);
        }
    }
    window.addEventListener('scroll', scheduleIndicator, {passive:true});
    window.addEventListener('resize', scheduleIndicator);
    dock.addEventListener('click', e => {
        const btn = e.target.closest('[data-zone]');
        if (btn) scrollToZone(zones[btn.dataset.zone],true,true);
    });
    function render() {
        for (const u of aiUncles) {
            const box = document.getElementById('uncle-box-' + u.idx);
            for (const el of box.querySelectorAll('[data-slot].clickable')) {
                const guest = u.annexes[el.dataset.slot].occupant;
                if (guest) bindTarget(el,guest);
            }
        }
        if (pendingAction.type) prices();
        else if (isHumanTurn() && currentPhase.startsWith('action')) moves();
        const counts = { rooms: allOccupiedSpots().length, hand: player.hand.length, assets: player.annexes.length, rivals: aiUncles.length };
        for (const btn of zoneButtons) {
            const key = btn.dataset.zone;
            const zone = key === 'assets' ? $('.player-assets-grid') : zones[key];
            if (key in counts) btn.dataset.count = counts[key];
            btn.classList.toggle('has-target', !!zone.querySelector('.highlight:not(.too-costly)'));
        }
        scheduleIndicator();
    }
    window.InnTable = {seats, reveal, confirmFree, bindTarget, prices, moves, render, get speed() { return speed; }};
})();
