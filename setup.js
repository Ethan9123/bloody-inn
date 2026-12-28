// 开局设置。只在返回菜单时保留本桌的选项，不保存对局进度。
const difficultyHints = {
    silly: '随性保守，适合初次上手',
    scheming: '擅长拉拢，爱抢你看中的旅客',
    murderous: '偏好刺杀，敢冒调查风险',
    mastermind: '善于算计，兼顾扩张与收益',
    ml: '自我对弈训练，擅长抢占先机'
};
const moduleButtons = {
    carnies: 'btn-exp-carnies',
    carnieEvents: 'btn-exp-events',
    notables: 'btn-exp-notables',
    objects: 'btn-exp-objects',
    fanNotables: 'btn-exp-fan'
};

function setPressed(button, value) {
    button.classList.toggle('active', value);
    button.setAttribute('aria-pressed', String(value));
}

function setGameLength(length) {
    gameLength = length;
    setPressed(document.getElementById('btn-short-game'), length === 'short');
    setPressed(document.getElementById('btn-long-game'), length === 'long');
}

function setDifficulty(diff) {
    aiDiffs[0] = savedDiffs[0] = diff;
    for (const key of DIFF_KEYS) {
        const button = document.getElementById('btn-diff-' + key);
        setPressed(button, diff === key);
        button.title = difficultyHints[key];
    }
    document.getElementById('difficulty-hint').textContent = difficultyHints[diff];
}

function setExtraAIDiff(i, diff) {
    aiDiffs[i] = savedDiffs[i] = diff;
}

function setPlayerCount(n) {
    playerCount = n;
    aiDiffs = savedDiffs.slice(0, n - 1);
    for (const k of [2, 3, 4]) {
        const button = document.getElementById('btn-pc-' + k);
        setPressed(button, k === n);
        button.title = (spectatorMode ? k + ' 名 AI' : '你和 ' + (k - 1) + ' 名 AI') + '，座位随机';
    }
    document.getElementById('opponent-label').textContent = n > 2 ? 'AI 对手 1' : 'AI 对手';
    document.getElementById('extra-ai-diffs').innerHTML = aiDiffs.slice(1).map((diff, i) => {
        const options = DIFF_KEYS.map(k =>
            `<option value="${k}" ${k === diff ? 'selected' : ''}>${DIFF_LABELS[k]}</option>`
        ).join('');
        return `<label>对手 ${i + 2}<select onchange="setExtraAIDiff(${i + 1}, this.value)">${options}</select></label>`;
    }).join('');
    updateDeckPreview();
}

function setSpectatorMode(enabled) {
    spectatorMode = enabled;
    setPressed(document.getElementById('btn-player-mode'), !enabled);
    setPressed(document.getElementById('btn-spectator-mode'), enabled);
    document.getElementById('watch-hint').classList.toggle('hidden', !enabled);
    document.getElementById('start-label').textContent = enabled ? '开始观战' : '开始游戏';
    setPlayerCount(playerCount);
}

function toggleLiveCast() {
    liveCastEnabled = !liveCastEnabled;
    document.querySelectorAll('.cast-switch').forEach(b => b.setAttribute('aria-checked', String(liveCastEnabled)));
    updateCommentaryBox();
}

function setLang(l) {
    lang = l;
    window.InnBook?.labels();
    document.querySelectorAll('.lang-btn').forEach(b => setPressed(b, b.dataset.lang === l));
    if (document.getElementById('game-screen').classList.contains('hidden')) return;
    renderUI();
    if (isAwaitingPayment()) {
        document.getElementById('action-box-desc').textContent = '目标 · ' + pendingAction.targets.map(cardName).join('、');
        renderInteractivePaymentArea();
    } else if (document.getElementById('btn-confirm-targets')) {
        renderTargetConfirmArea();
    }
}

function updateDeckPreview() {
    const count = availableTravelers().length;
    for (const length of ['short', 'long']) {
        document.getElementById(length + '-count').textContent = startingDeckSize(count, length) + ' 张';
    }
}

function updateOptions() {
    let enabled = 0;
    for (const [key, id] of Object.entries(moduleButtons)) {
        setPressed(document.getElementById(id), expansionOptions[key]);
        if (expansionOptions[key]) enabled++;
    }
    const label = document.getElementById('module-count');
    label.textContent = enabled ? `已选 ${enabled} 项` : '仅基础版';
    label.classList.toggle('has-modules', enabled > 0);
    document.querySelectorAll('.sound-switch').forEach(b => {
        setPressed(b, expansionOptions.sound);
        b.title = expansionOptions.sound ? '关闭音效' : '开启音效';
    });
    updateDeckPreview();
}

function toggleExpansion(option) {
    expansionOptions[option] = !expansionOptions[option];
    if (option === 'carnies' && !expansionOptions.carnies) expansionOptions.carnieEvents = false;
    if (option === 'carnieEvents' && expansionOptions.carnieEvents) expansionOptions.carnies = true;
    updateOptions();
}

function returnToSetup() {
    try {
        sessionStorage.setItem('inn-next-table', JSON.stringify({
            gameLength, playerCount, savedDiffs, spectatorMode, expansionOptions,
            ...window.InnBook?.previousTable, liveCastEnabled, lang
        }));
    } catch { /* 浏览器禁止本地存储时仍可返回。 */ }
    location.reload();
}

function initSetup() {
    let saved;
    try {
        saved = JSON.parse(sessionStorage.getItem('inn-next-table'));
        sessionStorage.removeItem('inn-next-table');
    } catch { /* 首次打开或浏览器禁止本地存储。 */ }
    if (saved && [2, 3, 4].includes(saved.playerCount) && Array.isArray(saved.savedDiffs)
        && saved.savedDiffs.length === 3 && saved.savedDiffs.every(d => DIFF_KEYS.includes(d))) {
        playerCount = saved.playerCount;
        savedDiffs = saved.savedDiffs;
        expansionOptions = { ...expansionOptions, ...saved.expansionOptions };
        if (saved.liveCastEnabled === false) toggleLiveCast();
    }
    setGameLength(saved?.gameLength === 'long' ? 'long' : 'short');
    setDifficulty(savedDiffs[0]);
    setSpectatorMode(saved?.spectatorMode === true);
    setLang(saved?.lang === 'en' ? 'en' : 'zh');
    updateOptions();
    refreshIcons();
    document.getElementById('expansions').addEventListener('close', () => {
        // 快速按 Tab 和回车时，WebKit 可能在页面滚到按钮之前打开对话框。
        document.querySelector('#btn-expansions:focus-visible')?.scrollIntoView({block:'nearest'});
    });
    document.querySelectorAll('.option-dialog').forEach(dialog => {
        dialog.addEventListener('click', e => {
            if (e.target !== dialog) return;
            const r = dialog.getBoundingClientRect();
            if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close();
        });
    });
}

initSetup();
