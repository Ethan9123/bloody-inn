// Run with node tests/settlement.cjs. Each case gets a fresh game.
const { run } = require('./engine.cjs');

function check(name, test) {
    run(`
        ai = makeUncle(0, 'silly');
        aiUncles = [ai];
        player.idx = 'player';
        player.name = '玩家';
        player.annexes = [makeBarnAnnex()];
        rooms = buildBoard();
        resetRoundEffects();
        resetObjectEffects();
        const annex = name => {
            const card = BASE_TRAVELERS.find(c => c.annexName.includes('(' + name + ')'));
            assert.ok(card, name);
            return {card: {...card}, buried: []};
        };
        const peasant = () => ({role: 'peasant', name: '农民', rank: 0, annexName: '', loot: 0});
        ${test}
    `);
    console.log('PASS', name);
}

check('起始谷仓不计入菜园奖励', `
    for (const seat of [player, ai]) {
        assert.equal(getAnnexCapacity(seat.annexes[0].card), 1);
        assert.equal(annexColorCount(seat), 0);
        const garden = annex('Vegetable Garden');
        seat.annexes.push(garden);
        if (seat === player) triggerAnnexImmediateEffect(garden.card);
        else uncleAnnexImmediateEffect(seat, garden.card);
        assert.equal(seat.cash, 6);
    }
`);

check('调查支付方案总额正确，能付尽付且不会超支', `
    for (let cash = 0; cash <= 40; cash++) {
        for (let checks = 0; checks <= 6; checks++) {
            for (let count = 1; count <= 8; count++) {
                const due = Math.min(count * 10, cash + 10 * checks);
                const options = gravediggerOptions({cash, checks}, count);
                const legal = [];
                for (let n = 0; n <= checks; n++) {
                    const coins = due - n * 10;
                    if (coins >= 0 && coins <= cash) legal.push({cash: coins, checks: n});
                }
                assert.deepEqual(options, legal);
            }
        }
    }
`);

check('先等待支付选择，再收租发薪，白钥匙不收租', `
    player.cash = 15;
    player.checks = 2;
    player.corpses = [{}, {}];
    player.hand = [peasant()];
    ai.cash = 3;
    ai.corpses = [{}, {}];
    ai.annexes.push(annex('Gardens'));
    rooms[0].occupant = { role: 'police' };
    rooms[1].occupant = { role: 'artisan' };
    rooms[2].occupant = { role: 'merchant' };
    const log = [];
    logMessage = (_, text) => log.push(text);
    let choices;
    showGameChoices = (_, hint, options) => { choices = options; };
    morningStepPolice();
    assert.equal(choices.length, 2);
    assert.equal(player.cash, 15);
    assert.equal(timers.length, 0);
    choices[0].select();
    assert.deepEqual([player.cash, player.checks, ai.cash, ai.checks], [5, 1, 0, 0]);
    assert.ok(log.some(l => l.includes('实付 13F')));
    assert.equal(removedStack.length, 4);
    assert.equal(timers.shift(), morningStepRent);
    morningStepRent();
    assert.equal(exitStack.length, 3);
    assert.deepEqual([player.cash, ai.cash], [6, 3]);
    assert.equal(timers.shift(), morningStepWages);
    morningStepWages();
    assert.equal(player.cash, 5);
    assert.equal(timers.shift(), checkGameEndOrNextRound);
`);

check('现金 39F 时房租、花园、拖车、蛋糕和实验室按实收展示', `
    const log = [], fx = [];
    logMessage = (_, line) => log.push(line);
    playEffect = (type, detail) => { if (type === 'rent') fx.push(detail); };
    player.cash = ai.cash = 39;
    player.annexes.push(annex('Gardens'));
    ai.annexes.push({card: {annexName:'实验室'}, buried: []});
    player.corpses.push({});
    morningStepRent();
    assert.deepEqual([player.cash, ai.cash], [40, 40]);
    assert.deepEqual(fx, ['+1F', '+1F']);
    assert.ok(log.some(l => /花园.*到账 1F.*应得 2F.*少收 1F/.test(l)));
    assert.ok(log.some(l => /实验室.*到账 1F.*应得 3F.*少收 2F/.test(l)));
    player.annexes.pop();
    ai.annexes.pop();
    player.cash = ai.cash = 39;
    roundEffects.extraRent = 1;
    rooms[0].occupant = {id:'guest', name:'贵客'};
    roundEffects.cakeTargets = [{id:'guest', seat: ai, rank:3}];
    ai.annexes.push({card: {annexName:'拖车', isTrailer:true}, occupant:{id:'guest2'}});
    morningStepRent();
    assert.deepEqual(fx.slice(2), ['+1F', '+1F', '+0F']);
    assert.ok(log.some(l => /房租金.*到账 1F.*少收 1F/.test(l)));
    assert.ok(log.some(l => /蛋糕.*到账 1F.*应得 6F.*少收 5F/.test(l)));
    assert.ok(log.some(l => /拖车.*到账 0F.*少收 2F/.test(l)));
    assert.equal(exitStack.length, 2);
`);

