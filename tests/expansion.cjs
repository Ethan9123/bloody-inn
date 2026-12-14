// node tests/expansion.cjs
const { run } = require('./engine.cjs');

function scenario(body) {
    run(`
        let serial = 0, turns = 0;
        const guest = name => {
            const card = [...BASE_TRAVELERS, ...CARNIE_TRAVELERS, ...NOTABLE_TRAVELERS]
                .find(c => c.name.endsWith('(' + name + ')'));
            assert.ok(card, name);
            return { ...card, id: ++serial };
        };
        const item = id => ({ ...OBJECT_CARDS.find(o => o.id === id), instanceId: ++serial });
        const slot = name => ({ card: guest(name), buried: [] });
        const event = id => {
            currentEvent = CARNIE_EVENTS.find(e => e.id === id);
            resolveCarnieEvent();
        };
        expansionOptions = { carnies: true, carnieEvents: true, notables: true, objects: true };
        ai = makeUncle(0, 'mastermind');
        aiUncles = [ai];
        player.idx = 'player';
        player.annexes = [makeBarnAnnex()];
        rooms = buildBoard();
        turnOrder = ['player', 0];
        resetRoundEffects();
        resetObjectEffects();
        advanceTurn = () => turns++;
        showGameChoices = (title, hint, choices) => choices[0].select();
        ${body}
    `);
}

scenario(`
    const pack = availableTravelers();
    assert.equal(pack.length, 84);
    assert.equal(pack.filter(c => c.role === 'noble').length, 0);
    assert.equal(pack.filter(c => c.role === 'notable').length, 14);
    assert.equal(CARNIE_TRAVELERS.filter(c => canBuildAnnex(c)).length, 7);
    assert.equal(CARNIE_TRAVELERS.filter(c => c.aptitude !== 'none').length, 4);
    assert.equal(canBuildAnnex(guest('Twins')), false);
    assert.equal(getCardRank(guest('Surgeon'), 'kill'), 1);
    assert.equal(getCardRank(guest('Surgeon'), 'bury'), 2);
    const trailer = slot('Fire Eater');
    player.annexes.push(trailer);
    for (const room of rooms.slice(0, 6)) setRoomService(room, 'player');
    assert.equal(remainingKeyCount(player), 0);
    assert.equal(canBuildAnnex(guest('Con Artist')), false);
    tuckCorpse(trailer, guest('Dwarf'));
    assert.equal(effectiveBuried(trailer), 0);
    assert.equal(remainingKeyCount(player), 1);
    assert.equal(eligibleTrailerSlots().length, 0);
    tuckCorpse(trailer, guest('Twins'));
    assert.equal(effectiveBuried(trailer), 2);
    assert.equal(annexBuriedCount(player), 3);
`);

scenario(`
    playerCount = 3;
    turnOrder = ['player', 1, 0];
    aiUncles.push(makeUncle(1, 'silly'));
    finishObjectSetup = () => {};
    startObjectDraft();
    const fromUpstream = draftState.packets[1];
    pickDraftCard(draftState.packets[0][0].instanceId);
    assert.equal(draftState.packets[0], fromUpstream);
    for (const n of [3, 2]) {
        assert.equal(draftState.packets[0].length, n);
        pickDraftCard(draftState.packets[0][0].instanceId);
    }
    confirmObjectPayment();
    for (const seat of [player, ...aiUncles]) {
        assert.equal(seat.objects.length, 3);
        assert.equal(seat.cash + seat.objects.reduce((s, o) => s + o.cost, 0), 10);
    }
`);

scenario(`
    const trailer = slot('Juggler');
    ai.annexes.push(trailer);
    trailer.occupant = BASE_TRAVELERS.find(c => c.role === 'police');
    rooms[0].occupant = guest('Dwarf');
    assert.equal(requiresInvestigation(), true);
    event('red_herring');
    assert.equal(requiresInvestigation(), false);
    roundEffects.forceInvestigation = true;
    assert.equal(requiresInvestigation(), true);
    resetRoundEffects();
    event('high_season');
    morningStepRent();
    assert.equal(player.cash, 9);
    assert.equal(ai.cash, 9);
    resetRoundEffects();
    rooms[0].occupant = guest('Twins');
    player.annexes.push(slot('Surgeon'));
    ai.corpses.push(guest('Dwarf'));
    event('pickpockets');
    morningStepRent();
    assert.equal(player.cash, 6); // 9 + 1 + 3, then lose 7.
    assert.equal(ai.cash, 4);
    resetRoundEffects();
    rooms[0].occupant = guest('Juggler');
    event('cirrhosis');
    bistro.push({ role: 'peasant' });
    resolveAfterWageEvents(() => turns++);
    assert.equal(bistro.length, 0);
    assert.equal(turns, 1);
`);

