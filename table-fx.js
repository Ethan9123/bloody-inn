// A detached overlay survives the synchronous render after a move. It never advances a turn.
(() => {
    const media = matchMedia('(prefers-reduced-motion: reduce)');
    const storageKey = 'inn.motion';
    let preference = null;
    try { preference = localStorage.getItem(storageKey); } catch {}
    const enabled = () => preference === null ? !media.matches : preference === 'on';
    const switches = document.querySelectorAll('.motion-switch');

    function syncMotion() {
        const on = enabled();
        document.documentElement.classList.toggle('quiet-table', !on);
        switches.forEach(el => {
            el.setAttribute('aria-pressed', String(on));
            el.title = on ? '关闭出牌动效' : '开启出牌动效';
        });
        if (!on) document.getElementById('effect-layer')?.replaceChildren();
    }
    switches.forEach(el => el.addEventListener('click', () => {
        preference = enabled() ? 'off' : 'on';
        try { localStorage.setItem(storageKey, preference); } catch {}
        syncMotion();
    }));
    media.addEventListener?.('change', syncMotion);
    syncMotion();

    const labels = {
        checkin: '入住', bribe: '拉拢', kill: '刺杀', build: '建成', bury: '安葬',
        police: '警察调查', rent: '收租', service: '客房服务', wage: '发薪', object: '道具', carnie: '嘉年华',
        launder: '兑换', keep: '回手', spend: '离店', bistro: '回酒馆'
    };
    const pigments = {
        artisan: ['chip', '#e65f32'], merchant: ['coin', '#58b6db'], religious: ['star', '#d098ea'],
        noble: ['leaf', '#6bc386'], police: ['spark', '#c5e1ed'], peasant: ['grain', '#f6ba44'],
        notable: ['star', '#ffc05c'], carnie: ['ribbon', '#f88143']
    };
    const actions = {
        checkin: ['spark', '#ffd787'], bribe: ['coin', '#ffc646'], kill: ['blot', '#b02d20'],
        build: ['chip', '#dd9756'], bury: ['dust', '#cf985b'], police: ['spark', '#d03022'],
        rent: ['coin', '#edb94b'], service: ['coin', '#ffce65'], wage: ['coin', '#bf9753'], launder: ['note', '#ede0aa'],
        object: ['star', '#ffd35b'], carnie: ['ribbon', '#e4492e']
    };
    const $ = s => document.querySelector(s);
    const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
    const point = (x, y) => ({x, y});
    // Keep decorative randomness separate from deck shuffling and opponent decisions.
    let seed = Date.now() >>> 0;
    const rand = () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296;
    const position = (x, y) => `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) translate(-50%,-50%)`;
    const safe = ({x, y}) => point(clamp(x, 47, innerWidth - 47), clamp(y, 64, innerHeight - 64));
    function center(element, fallback = point(innerWidth / 2, innerHeight * .45)) {
        if (!element) return fallback;
        const box = element.getBoundingClientRect();
        if (!box.width || !box.height) return fallback;
        const x = box.left + box.width / 2, y = box.top + box.height / 2;
        if (element.id?.startsWith('uncle-box-') && (box.top >= innerHeight || box.bottom < 0)) {
            return center($(`[data-seat="${element.id.slice(10)}"]`), safe(point(x, y)));
        }
        return safe(point(x, y));
    }
    function node(name) {
        const el = document.createElement('div');
        el.className = name;
        ensureEffectLayer().appendChild(el);
        return el;
    }
    function run(el, frames, duration, delay = 0) {
        const animation = el.animate(frames, { duration, delay, fill: 'both' });
        animation.onfinish = animation.oncancel = () => el.remove();
    }

    // Ballistic paper scraps, ink and gilded coins. Limit the number of simultaneous particles
    // when a whole table checks out or a player recruits multiple travelers.
    function burst(at, [shape, color], count, delay = 0, rain = false) {
        const layer = ensureEffectLayer();
        const limit = innerWidth < 600 ? 54 : 94;
        count = Math.min(count, limit - layer.childElementCount);
        for (let i = 0; i < count; i++) {
            const el = node('print-fleck ' + shape);
            el.style.color = i % 4 === 0 && shape !== 'blot' ? '#ffdf92' : color;
            const angle = rand() * Math.PI;
            const size = (shape === 'coin' ? .8 : .48) + rand() * .75;
            const speed = 40 + rand() * 110;
            const vx = Math.cos(angle) * speed;
            const vy = -Math.sin(angle) * speed * (shape === 'blot' ? .7 : 1.6);
            const spin = (rand() - .5) * 680;
            const x = rain ? rand() * innerWidth : at.x;
            const y = rain ? -15 : at.y;
            const frames = [];
            for (let step = 0; step <= 8; step++) {
                const t = step / 8;
                const px = x + vx * t;
                const py = y + (rain ? (innerHeight + 40) * (.7 + .3*t) : vy + 165*t) * t;
                const flip = shape === 'coin' || rain ? ` rotateY(${spin*t*2}deg)` : '';
                frames.push({
                    transform: `${position(px, py)} rotate(${spin*t}deg)${flip} scale(${size * (1 - .35*t)})`,
                    opacity: step === 0 || step === 8 ? 0 : step === 7 ? .55 : 1
                });
            }
            run(el, frames, (rain ? 1200 : 430) * (1 + .6 * rand()), delay + rand() * (rain ? 300 : 55));
        }
    }
    function caption(at, type, text, delay, lane) {
        const tag = node('print-callout ' + type);
        tag.textContent = labels[type] + (text ? ' · ' + text : '');
        const x = clamp(at.x, 94, innerWidth - 94);
        const y = clamp(at.y - 28 - lane * 29, 84, innerHeight - 25);
        const frame = (dy, scale, opacity) => ({
            transform: position(x, y + dy) + ` rotate(-3deg) scale(${scale})`, opacity
        });
        run(tag, [frame(9, .8, 0), {...frame(0, 1.08, 1), offset:.13},
            {...frame(-5, 1, 1), offset:.27}, {...frame(-15, 1, 1), offset:.72}, frame(-33, .94, 0)], 760, delay);
    }

    function fly(type, card, start, end, delay, helper) {
        const actor = node('print-flight ' + type + ' ' + card.color);
        const action = type === 'build' ? annexLabel(card) : cardName(card);
        const dead = type === 'kill' || type === 'bury';
        actor.innerHTML = `<div class="print-face">${cardArtHTML(card)}<b></b></div>
            <div class="print-back">${dead ? '<span>✝</span>' : getRoleEmblem(card.role)}<b></b></div>`;
        actor.querySelectorAll('b').forEach(b => { b.textContent = action; });
        const midX = (end.x + start.x) / 2;
        const midY = clamp((start.y + end.y)/2 - (helper ? 38 : 76), 72, innerHeight - 68);
        const dir = start.x < end.x ? 1 : -1;
        const frame = (offset, x, y, scale, rz, ry = 0, opacity = 1, rx = 0) => ({
            offset, opacity,
            transform: `${position(x, y)} perspective(620px) rotate(${rz}deg) rotateX(${rx}deg) rotateY(${ry}deg) scale(${scale})`
        });
        const first = frame(0, start.x, start.y, .78, 0, 0, 0);
        const last = frame(1, end.x, end.y, .68, 0, 0, 0);
        let frames, duration;
        switch (type) {
            case 'checkin':
                duration = 385;
                frames = [frame(0, start.x, start.y, .52, -12, 175, 0),
                    frame(.23, start.x + (end.x-start.x)*.25, start.y + (midY-start.y)*.6, .95, -10, 140),
                    frame(.54, midX, midY, 1.06, 7, 32),
                    frame(.87, end.x, end.y + 4, .96, -2), last];
                break;
            case 'kill':
                duration = 655;
                frames = [first, frame(.16, start.x, start.y-8, 1.14, 7),
                    frame(.29, start.x-5, start.y+5, .97, -9, -35),
                    frame(.53, midX, midY, 1.07, -14, -175),
                    frame(.86, end.x, end.y, .87, 2, -180),
                    frame(1, end.x, end.y, .65, 0, -180, 0)];
                break;
            case 'build':
                duration = 650;
                frames = [first, frame(.17, start.x, start.y-28, 1, -8),
                    frame(.49, midX, midY, 1.2, 4, 0, 1, -34),
                    frame(.73, end.x, end.y+5, .95, 0, 0, 1, 15),
                    frame(.82, end.x, end.y-6, 1.04, 0), last];
                break;
            case 'bury':
                duration = 640;
                frames = [frame(0, start.x, start.y, .8, -6, 180, 0),
                    frame(.19, start.x, start.y-21, .95, -8, 180),
                    frame(.51, end.x, end.y-40, 1, 3, 180),
                    frame(.72, end.x, end.y, .91, -3, 180),
                    frame(1, end.x, end.y+46, .72, 0, 180, 0, 42)];
                actor.querySelector('.print-back').animate(
                    { clipPath: ['inset(0 0 0 0)', 'inset(0 0 100% 0)'] },
                    { delay: delay+420, duration:220, fill:'forwards' });
                break;
            default:
                duration = helper ? 450 : 610;
                frames = [first, frame(.17, start.x, start.y-17, .96, 6*dir),
                    frame(.47, midX+dir*12, midY, helper ? .92 : 1.18, -12*dir, -25*dir),
                    frame(.8, end.x+5*dir, end.y+4, .89, 3*dir), last];
        }
        run(actor, frames, duration, delay);
        return duration;
    }

    let lastTime = 0, previous = '', lane = 0;
    function play(type, detail, anchor, card, destination) {
        if (!enabled() || document.hidden || !Element.prototype.animate || !labels[type]) return;
        const helper = ['keep', 'spend', 'bistro'].includes(type);
        const checkin = type === 'checkin';
        const time = performance.now();
        lane = (type === previous && time - lastTime < 80) ? (lane + 1) % 4 : 0;
        previous = type;
        lastTime = time;
        const row = lane;
        const delay = row * 66 + (type === 'service' ? 300 : card && !helper && !checkin ? 70 : 0);
        let start = center(anchor);
        if (checkin) start = center($('.wf-traveler') || $('#traveler-deck-count'));
        const oldEnd = center(checkin ? anchor : destination || anchor, start);
        const destId = (checkin ? anchor : destination)?.id;
        const captionText = String(detail || '').split(' (')[0];
        // Resolve the landing spot after the game has redrawn all its cards.
        requestAnimationFrame(() => {
            if (!enabled() || document.hidden) return;
            let landing = destId ? document.getElementById(destId) : null;
            if (landing && checkin) landing = landing.querySelector('.card') || landing;
            if (card && destId === 'player-hand') landing = document.getElementById('hand-' + card.id) || landing;
            if (card && destId === 'player-corpses') landing = document.getElementById('corpse-' + card.id) || landing;
            if (type === 'build' && destId === 'player-annexes') landing = $('#player-annexes .annex-slot-container:last-child') || landing;
            const end = center(landing, oldEnd);
            const duration = card ? fly(type, card, start, end, delay, helper) : 0;
            const impact = delay + duration * (type === 'kill' ? .26 : .74);
            const at = type === 'kill' ? start : end;
            if (card && pigments[card.role]) burst(at, pigments[card.role], helper ? 3 : 7, impact);
            if (actions[type]) burst(at, actions[type], type === 'kill' ? 18 : checkin ? 5 : 10, impact);
            if (type === 'bury') burst(at, actions.rent, 6, impact+75);
            if (type === 'kill') {
                const mark = node('print-strike');
                run(mark, [0, 1, 1.1].map((v, i) => ({
                    transform: position(at.x, at.y) + ` rotate(-32deg) scaleX(${v})`,
                    opacity: i < 2 ? .98 : 0
                })), 285, delay+76);
            }
            if (!checkin) caption(at, type, captionText, impact + 10, row);
            if (type === 'launder' || (type === 'object' && detail)) {
                const slip = node('print-slip ' + type);
                slip.textContent = type === 'object' ? detail : '10 F';
                const y = clamp(at.y + 46, 72, innerHeight - 64);
                run(slip, [
                    {transform: position(at.x+42, y+16) + ' rotate(22deg) scale(.65)', opacity: 0},
                    {transform: position(at.x, y) + ' rotate(-6deg)', opacity: 1, offset:.25},
                    {transform: position(at.x, y-3) + ' rotate(-4deg)', opacity: 1, offset:.72},
                    {transform: position(at.x-24, y-40) + ' rotate(-13deg) scale(.68)', opacity: 0}
                ], 750, delay);
            }
            if (landing?.matches('.card') && !helper && type !== 'bury') {
                // Avoid showing a second copy in the destination while the card travels.
                landing.animate([{opacity:0},{opacity:1}], {
                    duration: 125, delay: delay+duration*.69, fill: 'backwards'
                });
            }
            if (landing && card && !helper) landing.animate([
                {filter:'brightness(1)'}, {filter:'brightness(1.32)'}, {filter:'brightness(1)'}
            ], { duration: 245, delay: delay + duration*.77 });
        });
    }
    function helper(card, returned) {
        const type = returned ? 'keep' : card.role === 'peasant' ? 'bistro' : 'spend';
        const el = document.getElementById('hand-' + card.id);
        play(type, '', el, card, returned ? el : $(type === 'bistro' ? '#bistro-count' : '#exit-stack-count'));
    }
    function celebrate() {
        if (!enabled() || !Element.prototype.animate) return;
        for (const role of ['merchant','artisan','religious','peasant','noble']) {
            burst(point(0, 0), ['ribbon', pigments[role][1]], 10, 0, true);
        }
    }
    document.addEventListener('pointerdown', e => {
        if (e.button !== 0 || !e.target.closest('#game-screen :is(.clickable,.btn-action:enabled,.card.highlight),.draft-card')) return;
        playSound('pick');
    }, {passive:true});
    window.TableFX = { play, helper, celebrate };
})();
