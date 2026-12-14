// node --test tests/ledger.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const { run } = require('./engine.cjs');
const source = fs.readFileSync(require.resolve('../ledger.js'), 'utf8');
const script = new vm.Script(source, { filename: 'ledger.js' });

function storage(value = null) {
    return {
        writes: 0,
        getItem() { return value; },
        setItem(_, next) { this.writes++; value = next; }
    };
}
function fresh(localStorage = storage()) {
    const context = { localStorage };
    script.runInNewContext(context);
    return context.InnLedger;
}
function player(cash = 5, checks = 1, colours = [], size = 2) {
    return {
        cash, checks, hand: Array(size).fill({}),
        annexes: [{ card: { role: 'barn', color: 'barn-neutral' } },
            ...colours.map(color => ({ card: { color } }))]
    };
}
function rows(p, ...others) {
    const totals = [p.cash + 10 * p.checks, ...others];
    return totals.map((total, i) => ({
        isHuman: i === 0, total, rank: 1 + totals.filter(n => n > total).length
    }));
}
const burial = (uncleIdx, specialBurial) => ({ corpse: { specialBurial }, uncleIdx });
const bury = (...burials) => ({ type: 'bury', burials });
const swap = checkDelta => ({ type: 'launder', checkDelta });
const ids = report => Array.from(report.unlocked, a => a.id);

test('六项双难度委托与十五枚成就有唯一编号、双语说明和有效开局设置', () => {
    const { challenges, achievements } = require('../ledger.js');
    assert.equal(challenges.length, 6);
    assert.equal(achievements.length, 15);
    assert.equal(new Set([...challenges, ...achievements].map(x => x.id)).size, 21);
    for (const a of [...challenges, ...achievements]) {
        for (const lang of ['zh', 'en']) {
            assert.ok(a.title[lang]);
            assert.ok((a.desc || a.story)[lang]);
        }
    }
    for (const c of challenges) {
        for (const mode of [c.normal, c.heroic]) {
            assert.ok(mode.goal.zh && mode.goal.en);
            assert.ok(['short', 'long'].includes(mode.gameLength));
            assert.ok(mode.aiDiffs.length >= 1 && mode.aiDiffs.length <= 3);
            assert.ok(mode.aiDiffs.every(d => ['silly', 'scheming', 'murderous', 'mastermind'].includes(d)));
            assert.ok(mode.modules.every(m => ['carnies', 'carnieEvents', 'notables'].includes(m)));
            assert.ok(!mode.modules.includes('carnieEvents') || mode.modules.includes('carnies'));
        }
    }
});

test('开局、重开、观战不累计。普通局结算只算一次，失败重试不会重复掉落成就', () => {
    const store = storage(), l = fresh(store), p = player();
    for (let i = 0; i < 12; i++) {
        l.begin({ challengeId: 'crypt' });
        l.action(bury(burial(0), burial(1)));
        l.update(p);
    }
    l.begin({ spectator: true, challengeId: 'peace' });
    assert.equal(l.status.challenge, null);
    l.action(bury(burial(0)));
    l.fine(2);
    l.finish(p, rows(p, 0));
    assert.equal(store.writes, 0);
    l.begin();
    assert.equal(l.finish(p, [{ isHuman: false }, { isHuman: false }]).finished, false);
    assert.deepEqual(ids(l.finish(p, rows(p, 20))), ['first']);
    assert.deepEqual(ids(l.finish(p, rows(p, 20))), []);
    assert.equal(l.profile.games, 1);
    assert.equal(l.profile.burials, 0);
    assert.equal(store.writes, 1);
    l.begin();
    assert.deepEqual(ids(l.finish(p, rows(p, 20))), []);
    assert.equal(fresh(store).profile.games, 2);
});