scenario(`
    const victim = guest('Surgeon');
    const trailer = slot('Juggler');
    trailer.occupant = victim;
    ai.annexes.push(trailer);
    player.objects = [item('poison')];
    victim.hasCoffee = true;
    assert.equal(timedObjectTargets(player, 'poison', 'welcome').length, 0);
    delete victim.hasCoffee;
    resolveTimedObjects('welcome', () => turns++);
    assert.equal(trailer.occupant, null);
    assert.equal(ai.corpses[0], victim);
    assert.equal(player.objects.length, 0);
    player.corpses.push(guest('Dwarf'));
    player.objects = [item('rug')];
    resolveTimedObjects('welcome', () => turns++);
    assert.equal(player.corpses.length, 0);
    assert.equal(ai.corpses.length, 2);
    player.objects = [item('tomb')];
    assert.equal(timedObjectTargets(player, 'remove_corpse', 'investigation').length, 0);
    roundEffects.forceInvestigation = true;
    resolveTimedObjects('investigation', () => turns++);
    assert.equal(ai.corpses.length, 1);
    assert.equal(removedStack[0], victim);
    assert.equal(player.cash, 13);
    player.corpses.push(guest('Dwarf'));
    player.objects = [item('snow')];
    resolveTimedObjects('investigation', () => turns++);
    assert.equal(visibleUnburiedCorpses(player).length, 0);
    resetRoundEffects();
    assert.equal(visibleUnburiedCorpses(player).length, 1);
    assert.equal(turns, 4);
`);

scenario(`
    const target = guest('Surgeon');
    rooms[0].occupant = target;
    player.objects = [item('coffee'), item('cake')];
    resolveTimedObjects('welcome', () => turns++);
    assert.equal(player.cash, 6);
    assert.equal(target.hasCoffee, true);
    morningStepRent();
    assert.equal(player.cash, 9); // room +1, cake +2
    assert.equal(target.hasCoffee, undefined);
    assert.equal(turns, 1);
`);

scenario(`
    const target = guest('Con Artist'), trailer = slot('Fire Eater');
    ai.annexes.push(trailer);
    trailer.occupant = target;
    player.objects = [item('wheelbarrow'), item('hammer')];
    target.hasCoffee = true;
    assert.equal(validBuildTarget(target), false);
    delete target.hasCoffee;
    assert.equal(validBuildTarget(target), true);
    player.hand = [guest('Surgeon'), guest('Dwarf')];
    pendingAction = { type: 'build', targets: [target], cost: 2, maxCost: 2, selectedHelpers: player.hand.slice() };
    finishPlayerAction();
    assert.equal(player.hand.length, 2);
    assert.equal(trailer.occupant, null);
    assert.equal(player.annexes.at(-1).card, target);
    assert.equal(player.objects.length, 0);
    assert.equal(turns, 1);
`);

scenario(`
    const corpse = guest('Bearded Lady');
    player.objects = [item('quicklime'), item('gold_teeth')];
    player.corpses.push(corpse);
    player.hand.push(guest('Fortune Teller'));
    pendingAction = { type: 'bury', targets: [corpse], cost: 1, maxCost: 1, selectedHelpers: player.hand.slice(),
        burials: [{ uncleIdx: 0, annexIndex: 0, corpse }] };
    finishPlayerAction();
    assert.equal(player.cash, 31); // 5 + 24 + 2
    assert.equal(ai.cash, 5);
    assert.equal(player.hand.length, 1);
    assert.equal(player.objects.length, 0);
    assert.equal(turns, 1);
`);

scenario(`
    const victim = guest('Juggler');
    rooms[0].occupant = victim;
    player.objects = [item('well')];
    pendingAction = { type: 'kill', targets: [victim], selectedHelpers: [] };
    finishPlayerAction();
    assert.equal(player.cash, 12);
    assert.equal(removedStack[0], victim);
    assert.equal(player.corpses.length, 0);
    assert.equal(turns, 1);
`);

