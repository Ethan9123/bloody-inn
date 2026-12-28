// The book chooses an ordinary table preset. Only the ledger judges its extra objectives.
(() => {
    'use strict';
    const ledger = window.InnLedger;
    const byId = id => document.getElementById(id);
    const book = byId('ledger-book'), pages = byId('book-pages');
    const chapters = ledger.challenges;
    const levels = ['normal', 'heroic'];
    const local = item => item[lang];
    const difficulty = level => level === 'heroic' ? T('英雄', 'Heroic') : T('普通', 'Normal');
    const record = (c, level) => ledger.profile.stars[c.id]?.[level];
    const completed = (c, level) => record(c, level) !== undefined;
    const countStars = () => chapters.reduce((sum, c) => sum + levels.filter(l => completed(c, l)).length, 0);
    const routeKey = 'inn-next-chapter';
    let selected = chapters.find(c => !completed(c, 'normal')) || chapters[0];
    let level = 'normal';

    function labels() {
        const stars = countStars(), earned = Object.keys(ledger.profile.earned).length;
        const titles = [
            T('特殊挑战', 'Challenges') + ` <small>${stars}/${chapters.length * 2}</small>`,
            T('成就', 'Awards') + ` <small>${earned}/${ledger.achievements.length}</small>`
        ];
        byId('open-challenges').innerHTML = sealArt('crown', stars ? 'heroic' : 'open') + titles[0];
        byId('open-achievements').innerHTML = sealArt('legend', earned ? 'earned' : 'open') + titles[1];
        book.querySelectorAll('[data-view]').forEach((b, i) => b.innerHTML = titles[i]);
        byId('book-close').ariaLabel = T('关闭', 'Close');
        book.setAttribute('aria-label', T('旅馆纪事', 'Inn records'));
        book.lang = lang;
        byId('book-note').innerHTML = `<span>${ledger.persistent
            ? T('完成对局后保存在此浏览器，观战不计。', 'Saved in this browser at game end. Spectating does not count.')
            : T('浏览器存储不可用，离开本页会丢失记录。', 'Storage unavailable. Progress will be lost on reload.')}</span>
            <span>${T('非官方作品', 'Fan project')} · Nicolas Robert · Pearl Games</span>`;
    }

    function chaptersHTML() {
        return chapters.map((c, i) => {
            const state = completed(c, 'heroic') ? 'heroic' : completed(c, 'normal') ? 'earned' : 'open';
            const marks = levels.map(l => `<i class="mark ${l} ${completed(c,l) ? 'filled' : ''}"
                title="${difficulty(l)} · ${completed(c,l) ? T('已完成','Cleared') : T('待完成','Open')}"></i>`).join('');
            return `<button data-chapter="${i}" aria-pressed="${selected === c}">
                ${sealArt(c.id, state)}<span>${local(c.title)}</span><span class="marks">${marks}</span></button>`;
        }).join('');
    }

    function detail(reveal = false) {
        const rule = selected[level];
        const names = { carnies: T('嘉年华员工', 'Carnies'), carnieEvents: T('事件', 'Events'), notables: T('名流', 'Notables') };
        const ai = { silly: 'Carefree', scheming: 'Schemer', murderous: 'Cutthroat', mastermind: 'Strategist', ml: 'Trained' };
        const n = rule.aiDiffs.length + 1;
        const table = [T(n + ' 人', n + ' players'),
            rule.gameLength === 'short' ? T('短局', 'Short') : T('长局', 'Long'),
            rule.modules.map(key => names[key]).join(' + ') || T('基础版', 'Base game')].join(' · ');
        const opponents = rule.aiDiffs.map(k => T(DIFF_LABELS[k], ai[k])).join(T('、', ', '));
        const best = record(selected, level);
        const badge = best === undefined ? 'open' : level === 'heroic' ? 'heroic' : 'earned';
        const number = ['I','II','III','IV','V','VI'][chapters.indexOf(selected)];
        byId('chapter-page').innerHTML = `
            <div class="chapter-art">
                ${sealArt(selected.id, badge)}
                <div><small>CHAPTER &nbsp; ${number}</small><h2>${local(selected.title)}</h2></div>
            </div>
            <div class="chapter-text">
                <p class="story">${local(selected.story)}</p>
                <div class="book-levels" role="group" aria-label="${T('难度', 'Difficulty')}">
                ${levels.map(l => `<button data-level="${l}" aria-pressed="${l === level}">${difficulty(l)}${completed(selected,l) ? ' ✓' : ''}</button>`).join('')}
                </div>
                <div class="chapter-terms">
                    <div class="goal-label">${selected.id === 'crown' ? T('通关条件', 'Objective') : T('通关条件 · 不限名次', 'Objective · Any rank')}<span>${best !== undefined ? T('已通关 · 最佳 ', 'Cleared · Best ') + best + 'F' : T('尚未通关', 'Open')}</span></div>
                    <p class="chapter-goal" aria-live="polite">${local(rule.goal)}</p>
                    <div class="chapter-config">${table}<br>${T('对手', 'AI')} · ${opponents}</div>
                </div>
                <button id="start-challenge">${best !== undefined ? T('再次挑战', 'Play again') : T('开始挑战', 'Start challenge')}</button>
            </div>`;
        // On stacked screens only move the book in response to a deliberate selection.
        if (reveal && getComputedStyle(pages).display === 'block') {
            const frame = pages.getBoundingClientRect();
            const top = byId('chapter-page').getBoundingClientRect().top;
            const start = byId('start-challenge').getBoundingClientRect();
            const levels = pages.querySelector('.book-levels').getBoundingClientRect();
            const offset = Math.max(top - frame.top, start.bottom - frame.bottom + 8);
            pages.scrollTop += Math.min(offset, levels.top - frame.top);
            book.setAttribute('data-brief', 'true');
        }
    }

    function achievementHTML(a) {
        const p = ledger.profile, time = p.earned[a.id];
        const totals = { grave: [p.burials, 12], fame: [p.wins, 5], legend: [Object.keys(p.stars).length, chapters.length] };
        const meter = totals[a.id];
        let state = T('未获得', 'Locked');
        if (time) state = '✓ ' + new Date(time).toLocaleDateString(lang);
        else if (meter) state = `<progress max="${meter[1]}" value="${meter[0]}"></progress> ${meter.join(' / ')}`;
        return `<article class="medal ${time ? 'earned' : ''}">${sealArt(a.id, time ? 'earned' : 'locked')}
            <div><h3>${local(a.title)}</h3><p>${local(a.desc)}</p><small>${state}</small></div></article>`;
    }

    let currentView;
    function show(view, scroll = 0) {
        currentView = view;
        book.setAttribute('data-brief', String(view === 'missions' && scroll > 0));
        labels();
        book.querySelectorAll('[data-view]').forEach(b => b.setAttribute('aria-pressed', String(view === b.dataset.view)));
        if (view === 'missions') {
            pages.innerHTML = `<div class="chapter-list">${chaptersHTML()}</div><section id="chapter-page"></section>`;
            detail();
        } else {
            const p = ledger.profile;
            pages.innerHTML = `<div class="book-stats">
                <span>${T('完赛', 'Games')} <b>${p.games}</b></span>
                <span>${T('独胜', 'Wins')} <b>${p.wins}</b></span>
                <span>${T('亲手埋葬', 'Buried')} <b>${p.burials}</b></span></div>
                <div class="medals">${ledger.achievements.map(achievementHTML).join('')}</div>`;
        }
        if (!book.open) book.showModal();
        pages.scrollTop = scroll;
    }

    function refresh() {
        if (book.open) show(currentView, pages.scrollTop);
        else labels();
    }

    function launch() {
        const rule = selected[level];
        window.InnBook.previousTable = { gameLength, playerCount, spectatorMode, expansionOptions };
        spectatorMode = false;
        gameLength = rule.gameLength;
        aiDiffs = rule.aiDiffs.slice();
        playerCount = aiDiffs.length + 1;
        expansionOptions = { sound: expansionOptions.sound };
        for (const key of Object.keys(moduleButtons)) expansionOptions[key] = rule.modules.includes(key);
        book.close();
        startGame({ challengeId: selected.id, difficulty: level });
    }

    function track(s) {
        if (!s.challenge) return;
        const bar = byId('mission-track');
        bar.hidden = false;
        bar.dataset.state = s.failure ? 'failed' : s.ready ? 'ready' : 'active';
        const summary = bar.querySelector('summary');
        const title = local(s.challenge.title) + ' · ' + difficulty(s.difficulty);
        const status = s.failure ? T('未达成', 'Failed') : s.ready ? T('已达标', 'On target') : T('挑战', 'Goal');
        summary.innerHTML = `<b>${status} · ${title}</b><span>${local(s.progress)}</span>`;
        bar.querySelector('div').textContent = local(s.challenge[s.difficulty].goal) + ' ' +
            (s.failure ? local(s.failure) + T('，仍可完成本局。', '. You can still finish the game.') :
                T('以终局结算为准。', 'Checked at game end.'));
    }

    function results(s) {
        track(s);
        const result = byId('ledger-result');
        const c = s.challenge;
        let content = '';
        if (c) {
            const title = local(c.title) + ' · ' + difficulty(s.difficulty);
            const state = !s.cleared ? 'open' : s.difficulty === 'heroic' ? 'heroic' : 'earned';
            const reason = s.cleared ? T('通关 · 最佳 ', 'Cleared · Best ') + record(c,s.difficulty) + 'F'
                : T('未通关 · ', 'Failed · ') + local(s.failure);
            content += `<div class="chapter-outcome ${s.cleared ? 'pass' : ''}">${sealArt(c.id,state)}
                <div><strong>${title}</strong><div>${reason}</div><small>${local(s.progress)}</small></div></div>`;
        }
        if (s.unlocked.length) {
            content += `<div class="new-awards"><strong>${T('新成就', 'New awards')} · ${s.unlocked.length}</strong>
                <div>${s.unlocked.map(a => `<details><summary>${sealArt(a.id,'earned')}${local(a.title)}</summary>${local(a.desc)}</details>`).join('')}</div></div>`;
        }
        result.innerHTML = content;
        const footer = byId('gameover-modal').querySelector('.modal-footer');
        if (c && ledger.persistent) {
            const heroic = s.cleared && s.difficulty === 'normal';
            footer.innerHTML = `<button class="btn btn-secondary" id="back-to-book">${T('挑战列表', 'Challenges')}</button>
                <button class="btn btn-primary" id="retry-mission">${heroic ? T('挑战英雄', 'Try heroic') : T('重新挑战', 'Retry')}</button>`;
            const replay = start => {
                try {
                    sessionStorage.setItem(routeKey, JSON.stringify({ id:c.id, level:start && heroic ? 'heroic' : s.difficulty, start }));
                } catch { /* The table can still return to setup. */ }
                returnToSetup();
            };
            byId('back-to-book').onclick = () => replay(false);
            byId('retry-mission').onclick = () => replay(true);
        }
        if (!ledger.persistent) result.insertAdjacentHTML('beforeend', `<p>${T('无法保存，刷新页面将丢失本次进度。', 'Save unavailable. Reloading will lose this progress.')}</p>`);
    }

    window.InnBook = { labels, track, results, refresh };
    byId('open-challenges').onclick = () => show('missions');
    byId('open-achievements').onclick = () => show('badges');
    byId('book-close').onclick = () => book.close();
    book.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (!b) {
            const r = book.getBoundingClientRect();
            if (e.target === book && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) book.close();
            return;
        }
        if (b.dataset.view) show(b.dataset.view);
        if (b.id === 'start-challenge') launch();
        if (b.dataset.chapter) {
            selected = chapters[Number(b.dataset.chapter)];
            book.querySelectorAll('[data-chapter]').forEach(el => el.setAttribute('aria-pressed', String(el === b)));
            detail(true);
            playSound('flip');
        }
        if (b.dataset.level) {
            level = b.dataset.level;
            detail(true);
            book.querySelector('[data-level][aria-pressed=true]').focus({ preventScroll: true });
            playSound('pick');
        }
    });
    labels();

    let next;
    try {
        const raw = sessionStorage.getItem(routeKey);
        sessionStorage.removeItem(routeKey);
        next = JSON.parse(raw);
    } catch { /* No saved navigation. */ }
    if (levels.includes(next?.level) && chapters.some(c => c.id === next.id)) {
        selected = chapters.find(c => c.id === next.id);
        level = next.level;
        if (next.start === true) launch();
        else show('missions');
    }
})();
