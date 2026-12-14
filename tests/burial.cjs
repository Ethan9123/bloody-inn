// node tests/burial.cjs
const { run } = require('./engine.cjs');

function scenario(label, test) {
    run(`
        resetRoundEffects();
        resetObjectEffects();
        let id = 0, turns = 0;
        const guest = name => {
            const original = [...BASE_TRAVELERS, ...CARNIE_TRAVELERS].find(c => c.name.endsWith('(' + name + ')'));
            assert.ok(original, name);
            return {...original, id: ++id};
        };
        const annex = name => ({card:guest(name), buried:[]});
        advanceTurn = () => turns++;
        revealTarget = () => {};
        ai = makeUncle(0, 'mastermind');
        aiUncles = [ai];
        ai.cash = player.cash = 0;
        ai.annexes = [makeBarnAnnex()];
        player.annexes = [makeBarnAnnex(), annex('Archbishop')];
        rooms = buildBoard();
        currentPhase = 'action1';
        resetPendingAction();
        pendingAction.type = 'bury';
        player.hand = [guest('Novice'), guest('Baron')];
        player.corpses = [guest('Mechanic'), guest('Representative')];
        const chooseBoth = () => {
            player.corpses.forEach(handleCorpseSelect);
            confirmTargets();
        };
        ${test}
    `);
    console.log('PASS', label);
}

scenario('地下墓室可分选自家和对手的别馆，酒窖仅减一次', `
    player.annexes.push(annex('Abbott'));
    chooseBoth();
    handleAnnexSlotSelect(0);
    assert.equal(player.annexes[0].buried.length, 0);
    assert.equal(canReserveBurial(player.annexes[0], pendingAction.targetCorpse, true), false);
    handleUncleAnnexSlotSelect(0, 0);
    assert.equal(pendingAction.cost, 1);
    assert.equal(pendingAction.maxCost, 2);
    pendingAction.selectedHelpers = [player.hand[0]];
    finishPlayerAction();
    assert.equal(turns, 1);
    assert.equal(player.corpses.length, 0);
    assert.equal(player.cash, 18);
    assert.equal(ai.cash, 6);
    assert.equal(player.hand.length, 2);
    assert.equal(annexBuriedCount(player), 1);
    assert.equal(annexBuriedCount(ai), 1);
`);

scenario('位置失效会取消整批行动，不会扣牌或部分结算', `
    chooseBoth();
    handleAnnexSlotSelect(0);
    handleUncleAnnexSlotSelect(0, 0);
    pendingAction.selectedHelpers = player.hand.slice();
    ai.annexes[0].buried.push(guest('Monk'));
    runActionStep = () => {};
    finishPlayerAction();
    assert.equal(turns, 0);
    assert.equal(player.hand.length, 2);
    assert.equal(player.corpses.length, 2);
    assert.equal(annexBuriedCount(player), 0);
    assert.equal(player.cash, 0);
`);

scenario('侏儒不占位，双胞胎占两位，拖车有客时不能安葬', `
    const occupied = annex('Fire Eater');
    occupied.occupant = guest('Baron');
    const dwarf = guest('Dwarf'), twins = guest('Twins');
    assert.equal(canReserveBurial(occupied, dwarf, true), false);
    assert.equal(canReserveBurial(ai.annexes[0], twins, false), false);
    player.corpses = [dwarf, twins];
    chooseBoth();
    handleAnnexSlotSelect(1);
    handleAnnexSlotSelect(1);
    pendingAction.selectedHelpers = player.hand.slice();
    finishPlayerAction();
    assert.equal(effectiveBuried(player.annexes[1]), 2);
    assert.equal(annexBuriedCount(player), 3);
    assert.equal(player.cash, 40);
`);

scenario('大胡子女士只能外葬，生石灰可免分成，金牙归使用者', `
    const card = guest('Bearded Lady');
    player.corpses = [card];
    handleCorpseSelect(card);
    handleAnnexSlotSelect(1);
    assert.equal(pendingAction.burials.length, 0);
    handleUncleAnnexSlotSelect(0, 0);
    pendingAction.selectedHelpers = [player.hand[0]];
    objectEffects.goldTeeth = objectEffects.quicklime = card;
    finishPlayerAction();
    assert.equal(player.cash, 26);
    assert.equal(ai.cash, 0);
    assert.equal(annexBuriedCount(ai), 1);
`);

scenario('小教堂逐张选择回手，放弃保留的农民返回小酒馆', `
    player.annexes = [annex('Priest')];
    player.hand = [guest('Baron'), {role:'peasant', name:'农民', aptitude:'none', id:++id}];
    player.corpses = [guest('Count')];
    handleCorpseSelect(player.corpses[0]);
    handleAnnexSlotSelect(0);
    pendingAction.selectedHelpers = player.hand.slice();
    assert.equal(returnOptions().match(/checkbox/g).length, 2);
    toggleHelperReturn(1, false);
    finishPlayerAction();
    assert.equal(player.hand.length, 1);
    assert.equal(player.hand[0].role, 'noble');
    assert.equal(bistro.length, 1);
    assert.equal(exitStack.length, 0);
`);