test('白桌布按终局财富和新建数量结账，谷仓不算，刺杀后立即失败', () => {
    const l = fresh(), p = player(25, 1, ['red', 'green']);
    l.begin({ challengeId: 'peace', difficulty: 'heroic' });
    assert.match(l.update(p).progress.zh, /新馆 2\/3/);
    assert.equal(l.finish(p, rows(p, 12)).failure.zh, '新馆还差 1');
    l.begin({ challengeId: 'peace' });
    assert.ok(l.update(p).ready);
    assert.match(l.action({ type: 'kill', targets: [{}, {}] }).failure.zh, /刺杀 2/);
    assert.equal(l.finish(p, rows(p, 42)).cleared, false);
    assert.equal(l.profile.stars.peace, undefined);
    l.begin({ challengeId: 'peace' });
    assert.equal(l.finish(player(9), rows(player(9), 20)).failure.zh, '资产还差 1F');
});

test('阁楼铺位记住手牌峰值，出牌、发薪和刷新都不能抹掉违规', () => {
    const l = fresh(), p = player(35, 1, [], 4);
    l.begin({ challengeId: 'crew', difficulty: 'heroic' });
    const report = l.action({ type: 'bribe', targets: [{ role: 'peasant' }, { role: 'peasant' }] }, p);
    assert.match(report.failure.zh, /4 张，上限 3/);
    p.hand.length = 0;
    assert.equal(l.update(p).ready, false);
    assert.equal(l.finish(p, rows(p, 25, 22)).cleared, false);
    assert.equal(l.profile.earned.double, undefined);
    l.begin({ challengeId: 'crew', difficulty: 'heroic' });
    assert.equal(l.update(p).failure, null);
});

test('行会巡礼仅计算实际别馆，英雄禁止重复，普通允许', () => {
    const l = fresh(), p = player(10, 1, ['red', 'green', 'purple', 'green']);
    l.begin({ challengeId: 'guild', difficulty: 'heroic' });
    assert.match(l.action({ type: 'build' }, p).failure.zh, /同色/);
    assert.equal(l.finish(p, rows(p, 20, 25)).cleared, false);
    l.begin({ challengeId: 'guild' });
    assert.equal(l.finish(p, rows(p, 30)).cleared, true);
    assert.equal(l.profile.earned.rainbow, undefined);
    assert.equal(l.profile.earned.builder, undefined);
});

test('借地安眠核对本人的跨馆埋葬、双胞胎和最终掘墓费，零号对手也算', () => {
    const l = fresh(), p = player(20);
    const mission = { challengeId: 'crypt', difficulty: 'heroic' };
    l.begin(mission);
    p.annexes[0].buried = [{}]; // 对手埋到自家
    assert.match(l.update(p).progress.zh, /埋葬 0\/4/);
    l.action(bury(burial(), burial(undefined, 'dwarf')));
    assert.equal(l.action(bury(burial(0, 'twins'))).ready, true);
    assert.match(l.status.progress.zh, /对手别馆 2\/1/);
    assert.match(l.fine(1).failure.zh, /掘墓人/);
    assert.equal(l.finish(p, rows(p, 24, 19)).cleared, false);
    assert.equal(l.profile.burials, 4);
    l.begin({ challengeId: 'crypt' });
    l.action(bury(burial(), burial()));
    assert.match(l.finish(p, rows(p, 24, 19)).failure.zh, /对手别馆还差 1/);
});

test('末班邮车以最后持票量为准，跳过、购买、被罚均不等于主动兑现', () => {
    const l = fresh(), p = player(0, 5);
    const mission = { challengeId: 'bank', difficulty: 'heroic' };
    l.begin(mission);
    l.action(swap(0));
    l.action(swap(2));
    l.fine(1);
    assert.equal(l.update(p).ready, true);
    p.checks--;
    assert.equal(l.update(p).ready, false);
    assert.equal(l.finish(p, rows(p, 24, 19)).failure.zh, '支票还差 1');
    l.begin(mission);
    assert.match(l.action(swap(-1)).failure.zh, /兑现 1/);
    p.checks = 6;
    l.action(swap(3), p);
    assert.equal(l.finish(p, rows(p, 24, 19)).cleared, false);
});