check('AI 自埋、跨埋和连续埋葬在 39F 时只显示实得 1F', `
    liveCastEnabled = false;
    const log = [], fx = [];
    logMessage = aiThink = (_, line) => log.push(line);
    playEffect = (type, detail) => { if (type === 'bury') fx.push(detail); };
    const corpse = id => ({...annex('Vegetable Garden').card, id});
    pickPlanSoftmax = plans => plans.find(p => p.type === 'bury');
    ai.cash = 39;
    ai.corpses = [corpse(1)];
    aiStrategicAction(ai);
    assert.equal(ai.cash, 40);
    assert.ok(log.some(l => /到账 1F.*应得 8F.*少收 7F/.test(l)));
    ai.cash = 39;
    player.cash = 38;
    ai.corpses = [corpse(2)];
    aiStrategicAction(ai);
    assert.deepEqual([ai.cash, player.cash], [40, 40]);
    assert.ok(log.some(l => /自己到账 1F.*少收 3F.*你到账 2F.*少收 2F/.test(l)));
    ai.cash = 39;
    ai.annexes.push(annex('Crypt'));
    ai.corpses = [corpse(3), corpse(4)];
    pickPlanSoftmax = plans => plans.find(p => p.type === 'multi_bury');
    aiStrategicAction(ai);
    assert.equal(ai.cash, 40);
    assert.ok(log.some(l => /合计到账 1F.*应得 16F.*少收 15F/.test(l)));
    assert.deepEqual(fx, ['+1F', '+1F', '+1F']);
`);

check('保险库接收的是对手溢出，付款方实际到账不受影响', `
    ai.annexes.push({card: {annexName: '保险库'}});
    player.cash = 39;
    ai.cash = 37;
    assert.equal(addPlayerCash(8), 1);
    assert.deepEqual([player.cash, ai.cash], [40, 40]);
    assert.equal(addUncleCash(ai, 9), 0);
    assert.equal(cashReceipt(5, 5), '5F');
`);

check('雪堆只保护选中尸体，墓碑给 AI 一半收益', `
    const protectedCard = { hiddenBySnow: true };
    player.corpses = [{}, protectedCard];
    ai.corpses = [{loot: 18}];
    ai.objects = [{name: '墓碑', effect: 'remove_corpse'}];
    inspectSeat(player);
    inspectSeat(ai);
    assert.equal(player.corpses.length, 1);
    assert.equal(player.corpses[0], protectedCard);
    assert.equal(ai.cash, 14);
    assert.equal(ai.checks, 1);
    assert.equal(removedStack.length, 2);
`);

check('啤酒厂不免薪，酒厂免除整名帮工的工资，敲诈翻倍', `
    for (const seat of [player, ai]) {
        seat.hand = [peasant(), peasant(), peasant()];
        seat.annexes.push(annex('Brewery'));
        assert.equal(wageBill(seat).due, 3);
        seat.annexes.push(annex('Distillery'));
        assert.equal(wageBill(seat).due, 2);
    }
    roundEffects.wageSurcharge = 1;
    for (const seat of [player, ai]) {
        seat.cash = 2;
        assert.deepEqual(wageBill(seat), {rate: 2, exempt: 1, due: 4, paid: 2, keep: 2});
    }
    spectatorMode = true;
    morningStepWages();
    for (const seat of [player, ai]) {
        assert.equal(seat.cash, 0);
        assert.equal(seat.checks, 1);
        assert.equal(seat.hand.length, 2);
    }
    assert.equal(bistro.length, 2);
`);

