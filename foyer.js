// Local shortcuts and seat markers for the title screen. The existing controls
// remain the only source of table settings, including after a rematch.
(() => {
    const screen = document.getElementById('setup-screen');
    const panel = screen.querySelector('.setup-panel');
    const portraits = panel.querySelectorAll('.portrait-list button');
    const extra = panel.querySelector('#extra-ai-diffs');
    const hint = panel.querySelector('#difficulty-hint');

    for (const portrait of portraits) {
        const seats = document.createElement('span');
        seats.className = 'portrait-seats';
        seats.setAttribute('aria-hidden', 'true');
        portrait.append(seats);
        portrait.setAttribute('aria-description', portrait.title);
    }

    function markSeats() {
        const selects = Array.from(extra.querySelectorAll('select'));
        for (const portrait of portraits) {
            const matches = selects.flatMap((select, i) =>
                portrait.id === 'btn-diff-' + select.value ? [i + 2] : []);
            const marker = portrait.querySelector('.portrait-seats');
            marker.textContent = matches.join(' · ');
            if (matches.length) marker.title = '对手 ' + matches.join('、');
            else marker.removeAttribute('title');
        }
    }
    markSeats();
    extra.addEventListener('change', markSeats);
    // Switching the number of players recreates the dropdowns.
    new MutationObserver(markSeats).observe(extra, { childList: true });

    function preview(portrait) {
        const message = (portrait || panel.querySelector('.portrait-list .active')).title;
        if (message !== hint.textContent) hint.textContent = message;
    }
    for (const portrait of portraits) {
        portrait.addEventListener('pointerenter', e => {
            if (e.pointerType === 'mouse') preview(portrait);
        });
        portrait.addEventListener('pointerleave', () => preview());
        portrait.addEventListener('focus', () => preview(portrait));
        portrait.addEventListener('blur', () => preview());
    }

    screen.addEventListener('keydown', e => {
        if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
        const group = e.target.closest('.choices, .portrait-list, .card-language');
        if (!group || !e.target.matches('button')) return;
        const buttons = Array.from(group.querySelectorAll('button:enabled'));
        const i = buttons.indexOf(e.target);
        let next;
        switch (e.key) {
            case 'ArrowLeft': next = (i + buttons.length - 1) % buttons.length; break;
            case 'ArrowRight': next = (i + 1) % buttons.length; break;
            case 'Home': next = 0; break;
            case 'End': next = buttons.length - 1; break;
            default: return;
        }
        e.preventDefault();
        buttons[next].focus();
        buttons[next].click();
    });
})();