test('分家夜以引擎排名为准，平手、独胜、财富领先不足和错误席位数分别处理', () => {
    const l = fresh(), p = player(25);
    l.begin({ challengeId: 'crown' });
    assert.match(l.update(p, rows(p, 17, 35, 11)).progress.zh, /并列/);
    const tie = l.finish(p, rows(p, 17, 35, 11));
    assert.equal(tie.cleared, false);
    assert.equal(tie.won, false);
    assert.equal(l.profile.wins, 0);
    assert.ok(!l.profile.earned.sweep && !l.profile.earned.solitary);
    l.begin({ challengeId: 'crown' });
    assert.match(l.finish(p, rows(p, 17)).failure.zh, /四人/);
    l.begin({ challengeId: 'crown', difficulty: 'heroic' });
    assert.match(l.finish(p, rows(p, 17, 26, 11)).failure.zh, /还差 1F/);
    assert.equal(l.profile.stars.crown, undefined);
});

test('十二种目标均可独立通关。分档保留最高纪录，通关六项才获得六封旧信', () => {
    const store = storage(), l = fresh(store);
    const four = ['orange', 'green', 'red', 'blue'];
    for (const difficulty of ['heroic', 'normal']) {
        const hero = difficulty === 'heroic';
        for (const [id, p] of [
            ['peace', hero ? player(25, 1, four.slice(0, 3)) : player(10)],
            ['crew', hero ? player(35, 1, [], 3) : player(20, 1, [], 4)],
            ['bank', player(0, hero ? 5 : 3)],
            ['crypt', player(25)],
            ['guild', player(0, 0, hero ? four : four.slice(0, 3))],
            ['crown', player(20)]
        ]) {
            const config = l.begin({ challengeId: id, difficulty }).challenge[difficulty];
            if (id === 'crypt') {
                l.action(bury(burial(0), burial()));
                if (hero) l.action(bury(burial(), burial()));
            }
            const ranking = rows(p, ...config.aiDiffs.map(() => id === 'crown' ? 20 : 60));
            assert.equal(l.update(p, ranking).ready, true, id);
            const result = l.finish(p, ranking);
            assert.equal(result.cleared, true, id);
            assert.equal(ids(result).includes('legend'), hero && id === 'crown');
            assert.equal(l.profile.stars[id][difficulty], ranking[0].total);
        }
    }
    const p = player(0, 3);
    l.begin({ challengeId: 'crew' });
    l.finish(p, rows(p, 14));
    l.begin({ challengeId: 'crew' });
    l.finish(player(15, 4), rows(player(15, 4), 14));
    l.begin({ challengeId: 'crew' });
    l.finish(p, rows(p, 14));
    const saved = fresh(store).profile;
    assert.equal(saved.stars.guild.heroic, 0);
    assert.equal(saved.stars.crew.normal, 55);
    assert.equal(saved.stars.crew.heroic, 45);
    assert.ok(saved.earned.seal && saved.earned.laurels && saved.earned.legend);
});

test('累计成就跨普通局与挑战共用。达标当局解锁，重复结算无效', () => {
    const l = fresh(), p = player(40, 5, ['red', 'green', 'blue', 'purple', 'blue']);
    for (let i = 1; i <= 5; i++) {
        l.begin(i === 1 ? { challengeId: 'bank' } : {});
        l.action({ type: 'bribe', targets: [{ role: 'merchant' }, { role: 'artisan' }] });
        l.action(swap(3));
        l.action(bury(burial(), burial(0), burial(1)));
        const current = ids(l.finish(p, rows(p, 16, 22, 34)));
        assert.equal(current.includes('grave'), i === 4);
        assert.equal(current.includes('fame'), i === 5);
        assert.deepEqual(ids(l.finish(p, rows(p, 16, 22, 34))), []);
    }
    assert.equal(l.profile.games, 5);
    assert.equal(l.profile.burials, 15);
    assert.deepEqual(Object.keys(l.profile.earned).sort(), [
        'first', 'solitary', 'sweep', 'builder', 'rainbow', 'double', 'vault', 'cap',
        'grave', 'truce', 'trade', 'fame', 'seal'
    ].sort());
});

