const { test } = require('node:test');
const fs = require('node:fs');
const { run } = require('./engine.cjs');
const source = fs.readFileSync(require.resolve('../helpers-ui.js'), 'utf8');

function play(scenario) {
    run(source + `
        resetRoundEffects();
        resetObjectEffects();
        resetPendingAction();
        let id = 0, turns = 0;
        const guest = name => ({ ...BASE_TRAVELERS.find(c => c.name.endsWith('(' + name + ')')), id: ++id });
        const peasant = () => ({ name: '农民', role: 'peasant', aptitude: 'none', id: ++id });
        const annex = name => ({ card: guest(name), buried: [] });
        ai = makeUncle(0, 'mastermind');
        aiUncles = [ai];
        rooms = buildBoard();
        advanceTurn = () => turns++;
        revealTarget = () => {};
        const fill = () => document.getElementById('btn-fill-helpers').onclick();
        const preview = () => document.getElementById('helper-preview').innerHTML;
        const controls = () => document.getElementById('interactive-actions').innerHTML;
        ${scenario}
    `);
}

test('一键补齐使用匹配特长和农民，保留已选帮工，撤回后不支付也不推进', () => play(`
    pendingAction.type = 'bribe';
    const manual = guest('Baron'), trained = guest('Newsboy'), farm = peasant();
    const original = [manual, guest('Monk'), farm, trained];
    player.hand = original.slice();
    pendingAction.targets = [guest('Archbishop')];
    beginActionPayment(3);
    selectHelperCard(manual);
    fill();
    assert.deepEqual(pendingAction.selectedHelpers, [manual, trained, farm]);
    assert.match(preview(), /离店.*回手.*回酒馆/s);
    assert.match(controls(), /撤回补齐/);
    fill();
    assert.deepEqual(pendingAction.selectedHelpers, [manual]);
    assert.deepEqual(player.hand, original);
    assert.equal(turns + bistro.length + exitStack.length, 0);
`));

test('建造时排除目标，仅补足折扣后的数量，额外打出的牌由玩家选择', () => play(`
    player.annexes = [annex('Mechanic')];
    const target = guest('Mechanic'), trained = guest('Cultivator'), farm = peasant();
    player.hand = [target, trained, farm];
    pendingAction.type = 'build';
    pendingAction.targets = [target];
    beginActionPayment(0);
    assert.doesNotMatch(controls(), /btn-fill-helpers/);
    assert.match(controls(), /折后免付/);
    assert.deepEqual(pendingAction.selectedHelpers, []);
    selectHelperCard(farm);
    fill();
    assert.deepEqual(pendingAction.selectedHelpers, []);
    target.rank = 2;
    beginActionPayment(actionCostForTargets('build', [target]));
    assert.equal(pendingAction.maxCost, 2);
    fill();
    assert.deepEqual(pendingAction.selectedHelpers, [trained]);
    selectHelperCard(farm);
    fill();
    assert.deepEqual(pendingAction.selectedHelpers, [farm]);
    assert.equal(turns, 0);
`));

test('回手道具可选，补齐不消耗道具，也不预先计为回手', () => play(`
    expansionOptions.objects = true;
    player.objects = [{effect:'return_bribe'}];
    player.hand = [guest('Monk')];
    pendingAction.type = 'bribe';
    pendingAction.targets = [guest('Viscount')];
    beginActionPayment(1);
    fill();
    assert.match(preview(), /离店/);
    assert.match(preview(), /可用道具/);
    assert.equal(player.objects.length, 1);
    assert.equal(turns, 0);
`));

test('小教堂的保留选项与实际支付结果一致，只有确认才改变手牌', () => play(`
    player.annexes = [annex('Priest')];
    player.hand = [guest('Baron'), peasant()];
    player.corpses = [guest('Count')];
    pendingAction.type = 'bury';
    handleCorpseSelect(player.corpses[0]);
    handleAnnexSlotSelect(0);
    fill();
    assert.match(controls(), /chapel-option/);
    assert.doesNotMatch(preview(), /回酒馆|离店/);
    toggleHelperReturn(1, false);
    InnHelpers.render();
    assert.match(preview(), /回酒馆/);
    assert.equal(player.hand.length, 2);
    assert.equal(turns, 0);
    finishPlayerAction();
    assert.equal(turns, 1);
    assert.equal(bistro.length, 1);
    assert.equal(player.hand.length, 1);
    assert.equal(player.hand[0].role, 'noble');
`));
