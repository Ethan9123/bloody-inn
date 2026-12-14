// Run with node tests/base.cjs
const { run } = require('./engine.cjs');

function scenario(code) {
    run(`
        let serial = 0, turns = 0;
        const guest = name => {
            const source = BASE_TRAVELERS.find(c => c.name.endsWith('(' + name + ')'));
            assert.ok(source, name);
            return { ...source, id: ++serial };
        };
        const peasant = () => ({ id: ++serial, name: '农民 (Peasant)', role: 'peasant', rank: 0, aptitude: 'none' });
        const annex = name => ({ card: guest(name), buried: [] });
        const start = type => { resetPendingAction(); pendingAction.type = type; };
        resetRoundEffects();
        resetObjectEffects();
        ai = makeUncle(0, 'mastermind');
        aiUncles = [ai];
        player.annexes = [makeBarnAnnex()];
        rooms = buildBoard();
        turnOrder = ['player', 0];
        advanceTurn = () => turns++;
        castLine = castPlanAnalysis = () => {};
        ${code}
    `);
}

scenario(`
    for (const option in expansionOptions) expansionOptions[option] = false;
    finishObjectSetup = () => {};
    for (const [count, short, long, open] of [[2, 35, 45, 5], [3, 42, 54, 6], [4, 48, 64, 8]]) {
        playerCount = count;
        for (const [length, size] of [['short', short], ['long', long]]) {
            gameLength = length;
            startGame();
            assert.equal(travelerDeck.length, size);
            assert.equal(removedStack.length, 70 - size);
            assert.equal(rooms.filter(isOpenRoom).length, open);
            assert.equal(bistro.length, 0);
            for (const seat of [player, ...aiUncles]) {
                assert.deepEqual([seat.cash, seat.checks, seat.keys.length], [5, 1, 1]);
                assert.deepEqual(seat.hand.map(c => c.role), ['peasant', 'peasant']);
            }
        }
    }
`);

// The reshuffle happens while drawing the last guest, even if it fills the last room.
scenario(`
    const last = guest('Count'), next = guest('Cultivator');
    travelerDeck = [last];
    exitStack = [next];
    assert.equal(drawTravelerCard(), last);
    assert.equal(seasonNum, 2);
    assert.deepEqual(travelerDeck, [next]);
    assert.equal(finalRoundPending, false);
    exitStack.push(guest('Duke'));
    assert.equal(drawTravelerCard(), next);
    assert.equal(finalRoundPending, true);
    assert.equal(drawTravelerCard(), null);
    assert.equal(exitStack.length, 1);
`);

scenario(`
    turnOrder = [0, 'player'];
    travelerDeck = ['Duke', 'Count', 'Baron', 'Monk', 'Prince', 'Count'].map(guest);
    const order = travelerDeck.slice().reverse();
    const seen = [];
    playEffect = (effect, label, element, card) => {
        if (effect === 'checkin') seen.push(card);
    };
    aiWelcomeGuests();
    for (let n = 1; n <= 5; n++) {
        assert.equal(travelerDeck.length, 6 - n);
        assert.equal(allOccupiedSpots().length, n);
        assert.deepEqual(seen, order.slice(0, n));
        timers.shift()();
    }
    assert.ok(rooms.every(r => !!r.occupant === isOpenRoom(r)));
`);

// No free keys or service tokens. A high-value, unaffordable card must not hide a legal one.
scenario(`
    const cheap = guest('Cultivator');
    rooms[0].occupant = guest('Prince');
    rooms[1].occupant = cheap;
    ai.hand = [guest('Gardener'), guest('Baron')];
    ai.corpses = [guest('Duke'), guest('Monk')];
    pickPlanSoftmax = plans => {
        assert.ok(!plans.some(p => ['room', 'room_service'].includes(p.type)));
        for (const type of ['kill', 'bribe']) assert.equal(plans.find(p => p.type === type).spot.occupant, cheap);
        assert.equal(plans.find(p => p.type === 'bury').corpse, ai.corpses[1]);
        assert.equal(plans.find(p => p.type === 'build').card, ai.hand[1]);
        return plans.find(p => p.type === 'build');
    };
    aiStrategicAction(ai);
    assert.equal(ai.hand.length, 1);
    assert.equal(ai.cash, 9);
    assert.equal(rooms.filter(r => r.key === 'neutral').length, 3);
    assert.ok(!rooms.some(roomHasService));
`);

scenario(`
    bistro = Array.from({ length: 6 }, peasant);
    start('bribe');
    handleBribeSelect(bistro[0], 3);
    assert.equal(turns, 0);
    handleBribeSelect(bistro[0], 1);
    assert.equal(player.hand.length, 1);
    start('bribe');
    handleBribeSelect(bistro[0], 2);
    assert.equal(player.hand.length, 3);
    player.annexes.push(annex('Brewer'));
    start('bribe');
    handleBribeSelect(bistro[0], 3);
    assert.equal(bistro.length, 0);
    assert.equal(new Set(player.hand).size, 6);
    assert.equal(turns, 3);
    bistro = Array.from({ length: 4 }, peasant);
    start('bribe');
    handleBribeSelect(bistro[0], 4);
    assert.equal(player.hand.length, 10);
    assert.equal(turns, 4);
`);

scenario(`
    ai.hand = [peasant()];
    ai.annexes.push(annex('Representative'));
    const ranked = ['Count', 'Monk', 'Baron'].map(name => ({ occupant: guest(name) }));
    assert.deepEqual(affordableSpots(ai, 'bribe', ranked), [ranked[0], ranked[2]]);
    assert.deepEqual(affordableSpots(ai, 'kill', ranked), [ranked[1], ranked[2]]);
`);

