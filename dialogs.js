// The game toggles .hidden. Native modal dialogs handle focus restoration and
// keep the board inert, including when a new phase starts behind the help page.
(() => {
    const dialogs = document.querySelectorAll('dialog.modal');
    const sync = new MutationObserver(changes => {
        for (const { target: dialog } of changes) {
            if (dialog.classList.contains('hidden')) {
                dialog.close();
            } else if (!dialog.open) {
                if (dialog.id === 'launder-modal') updateExchange();
                dialog.showModal();
                dialog.querySelector('.modal-content').scrollTop = 0;
                dialog.querySelector('.help-scroll-area, .tutorial-body')?.scrollTo(0, 0);
            }
        }
    });

    for (const dialog of dialogs) {
        const title = dialog.querySelector('h2');
        title.id ||= dialog.id + '-title';
        dialog.setAttribute('aria-labelledby', title.id);
        const close = dialog.querySelector('.close-btn, [onclick="cancelLaunder()"]');
        // Browsers may make repeated close requests non-cancelable.
        if (!close) dialog.setAttribute('closedby', 'none');
        dialog.addEventListener('cancel', event => {
            event.preventDefault();
            close?.click();
        });
        dialog.addEventListener('click', event => {
            if (event.target === dialog) close?.click();
        });
        dialog.addEventListener('keydown', event => {
            if (event.key === 'Escape' && !close) event.preventDefault();
            if (event.key !== 'Tab') return;
            const items = Array.from(dialog.querySelectorAll('button:enabled, summary, [tabindex="0"]'));
            const first = items[0], last = items[items.length - 1];
            // On short displays the browser can initially focus the scroll container.
            if (items.includes(event.target) && event.target !== (event.shiftKey ? first : last)) return;
            event.preventDefault();
            (event.shiftKey ? last : first).focus();
        });
        sync.observe(dialog, { attributes: true, attributeFilter: ['class'] });
    }

    document.querySelectorAll('.help-scroll-area, .tutorial-body').forEach(el => {
        el.tabIndex = 0;
        el.setAttribute('role', 'region');
        el.setAttribute('aria-labelledby', el.closest('dialog').querySelector('h2').id);
    });
    document.querySelectorAll('#tutorial-title, #draft-step-label, #payment-total, .launder-stat')
        .forEach(el => el.setAttribute('aria-live', 'polite'));

    // These controls are rebuilt on each choice. Return focus to the selected
    // item after rendering, or the first choice in the next draft packet.
    document.querySelector('#tutorial-modal').addEventListener('click', event => {
        const button = event.composedPath().find(node => node instanceof HTMLButtonElement);
        if (!button || button.matches('.close-btn')) return;
        document.querySelector('.tutorial-body').scrollTop = 0;
        document.querySelector('.tutorial-content').scrollTop = 0;
        if (button.matches('.tut-dot')) document.querySelector('.tut-dot.on').focus();
        if (button.disabled) document.querySelector('#tutorial-next').focus();
    });
    document.querySelector('#draft-cards').addEventListener('click', event => {
        if (event.target.closest('.draft-card')) document.querySelector('.draft-card')?.focus();
    });

    const balance = document.querySelector('.launder-stat');
    balance.tabIndex = 0;
    function updateExchange() {
        const focused = document.activeElement;
        const cash = Number(document.querySelector('#launder-cash-display').textContent);
        const checks = Number(document.querySelector('#launder-checks-display').textContent);
        const [buy, sell] = document.querySelectorAll('.launder-actions button');
        buy.disabled = cash < 10;
        sell.disabled = checks < 1 || cash > 30;
        if (focused.disabled) balance.focus();
    }
    document.querySelector('.launder-actions').addEventListener('click', updateExchange);
})();