scenario(`
    player.annexes.push(slot('Notary'));
    player.cash = 16;
    let take, decline;
    showGameChoices = (title, hint, choices, skip, onSkip) => {
        take = choices[0].select;
        decline = onSkip;
    };
    studyFollowExchange(ai, () => turns++);
    assert.equal(turns, 0);
    decline();
    assert.equal(turns, 1);
    assert.equal(player.cash, 16);
    studyFollowExchange(ai, () => turns++);
    take();
    assert.equal(turns, 2);
    assert.equal(player.cash, 6);
    assert.equal(player.checks, 2);
`);

scenario(`
    // 座次冲突以主理人为先。早出咖啡保护同一住客，后手收回毒药。
    const guestInAI = guest('Surgeon');
    rooms[1].occupant = guestInAI;
    player.objects = [item('coffee')];
    ai.objects = [item('poison')];
    resolveTimedObjects('welcome', () => turns++);
    assert.equal(rooms[1].occupant, guestInAI);
    assert.equal(ai.objects.length, 1);
    assert.equal(guestInAI.hasCoffee, true);
    assert.equal(turns, 1);
    // 雪堆保护的目标不能再被 AI 的墓碑取走。
    ai.corpses.push(guest('Dwarf'));
    ai.objects = [item('snow'), item('tomb')];
    roundEffects.forceInvestigation = true;
    resolveTimedObjects('investigation', () => inspectSeat(ai));
    assert.equal(ai.corpses.length, 1);
    assert.equal(ai.corpses[0].hiddenBySnow, true);
    assert.equal(ai.objects[0].id, 'tomb');
`);

scenario(`
    // 黄昏欢迎人数已经足够，即便毒药使房客数降到玩家数以下也要正常进入夜晚。
    finalRoundPending = true;
    rooms[0].occupant = guest('Dwarf');
    rooms[1].occupant = guest('Surgeon');
    player.objects = [item('poison')];
    finishWelcomePhase();
    assert.equal(allOccupiedSpots().length, 1);
    assert.equal(timers.shift(), startNightPhase);
    assert.equal(player.corpses.length, 1);
`);

scenario(`
    aiUncles.push(makeUncle(1, 'silly'));
    turnOrder.push(1);
    for (const u of aiUncles) {
        u.annexes.push(slot('Juggler'));
        tuckCorpse(u.annexes.at(-1), guest('Twins'));
    }
    ai.cash = 2;
    player.objects = [item('confessional')];
    resolveAfterWageEvents(() => turns++);
    assert.deepEqual([player.cash, ai.cash, aiUncles[1].cash], [10, 0, 2]);
    assert.equal(turns, 1);
`);

// 全扩展观战，覆盖三种人数和两种局长，检查实际回合推进与旅客守恒。
for (let seed = 1; seed <= 6; seed++) {
    run(`
        let x = ${seed};
        Math.random = () => (x = (x * 16807) % 2147483647) / 2147483647;
        playerCount = 2 + ${seed} % 3;
        spectatorMode = true;
        gameLength = ${seed} % 2 ? 'short' : 'long';
        expansionOptions = { carnies: true, notables: true, objects: true, carnieEvents: true };
        castLine = castPlanAnalysis = () => {};
        startGame();
        let steps = 0;
        while (timers.length && currentPhase !== 'gameover' && steps++ < 1500) timers.shift()();
        assert.equal(currentPhase, 'gameover');
        const seats = [player, ...aiUncles];
        for (const seat of seats) {
            assert.ok(Number.isInteger(seat.cash) && seat.cash >= 0 && seat.cash <= 40);
            assert.ok(remainingKeyCount(seat) >= 0);
        }
        const cards = [...travelerDeck, ...exitStack, ...removedStack,
            ...seats.flatMap(s => [...s.hand, ...s.corpses, ...s.annexes.flatMap(a => [a.card, ...a.buried])])
        ].filter(c => c.id?.startsWith('trav_'));
        assert.equal(cards.length, 84);
        assert.equal(new Set(cards.map(c => c.id)).size, 84);
    `);
}

console.log('Expansion rules passed');