test('拒绝损坏的存档字段，存储读取或写入异常时仍可连续游玩', () => {
    const hostile = fresh(storage(JSON.stringify({
        games: '12', wins: -3, burials: 2.5, earned: { first: '<img>', lore: 1, cap: 1e27 },
        stars: { unknown: { normal: 12 }, bank: { heroic: '13', normal: 15, html: '<img>' } }
    })));
    assert.deepEqual(JSON.parse(JSON.stringify(hostile.profile)),
        { games: 0, wins: 0, burials: 0, earned: {}, stars: { bank: { normal: 15 } } });
    for (const store of [
        storage('{oops'), { getItem() { throw Error('denied'); } },
        { getItem() { return null; }, setItem() { throw Error('full'); } }
    ]) {
        const l = fresh(store), p = player();
        for (let i = 1; i <= 2; i++) {
            l.begin();
            assert.equal(l.finish(p, rows(p, 0)).won, true);
            assert.equal(l.profile.games, i);
        }
        assert.equal(l.persistent, store.writes === 2);
    }
});

test('真实引擎先按安葬数破同分，平局不记独胜，观战不记成绩', () => {
    run(source + `
        playerCount = 4;
        finishObjectSetup = () => {};
        const start = () => startGame({challengeId: 'crown'});
        start();
        showFinalStandings(finalStandings([player, ...aiUncles]));
        assert.equal(InnLedger.profile.wins, 0);
        start();
        player.annexes[0].buried.push({});
        showFinalStandings(finalStandings([player, ...aiUncles]));
        assert.equal(InnLedger.profile.wins, 1);
        assert.equal(InnLedger.profile.stars.crown.normal, 15);
        spectatorMode = true;
        start();
        showFinalStandings(finalStandings([player, ...aiUncles]));
        assert.equal(InnLedger.profile.games, 2);
    `);
});

test('真实结算回调区分取消和确认，识别跨馆双胞胎、掘墓人及兑现支票', () => {
    run(source + `
        finishObjectSetup = advanceTurn = () => {};
        startGame({challengeId: 'crypt', difficulty: 'heroic'});
        const twin = {...CARNIE_TRAVELERS.find(c => c.specialBurial === 'twins'), id: 'twins'};
        ai.annexes.push({card: BASE_TRAVELERS.find(c => c.rank === 2), buried: []});
        player.corpses = [twin];
        pendingAction = {type: 'bury', targets: [twin], selectedHelpers: player.hand.slice(),
            burials: [{corpse: twin, uncleIdx: 0, annexIndex: 1}]};
        commitPlayerAction();
        assert.equal(annexBuriedCount(player), 0);
        assert.equal(annexBuriedCount(ai), 2);
        assert.match(InnLedger.status.progress.zh, /对手别馆 2\\/1/);
        ai.corpses = [{}];
        payGravedigger(ai, ai.corpses);
        assert.equal(InnLedger.status.failure, null);
        player.corpses = [{}];
        triggerGameOver();
        assert.match(InnLedger.status.failure.zh, /掘墓人/);
        startGame({challengeId: 'bank', difficulty: 'heroic'});
        initiateLaunder();
        adjustLaunder('sell-check');
        resetPendingAction();
        assert.equal(InnLedger.status.failure, null);
        initiateLaunder();
        adjustLaunder('sell-check');
        confirmLaunder();
        assert.match(InnLedger.status.failure.zh, /兑现 1/);
    `);
});