check('工资预报跟随嘉年华住客和事件变化，结算后隐藏', `
    const label = document.getElementById('hand-count');
    player.cash = 1;
    player.hand = [peasant(), peasant(), peasant()];
    player.annexes.push(annex('Brewery'), annex('Distillery'));
    rooms[0].occupant = { role: 'carnie' };
    currentEvent = { id: 'extortion' };
    renderWageForecast();
    assert.match(label.innerText, /预计工资 4F · 现金还差 3F/);
    rooms[0].occupant = null;
    renderWageForecast();
    assert.match(label.innerText, /预计工资 2F · 现金还差 1F/);
    finishMorningWages();
    renderWageForecast();
    assert.equal(label.innerText, '3 张');
`);

check('手里只剩相同农民时无需弹窗，自动支付能留用的人数', `
    player.cash = 1;
    player.hand = [peasant(), peasant()];
    let done = false;
    settleMorningWages(player, () => { done = true; });
    assert.equal(done, true);
    assert.equal(player.hand.length, 1);
    assert.equal(bistro.length, 1);
    assert.equal(player.cash, 0);
`);

check('欠薪时玩家自选留用，农民回酒馆、旅客去离店堆，确认前不推进', `
    const chosen = annex('Kiosk').card;
    player.hand = [peasant(), chosen, annex('Gardens').card];
    player.cash = 1;
    const list = document.getElementById('choice-list');
    list.replaceChildren = () => { list.children = []; };
    list.appendChild = button => {
        button.querySelector = () => ({});
        list.children.push(button);
    };
    const confirmButton = document.getElementById('choice-skip');
    morningStepWages();
    assert.equal(timers.length, 0);
    assert.equal(confirmButton.disabled, true);
    list.children[1].onclick();
    assert.equal(confirmButton.disabled, false);
    list.children[2].onclick();
    assert.equal(confirmButton.disabled, true);
    list.children[2].onclick();
    confirmButton.onclick();
    assert.deepEqual(player.hand, [chosen]);
    assert.equal(bistro.length, 1);
    assert.equal(exitStack.length, 1);
    assert.deepEqual([player.cash, player.checks], [0, 1]);
    assert.equal(timers.shift(), checkGameEndOrNextRound);
`);

check('终局先用现金，剩余支票计算温室，封顶 40F，余客计入颜色奖励', `
    for (const seat of [player, ai]) {
        seat.cash = 17;
        seat.checks = 3;
        seat.corpses = [{ hiddenBySnow: true }];
        seat.annexes.push(annex('Greenhouse'), annex('Park'));
    }
    rooms[0].occupant = annex('Gardens').card;
    ai.annexes.push(annex('Grocery'));
    exitStack = Array.from({length: 6}, () => annex('Kiosk').card);
    triggerGameOver();
    assert.equal(exitStack.length, 7);
    assert.equal(removedStack.length, 2);
    assert.deepEqual([player.cash, player.checks], [20, 3]);
    assert.deepEqual([ai.cash, ai.checks], [40, 3]);
    triggerGameOver();
    assert.equal(player.cash, 20);
`);

check('总分相同看别馆下的尸体数，两项均同则并列第一，无胜败音效', `
    aiUncles.push(makeUncle(1, 'silly'));
    player.annexes[0].buried.push({buriedByUncle: true});
    ai.buriedCount = 5;
    const seats = [player, ...aiUncles];
    assert.deepEqual(finalStandings(seats).map(s => s.rank), [1, 2, 2]);
    showFinalStandings(finalStandings(seats));
    const verdict = document.getElementById('game-verdict');
    assert.match(verdict.innerText, /尸体最多/);
    ai.annexes[0].buried.push({buriedByPlayer: true});
    assert.deepEqual(finalStandings(seats).map(s => s.rank), [1, 1, 3]);
    playSound = confettiRain = () => assert.fail('平局不播放胜败反馈');
    triggerGameOver();
    assert.match(verdict.innerText, /平局/);
    assert.ok(verdict.innerText.includes(ai.name));
    assert.ok(!verdict.innerText.includes(aiUncles[1].name));
`);
