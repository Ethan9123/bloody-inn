// 对局手札只观察玩家已确认的行动和结算榜。它不改动手牌、牌堆、座次或得分。
(function (root) {
    'use strict';

    const text = (zh, en) => ({ zh, en });
    const stage = (goal, aiDiffs, rules, modules = [], gameLength = 'short') =>
        ({ goal, aiDiffs, gameLength, modules, ...rules });
    const challenges = [
        {
            id: 'peace', title: text('白桌布', 'White Linen'),
            story: text('明早有场婚宴。新娘只提了一个要求，桌布上别留污点。',
                'A wedding party arrives tomorrow. The bride asks for spotless linen.'),
            normal: stage(text('不刺杀，结算总资产至少 20F。', 'End with at least 20F in wealth and no kills.'),
                ['silly'], { wealth: 20, builds: 0 }),
            heroic: stage(text('不刺杀，新建至少 3 座别馆，结算总资产至少 35F。',
                'Build 3 or more annexes and end with at least 35F in wealth. No kills.'),
                ['scheming'], { wealth: 35, builds: 3 }, [], 'long')
        },
        {
            id: 'crew', title: text('阁楼铺位', 'The Last Bunk'),
            story: text('掌柜把宿舍租了出去。帮工们只好挤进阁楼。',
                'The staff quarters have been rented out. Your crew must squeeze into the attic.'),
            normal: stage(text('手牌始终不超过 4 张，结算总资产至少 30F。',
                'Never hold more than 4 cards. End with at least 30F in wealth.'),
                ['murderous'], { handLimit: 4, wealth: 30 }),
            heroic: stage(text('手牌始终不超过 3 张，结算总资产至少 45F。',
                'Never hold more than 3 cards. End with at least 45F in wealth.'),
                ['scheming', 'murderous'], { handLimit: 3, wealth: 45 }, [], 'long')
        },
        {
            id: 'guild', title: text('行会巡礼', 'Guild Colours'),
            story: text('行会要来挑选巡游的旗手。多挂几种颜色的招牌，好让他们看见。',
                'The guilds will pick their standard-bearers today. Hang out your brightest signs.'),
            normal: stage(text('建成至少 3 种颜色的别馆，谷仓不计。',
                'Build annexes in at least 3 colours. The barn has no colour.'),
                ['scheming'], { colours: 3 }, ['carnies']),
            heroic: stage(text('建成至少 4 种颜色的别馆，全程不许重色。谷仓不计。',
                'Build in at least 4 colours. Never repeat a colour. The barn has no colour.'),
                ['scheming', 'mastermind'], { colours: 4, unique: true }, ['carnies'], 'long')
        },
        {
            id: 'crypt', title: text('借地安眠', 'Borrowed Ground'),
            story: text('隔壁掌柜留了把侧门钥匙。他知道你会来，也知道自己该分多少。',
                'The innkeeper next door slipped you a key. He knows what his share will be.'),
            normal: stage(text('亲手埋葬至少 2 具，其中至少 1 具埋在对手的别馆。',
                'Bury at least 2 bodies yourself, including 1 or more in a rival’s annex.'),
                ['silly', 'scheming'], { bodies: 2 }, ['carnies']),
            heroic: stage(text('亲手埋葬至少 4 具，至少 1 具埋在对手别馆。不能让掘墓人收走尸体。',
                'Bury at least 4 bodies yourself, including 1 or more in a rival’s annex. Lose none to the gravedigger.'),
                ['murderous', 'mastermind'], { bodies: 4, clean: true }, ['carnies'], 'long')
        },
        {
            id: 'bank', title: text('末班邮车', 'The Last Post'),
            story: text('债主不收硬币。邮车一到，那封装支票的信就得封口。',
                'Your creditor refuses coins. Seal the envelope before the mail coach arrives.'),
            normal: stage(text('结算时持有至少 3 张支票。', 'Finish with at least 3 cheques.'),
                ['scheming'], { cheques: 3 }, ['notables']),
            heroic: stage(text('结算时持有至少 5 张支票，全程不可主动兑现支票。',
                'Finish with at least 5 cheques. Never exchange a cheque for cash.'),
                ['mastermind', 'scheming'], { cheques: 5, locked: true }, ['notables'], 'long')
        },
        {
            id: 'crown', title: text('分家夜', 'The Inheritance'),
            story: text('家族围坐在账桌旁。天一亮，这串钥匙只能交给一个人。',
                'The family gathers around the ledger. At dawn, only one of you will keep the keys.'),
            normal: stage(text('四人局独得第一，平分时按别馆下的尸体数决胜。并列不算。',
                'Win outright at a table of four. The burial tiebreak counts. Shared wins do not.'),
                ['silly', 'scheming', 'murderous'], { lead: 0 }),
            heroic: stage(text('四人局独得第一，结算总资产领先第二名至少 10F。',
                'Win outright at a table of four, at least 10F ahead of the runner-up.'),
                ['mastermind', 'murderous', 'scheming'], { lead: 10 }, ['carnies', 'carnieEvents', 'notables'], 'long')
        }
    ];

    // 只在终局核对。跨局进度只累计玩家本人完成的对局。
    const achievements = [
        ['first', '第一笔账', 'First Entry', '亲自完成一局。', 'Finish a game.', () => true],
        ['solitary', '钥匙归我', 'Keeper of the Keys', '独得第一。', 'Win outright.', s => s.won],
        ['sweep', '三位见证人', 'Three Witnesses', '在四人局独得第一。', 'Win outright against three opponents.', s => s.won && s.seats === 4],
        ['builder', '再添一翼', 'Room to Grow', '一局新建至少 5 座别馆。', 'Build 5 annexes in one game.', s => s.builds >= 5],
        ['rainbow', '满街招牌', 'A Splash of Colour', '一局建成 4 种颜色的别馆。', 'Build in 4 colours in one game.', s => s.colours >= 4],
        ['double', '两张请柬', 'Two Invitations', '一次拉拢至少 2 名非农民旅客。', 'Bribe at least 2 guests at once, excluding peasants.', s => s.double],
        ['vault', '锁好抽屉', 'Under Lock and Key', '结算时持有至少 5 张支票。', 'Finish with 5 or more cheques.', s => s.cheques >= 5],
        ['cap', '满满当当', 'To the Brim', '结算时现金达到上限 40F。', 'Finish at the cash limit of 40F.', s => s.cash === 40],
        ['grave', '第十二铲', 'A Dozen Graves', '累计亲手埋葬 12 具尸体。', 'Bury 12 bodies across games.', (_, p) => p.burials >= 12],
        ['truce', '清白生意', 'Honest Living', '不执行刺杀行动，结算总资产至少 30F。', 'Finish with at least 30F without taking a Kill action.', s => !s.kills && s.wealth >= 30],
        ['trade', '大额存单', 'One Large Deposit', '一次用现金买入至少 3 张支票。', 'Buy at least 3 cheques in a single exchange.', s => s.deposit >= 3],
        ['fame', '镇上名人', 'Talk of the Town', '累计独胜 5 局。', 'Win 5 games outright.', (_, p) => p.wins >= 5],
        ['seal', '初落火漆', 'First Seal', '首次通过一项挑战。', 'Clear a challenge.', s => s.cleared],
        ['laurels', '金印', 'Seal of Gold', '通过任意英雄挑战。', 'Clear a heroic challenge.', s => s.cleared && s.difficulty === 'heroic'],
        ['legend', '六封旧信', 'Six Old Letters', '六项挑战各通过一次，难度不限。', 'Clear all 6 challenges on either difficulty.',
            (_, p) => challenges.every(c => p.stars[c.id])]
    ].map(([id, zh, en, descZh, descEn, test]) => ({ id, title: text(zh, en), desc: text(descZh, descEn), test }));

    const key = 'inn-ledger.progress.v1';
    const count = n => Number.isSafeInteger(n) && n >= 0 ? n : 0;
    function readProfile(raw) {
        const p = {
            games: count(raw?.games), wins: Math.min(count(raw?.wins), count(raw?.games)),
            burials: count(raw?.burials), earned: {}, stars: {}
        };
        for (const { id } of achievements) {
            const when = count(raw?.earned?.[id]);
            if (when && when <= 8640000000000000) p.earned[id] = when;
        }
        for (const { id } of challenges) {
            for (const level of ['normal', 'heroic']) {
                const best = raw?.stars?.[id]?.[level];
                if (Number.isSafeInteger(best) && best >= 0) (p.stars[id] ??= {})[level] = best;
            }
        }
        return p;
    }

    let profile = readProfile();
    // 只留下尚未写入的结算，恢复后从最新存档重放，避免重复累计其他标签页的对局。
    const pending = [];
    let lastRead;
    let persistent = load();
    function load(event) {
        try {
            if (event && event.storageArea !== root.localStorage) return false;
            lastRead = root.localStorage.getItem(key);
        } catch {
            return false;
        }
        try {
            // 另一页可能已清空存档，但 storage 通知尚未送达。
            profile = readProfile(JSON.parse(lastRead));
            for (const { result, when } of pending) record(result, when);
        } catch {
            // 坏档留在原处，直到有下一次有效结算。
        }
        return true;
    }

    function save() {
        try {
            root.localStorage.setItem(key, JSON.stringify(profile));
        } catch {
            return false;
        }
        try {
            // 仍是写前的旧值说明写入被忽略。另一页可能已在本次成绩上追加新记录。
            const current = root.localStorage.getItem(key);
            if (current === null || current === lastRead) return false;
        } catch {
            // setItem 已返回成功，单独的回读异常不能让同一局再累计一次。
        }
        pending.length = 0;
        return true;
    }

    root.addEventListener?.('pagehide', () => {
        if (pending.length && load()) persistent = save();
    });
    root.addEventListener?.('storage', event => {
        if ((event.key === key || event.key === null) && load(event)) {
            persistent = !pending.length;
            root.InnBook?.refresh?.();
        }
    });

    let game = null;
    function report(unlocked = []) {
        const s = game;
        return {
            challenge: s?.challenge ?? null, difficulty: s?.difficulty ?? 'normal',
            progress: s?.progress ?? text('', ''), failure: s?.failure ?? null,
            finished: !!s?.finished, ready: !!s?.ready, cleared: !!s?.cleared, won: !!s?.won, unlocked
        };
    }

    function begin({ challengeId, difficulty, spectator } = {}) {
        if (spectator) {
            game = null;
            return report();
        }
        game = {
            challenge: challenges.find(c => c.id === challengeId),
            difficulty: difficulty === 'heroic' ? 'heroic' : 'normal',
            kills: 0, bodies: 0, away: 0, fines: 0, deposit: 0, redeemed: 0,
            handPeak: 2, cash: 5, cheques: 1, wealth: 15, builds: 0, colours: 0
        };
        return update();
    }

    function action(move, player) {
        const s = game;
        if (!s || s.finished) return report();
        const targets = move.targets || [];
        if (move.type === 'kill') s.kills += targets.length || 1;
        if (move.type === 'bribe' && targets.filter(t => t.role !== 'peasant').length >= 2) s.double = true;
        if (move.type === 'launder') {
            const delta = move.checkDelta || 0;
            if (delta < 0) s.redeemed -= delta;
            s.deposit = Math.max(s.deposit, delta);
        }
        if (move.type === 'bury') {
            // 看亲手执行的安葬，不能把别人埋进自家别馆的也算上。
            for (const { corpse, uncleIdx } of move.burials || []) {
                const n = corpse.specialBurial === 'twins' ? 2 : 1;
                s.bodies += n;
                if (uncleIdx !== undefined) s.away += n;
            }
        }
        return update(player);
    }

    function fine(exposed = 1) {
        if (game && !game.finished) game.fines += count(exposed);
        return update();
    }

    // 即时失败只来自不可逆的违规。资产、持票量和领先幅度允许反复起落。
    function evaluate(s, final) {
        const rule = s.challenge[s.difficulty];
        const parts = [];
        let missing;
        const track = (value, target, zh, en, unit = '') => {
            parts.push(text(zh + ' ' + value + '/' + target + unit, en + ' ' + value + '/' + target + unit));
            const gap = target - value;
            if (gap > 0) missing ??= text(zh + '还差 ' + gap + unit, en + ' short by ' + gap + unit);
        };
        const fail = (zh, en) => { s.failure ??= text(zh, en); };
        if (rule.wealth) track(s.wealth, rule.wealth, '资产', 'Wealth', 'F');
        switch (s.challenge.id) {
        case 'peace':
            if (rule.builds) track(s.builds, rule.builds, '新馆', 'Built');
            parts.push(text('刺杀 ' + s.kills, 'Kills ' + s.kills));
            if (s.kills) fail('已经刺杀 ' + s.kills + ' 人', 'Kills committed · ' + s.kills);
            break;
        case 'crew':
            parts.push(text('最多手牌 ' + s.handPeak + '/' + rule.handLimit, 'Peak hand ' + s.handPeak + '/' + rule.handLimit));
            if (s.handPeak > rule.handLimit) fail('手牌达到 ' + s.handPeak + ' 张，上限 ' + rule.handLimit,
                'Held ' + s.handPeak + ' cards, limit ' + rule.handLimit);
            break;
        case 'guild':
            track(s.colours, rule.colours, '别馆颜色', 'Colours');
            if (rule.unique) {
                parts.push(text('重色 ' + (s.builds - s.colours), 'Repeats ' + (s.builds - s.colours)));
                if (s.builds > s.colours) fail('建了第 2 座同色别馆', 'Built a second annex of the same colour');
            }
            break;
        case 'crypt':
            track(s.bodies, rule.bodies, '埋葬', 'Buried');
            track(s.away, 1, '对手别馆', 'Away');
            if (rule.clean) {
                parts.push(text('收走 ' + s.fines, 'Lost ' + s.fines));
                if (s.fines) fail('掘墓人收走了 ' + s.fines + ' 具尸体', 'Bodies lost to the gravedigger · ' + s.fines);
            }
            break;
        case 'bank':
            track(s.cheques, rule.cheques, '支票', 'Cheques');
            if (rule.locked) {
                parts.push(text('兑现 ' + s.redeemed, 'Cashed ' + s.redeemed));
                if (s.redeemed) fail('已主动兑现 ' + s.redeemed + ' 张支票', 'Cheques cashed · ' + s.redeemed);
            }
            break;
        case 'crown':
            if (!s.rank) {
                parts.push(text('资产 ' + s.wealth + 'F', 'Wealth ' + s.wealth + 'F'));
                missing = text('缺少排名', 'No standings');
                break;
            }
            parts.push(s.tied ? text('并列第一', 'Joint first') : text('第 ' + s.rank + ' 名', 'Rank ' + s.rank));
            const gap = (s.lead > 0 ? '+' : '') + s.lead + (rule.lead ? '/' + rule.lead : '') + 'F';
            parts.push(text('与最强对手 ' + gap, 'Margin ' + gap));
            if (s.seats !== 4) missing = text('未完成四人局', 'A four-player table is required');
            else if (s.tied) missing = text('并列第一，未独胜', 'Shared first place');
            else if (!s.won && !s.lead) missing = text('财富相同，别馆下的尸体更少', 'Lost the burial tiebreak');
            else if (!s.won) missing = text('落后榜首 ' + (-s.lead) + 'F', 'Behind first place by ' + (-s.lead) + 'F');
            else if (s.lead < rule.lead) missing = text('领先优势还差 ' + (rule.lead - s.lead) + 'F',
                'Winning margin short by ' + (rule.lead - s.lead) + 'F');
            break;
        }
        const line = lang => parts.map(p => p[lang]).join(' · ');
        s.progress = text(line('zh'), line('en'));
        s.ready = !s.failure && !missing;
        if (final && missing) s.failure ??= missing;
    }

    function observe(s, player, rows) {
        if (player) {
            s.handPeak = Math.max(s.handPeak, player.hand.length);
            s.cash = player.cash;
            s.cheques = player.checks;
            s.wealth = s.cash + 10 * s.cheques;
            const annexes = player.annexes.filter(a => a.card.role !== 'barn');
            s.builds = annexes.length;
            s.colours = new Set(annexes.map(a => a.card.color)).size;
        }
        const human = rows?.find(row => row.isHuman);
        if (human) {
            s.rank = human.rank;
            s.seats = rows.length;
            s.tied = s.rank === 1 && rows.some(r => !r.isHuman && r.rank === 1);
            s.won = s.rank === 1 && !s.tied;
            s.lead = human.total - Math.max(...rows.filter(r => !r.isHuman).map(r => r.total));
        }
    }

    function update(player, rows) {
        if (game && !game.finished && game.challenge) {
            observe(game, player, rows);
            evaluate(game, false);
        }
        return report();
    }

    function finish(player, rows) {
        const s = game;
        if (!s || s.finished || !rows?.some(row => row.isHuman) || rows.length < 2) return report();
        observe(s, player, rows);
        if (s.challenge) {
            evaluate(s, true);
            s.cleared = s.ready;
        }
        s.finished = true;
        const readable = load();
        const when = Date.now();
        const unlocked = record(s, when);
        pending.push({ result: s, when });
        // 无法读取原存档时决不能用本页记录覆盖它。
        persistent = readable && save();
        return report(unlocked);
    }

    function record(s, when) {
        profile.games++;
        if (s.won) profile.wins++;
        profile.burials += s.bodies;
        if (s.cleared) {
            const best = profile.stars[s.challenge.id] ??= {};
            best[s.difficulty] = Math.max(best[s.difficulty] ?? 0, s.wealth);
        }
        const unlocked = achievements.filter(a => !profile.earned[a.id] && a.test(s, profile));
        for (const a of unlocked) profile.earned[a.id] = when;
        return unlocked;
    }

    const ledger = {
        challenges, achievements, begin, action, fine, update, finish,
        get profile() { return profile; },
        get persistent() { return persistent; },
        get status() { return report(); }
    };
    if (typeof module === 'object' && module.exports) module.exports = ledger;
    else root.InnLedger = ledger;
})(globalThis);