// The Crypt can bury a payable subset, even if the richest corpse exhausts the budget.
scenario(`
    ai.hand = [peasant()];
    ai.annexes.push(annex('Archbishop'));
    const [duke, monk, baron] = ['Duke', 'Monk', 'Baron'].map(guest);
    ai.corpses = [duke, monk, baron];
    pickPlanSoftmax = plans => {
        const plan = plans.find(p => p.type === 'multi_bury');
        assert.ok(plan, 'The rank-1 and rank-0 pair is affordable');
        assert.equal(plan.cost, 1);
        assert.deepEqual(plan.burials.map(b => b.corpse), [monk, baron]);
        return plan;
    };
    aiStrategicAction(ai);
    assert.deepEqual(ai.corpses, [duke]);
    assert.equal(annexBuriedCount(ai), 2);
    assert.equal(ai.cash, 5 + monk.loot + baron.loot);
    assert.equal(ai.hand.length, 0);
    assert.equal(bistro.length, 1);
`);

scenario(`
    ai.hand = [peasant()];
    ai.annexes.push(annex('Archbishop'), annex('Abbott'));
    const [count, monk, mechanic] = ['Count', 'Monk', 'Mechanic'].map(guest);
    ai.corpses = [count, monk, mechanic];
    pickPlanSoftmax = plans => {
        const plan = plans.find(p => p.type === 'multi_bury');
        assert.ok(plan, 'Two rank-1 corpses can share the single Cellar discount');
        assert.equal(plan.cost, 1);
        assert.deepEqual(plan.burials.map(b => b.corpse), [monk, mechanic]);
        return plan;
    };
    aiStrategicAction(ai);
    assert.deepEqual(ai.corpses, [count]);
    assert.equal(annexBuriedCount(ai), 2);
    assert.equal(bistro.length, 1);
`);

// Workshop discount may be waived, even when it would reduce the cost to zero.
scenario(`
    player.annexes.push(annex('Mechanic'));
    const card = guest('Viscount'), helper = peasant();
    player.hand = [card, helper];
    start('build');
    handleBuildSelect(card);
    assert.equal(pendingAction.cost, 0);
    assert.equal(pendingAction.maxCost, 1);
    selectHelperCard(card);
    assert.equal(pendingAction.selectedHelpers.length, 0);
    selectHelperCard(helper);
    finishPlayerAction();
    assert.deepEqual(bistro, [helper]);
    assert.equal(player.hand.length, 0);
    assert.equal(player.annexes.at(-1).card, card);
`);

scenario(`
    player.annexes.push(annex('Representative'), annex('Shopkeeper'));
    const helper = guest('Newsboy'), other = guest('Baron');
    player.hand = [helper, other];
    const first = guest('Viscount'), second = guest('Monk');
    rooms[0].occupant = first;
    rooms[1].occupant = second;
    start('bribe');
    handleBribeSelect(first);
    handleBribeSelect(second);
    confirmTargets();
    assert.equal(pendingAction.cost, 1);
    assert.equal(pendingAction.maxCost, 2);
    selectHelperCard(helper);
    finishPlayerAction();
    assert.equal(turns, 1);
    assert.equal(player.hand.length, 4);
    assert.ok(player.hand.includes(helper));
    assert.equal(exitStack.length, 0);
`);

scenario(`
    const monk = guest('Monk'), concierge = guest('Concierge');
    player.hand = [monk, concierge, peasant(), peasant(), peasant()];
    start('build');
    handleBuildSelect(monk);
    chooseBuildRoom(rooms[1]);
    assert.equal(pendingAction.roomChoices.length, 3);
    chooseBuildRoom(rooms[4]);
    assert.equal(rooms[4].key, 'neutral');
    selectHelperCard(player.hand.at(-1));
    finishPlayerAction();
    assert.equal(rooms[4].key, 'player');
    setRoomService(rooms[0], 0);
    start('build');
    handleBuildSelect(concierge);
    assert.ok(!pendingAction.roomChoices.includes(rooms[0]));
    assert.ok(!pendingAction.roomChoices.includes(rooms[5]));
    chooseBuildRoom(rooms[1]);
    selectHelperCard(player.hand[1]);
    selectHelperCard(player.hand[2]);
    finishPlayerAction();
    assert.equal(rooms[1].serviceOwner, 'player');
    assert.equal(rooms[1].key, 0);
    rooms[1].occupant = guest('Count');
    triggerRoomServiceImmediate(rooms[1]);
    assert.equal(player.cash, 7);
    assert.equal(turns, 2);
`);

scenario(`
    let follows = 0;
    studyFollowExchange = () => follows++;
    player.cash = 25;
    player.checks = 2;
    initiateLaunder();
    adjustLaunder('buy-check');
    adjustLaunder('sell-check');
    adjustLaunder('buy-check');
    adjustLaunder('buy-check');
    adjustLaunder('buy-check');
    assert.deepEqual([player.cash, player.checks, follows], [25, 2, 0]);
    confirmLaunder();
    confirmLaunder();
    assert.deepEqual([player.cash, player.checks, follows, turns], [5, 4, 1, 1]);
    initiateLaunder();
    for (let i = 0; i < 4; i++) adjustLaunder('sell-check');
    confirmLaunder();
    assert.deepEqual([player.cash, player.checks, follows, turns], [35, 1, 1, 2]);
    initiateLaunder();
    adjustLaunder('buy-check');
    cancelLaunder();
    assert.deepEqual([player.cash, player.checks, follows, turns], [35, 1, 1, 2]);
    initiateLaunder();
    confirmLaunder();
    assert.deepEqual([player.cash, player.checks, follows, turns], [35, 1, 1, 3]);
`);

console.log('Base rules passed');
