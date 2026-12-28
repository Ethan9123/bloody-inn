// Payment controls only change the selection. The engine still owns all card moves.
(() => {
    const added = new WeakMap();

    function outcome(card) {
        const { type, releaseHelpers } = pendingAction;
        if (card.aptitude === type || objectEffects.returnHelpersFor[type]
            || (optionalReturnAnnex() && !releaseHelpers?.has(card.id))) return '回手';
        return card.role === 'peasant' ? '回酒馆' : '离店';
    }

    function suggestions(action) {
        const { type, targets, selectedHelpers, cost } = action;
        const excluded = new Set(selectedHelpers.map(c => c.id));
        if (type === 'build') targets.forEach(c => excluded.add(c.id));
        // Prefer matching skills, then other guaranteed returns. Never assume
        // the player will spend an object or waive a discount.
        function priority(card) {
            if (card.aptitude === type) return 0;
            if (outcome(card) === '回手') return 1;
            return card.role === 'peasant' ? 2 : 3;
        }
        return player.hand.filter(c => !excluded.has(c.id))
            .sort((a, b) => priority(a) - priority(b))
            .slice(0, Math.max(0, cost - selectedHelpers.length));
    }

    function preview() {
        const { type, selectedHelpers } = pendingAction;
        const canUseItem = expansionOptions.objects && !uncleHasReturnAllAnnex(player, type)
            && player.objects.some(o => o.effect === uncleReturnObjectEffect(type))
            && selectedHelpers.some(c => outcome(c) !== '回手');
        const list = document.getElementById('helper-preview');
        list.innerHTML = selectedHelpers.map(card => {
            const next = outcome(card);
            const name = cardName(card);
            return `<button type="button" data-destination="${next}" aria-label="${name} · ${next}，取消选择">
                ${name}<b>${next}</b><span aria-hidden="true">×</span></button>`;
        }).join('') + (canUseItem ? '<small>确认后可用道具让帮工全部回手。</small>' : '');
        list.querySelectorAll('button').forEach((btn, i) => {
            btn.onclick = () => selectHelperCard(selectedHelpers[i]);
        });
    }

    function render() {
        const action = pendingAction;
        const { cost, maxCost, selectedHelpers } = action;
        const n = selectedHelpers.length;
        if (!added.has(action)) added.set(action, new Set());
        const auto = added.get(action);
        for (const id of auto) if (!selectedHelpers.some(c => c.id === id)) auto.delete(id);
        const valid = n >= cost && n <= maxCost;
        const label = !valid ? '一键选齐' : auto.size ? '撤回补齐' : '清空已选';
        const hint = cost < maxCost
            ? (cost ? '折后至少 ' + cost + ' 张' : '折后免付') + ' · 最多 ' + maxCost + ' 张'
            : valid ? '点牌名可取消选择' : '优先回手，其次农民';
        const area = document.getElementById('interactive-actions');
        area.classList.remove('hidden');
        area.innerHTML = `
            <div class="helper-count" role="status">
                <strong>已选 ${n}${cost === maxCost ? ' / ' + cost : ''} 张</strong>
                <span>${hint}</span>
            </div>
            <div class="helper-details">
                <div id="helper-preview"></div>
                ${returnOptions()}
            </div>
            <div class="helper-controls">
                <button class="btn btn-secondary" onclick="cancelPendingAction()">取消行动</button>
                ${cost || n ? `<button class="btn" id="btn-fill-helpers">${label}</button>` : ''}
                <button class="btn btn-primary" id="btn-confirm-action" onclick="finishPlayerAction()" ${valid ? '' : 'disabled'}>确认执行</button>
            </div>`;
        preview();
        // The original checkbox handler updates releaseHelpers before the event bubbles.
        area.querySelector('.helper-details')?.addEventListener('change', preview);
        const control = document.getElementById('btn-fill-helpers');
        if (!control) return;
        if (!valid) control.title = '补齐至最低费用，优先回手的帮工，其次农民。已选帮工不变。';
        control.onclick = () => {
            if (pendingAction !== action || !isAwaitingPayment()) return;
            const focus = document.activeElement === control;
            const cards = !valid ? suggestions(action) : selectedHelpers.filter(c => !auto.size || auto.has(c.id));
            for (const card of cards) {
                if (!valid) auto.add(card.id);
                selectHelperCard(card, false);
            }
            renderInteractivePaymentArea();
            if (focus) document.getElementById('btn-fill-helpers')?.focus({ preventScroll: true });
        };
    }

    window.InnHelpers = { render };
})();
