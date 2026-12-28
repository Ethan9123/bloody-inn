// ==========================================
// 核心卡牌数据池定义 (共70张旅客，每派系14张 + 8张农民)
// ==========================================
const BASE_TRAVELERS = [
    // --- 红色：手工业者 (Artisans) - 建造特长 (共14张) ---
    { name: "菜农 (Cultivator)", role: "artisan", color: "artisan-red", rank: 0, loot: 8, annexName: "菜园 (Vegetable Garden)", annexDesc: "建造时，你面前每有一个红色别馆(包含本别馆)便获得 1F。", aptitude: "build" },
    { name: "菜农 (Cultivator)", role: "artisan", color: "artisan-red", rank: 0, loot: 8, annexName: "菜园 (Vegetable Garden)", annexDesc: "建造时，你面前每有一个红色别馆(包含本别馆)便获得 1F。", aptitude: "build" },
    { name: "菜农 (Cultivator)", role: "artisan", color: "artisan-red", rank: 0, loot: 8, annexName: "菜园 (Vegetable Garden)", annexDesc: "建造时，你面前每有一个红色别馆(包含本别馆)便获得 1F。", aptitude: "build" },
    { name: "菜农 (Cultivator)", role: "artisan", color: "artisan-red", rank: 0, loot: 8, annexName: "菜园 (Vegetable Garden)", annexDesc: "建造时，你面前每有一个红色别馆(包含本别馆)便获得 1F。", aptitude: "build" },
    
    { name: "修车工 (Mechanic)", role: "artisan", color: "artisan-red", rank: 1, loot: 12, annexName: "车间 (Workshop)", annexDesc: "被动：此后执行“建造别馆”行动时，少支付一张帮工牌。", aptitude: "build" },
    { name: "修车工 (Mechanic)", role: "artisan", color: "artisan-red", rank: 1, loot: 12, annexName: "车间 (Workshop)", annexDesc: "被动：此后执行“建造别馆”行动时，少支付一张帮工牌。", aptitude: "build" },
    { name: "修车工 (Mechanic)", role: "artisan", color: "artisan-red", rank: 1, loot: 12, annexName: "车间 (Workshop)", annexDesc: "被动：此后执行“建造别馆”行动时，少支付一张帮工牌。", aptitude: "build" },
    { name: "修车工 (Mechanic)", role: "artisan", color: "artisan-red", rank: 1, loot: 12, annexName: "车间 (Workshop)", annexDesc: "被动：此后执行“建造别馆”行动时，少支付一张帮工牌。", aptitude: "build" },
    
    { name: "酿酒师 (Distiller)", role: "artisan", color: "artisan-red", rank: 2, loot: 18, annexName: "酒厂 (Distillery)", annexDesc: "被动：每轮清晨阶段支付帮工工资时，免除其中一名帮工的 1F 工资。", aptitude: "build" },
    { name: "酿酒师 (Distiller)", role: "artisan", color: "artisan-red", rank: 2, loot: 18, annexName: "酒厂 (Distillery)", annexDesc: "被动：每轮清晨阶段支付帮工工资时，免除其中一名帮工的 1F 工资。", aptitude: "build" },
    { name: "酿酒师 (Distiller)", role: "artisan", color: "artisan-red", rank: 2, loot: 18, annexName: "酒厂 (Distillery)", annexDesc: "被动：每轮清晨阶段支付帮工工资时，免除其中一名帮工的 1F 工资。", aptitude: "build" },
    
    { name: "花匠 (Gardener)", role: "artisan", color: "artisan-red", rank: 3, loot: 26, annexName: "花园 (Gardens)", annexDesc: "被动：每轮清晨阶段的“房客离店”步骤中，你额外获得 2F 租金。", aptitude: "build" },
    { name: "绿化师 (Landscaper)", role: "artisan", color: "artisan-red", rank: 3, loot: 26, annexName: "公园 (Park)", annexDesc: "建造时立刻获得 4F。游戏结束时，离店堆中每有一张红色卡牌，你获得 4F。", aptitude: "build" },
    { name: "屠夫 (Butcher)", role: "artisan", color: "artisan-red", rank: 3, loot: 26, annexName: "肉铺 (Butchers Shop)", annexDesc: "被动：你在一回合“刺杀”行动中可以刺杀任意数量的旅客(须支付所有刺杀费用)。", aptitude: "build" },

    // --- 蓝色：商贾商贩 (Merchants) - 拉拢特长 (共14张) ---
    { name: "报童 (Newsboy)", role: "merchant", color: "merchant-blue", rank: 0, loot: 8, annexName: "报摊 (Kiosk)", annexDesc: "建造时，你面前每有一个蓝色别馆(包含本别馆)便获得 1F。", aptitude: "bribe" },
    { name: "报童 (Newsboy)", role: "merchant", color: "merchant-blue", rank: 0, loot: 8, annexName: "报摊 (Kiosk)", annexDesc: "建造时，你面前每有一个蓝色别馆(包含本别馆)便获得 1F。", aptitude: "bribe" },
    { name: "报童 (Newsboy)", role: "merchant", color: "merchant-blue", rank: 0, loot: 8, annexName: "报摊 (Kiosk)", annexDesc: "建造时，你面前每有一个蓝色别馆(包含本别馆)便获得 1F。", aptitude: "bribe" },
    { name: "报童 (Newsboy)", role: "merchant", color: "merchant-blue", rank: 0, loot: 8, annexName: "报摊 (Kiosk)", annexDesc: "建造时，你面前每有一个蓝色别馆(包含本别馆)便获得 1F。", aptitude: "bribe" },
    
    { name: "销售代表 (Representative)", role: "merchant", color: "merchant-blue", rank: 1, loot: 12, annexName: "会客厅 (Parlour)", annexDesc: "被动：此后执行“拉拢帮凶”行动时，少支付一张帮工牌。", aptitude: "bribe" },
    { name: "销售代表 (Representative)", role: "merchant", color: "merchant-blue", rank: 1, loot: 12, annexName: "会客厅 (Parlour)", annexDesc: "被动：此后执行“拉拢帮凶”行动时，少支付一张帮工牌。", aptitude: "bribe" },
    { name: "销售代表 (Representative)", role: "merchant", color: "merchant-blue", rank: 1, loot: 12, annexName: "会客厅 (Parlour)", annexDesc: "被动：此后执行“拉拢帮凶”行动时，少支付一张帮工牌。", aptitude: "bribe" },
    { name: "销售代表 (Representative)", role: "merchant", color: "merchant-blue", rank: 1, loot: 12, annexName: "会客厅 (Parlour)", annexDesc: "被动：此后执行“拉拢帮凶”行动时，少支付一张帮工牌。", aptitude: "bribe" },
    
    { name: "礼宾员 (Concierge)", role: "merchant", color: "merchant-blue", rank: 2, loot: 18, annexName: "客房服务 (Room Service)", annexDesc: "建造时：立刻选择任意客房布置服务。每次该客房有旅客入住时，你获得等同于该旅客等级的F。", aptitude: "bribe" },
    { name: "礼宾员 (Concierge)", role: "merchant", color: "merchant-blue", rank: 2, loot: 18, annexName: "客房服务 (Room Service)", annexDesc: "建造时：立刻选择任意客房布置服务。每次该客房有旅客入住时，你获得等同于该旅客等级的F。", aptitude: "bribe" },
    { name: "礼宾员 (Concierge)", role: "merchant", color: "merchant-blue", rank: 2, loot: 18, annexName: "客房服务 (Room Service)", annexDesc: "建造时：立刻选择任意客房布置服务。每次该客房有旅客入住时，你获得等同于该旅客等级的F。", aptitude: "bribe" },
    
    { name: "杂货商 (Grocer)", role: "merchant", color: "merchant-blue", rank: 3, loot: 26, annexName: "杂货铺 (Grocery)", annexDesc: "建造时获得 4F。游戏结束时，离店堆中每有一张蓝色卡牌，你获得 4F。", aptitude: "bribe" },
    { name: "店主 (Shopkeeper)", role: "merchant", color: "merchant-blue", rank: 3, loot: 26, annexName: "商铺 (Store)", annexDesc: "被动：你在一回合“拉拢”行动中可以拉拢任意数量的旅客（不适用于农民，须支付费用）。", aptitude: "bribe" },
    { name: "酿酒人 (Brewer)", role: "merchant", color: "merchant-blue", rank: 3, loot: 26, annexName: "啤酒厂 (Brewery)", annexDesc: "被动：你在一回合“拉拢”行动中可以同时收买最多 4 个酒馆农民（农民本身不需花卡）。", aptitude: "bribe" },

    // --- 紫色：神职人员 (Religious) - 埋尸特长 (共14张) ---
    { name: "新修士 (Novice)", role: "religious", color: "religious-purple", rank: 0, loot: 8, annexName: "祭坛 (Altar)", annexDesc: "建造时，你面前每有一个紫色别馆(包含本别馆)便获得 1F。", aptitude: "bury" },
    { name: "新修士 (Novice)", role: "religious", color: "religious-purple", rank: 0, loot: 8, annexName: "祭坛 (Altar)", annexDesc: "建造时，你面前每有一个紫色别馆(包含本别馆)便获得 1F。", aptitude: "bury" },
    { name: "新修士 (Novice)", role: "religious", color: "religious-purple", rank: 0, loot: 8, annexName: "祭坛 (Altar)", annexDesc: "建造时，你面前每有一个紫色别馆(包含本别馆)便获得 1F。", aptitude: "bury" },
    { name: "新修士 (Novice)", role: "religious", color: "religious-purple", rank: 0, loot: 8, annexName: "祭坛 (Altar)", annexDesc: "建造时，你面前每有一个紫色别馆(包含本别馆)便获得 1F。", aptitude: "bury" },
    
    { name: "修道士 (Monk)", role: "religious", color: "religious-purple", rank: 1, loot: 12, annexName: "厢房 (Room)", annexDesc: "建造时：立刻将版图上的一颗中立白色钥匙替换为你自己颜色的钥匙（你永久多一间客房）。", aptitude: "bury" },
    { name: "修道士 (Monk)", role: "religious", color: "religious-purple", rank: 1, loot: 12, annexName: "厢房 (Room)", annexDesc: "建造时：立刻将版图上的一颗中立白色钥匙替换为你自己颜色的钥匙（你永久多一间客房）。", aptitude: "bury" },
    { name: "修道士 (Monk)", role: "religious", color: "religious-purple", rank: 1, loot: 12, annexName: "厢房 (Room)", annexDesc: "建造时：立刻将版图上的一颗中立白色钥匙替换为你自己颜色的钥匙（你永久多一间客房）。", aptitude: "bury" },
    { name: "修道士 (Monk)", role: "religious", color: "religious-purple", rank: 1, loot: 12, annexName: "厢房 (Room)", annexDesc: "建造时：立刻将版图上的一颗中立白色钥匙替换为你自己颜色的钥匙（你永久多一间客房）。", aptitude: "bury" },
    
    { name: "修道院院长 (Abbott)", role: "religious", color: "religious-purple", rank: 2, loot: 18, annexName: "酒窖 (Cellar)", annexDesc: "被动：此后执行“埋葬尸体”行动时，少支付一张帮工牌。", aptitude: "bury" },
    { name: "修道院院长 (Abbott)", role: "religious", color: "religious-purple", rank: 2, loot: 18, annexName: "酒窖 (Cellar)", annexDesc: "被动：此后执行“埋葬尸体”行动时，少支付一张帮工牌。", aptitude: "bury" },
    { name: "修道院院长 (Abbott)", role: "religious", color: "religious-purple", rank: 2, loot: 18, annexName: "酒窖 (Cellar)", annexDesc: "被动：此后执行“埋葬尸体”行动时，少支付一张帮工牌。", aptitude: "bury" },
    
    { name: "神父 (Priest)", role: "religious", color: "religious-purple", rank: 3, loot: 26, annexName: "小教堂 (Chapel)", annexDesc: "被动：此后执行“埋尸”时，打出的非铲子特长帮工不需要丢入弃牌堆，可以直接返回手牌。", aptitude: "bury" },
    { name: "大主教 (Archbishop)", role: "religious", color: "religious-purple", rank: 3, loot: 26, annexName: "地下墓室 (Crypt)", annexDesc: "被动：你在一回合“埋尸”行动中可以埋葬任意数量的尸体（必须支付对应费用）。", aptitude: "bury" },
    { name: "主教 (Bishop)", role: "religious", color: "religious-purple", rank: 3, loot: 26, annexName: "主教区 (Bishopric)", annexDesc: "建造时获得 4F。游戏结束时，离店堆中每有一张紫色卡牌，你获得 4F。", aptitude: "bury" },

    // --- 绿色：贵族达官 (Nobles) - 无特长但油水最多 (共14张) ---
    { name: "男爵 (Baron)", role: "noble", color: "noble-green", rank: 0, loot: 8, annexName: "豪华吊灯 (Grand Chandelier)", annexDesc: "建造时：立刻获得 4F 现金奖励。", aptitude: "none" },
    { name: "男爵 (Baron)", role: "noble", color: "noble-green", rank: 0, loot: 8, annexName: "豪华吊灯 (Grand Chandelier)", annexDesc: "建造时：立刻获得 4F 现金奖励。", aptitude: "none" },
    { name: "男爵 (Baron)", role: "noble", color: "noble-green", rank: 0, loot: 8, annexName: "豪华吊灯 (Grand Chandelier)", annexDesc: "建造时：立刻获得 4F 现金奖励。", aptitude: "none" },
    { name: "男爵 (Baron)", role: "noble", color: "noble-green", rank: 0, loot: 8, annexName: "豪华吊灯 (Grand Chandelier)", annexDesc: "建造时：立刻获得 4F 现金奖励。", aptitude: "none" },
    
    { name: "子爵 (Viscount)", role: "noble", color: "noble-green", rank: 1, loot: 12, annexName: "特大号床 (King Size Bed)", annexDesc: "建造时：立刻获得 6F 现金奖励。", aptitude: "none" },
    { name: "子爵 (Viscount)", role: "noble", color: "noble-green", rank: 1, loot: 12, annexName: "特大号床 (King Size Bed)", annexDesc: "建造时：立刻获得 6F 现金奖励。", aptitude: "none" },
    { name: "子爵 (Viscount)", role: "noble", color: "noble-green", rank: 1, loot: 12, annexName: "特大号床 (King Size Bed)", annexDesc: "建造时：立刻获得 6F 现金奖励。", aptitude: "none" },
    { name: "子爵 (Viscount)", role: "noble", color: "noble-green", rank: 1, loot: 12, annexName: "特大号床 (King Size Bed)", annexDesc: "建造时：立刻获得 6F 现金奖励。", aptitude: "none" },
    
    { name: "伯爵 (Count)", role: "noble", color: "noble-green", rank: 2, loot: 18, annexName: "豪华餐厅 (Dining Room)", annexDesc: "建造时：立刻获得 9F 现金奖励。", aptitude: "none" },
    { name: "伯爵 (Count)", role: "noble", color: "noble-green", rank: 2, loot: 18, annexName: "豪华餐厅 (Dining Room)", annexDesc: "建造时：立刻获得 9F 现金奖励。", aptitude: "none" },
    { name: "伯爵 (Count)", role: "noble", color: "noble-green", rank: 2, loot: 18, annexName: "豪华餐厅 (Dining Room)", annexDesc: "建造时：立刻获得 9F 现金奖励。", aptitude: "none" },
    
    { name: "公爵 (Duke)", role: "noble", color: "noble-green", rank: 3, loot: 26, annexName: "马厩 (Stables)", annexDesc: "建造时获得 4F。游戏结束时，离店堆中每有一张绿色卡牌，你获得 4F。", aptitude: "none" },
    { name: "王子 (Prince)", role: "noble", color: "noble-green", rank: 3, loot: 26, annexName: "温室 (Greenhouse)", annexDesc: "被动：游戏结束结算时，你所拥有的每张支票为你提供额外 3F 收益。", aptitude: "none" },
    { name: "侯爵 (Marquis)", role: "noble", color: "noble-green", rank: 3, loot: 26, annexName: "凉亭 (Pavilion)", annexDesc: "建造时：立刻获得 18F 现金奖励。", aptitude: "none" },

    // --- 灰色：治安警察 (Police) - 刺杀特长 (共14张) ---
    { name: "协警 (Peacekeeper)", role: "police", color: "police-grey", rank: 0, loot: 8, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "协警 (Peacekeeper)", role: "police", color: "police-grey", rank: 0, loot: 8, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "协警 (Peacekeeper)", role: "police", color: "police-grey", rank: 0, loot: 8, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "协警 (Peacekeeper)", role: "police", color: "police-grey", rank: 0, loot: 8, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    
    { name: "警佐 (Brigadier Chief)", role: "police", color: "police-grey", rank: 1, loot: 12, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "警佐 (Brigadier Chief)", role: "police", color: "police-grey", rank: 1, loot: 12, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "警佐 (Brigadier Chief)", role: "police", color: "police-grey", rank: 1, loot: 12, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "警佐 (Brigadier Chief)", role: "police", color: "police-grey", rank: 1, loot: 12, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    
    { name: "警长 (Police Chief)", role: "police", color: "police-grey", rank: 2, loot: 18, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "警长 (Police Chief)", role: "police", color: "police-grey", rank: 2, loot: 18, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "警长 (Police Chief)", role: "police", color: "police-grey", rank: 2, loot: 18, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },

    { name: "督察 (Inspector)", role: "police", color: "police-grey", rank: 3, loot: 26, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "督察 (Inspector)", role: "police", color: "police-grey", rank: 3, loot: 26, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" },
    { name: "督察 (Inspector)", role: "police", color: "police-grey", rank: 3, loot: 26, annexName: "", annexDesc: "警察无法成为别馆。清晨留在房内触发调查。", aptitude: "kill" }
];

// 基础旅客「身上油水」按等级统一（经中文PNP卡面逐张核对）：0级=8 / 1级=12 / 2级=18 / 3级=26。
// 注意：贵族卡面上的 +4/+6/+9/+18 是「建造别馆时立即获得的现金」，并非身上油水，二者相互独立。
const BASE_RANK_LOOT = { 0: 8, 1: 12, 2: 18, 3: 26 };
BASE_TRAVELERS.forEach(c => { if (BASE_RANK_LOOT[c.rank] !== undefined) c.loot = BASE_RANK_LOOT[c.rank]; });

// ==========================================
// 扩展模块数据：嘉年华员工、名流、事件、道具
// ==========================================
const CARNIE_TRAVELERS = [
    // 数字(等级/建埋等级/油水)经嘉年华扩展中文PNP卡面逐张核对
    { name: "喷火艺人 (Fire Eater)", role: "carnie", color: "carnie-orange", rank: 0, buildRank: 2, loot: 14, annexName: "拖车 (Trailer)", annexDesc: "嘉年华拖车：迎客时若拖车下没有尸体，也必须安排旅客入住。", aptitude: "none", isTrailer: true },
    { name: "骗子 (Con Artist)", role: "carnie", color: "carnie-orange", rank: 0, buildRank: 2, loot: 14, annexName: "拖车 (Trailer)", annexDesc: "嘉年华拖车：可像别馆一样埋尸，清晨有旅客时收 1F。", aptitude: "none", isTrailer: true },
    { name: "杂耍艺人 (Juggler)", role: "carnie", color: "carnie-orange", rank: 0, buildRank: 2, loot: 14, annexName: "拖车 (Trailer)", annexDesc: "嘉年华拖车：迎客时也要入住旅客。", aptitude: "none", isTrailer: true },
    { name: "魔术师 (Magician)", artKey: "Clown", role: "carnie", color: "carnie-orange", rank: 0, buildRank: 2, loot: 14, annexName: "拖车 (Trailer)", annexDesc: "嘉年华拖车：迎客时若拖车下没有尸体，也必须安排旅客入住。", aptitude: "none", isTrailer: true },
    { name: "马戏叫卖人 (Barker)", role: "carnie", color: "carnie-orange", rank: 1, buildRank: 3, loot: 20, annexName: "嘉年华摊位 (Carnival Booth)", annexDesc: "建成后：此后每当一名嘉年华旅客入住旅馆，你便获得 3F。", aptitude: "none" },
    { name: "驯熊师 (Bear Tamer)", role: "carnie", color: "carnie-orange", rank: 3, buildRank: 1, loot: 20, annexName: "熊笼 (Bear Cage)", annexDesc: "被动：此后执行刺杀行动时可少支付一张帮工牌。", aptitude: "none" },
    { name: "伴游 (Companion)", role: "carnie", color: "carnie-orange", rank: 3, buildRank: 1, loot: 20, annexName: "密室 (Nook)", annexDesc: "拉拢时可收回打出的非特长帮工，包括农民。", aptitude: "none" },
    { name: "飞刀手 (Knife Thrower)", role: "carnie", color: "carnie-orange", rank: 1, buildRank: 0, loot: 10, annexName: "", noAnnex: true, annexDesc: "没有别馆，作为帮工时可发挥特长。", aptitude: "kill" },
    { name: "占卜师 (Fortune Teller)", role: "carnie", color: "carnie-orange", rank: 1, buildRank: 0, loot: 10, annexName: "", noAnnex: true, annexDesc: "没有别馆，作为帮工时可发挥特长。", aptitude: "bury" },
    { name: "大力士 (Strongman)", role: "carnie", color: "carnie-orange", rank: 1, buildRank: 0, loot: 10, annexName: "", noAnnex: true, annexDesc: "没有别馆，作为帮工时可发挥特长。", aptitude: "build" },
    { name: "女演员 (Actress)", artKey: "Acrobat", role: "carnie", color: "carnie-orange", rank: 1, buildRank: 0, loot: 10, annexName: "", noAnnex: true, annexDesc: "没有别馆，作为帮工时可发挥特长。", aptitude: "bribe" },
    { name: "侏儒 (Dwarf)", role: "carnie", color: "carnie-orange", rank: 2, buildRank: 1, loot: 16, annexName: "", noAnnex: true, annexDesc: "特殊埋葬：埋入别馆时不占用容量。", aptitude: "none", specialBurial: "dwarf" },
    { name: "大胡子女士 (Bearded Lady)", role: "carnie", color: "carnie-orange", rank: 2, buildRank: 1, loot: 24, annexName: "", noAnnex: true, annexDesc: "特殊埋葬：必须埋在其他玩家的别馆下，通常与馆主平分油水。", aptitude: "none", specialBurial: "bearded" },
    { name: "双胞胎 (Twins)", role: "carnie", color: "carnie-orange", rank: 2, buildRank: 1, loot: 24, annexName: "", noAnnex: true, annexDesc: "特殊埋葬：必须埋在至少有 2 个空位的别馆下，埋葬后计为 2 具尸体（影响平局判定与告解室）。", aptitude: "none", specialBurial: "twins" }
];

// 名流模块（正版）：6 种不同卡 × 副本数 = 14 张，替换 14 张贵族
// （结构经中文 PNP 印张逐格核对：酿酒师×4 / 蚕农×4 / 外科医生×3 / 药剂师×1 / 公证人×1 / 银行家×1；
//  此前为补足 14 张自制的 8 张名流不存在于正版，已全部移除）
function makeNotable(n) { return { ...n, role: "notable", color: "notable-gold", aptitude: "none" }; }
const NOTABLE_DEFS = {
    winemaker:     { name: "酿酒师 (Winemaker)", rank: 2, buildRank: 0, loot: 14, annexName: "酒桶 (Wine Cask)", annexDesc: "建造时，每有一间住着旅客的中立客房，获得 3F。" },
    sericulturist: { name: "蚕农 (Sericulturist)", rank: 0, buildRank: 1, loot: 10, annexName: "丝绸农场 (Silk Farm)", annexDesc: "建造时，你每有一间住着旅客的自家客房，获得 3F（官方裁定：不含拖车）。" },
    surgeon:       { name: "外科医生 (Surgeon)", rank: 1, buildRank: 2, loot: 16, annexName: "实验室 (Laboratory)", annexDesc: "清晨退房时，若对手有未埋尸体，你获得 3F。" },
    pharmacist:    { name: "药剂师 (Pharmacist)", rank: 1, buildRank: 3, loot: 20, annexName: "药房 (Pharmacy)", annexDesc: "清晨退房时，若另一名玩家手中帮工不少于 3 张，获得 2F。" },
    notary:        { name: "公证人 (Notary)", rank: 3, buildRank: 1, loot: 20, annexName: "书房 (Study)", annexDesc: "对手用现金兑支票时，你也可立即用 10F 兑 1 张支票（不占行动）。" },
    banker:        { name: "银行家 (Banker)", rank: 1, buildRank: 3, loot: 20, annexName: "保险库 (Safe)", annexDesc: "被动：对手获得超过40F上限的现金时，溢出部分归你。" },
};
const NOTABLE_TRAVELERS = [
    ...Array(4).fill().map(() => makeNotable(NOTABLE_DEFS.winemaker)),
    ...Array(4).fill().map(() => makeNotable(NOTABLE_DEFS.sericulturist)),
    ...Array(3).fill().map(() => makeNotable(NOTABLE_DEFS.surgeon)),
    makeNotable(NOTABLE_DEFS.pharmacist),
    makeNotable(NOTABLE_DEFS.notary),
    makeNotable(NOTABLE_DEFS.banker),
];

// ★ 自制扩展「镇上的新面孔」（非官方同人内容）★
// 8 张本数字版原创名流——曾被误当作正版名流，现作为明确标注的可选模块保留。
// 默认关闭；开启后直接加入牌堆（不替换任何官方卡）。卡面显示"同人"角标。
function makeFanNotable(n) { return { ...n, role: "notable", color: "notable-gold", aptitude: "none", fanMade: true, annexDesc: "【自制】" + n.annexDesc }; }
const FAN_NOTABLES = [
    { name: "律师 (Lawyer)", rank: 0, buildRank: 1, loot: 4, annexName: "档案室 (Archive)", annexDesc: "建造时获得 4F。" },
    { name: "医生 (Doctor)", rank: 1, buildRank: 1, loot: 6, annexName: "诊所 (Clinic)", annexDesc: "警察调查时，你可以少处理 1 具未埋尸体。" },
    { name: "收藏家 (Collector)", rank: 2, buildRank: 3, loot: 10, annexName: "画廊 (Gallery)", annexDesc: "游戏结束时，每有一种颜色别馆获得 2F。" },
    { name: "铁路大亨 (Magnate)", rank: 3, buildRank: 2, loot: 14, annexName: "马车站 (Coach House)", annexDesc: "建造时获得 6F。" },
    { name: "贵妇 (Heiress)", rank: 3, buildRank: 1, loot: 18, annexName: "珠宝室 (Jewelry Room)", annexDesc: "建造时获得 8F。" },
    { name: "参议员 (Senator)", rank: 3, buildRank: 3, loot: 15, annexName: "议事厅 (Council Room)", annexDesc: "游戏结束时，每张支票额外 2F。" },
    { name: "法官 (Judge)", rank: 2, buildRank: 2, loot: 9, annexName: "法庭 (Court)", annexDesc: "警察调查时，先获得 2F。" },
    { name: "投机商 (Speculator)", rank: 0, buildRank: 3, loot: 7, annexName: "交易所 (Exchange)", annexDesc: "建造时可立刻用 10F 买 1 张支票。" }
].map(makeFanNotable);

const CARNIE_EVENTS = [
    { id: "blackmail", name: "勒索 (Blackmail)", desc: "清晨无论是否有警察，都按警察调查处理未埋尸体。" },
    { id: "broken_safe", name: "破保险箱 (Broken Safe)", desc: "清晨每名玩家失去一半支票，向上取整。" },
    { id: "cirrhosis", name: "酒精中毒 (Cirrhosis)", desc: "发薪后若小酒馆有农民，移出 1 名农民。" },
    { id: "extortion", name: "敲诈 (Extortion)", desc: "本轮工资翻倍，酒厂免薪仍然有效。" },
    { id: "fiasco", name: "惨败 (Fiasco)", desc: "清晨发工资前，玩家手牌全部离开。" },
    { id: "high_season", name: "旺季 (High Season)", desc: "本轮退房时每间有客的自家客房或拖车收 4F。" },
    { id: "pickpockets", name: "扒手 (Pickpockets)", desc: "退房收益结算后，所有人各损失一半现金，损失向上取整。" },
    { id: "red_herring", name: "红鲱鱼 (Red Herring)", desc: "本轮跳过警察调查。举报信仍生效。" }
];

const OBJECT_CARDS = [
    { id: "cake", name: "蛋糕", cost: 0, timing: "黄昏", desc: "放在一名住客上：其退房离店时你额外获得 2F × 其住宿等级。", effect: "extra_rent" },
    { id: "gold_teeth", name: "金牙", cost: 0, timing: "埋尸", desc: "下一次埋尸：额外掠夺 2F × 该尸体的埋葬等级。", effect: "bury_bonus" },
    { id: "letter", name: "举报信", cost: 0, timing: "黄昏", desc: "本轮清晨即使没有警察，也强制按调查处理所有未埋尸体。", effect: "force_police" },
    { id: "rug", name: "地毯", cost: 0, timing: "黄昏", desc: "迎客结束后，把自己的一具未埋尸体转交给其他玩家。", effect: "claim_corpse" },
    { id: "coffee", name: "咖啡", cost: 1, timing: "黄昏", desc: "招待一名住客：立刻获得 1F × 其住宿等级；本轮不能对他使用毒药、独轮车或刺杀行动。", effect: "coffee" },
    { id: "hammer", name: "锤子", cost: 1, timing: "建造", desc: "下一次建造打出的帮工全部返回手牌。", effect: "return_build" },
    { id: "liquor", name: "烈酒", cost: 1, timing: "拉拢", desc: "下一次拉拢打出的帮工全部返回手牌。", effect: "return_bribe" },
    { id: "snow", name: "雪堆", cost: 1, timing: "清晨", desc: "盖住 1 具未埋尸体，本轮警察调查不处理它（仅一轮）。", effect: "hide_corpse" },
    { id: "bible", name: "圣经", cost: 2, timing: "埋尸", desc: "下一次埋尸打出的帮工全部返回手牌。", effect: "return_bury" },
    { id: "confessional", name: "告解室", cost: 2, timing: "清晨", desc: "轮末向别馆下埋尸最多的对手收取 6F，若多人并列则每人 3F。自己并列第一时不可用。", effect: "catchup" },
    { id: "tomb", name: "墓碑", cost: 2, timing: "清晨", desc: "移出任意一具需付掘墓费的尸体。原主免交罚款，你获得其一半油水。", effect: "remove_corpse" },
    { id: "wolf_trap", name: "狼夹", cost: 2, timing: "刺杀", desc: "下一次刺杀打出的帮工全部返回手牌。", effect: "return_kill" },
    { id: "poison", name: "毒药", cost: 3, timing: "黄昏", desc: "迎客结束后，毒杀一位有房主的住客，尸体归房主。咖啡可防毒。", effect: "poison" },
    { id: "quicklime", name: "生石灰", cost: 3, timing: "埋尸", desc: "埋入他人的别馆时，无需与馆主平分油水。", effect: "quicklime" },
    { id: "well", name: "井", cost: 3, timing: "刺杀", desc: "移出刚刺杀的一名旅客，获得其一半油水。", effect: "well" },
    { id: "wheelbarrow", name: "独轮车", cost: 3, timing: "建造", desc: "可建造客房或拖车中旅客的别馆，照常支付帮工。不能选择喝了咖啡的旅客。", effect: "build_from_room" }
];

// ==========================================
// 游戏状态机
// ==========================================
let gameLength = 'short'; // 'short'/'long'——牌堆大小按原版移除表随人数变化（见 startGame 的 REMOVE_TABLE）
let expansionOptions = {
    carnies: false,
    carnieEvents: false,
    notables: false,
    fanNotables: false,   // ★自制扩展「镇上的新面孔」：8 张同人名流，直接加入牌堆（非官方）
    objects: false,
    sound: true
};
let spectatorMode = false;      // 观战模式：玩家席位交给 AI 自动操作
let liveCastEnabled = true;     // 解说台：展示 AI 的选择、理由与备选行动
let castFeed = [];

let roundNum = 1;
let seasonNum = 1;
let currentPhase = 'welcome';
// N 人局回合状态：turnOrder 是本局座位顺序（含 'player' 与 AI 叔叔下标），玩家位置随机
let playerCount = 2;            // 2~4 人 = 你 + 1~3 个 AI 叔叔
let aiDiffs = ['silly'];       // 每个 AI 叔叔各自的难度（长度 = playerCount-1，叔叔①默认与按钮一致）
let savedDiffs = ['silly', 'mastermind', 'mastermind']; // 各座位难度的持久记忆（人数升降不丢失玩家的选择）
let turnOrder = [];            // 例如 [0, 'player', 1]
let firstActorIdx = 0;         // 本轮主理人在 turnOrder 中的下标（每轮轮换）
let activeActorIdx = 0;        // 当前行动者在 turnOrder 中的下标
let actionNumber = 1;
// 当前/主理人行动者与判定
function currentActor() { return turnOrder[activeActorIdx]; }
function hostActor() { return turnOrder[firstActorIdx]; }
function isHumanTurn() { return currentActor() === 'player' && !spectatorMode; }
function isHumanHost() { return hostActor() === 'player' && !spectatorMode; }
function actorSeat(a) { return a === 'player' ? player : aiUncles[a]; }
function actorName(a) { return a === 'player' ? (spectatorMode ? (player.name || '观察席AI') : '玩家') : (aiUncles[a] && aiUncles[a].name) || ('叔叔' + (a + 1)); }

let travelerDeck = [];
let exitStack = [];
let removedStack = [];
let bistro = []; // 农民牌堆
let finalRoundPending = false;
let pendingWelcomeCard = null;
let eventDeck = [];
let eventDiscard = [];
let currentEvent = null;
let carnieEventRevealedThisRound = false;
let roundEffects = {};
let objectEffects = {};

// 玩家状态
let player = {
    cash: 5,
    checks: 1,
    hand: [],
    annexes: [], // 格式: { card: cardObj, buried: [corpseCardObjs] }
    corpses: [], // 未埋尸体堆
    objects: []
};

// AI 状态 (邪恶叔叔)——占位字面量，startGame 时由 makeUncle 重建（真规则：含手牌/别馆）
let ai = {
    idx: 0, name: '邪恶叔叔', difficulty: 'silly',
    cash: 5, checks: 1, keys: [3, 4],
    hand: [], annexes: [], corpses: [],
    bribePile: [], killPile: []
};

// AI 叔叔数组：ai 始终指向第一个（向后兼容旧的单 AI 代码路径）
let aiUncles = [ai];
const UNCLE_NAMES = ['邪恶叔叔', '阴狠表哥', '贪婪姑父', '冷血舅舅'];
// 起始谷仓是玩家帮助卡，有一个空位，但不计入任何颜色的已建别馆。
function makeBarnAnnex() {
    return {
        card: { name: "谷仓 (Barn)", role: "barn", color: "barn-neutral", rank: 1, loot: 0, annexName: "谷仓 (Barn)", annexDesc: "起始别馆，可埋葬 1 具尸体，不计颜色。", aptitude: "none" },
        buried: []
    };
}
function annexColorCount(seat) {
    return new Set(seat.annexes.filter(a => a.card.role !== 'barn').map(a => a.card.color)).size;
}

// 「啤酒厂」只扩大招募农民的上限，只有「酒厂」可免工资。
function isDistillery(annexName) {
    return annexName.startsWith("酒厂");
}
// 真规则 AI：叔叔与人类同规则——有手牌（拉拢所得=帮工货币）、别馆（埋尸坑）、未埋尸体、付工资
function makeUncle(idx, diff) {
    return {
        idx, difficulty: diff, name: UNCLE_NAMES[idx] || ('叔叔' + (idx + 1)),
        cash: 5, checks: 1, keys: [],
        hand: [],                   // 手牌（拉拢来的帮工）——对人类只显示张数（牌背）
        annexes: [makeBarnAnnex()],
        corpses: [],                // 未埋尸体（杀人后不再立刻拿钱！）
        objects: [],                // 姑妈道具（参与轮抽）
        grudge: null,               // T3: 记仇对象
        bribePile: [], killPile: [] // 兼容残留引用（已弃用，保持空）
    };
}
// 房间归属辅助：room.key ∈ { 'player'(人类), 0/1/2(AI叔叔下标), 'neutral', 'closed' }
function isHumanRoom(r) { return r.key === 'player'; }
function isAIRoom(r) { return typeof r.key === 'number'; }
function uncleOfRoom(r) { return isAIRoom(r) ? aiUncles[r.key] : null; }

// 按原版规则生成 8 间客房版图：
// 「确定哪些房间开放」——每位玩家(你 + 各 AI 叔叔)在一扇门上放自己颜色的钥匙(各 1 间)；
// 再放白色中立钥匙：2~3 人放 3 把、4 人放 4 把。有钥匙的门才算"开放"，其余门未开放(closed)。
// 故开放间数：2 人 5 间 / 3 人 6 间 / 4 人 8 间(全开)。客房服务非起始配置——由[礼宾员]别馆建造获得。
function buildBoard() {
    const neutralCount = (playerCount === 4) ? 4 : 3;
    let board = [];
    let id = 1;
    board.push({ id: id++, key: 'player' });                                   // 你的起始客房
    for (let u = 0; u < playerCount - 1; u++) board.push({ id: id++, key: u }); // 每个叔叔 1 间
    for (let n = 0; n < neutralCount; n++) board.push({ id: id++, key: 'neutral' }); // 中立客房
    while (id <= 8) board.push({ id: id++, key: 'closed' });                    // 未放钥匙的门：未开放
    return board.map(r => ({ id: r.id, key: r.key, serviceOwner: null, hasService: false, occupant: null }));
}

// 房间状态
let rooms = [];

// 注：旧版「固定 AI 行动卡组」已被策略引擎(aiStrategicAction)取代，整段连同 aiDeck/aiDiscard 一并移除。

// 当前进行中行动的状态缓存 (仅玩家)
let pendingAction = {
    type: null, // 'bribe', 'build', 'kill', 'bury', 'launder'
    target: null,
    targets: [], // 用于存储多目标
    targetCorpse: null,
    selectedHelpers: []
};
function shuffleCards(cards) {
    // 无偏 Fisher-Yates 洗牌（sort(()=>Math.random()-0.5) 分布有偏，会让座位/牌序系统性倾斜）
    for (let i = cards.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [cards[i], cards[j]] = [cards[j], cards[i]];
    }
    return cards;
}

function isOpenRoom(room) {
    return room.key !== 'closed';
}

function roomHasService(room) {
    return room.serviceOwner != null || !!room.hasService;
}

function setRoomService(room, owner) {
    room.serviceOwner = owner;
    room.hasService = true;
}

function syncAIKeys() {
    player.keys = rooms.filter(r => r.key === 'player').map(r => r.id);
    aiUncles.forEach((u, i) => {
        u.keys = rooms.filter(r => r.key === i).map(r => r.id);
    });
}

// 终局和告解室都只看别馆下的尸体，跨玩家安葬时按别馆所有者计数。
function annexBuriedCount(seat) {
    return (seat.annexes || []).reduce((s, a) => s + (a.buried || []).length, 0);
}

// ==========================================
// 拖车（嘉年华扩展）：原版规则中拖车视同客房——迎客必须填、可被刺杀/拉拢、警察计入、清晨 1F
// （客房服务与丝绸厂除外）
// ==========================================
// 可迎客的拖车：下面没有尸体且当前无人占用（含所有玩家的拖车——原版迎客必须填）
function eligibleTrailerSlots() {
    let out = [];
    player.annexes.forEach((slot, idx) => {
        if (slot.card.isTrailer && slot.buried.length === 0 && !slot.occupant) out.push({ slot, idx, owner: 'player' });
    });
    aiUncles.forEach(u => (u.annexes || []).forEach((slot, idx) => {
        if (slot.card.isTrailer && slot.buried.length === 0 && !slot.occupant) out.push({ slot, idx, owner: u.idx });
    }));
    return out;
}

// 所有被旅客占据的「旅馆位置」（开放客房 + 所有人的拖车），统一供刺杀/拉拢/警察/事件使用
function allOccupiedSpots() {
    let spots = [];
    rooms.forEach(r => {
        if (isOpenRoom(r) && r.occupant) {
            spots.push({
                kind: 'room', room: r, occupant: r.occupant,
                label: `${r.id} 号房`, anchorId: 'room-' + r.id,
                ownerKey: r.key,
                clear() { r.occupant = null; }
            });
        }
    });
    player.annexes.forEach((a, i) => {
        if (a.card.isTrailer && a.occupant) {
            spots.push({
                kind: 'trailer', annex: a, annexIndex: i, occupant: a.occupant,
                label: `拖车「${a.card.name.split(' (')[0]}」`, anchorId: 'player-annexes',
                ownerKey: 'player',
                clear() { a.occupant = null; }
            });
        }
    });
    aiUncles.forEach(u => (u.annexes || []).forEach((a, i) => {
        if (a.card.isTrailer && a.occupant) {
            spots.push({
                kind: 'trailer', annex: a, annexIndex: i, occupant: a.occupant,
                label: `${u.name}的拖车`, anchorId: 'uncle-box-' + u.idx,
                ownerKey: u.idx,
                clear() { a.occupant = null; }
            });
        }
    }));
    return spots;
}

function openRoomCount() {
    return rooms.filter(isOpenRoom).length;
}

function refreshIcons() {
    document.querySelectorAll('i[data-lucide]').forEach(placeholder => {
        const name = placeholder.dataset.lucide;
        const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
        svg.setAttribute('class', 'lucide lucide-' + name);
        svg.setAttribute('viewBox', '0 0 24 24');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.cssText = placeholder.style.cssText;
        svg.innerHTML = iconPaths[name];
        if (placeholder.title) placeholder.parentElement.title = placeholder.title;
        placeholder.replaceWith(svg);
    });
}

function clearRoundCorpseFlags() {
    [player, ...(aiUncles || [])].forEach(seat => {
        (seat.corpses || []).forEach(c => delete c.hiddenBySnow);
    });
}

function visibleUnburiedCorpses(seat) {
    return (seat.corpses || []).filter(c => !c.hiddenBySnow);
}

function resetRoundEffects() {
    clearRoundCorpseFlags();
    roundEffects = {
        forceInvestigation: false,
        extraRent: 0,
        wageSurcharge: 0,
        wagesSettled: false,
        fiasco: false,
        pickpockets: false,
        brokenSafe: false,            // [破保险箱]事件：延后到「房客退房之后」再扣支票（官方时点）
        skipInvestigation: false,
        cirrhosis: false,
        cakeTargets: []   // 蛋糕只在正常退房时兑现
    };
}

function resetObjectEffects() {
    objectEffects = {
        returnHelpersFor: {},
        goldTeeth: null,
        quicklime: null,
        well: null
    };
}

// 在目标、费用和埋葬位置均确认后才消耗道具。批量行动可指定其中一人。
function chooseActionObjects(next) {
    const { type, targets, selectedHelpers, burials } = pendingAction;
    const offers = [];
    function offer(effect, candidates, describe) {
        const object = player.objects.find(o => o.effect === effect);
        if (object && candidates.length) offers.push({ object, candidates, describe });
    }
    if (selectedHelpers.some(c => c.aptitude !== type) && !uncleHasReturnAllAnnex(player, type)) {
        offer(uncleReturnObjectEffect(type), [null], () => '收回本次打出的帮工');
    }
    if (type === 'kill') {
        offer('well', targets, c => cardName(c) + ' · 立即获得 ' + Math.floor(c.loot / 2) + 'F');
    } else if (type === 'bury') {
        offer('bury_bonus', targets.filter(c => getCardRank(c, 'bury') > 0),
            c => cardName(c) + ' · 额外获得 ' + 2 * getCardRank(c, 'bury') + 'F');
        offer('quicklime', burials.filter(b => b.uncleIdx !== undefined).map(b => b.corpse),
            c => cardName(c) + ' · 独得 ' + c.loot + 'F');
    }
    function step() {
        if (!offers.length) return next();
        const { object, candidates, describe } = offers.shift();
        showGameChoices('使用' + object.name + '？', object.desc, candidates.map(c => ({
            name: describe(c), select() {
                player.objects.splice(player.objects.indexOf(object), 1);
                if (object.effect === 'well') objectEffects.well = c;
                else if (object.effect === 'bury_bonus') objectEffects.goldTeeth = c;
                else if (object.effect === 'quicklime') objectEffects.quicklime = c;
                else objectEffects.returnHelpersFor[type] = true;
                logMessage('道具', `使用${object.name} · ${describe(c)}`, 'player');
                playEffect('object', object.name, document.getElementById('player-objects-section'));
                step();
            }
        })), '保留道具', step);
    }
    step();
}

function consumeQuicklime(corpse) {
    if (objectEffects.quicklime !== corpse) return false;
    objectEffects.quicklime = null;
    return true;
}

function consumeGoldTeeth(corpse) {
    if (objectEffects.goldTeeth !== corpse) return 0;
    objectEffects.goldTeeth = null;
    return 2 * getCardRank(corpse, 'bury');
}

function getCardRank(card, action = 'default') {
    if (!card) return 0;
    if ((action === 'build' || action === 'bury') && card.buildRank !== undefined) return card.buildRank;
    return card.rank || 0;
}

function getRankDisplay(card) {
    if (card.buildRank !== undefined && card.buildRank !== card.rank) {
        const bottom = card.noAnnex ? '埋' : '建埋';
        return T(`住${card.rank}/${bottom}${card.buildRank}`, `${card.rank} / ${card.buildRank}`);
    }
    return '★'.repeat(card.rank) || T('等级 0', 'Rank 0');
}

function getAnnexCapacity(card) {
    if (!card) return 0;
    if (card.name && card.name.includes("Barn")) return 1;
    return getCardRank(card, 'build');
}

// 已占用的埋尸位：侏儒「侧放」不占容量（原版：埋了侏儒后该别馆仍可埋满额尸体）
function effectiveBuried(slot) {
    return slot.buried.filter(b => b.specialBurial !== 'dwarf').length;
}
// 一具尸体占多少埋尸容量：侏儒侧放占 0（即使别馆已满也能埋）、双胞胎占 2、其余占 1
function burialSlotsNeeded(corpse) {
    return corpse.specialBurial === 'dwarf' ? 0 : (corpse.specialBurial === 'twins' ? 2 : 1);
}

function actionDiscount(type) {
    if (type === 'bribe') return player.annexes.filter(a => a.card.annexName.includes("会客厅")).length;
    if (type === 'kill') return player.annexes.filter(a => a.card.annexName.includes("熊戏笼") || a.card.annexName.includes("熊笼")).length;
    if (type === 'build') return player.annexes.filter(a => a.card.annexName.includes("车间")).length;
    if (type === 'bury') return player.annexes.filter(a => a.card.annexName.includes("酒窖")).length;
    return 0;
}

function rawActionCost(type, targets) {
    let list = Array.isArray(targets) ? targets : [targets];
    return list.reduce((sum, card) => {
        if (!card) return sum;
        if (type === 'bribe' && card.role === 'peasant') return sum;
        return sum + getCardRank(card, type);
    }, 0);
}

function actionCostForTargets(type, targets) {
    // 多目标行动先合计等级，整次行动只计算一次折扣。
    return Math.max(0, rawActionCost(type, targets) - actionDiscount(type));
}

// ==========================================
// 初始化与设置
// ==========================================
const DIFF_KEYS = ['silly', 'scheming', 'murderous', 'mastermind', 'ml'];
const DIFF_LABELS = { silly: '傻叔叔', scheming: '阴险叔叔', murderous: '嗜血叔叔', mastermind: '策略叔叔', ml: '学习叔叔' };
const REMOVE_TABLE = { 2: { short: 35, long: 25 }, 3: { short: 28, long: 16 }, 4: { short: 22, long: 6 } };

// 设置预览与实际开局共享同一份旅客列表和移除表。
function availableTravelers() {
    let cards = BASE_TRAVELERS;
    if (expansionOptions.notables) {
        cards = cards.filter(c => c.role !== 'noble').concat(NOTABLE_TRAVELERS);
    }
    if (expansionOptions.carnies) cards = cards.concat(CARNIE_TRAVELERS);
    if (expansionOptions.fanNotables) cards = cards.concat(FAN_NOTABLES);
    return cards;
}

function startingDeckSize(count, length) {
    return Math.max(1, count - REMOVE_TABLE[playerCount][length]);
}

function startGame(mission = {}) {
    window.InnLedger?.begin({ ...mission, spectator: spectatorMode });
    let allTravelers = JSON.parse(JSON.stringify(availableTravelers()));
    allTravelers.forEach((c, idx) => c.id = 'trav_' + idx + '_' + Math.random().toString(36).substr(2, 5));
    shuffleCards(allTravelers);
    
    // 原版农民设置：8 张农民中每位玩家发 2 张作起始手牌，没用到的退回盒子——小酒馆开局是空的，
    // 农民被打出当帮工后才会回到酒馆。（叔叔们的 2 张在下方建好 aiUncles 后发放）
    let peasantPool = [];
    for (let i = 0; i < 8; i++) {
        peasantPool.push({
            id: 'peasant_' + i,
            name: "农民 (Peasant)",
            role: "peasant",
            color: "peasant-yellow",
            rank: 0,
            loot: 4,
            annexName: "",
            annexDesc: "农民无法成为别馆。打出后直接返回小酒馆。",
            aptitude: "none"
        });
    }
    bistro = [];
    player.hand = [peasantPool.pop(), peasantPool.pop()];

    // 原版牌堆设置：按人数与局长从 70 张基础旅客中移除一定数量
    //   2人 移除35/25 → 牌堆35/45；3人 移除28/16 → 42/54；4人 移除22/6 → 48/64
    //  （开扩展时总牌数变多，按官方"移除相同数量"的规则等比放大牌堆）
    let deckSize = startingDeckSize(allTravelers.length, gameLength);
    travelerDeck = allTravelers.slice(0, deckSize);
    removedStack = allTravelers.slice(deckSize);
    exitStack = [];
    finalRoundPending = false;
    pendingWelcomeCard = null;
    eventDeck = [];
    eventDiscard = [];
    currentEvent = null;
    carnieEventRevealedThisRound = false;
    resetRoundEffects();
    resetObjectEffects();
    if (expansionOptions.carnieEvents) {
        eventDeck = CARNIE_EVENTS.map(e => ({ ...e }));
        shuffleCards(eventDeck);
    }
    
    // 2. 建立 AI 叔叔（每个各自难度）与本局座位；每位叔叔同样发 2 张起始农民（原版：每位玩家 2 张）
    aiUncles = [];
    for (let i = 0; i < playerCount - 1; i++) aiUncles.push(makeUncle(i, aiDiffs[i] || 'mastermind'));
    aiUncles.forEach(u => { u.hand.push(peasantPool.pop(), peasantPool.pop()); });
    ai = aiUncles[0];
    // 没发出去的农民按原版退回盒子（不进酒馆）——peasantPool 剩余的直接丢弃

    // 3. 按人数初始化客房版图（room.key: 'player' / AI叔叔下标 / 'neutral' / 'closed'）
    rooms = buildBoard();
    syncAIKeys();

    player.cash = 5;
    player.checks = 1;
    player.idx = 'player';
    player.name = spectatorMode ? '观察席AI' : '玩家';
    player.difficulty = spectatorMode ? 'ml' : 'player';
    player.keys = rooms.filter(r => r.key === 'player').map(r => r.id);
    player.annexes = [makeBarnAnnex()];
    player.corpses = [];
    player.objects = [];
    if (expansionOptions.objects) {
        player.cash = 10; // 姑妈道具：起始现金 10F，道具通过轮抽获得、付款后再扣
        aiUncles.forEach(u => u.cash = 10); // 原版：所有玩家起始 10F、各自轮抽付款
    }

    // 4. 随机座位顺序（玩家位置随机），主理人从座位 0 起每轮轮换
    turnOrder = ['player'];
    for (let i = 0; i < playerCount - 1; i++) turnOrder.push(i);
    shuffleCards(turnOrder);
    firstActorIdx = 0;
    activeActorIdx = 0;

    roundNum = 1;
    seasonNum = 1;
    currentPhase = 'welcome';
    actionNumber = 1;
    
    document.getElementById('setup-screen').classList.add('hidden');
    document.getElementById('game-screen').classList.toggle('spectating', spectatorMode);
    document.getElementById('game-screen').classList.remove('hidden');
    window.scrollTo?.(0, 0);
    setActionPanel('准备迎客', '正在安排本局座次与客房…');
    
    document.getElementById('info-game-length').innerText = `${gameLength === 'short' ? '短局' : '长局'} (${travelerDeck.length}张牌)`;
    let enabledModules = [];
    if (expansionOptions.carnies) enabledModules.push('嘉年华员工');
    if (expansionOptions.carnieEvents) enabledModules.push('事件牌');
    if (expansionOptions.notables) enabledModules.push('名流替换贵族');
    if (expansionOptions.fanNotables) enabledModules.push('★自制·镇上的新面孔(同人)');
    if (expansionOptions.objects) enabledModules.push('姑妈道具');
    logMessage("系统", `本局扩展：${enabledModules.length ? enabledModules.join('、') : '未加入扩展'}。`, "system");
    resetCommentary();
    if (spectatorMode) {
        logMessage("旁白", "AI观战模式已开启：你的座位由学习叔叔接管，你可以专心看 AI 互打。", "ai");
        castLine('观战开局', '观察席由学习叔叔接管。解说台会展示各席的选择和理由。', 'system');
    }
    
    refreshIcons();
    
    logMessage("系统", "开始了一局新的《血腥旅馆》游戏。夜幕降临...", "system");
    // 观战轮抽同步完成，等道具入手后再绘制第一帧。
    if (!spectatorMode || !expansionOptions.objects) renderUI();
    if (expansionOptions.objects) {
        startObjectDraft();   // 姑妈道具轮抽 → 付款 → finishObjectSetup() → 迎客
    } else {
        finishObjectSetup();
    }
}

function finishObjectSetup() {
    if (expansionOptions.objects) renderUI();
    showBanner('THE BLOODY INN', '罪恶之夜降临…', 'gamestart');
    setTimeout(runPhaseWelcome, 900);
}

// ==========================================
// 姑妈道具：每轮挑 1 张，然后按座次传左。最后一张回盒，选中的三张全部付费。
// ==========================================
let draftState = null;
function passDraftPackets() {
    const packetIndex = actor => actor === 'player' ? 0 : actor + 1;
    const previous = draftState.packets.slice();
    turnOrder.forEach((actor, i) => {
        const left = turnOrder[(i + 1) % turnOrder.length];
        draftState.packets[packetIndex(left)] = previous[packetIndex(actor)];
    });
}

// 单选弹窗。选择后才继续结算，下一步可以立即请求新选择。
function showGameChoices(title, hint, choices, skipLabel, onSkip) {
    const modal = document.getElementById('choice-modal');
    const list = document.getElementById('choice-list');
    const skip = document.getElementById('choice-skip');
    document.getElementById('choice-title').textContent = title;
    document.getElementById('choice-hint').textContent = hint;
    let decided = false;
    function choose(action) {
        if (decided) return;
        decided = true;
        modal.classList.add('hidden');
        action();
    }
    list.replaceChildren();
    for (const option of choices) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'draft-card';
        const name = document.createElement('span');
        name.className = 'draft-name';
        name.textContent = option.name;
        const description = document.createElement('span');
        description.className = 'draft-desc';
        description.textContent = option.desc || '';
        button.append(name, description);
        button.onclick = () => choose(option.select);
        list.appendChild(button);
    }
    skip.hidden = !onSkip;
    skip.disabled = !onSkip;
    skip.textContent = skipLabel || '';
    skip.onclick = onSkip ? () => choose(onSkip) : null;
    modal.classList.remove('hidden');
    if (modal.open) list.firstElementChild?.focus();
}

// AI 对道具的估值（用于轮抽挑选）：常用且 AI 会玩的道具更值钱
const AI_OBJECT_VALUE = {
    coffee: 5, extra_rent: 5, bury_bonus: 4.2, hide_corpse: 4, remove_corpse: 4,
    catchup: 3.5, claim_corpse: 3.2, force_police: 3, poison: 2.5,
};
function aiObjectValue(o) {
    return (AI_OBJECT_VALUE[o.effect] || 2) - o.cost * 0.8;
}

function startObjectDraft() {
    let deck = shuffleCards(OBJECT_CARDS.map(o => ({ ...o })));
    deck.forEach((o, i) => o.instanceId = `obj_${i}_${Math.random().toString(36).substr(2, 5)}`);
    // 原版：每人发 4 张（其余回盒）；选 1 传左 ×3 轮，最后 1 张回盒
    // packets[0] = 你的牌包，packets[1+i] = 叔叔 i 的牌包；每轮选完后整体向左传
    let packets = [];
    for (let p = 0; p < playerCount; p++) packets.push(deck.splice(0, 4));
    draftState = { packets, step: 0, picked: [], aiPicked: aiUncles.map(() => []) };
    if (spectatorMode) {
        autoObjectDraftForSpectator();
        return;
    }
    dealDraftPacket();
}

function autoObjectDraftForSpectator() {
    while (draftState.step < 3) {
        let packet = draftState.packets[0];
        if (packet && packet.length > 0) {
            packet.sort((a, b) => aiObjectValue(b) - aiObjectValue(a));
            draftState.picked.push(packet.shift());
        }
        aiUncles.forEach((u, i) => {
            let p = draftState.packets[1 + i];
            if (p && p.length > 0) {
                p.sort((a, b) => aiObjectValue(b) - aiObjectValue(a));
                draftState.aiPicked[i].push(p.shift());
            }
        });
        passDraftPackets();
        draftState.step++;
    }
    aiUncles.forEach((u, i) => {
        u.objects = draftState.aiPicked[i];
        let cost = u.objects.reduce((s, o) => s + o.cost, 0);
        u.cash = Math.max(0, 10 - cost);
        logMessage("AI", `${u.name}在轮抽中留下了 ${u.objects.length} 张道具（花费 ${cost}F）。`, "ai");
    });
    player.objects = draftState.picked.slice().sort((a, b) => aiObjectValue(b) - aiObjectValue(a));
    let total = player.objects.reduce((s, o) => s + o.cost, 0);
    player.cash = Math.max(0, 10 - total);
    logMessage("旁白", `观察席AI自动完成姑妈道具轮抽：保留 ${player.objects.length} 张，花费 ${total}F。`, "ai");
    draftState = null;
    finishObjectSetup();
}
function dealDraftPacket() {
    renderDraftModal();
    document.getElementById('draft-modal').classList.remove('hidden');
}
function pickDraftCard(instanceId) {
    if (!draftState) return;
    let packet = draftState.packets[0];
    let idx = packet.findIndex(o => o.instanceId === instanceId);
    if (idx === -1) return;
    draftState.picked.push(packet.splice(idx, 1)[0]);
    playSound('object');

    // 各叔叔同时从自己的牌包里挑一张（按 AI 估值）
    aiUncles.forEach((u, i) => {
        let p = draftState.packets[1 + i];
        if (p && p.length > 0) {
            p.sort((a, b) => aiObjectValue(b) - aiObjectValue(a));
            draftState.aiPicked[i].push(p.shift());
        }
    });

    passDraftPackets();

    draftState.step++;
    if (draftState.step < 3) {
        dealDraftPacket();
    } else {
        document.getElementById('draft-modal').classList.add('hidden');
        // 叔叔们直接保留所选道具并付款（3 张至多 9F，从 10F 起始现金里扣）
        aiUncles.forEach((u, i) => {
            u.objects = draftState.aiPicked[i];
            let cost = u.objects.reduce((s, o) => s + o.cost, 0);
            u.cash = Math.max(0, 10 - cost);
            logMessage("AI", `${u.name}在轮抽中留下了 ${u.objects.length} 张道具（花费 ${cost}F）。`, "ai");
        });
        startObjectPayment();
    }
}
function renderDraftModal() {
    const hints = ['从 4 张里选 1 张（其余传给下家）', '从 3 张里选 1 张（这是上家传来的）', '从 2 张里选 1 张（剩下 1 张回盒）'];
    document.getElementById('draft-step-label').innerText = `轮抽 ${draftState.step + 1} / 3 · 已选 ${draftState.picked.length} 张`;
    document.getElementById('draft-hint').innerText = hints[draftState.step] + (playerCount > 1 ? ' · 叔叔们也在同步挑选' : '');
    document.getElementById('draft-cards').innerHTML = draftState.packets[0].map(o =>
        `<button class="draft-card" onclick="pickDraftCard('${o.instanceId}')">
            <span class="draft-cost">${o.cost}F</span>
            <span class="draft-name">${o.name}</span>
            <span class="draft-timing">${o.timing}</span>
            <span class="draft-desc">${o.desc}</span>
        </button>`).join('');
}
function startObjectPayment() {
    const total = draftState.picked.reduce((sum, o) => sum + o.cost, 0);
    document.getElementById('payment-cards').innerHTML = draftState.picked.map(o =>
        `<div class="pay-card kept">
            <span class="pay-cost">${o.cost}F</span>
            <span class="pay-name">${o.name}</span>
            <span class="pay-desc">${o.desc}</span>
            <span class="pay-state">${o.timing}</span>
        </div>`).join('');
    document.getElementById('payment-total').innerHTML =
        `起始 10F − 道具 <strong>${total}F</strong> = 开局现金 <strong>${10 - total}F</strong>`;
    document.getElementById('payment-modal').classList.remove('hidden');
}
function confirmObjectPayment() {
    if (!draftState || draftState.picked.length !== 3) return;
    player.objects = draftState.picked.slice();
    const total = player.objects.reduce((sum, o) => sum + o.cost, 0);
    player.cash = 10 - total;
    logMessage("道具", `姑妈道具轮抽结束：3 张道具共花费 ${total}F，开局现金 ${player.cash}F。`, "player");
    document.getElementById('payment-modal').classList.add('hidden');
    draftState = null;
    finishObjectSetup();
}

// ==========================================
// 游戏循环核心逻辑
// ==========================================
function runPhaseWelcome() {
    currentPhase = 'welcome';
    pendingWelcomeCard = null;
    currentEvent = null;
    carnieEventRevealedThisRound = false;
    resetRoundEffects();
    resetPendingAction();
    updateHeaderStatus("黄昏迎客", "welcome");
    let hostName = actorName(hostActor());
    renderSeatOrder();
    setActionPanel('黄昏迎客', isHumanHost() ? '等待旅客到店。' : `${hostName}正在安排旅客入住。`);
    logMessage("系统", `--- 第 ${roundNum} 轮：黄昏阶段 (迎客入店)，本轮主理人：${hostName} ---`, "system");
    showBanner(`第 ${roundNum} 轮`, `主理人：${hostName} · ${seasonNum === 1 ? '第一' : '第二'}季度`, 'round');

    if (isHumanHost()) {
        logMessage("玩家", "您是本轮主理人。每抽到一位旅客后，请选择一间开放且空置的客房。", "player");
        welcomeGuestsSequentially();
    } else {
        logMessage("AI", `${hostName}是本轮主理人，由他安排迎客的房间顺序...`, "ai");
        waitForAI(aiWelcomeGuests, 1000);
    }
}

function welcomeGuestsSequentially() {
    // 原版：开放客房与「无尸拖车」都必须安排旅客入住
    let emptyRooms = rooms.filter(r => isOpenRoom(r) && !r.occupant);
    let emptyTrailers = eligibleTrailerSlots();
    if (emptyRooms.length === 0 && emptyTrailers.length === 0) {
        finishWelcomePhase();
        return;
    }


    pendingWelcomeCard = drawTravelerCard();
    if (!pendingWelcomeCard) {
        finishWelcomePhase();
        return;
    }

    // 原版规则：入店牌堆「正面朝上」摆放——主理人能直接看到牌堆顶这位旅客，将其安排进一间客房；
    // 取走后，下一位旅客随之显露。
    renderUI();
    revealTarget('.room-door.highlight, .annex-slot-container.highlight, .uncle-annex-chip.highlight');
    playSound('pick');
}

function renderWelcomeCard() {
    const nextCard = travelerDeck[travelerDeck.length - 1];
    const emptyTrailers = eligibleTrailerSlots();
    const card = pendingWelcomeCard;
    const area = document.getElementById('interactive-actions');
    area.classList.remove('hidden');
    area.innerHTML = `
        <div class="welcome-faceup card-flip-in">
            <div class="wf-traveler ${card.color}">
                <div class="incoming-portrait">${cardArtHTML(card)}</div>
                <span class="mini-label">入店牌堆顶 · 正面朝上</span>
                <strong>${cardName(card)}</strong>
                <span>${getRankDisplay(card)} · 携带 ${card.loot}F</span>
            </div>
        </div>
        <div class="hint-line" id="welcome-hint">点击高亮的空房${emptyTrailers.length ? '或拖车' : ''}，安排旅客入住。</div>
        ${nextCard
            ? `<div class="next-peek">下一位旅客 · <strong>${cardName(nextCard)}</strong>（${getRankDisplay(nextCard)}）</div>`
            : `<div class="next-peek">这是入店牌堆的最后一位旅客。</div>`}
    `;
    setActionPanel('黄昏迎客', `请选择空房安置${cardName(card)}。`, true);
}

function handleWelcomeRoomSelect(roomId) {
    if (currentPhase !== 'welcome' || !pendingWelcomeCard || !isHumanHost()) return;
    let room = rooms.find(r => r.id === roomId);
    if (!room || !isOpenRoom(room) || room.occupant) return;

    room.occupant = pendingWelcomeCard;
    logMessage("玩家", `${pendingWelcomeCard.name} (等级 ${pendingWelcomeCard.rank}) 入住了 ${room.id} 号房。`, "player");
    maybeRevealCarnieEvent(pendingWelcomeCard);
    triggerBarkerBonus(room.occupant);
    playEffect('checkin', `${room.id}号房`, document.getElementById('room-' + room.id), room.occupant);
    pendingWelcomeCard = null;
    triggerRoomServiceImmediate(room);
    renderUI();
    setTimeout(welcomeGuestsSequentially, 250);
}

// 迎客：把旅客安排进自己的拖车（原版：无尸拖车必须入住；客房服务对拖车无效）
function handleWelcomeTrailerSelect(annexIndex, owner = 'player') {
    if (currentPhase !== 'welcome' || !pendingWelcomeCard || !isHumanHost()) return;
    let slot = actorSeat(owner).annexes[annexIndex];
    if (!slot || !slot.card.isTrailer || slot.occupant || slot.buried.length > 0) return;

    slot.occupant = pendingWelcomeCard;
    logMessage("玩家", `${pendingWelcomeCard.name} 被安排住进了${actorName(owner)}的拖车「${slot.card.name.split(' (')[0]}」（清晨退房时 +1F）。`, "player");
    maybeRevealCarnieEvent(pendingWelcomeCard);
    triggerBarkerBonus(slot.occupant);
    playEffect('checkin', '拖车', actorAnchorEl(owner), slot.occupant);
    pendingWelcomeCard = null;
    renderUI();
    setTimeout(welcomeGuestsSequentially, 250);
}

function canSelectTrailer(slot) {
    if (!slot.card.isTrailer || isAwaitingPayment() || pendingAction.roomChoices) return false;
    if (!slot.occupant) return currentPhase === 'welcome' && pendingWelcomeCard && isHumanHost() && !slot.buried.length;
    if (pendingAction.type === 'build') return validBuildTarget(slot.occupant);
    if (pendingAction.type === 'kill') return !slot.occupant.hasCoffee;
    return pendingAction.type === 'bribe';
}

function selectTrailer(owner, index) {
    const slot = actorSeat(owner).annexes[index];
    if (!canSelectTrailer(slot)) return;
    if (!slot.occupant) return handleWelcomeTrailerSelect(index, owner);
    if (pendingAction.type === 'build') return handleBuildSelect(slot.occupant);
    if (pendingAction.type === 'kill') return handleKillSelect(slot.occupant);
    handleBribeSelect(slot.occupant);
}

// Only shorten automatic opponent delays. The player and the morning choices have no timer.
function waitForAI(callback, delay) {
    setTimeout(callback, delay / (window.InnTable?.speed || 1));
}

function aiWelcomeGuests() {
    const hostKey = hostActor();
    const hostName = actorName(hostKey);
    castLine(
        `${hostName} 正在迎客`,
        '主理人每次安排一位旅客。客房服务费归服务标记的主人，房租则要等到清晨。',
        'ai',
        [`空房 ${rooms.filter(r => isOpenRoom(r) && !r.occupant).length}`, `拖车 ${eligibleTrailerSlots().length}`]
    );

    // 每次只翻一张，安排好这位旅客后才可以翻下一张。
    (function placeNext() {
        const spots = rooms.filter(r => isOpenRoom(r) && !r.occupant)
            .map(room => ({ room, owner: room.key }))
            .concat(eligibleTrailerSlots());
        const card = spots.length ? drawTravelerCard() : null;
        if (!card) {
            renderUI();
            waitForAI(finishWelcomePhase, 700);
            return;
        }

        const rank = getCardRank(card, 'bribe');
        const score = ({ owner, room }) => {
            const preference = owner === hostKey ? 1 : owner === 'neutral' ? 0 : -1;
            const service = !room || !roomHasService(room) ? 0 : room.serviceOwner === hostKey ? rank : -rank;
            return preference * (rank - 1.5) + service;
        };
        const { room, slot, owner } = spots.sort((a, b) => score(b) - score(a))[0];
        const destination = room ? `${room.id} 号房` : `${actorName(owner)}的拖车`;
        const spot = room || slot;
        spot.occupant = card;
        logMessage("AI", `${hostName}把 ${card.name}（等级 ${rank}）安排进了${destination}。`, "ai");
        maybeRevealCarnieEvent(card);
        triggerBarkerBonus(card);
        if (room) triggerRoomServiceImmediate(room);
        renderUI();
        playEffect('checkin', destination, room ? document.getElementById('room-' + room.id) : actorAnchorEl(owner), card);
        waitForAI(placeNext, 480);
    })();
}

function prepareSecondSeason() {
    if (seasonNum !== 1 || exitStack.length === 0) return false;
    logMessage("系统", "第一季度旅客牌堆已空。离店堆重新洗牌，第二季度开始！", "system");
    seasonNum = 2;
    travelerDeck = shuffleCards(exitStack.splice(0));
    showBanner('第二季度', '离店旅客重新洗入牌堆', 'season');
    return true;
}

function drawTravelerCard() {
    if (finalRoundPending) return null;
    if (travelerDeck.length === 0) prepareSecondSeason();
    const card = travelerDeck.pop() || null;
    // 最后一张正好填满客房时，也要在夜晚弃牌之前换季。
    if (travelerDeck.length === 0 && !prepareSecondSeason()) {
        finalRoundPending = true;
        logMessage("系统", "入店牌堆耗尽。本轮为最后一轮。", "warn");
    }
    return card;
}

function maybeRevealCarnieEvent(card) {
    if (!expansionOptions.carnieEvents || carnieEventRevealedThisRound || !card || card.role !== 'carnie') return;
    if (eventDeck.length === 0 && eventDiscard.length > 0) {
        eventDeck = shuffleCards(eventDiscard.splice(0));
    }
    if (eventDeck.length === 0) return;
    currentEvent = eventDeck.pop();
    carnieEventRevealedThisRound = true;
    logMessage("事件", `嘉年华事件翻开：【${currentEvent.name}】${currentEvent.desc}`, "warn");
    playEffect('carnie');
}

function anyCarnieInPlay() {
    return allOccupiedSpots().some(s => s.occupant.role === 'carnie');
}

function resolveCarnieEvent() {
    if (!currentEvent) return;
    // 原版："无论是否结算，弃置事件卡"——清晨没有嘉年华住客时事件不生效，但卡必须进弃牌堆
    if (!anyCarnieInPlay()) {
        logMessage("事件", `嘉年华事件【${currentEvent.name}】未结算（旅馆中已无嘉年华旅客），弃置。`, "system");
        eventDiscard.push(currentEvent);
        currentEvent = null;
        return;
    }
    logMessage("事件", `结算嘉年华事件：【${currentEvent.name}】`, "warn");
    // 大横幅：事件结算是全桌大事，不能只藏在日志里
    showBanner(`⚡ ${currentEvent.name}`, currentEvent.desc, 'carnie');

    if (currentEvent.id === 'blackmail') {
        roundEffects.forceInvestigation = true; // 勒索：无条件按调查清算未埋尸体
    } else if (currentEvent.id === 'red_herring') {
        // 扩展 p.14。只跳过常规调查，举报信造成的强制清算仍有效。
        roundEffects.skipInvestigation = true;
    } else if (currentEvent.id === 'broken_safe') {
        // 官方时点：在「房客退房之后」才扣支票——此处仅置标志，结算放到 morningStepRent 末尾
        roundEffects.brokenSafe = true;
    } else if (currentEvent.id === 'cirrhosis') {
        roundEffects.cirrhosis = true;
    } else if (currentEvent.id === 'extortion') {
        roundEffects.wageSurcharge = 1;
    } else if (currentEvent.id === 'fiasco') {
        roundEffects.fiasco = true;
    } else if (currentEvent.id === 'high_season') {
        roundEffects.extraRent = 3;
    } else if (currentEvent.id === 'pickpockets') {
        roundEffects.pickpockets = true;
    }

    eventDiscard.push(currentEvent);
    currentEvent = null;
}

// 嘉年华摊位/叫卖人：每当一名嘉年华旅客入住，拥有摊位的玩家获得 3F
function triggerBarkerBonus(card) {
    if (!card || card.role !== 'carnie') return;
    let boothCount = player.annexes.filter(a => a.card.annexName.includes("嘉年华摊位")).length;
    if (boothCount > 0) {
        addPlayerCash(3 * boothCount);
        logMessage("玩家", `[嘉年华摊位] 一名嘉年华旅客入住，你获得 ${3 * boothCount}F。`, "player");
    }
    // 对称：建了摊位的 AI 叔叔同样收 3F/每嘉年华旅客入住（原先只给玩家结算，AI 的摊位形同虚设）
    aiUncles.forEach(u => {
        let bc = (u.annexes || []).filter(a => a.card.annexName && a.card.annexName.includes("嘉年华摊位")).length;
        if (bc > 0) {
            addUncleCash(u, 3 * bc);
            logMessage("AI", `${u.name} 的 [嘉年华摊位] 生效：一名嘉年华旅客入住，他获得 ${3 * bc}F。`, "ai");
        }
    });
}

function triggerRoomServiceImmediate(room) {
    if (room.occupant && roomHasService(room)) {
        let occupantRank = room.occupant.rank;
        let owner = (room.serviceOwner !== null && room.serviceOwner !== undefined) ? room.serviceOwner : room.key;
        const seat = actorSeat(owner);
        if (!seat) return;
        const gained = addSeatCash(seat, occupantRank);
        logMessage("客房服务", `${actorName(owner)}的客房服务在 ${room.id} 号房生效，到账 ${cashReceipt(gained, occupantRank)}。`, owner === 'player' ? 'player' : 'ai');
        if (occupantRank) playEffect('service', `${actorName(owner)} +${gained}F`, document.getElementById('room-' + room.id));
    }
}

function finishWelcomePhase() {
    pendingWelcomeCard = null;
    resetPendingAction();
    setActionPanel('迎客结束', '正在核对入住人数…');
    let occupiedCount = allOccupiedSpots().length; // 客房 + 拖车（原版：拖车视同客房）
    renderUI();

    if (finalRoundPending && occupiedCount < playerCount) {
        logMessage("系统", `最终迎客时旅馆内旅客不足 ${playerCount} 位，按规则不再进行最后一轮行动。`, "warn");
        setTimeout(triggerGameOver, 700);
        return;
    }

    resolveTimedObjects('welcome', () => setTimeout(startNightPhase, 700));
}

function startNightPhase() {
    pendingWelcomeCard = null;
    resetPendingAction();
    actionNumber = 1;
    activeActorIdx = firstActorIdx;
    runActionStep();
}

function runActionStep() {
    if (actionNumber > 2) {
        setTimeout(runPhaseMorning, 1000);
        return;
    }

    currentPhase = `action${actionNumber}`;
    renderUI();
    updateHeaderStatus(`夜晚行动 (动作 ${actionNumber}/2)`, "action");

    let actor = currentActor();
    if (actor === 'player' && !spectatorMode) {
        setActionPanel(`你的第 ${actionNumber} 次行动`, "请选择一项行动。", true);
    } else {
        let u = actor === 'player' ? player : aiUncles[actor];
        let name = actorName(actor);
        setActionPanel(`${name}的第 ${actionNumber} 次行动`, `${name}正在考虑下一步…`);
        // 拟人：思考时间随机浮动（终局更谨慎想更久），不再是机械的固定节拍
        let thinkMs = 750 + Math.random() * 1300 + (getRoundPhase() === 'late' ? 450 : 0);
        waitForAI(() => aiStrategicAction(u), thinkMs);
    }
}

function setActionPanel(title, hint, interactive = false) {
    const box = document.getElementById('player-action-box');
    box.classList.toggle('active', interactive);
    box.classList.remove('move-warning');
    box.scrollTop = 0;
    document.getElementById('action-box-title').textContent = title;
    document.getElementById('action-box-desc').textContent = hint;
    const chooseAction = interactive && currentPhase.startsWith('action') && !pendingAction.type;
    document.querySelectorAll('#main-actions button').forEach(button => button.disabled = !chooseAction);
    if (chooseAction) window.InnTable?.moves();
}

// 仅当目标全部在视野之外时才定位，避免连续安置旅客时页面反复跳动。
function revealTarget(selector) {
    const targets = Array.from(document.querySelectorAll(selector));
    if (!targets.length || document.querySelector('dialog[open]')) return;
    window.InnTable?.reveal(targets);
}

function resetPendingAction() {
    pendingAction = { type: null, target: null, targets: [], targetCorpse: null, selectedHelpers: [] };
    const area = document.getElementById('interactive-actions');
    area.innerHTML = '';
    area.classList.add('hidden');
    document.querySelectorAll('.room-door').forEach(d => d.classList.remove('highlight'));
    document.querySelectorAll('.card').forEach(c => c.classList.remove('selected', 'highlight', 'payment-blocked'));
    document.querySelectorAll('.annex-slot-container').forEach(a => a.classList.remove('selected', 'highlight'));
}

function isAwaitingPayment() {
    return pendingAction.cost !== undefined;
}

function warnIfAwaitingPayment() {
    if (!isAwaitingPayment()) return false;
    logMessage("系统", "已进入支付帮工阶段，请先完成或取消当前行动。", "warn");
    return true;
}

function cancelPendingAction(reason = '') {
    resetPendingAction();
    logMessage("玩家", "取消了当前行动。", "player");
    runActionStep();
    if (reason) {
        document.getElementById('player-action-box').classList.add('move-warning');
        document.getElementById('action-box-desc').textContent = reason;
    }
}

// ==========================================
// 辅助多目标选择交互方法 (Butcher, Shopkeeper, Brewer, Archbishop)
// ==========================================
function toggleSelectedTarget(card) {
    let idx = pendingAction.targets.findIndex(t => t.id === card.id);
    if (idx !== -1) {
        pendingAction.targets.splice(idx, 1);
    } else {
        pendingAction.targets.push(card);
    }
    
    // 更新高亮样式
    document.querySelectorAll('.card').forEach(el => el.classList.remove('selected'));
    pendingAction.targets.forEach(t => {
        let el = document.getElementById(`hand-${t.id}`) || document.getElementById(`corpse-${t.id}`);
        if (el) el.classList.add('selected');
        
        rooms.forEach(r => {
            if (r.occupant && r.occupant.id === t.id) {
                let roomEl = document.querySelector(`#room-${r.id} .card`);
                if (roomEl) roomEl.classList.add('selected');
            }
        });
        
    });
    
    renderTargetConfirmArea();
}

function renderTargetConfirmArea() {
    const area = document.getElementById('interactive-actions');
    area.classList.remove('hidden');
    window.InnTable?.prices();
    const { type, targets } = pendingAction;
    const targetNames = targets.map(cardName).join("、") || "未选择";
    const min = actionCostForTargets(type, targets);
    const full = rawActionCost(type, targets);
    const cost = min === full ? min : `${min}–${full}`;
    const shortage = Math.max(0, min - player.hand.length);
    
    area.innerHTML = `
        <div style="font-size: 13px; margin-bottom: 10px;">
            <div>已选目标 · <strong>${targetNames}</strong></div>
            ${targets.length ? `<div>共需 ${cost} 张帮工牌${shortage ? '，还差 ' + shortage + ' 张' : ''}</div>` : ''}
        </div>
        <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary" onclick="cancelPendingAction()">取消行动</button>
            <button class="btn btn-primary" id="btn-confirm-targets" onclick="confirmTargets()" ${!targets.length || shortage ? 'disabled' : ''}>${type === 'bury' ? '选择别馆' : '确认选择目标'}</button>
        </div>
    `;
}

function confirmTargets() {
    if (isAwaitingPayment() || !pendingAction.targets.length) return;

    let totalCost = 0;
    let type = pendingAction.type;
    
    if (type === 'bribe') {
        totalCost = actionCostForTargets('bribe', pendingAction.targets);
    }
    else if (type === 'kill') {
        totalCost = actionCostForTargets('kill', pendingAction.targets);
    }
    else if (type === 'bury') {
        if (!pendingAction.targets.length || pendingAction.targetCorpse) return;
        return promptBurialSlot();
    }
    
    beginActionPayment(totalCost);
}

function finishPlayerAction() {
    if (isAwaitingPayment() && (pendingAction.selectedHelpers.length < pendingAction.cost
        || pendingAction.selectedHelpers.length > pendingAction.maxCost)) {
        logMessage("系统", "尚未选择足够的帮工牌，不能执行行动。", "warn");
        return;
    }

    if (pendingAction.type === 'bury' && !validBurialPlan()) {
        cancelPendingAction("别馆容量或目标已经改变，请重新选择。");
        return;
    }

    if (pendingAction.type === 'build' && !validBuildTarget(pendingAction.targets[0])) {
        return cancelPendingAction('这个目标已无法建造。');
    }
    // Free cards still consume an action. Confirm before offering optional objects.
    if (!isAwaitingPayment() && window.InnTable) return InnTable.confirmFree(resolvePlayerAction);
    resolvePlayerAction();
}

function resolvePlayerAction() {
    if (expansionOptions.objects && player.objects.length) return chooseActionObjects(commitPlayerAction);
    commitPlayerAction();
}

function commitPlayerAction() {
    // 扣除打出的帮工
    const mayKeep = optionalReturnAnnex();
    const returnAllHelpers = !!objectEffects.returnHelpersFor[pendingAction.type];
    pendingAction.selectedHelpers.forEach(helper => {
        let idx = player.hand.findIndex(h => h.id === helper.id);
        if (idx !== -1) {
            player.hand.splice(idx, 1);
        }
        const trained = helper.aptitude === pendingAction.type;
        const retained = mayKeep && !pendingAction.releaseHelpers?.has(helper.id);
        const returned = trained || returnAllHelpers || retained;
        window.TableFX?.helper(helper, returned);
        if (returned) {
            player.hand.push(helper);
            if (!returnAllHelpers) logMessage("玩家", `${cardName(helper)}因${trained ? '特长匹配' : mayKeep}返回手牌。`, "player");
        } else if (helper.role === 'peasant') {
            bistro.push(helper);
            logMessage("系统", "帮手农民返回了小酒馆。", "system");
        } else {
            exitStack.push(helper);
        }
    });

    if (returnAllHelpers && pendingAction.selectedHelpers.length > 0) {
        logMessage("玩家", "由于别馆/道具效果，本次打出的帮工全部回到了手牌。", "player");
        objectEffects.returnHelpersFor[pendingAction.type] = false;
    }

    // 执行对应的实体变化 (支持多目标处理)
    let targets = pendingAction.targets || [pendingAction.target];
    // 目标可能在客房、拖车（原版视同客房）或小酒馆——统一清除占位
    const clearGuestSpot = (t) => {
        let room = rooms.find(r => r.occupant && r.occupant.id === t.id);
        if (room) { room.occupant = null; return { anchor: document.getElementById('room-' + room.id), ownerKey: room.key }; }
        let trailer = player.annexes.find(a => a.card.isTrailer && a.occupant && a.occupant.id === t.id);
        if (trailer) { trailer.occupant = null; return { anchor: document.getElementById('player-annexes'), ownerKey: 'player' }; }
        for (let u of aiUncles) {
            let tr = (u.annexes || []).find(a => a.card.isTrailer && a.occupant && a.occupant.id === t.id);
            if (tr) { tr.occupant = null; return { anchor: document.getElementById('uncle-box-' + u.idx), ownerKey: u.idx }; }
        }
        let bIdx = bistro.findIndex(p => p.id === t.id);
        if (bIdx !== -1) bistro.splice(bIdx, 1);
        return { anchor: document.getElementById('player-action-box'), ownerKey: null };
    };
    // 玩家动了某位叔叔地盘上的客人 -> 那位叔叔记仇 + 当场抱怨（拟人）
    const angerOwner = (ownerKey) => {
        if (typeof ownerKey !== 'number' || !aiUncles[ownerKey]) return;
        let u = aiUncles[ownerKey];
        u.grudge = { vs: 'player', heat: Math.min(6, ((u.grudge && u.grudge.heat) || 0) + 2) };
        uncleReact('playerRobMyRoom', u);
    };
    if (pendingAction.type === 'bribe' && targets[0]?.role === 'peasant') {
        const take = targets.length;
        const recruits = bistro.splice(0, take);
        player.hand.push(...recruits);
        logMessage("玩家", `从小酒馆拉拢了 ${take} 名农民，未消耗帮工。`, "player");
        playEffect('bribe', '农民×' + take, document.querySelector('.bistro-box'), recruits[0], document.getElementById('player-hand'));
    } else if (pendingAction.type === 'bribe') {
        targets.forEach(t => {
            let spot = clearGuestSpot(t);
            angerOwner(spot.ownerKey);
            delete t.hasCoffee;
            player.hand.push(t);
            logMessage("玩家", `成功拉拢帮凶 ${t.name} 入手！`, "player");
            playEffect('bribe', t.name, spot.anchor, t, document.getElementById('player-hand'));
        });
    }
    else if (pendingAction.type === 'build') {
        let singleTarget = targets[0] || pendingAction.target;
        let origin = document.getElementById('hand-' + singleTarget.id);
        let handIdx = player.hand.findIndex(h => h.id === singleTarget.id);
        if (handIdx !== -1) player.hand.splice(handIdx, 1);
        else {
            const source = allOccupiedSpots().find(s => s.occupant === singleTarget);
            origin = document.getElementById(source.anchorId);
            source.clear();
            const i = player.objects.findIndex(o => o.effect === 'build_from_room');
            player.objects.splice(i, 1);
            logMessage('道具', `使用独轮车，直接建造了${source.label}旅客的别馆。`, 'player');
        }
        player.annexes.push({ card: singleTarget, buried: [] });
        logMessage("玩家", `成功建立了别馆 [${singleTarget.annexName}]！`, "player");
        playEffect('build', singleTarget.annexName, origin, singleTarget, document.getElementById('player-annexes'));
        triggerAnnexImmediateEffect(singleTarget, pendingAction.buildRoom);
    } 
    else if (pendingAction.type === 'kill') {
        targets.forEach(t => {
            let spot = clearGuestSpot(t);
            angerOwner(spot.ownerKey);
            t.isDead = true;
            const inWell = objectEffects.well === t;
            if (inWell) {
                removedStack.push(t);
                const amount = Math.floor(t.loot / 2);
                const gained = addPlayerCash(amount);
                objectEffects.well = null;
                logMessage("玩家", `用 [井] 处理了 ${t.name}，立即获得 ${cashReceipt(gained, amount)}。`, "player");
            } else {
                player.corpses.push(t);
                logMessage("玩家", `刺杀了 ${t.name}！尸体已移入您的未埋尸体堆。`, "player");
            }
            playEffect('kill', t.name, spot.anchor, t, document.getElementById(inWell ? 'player-objects-section' : 'player-corpses'));
        });
        uncleReact('playerKill');
    }
    else if (pendingAction.type === 'bury') {
        for (const placement of pendingAction.burials) executeBurial(placement);
    }

    if (pendingAction.type === 'bury') {
        objectEffects.quicklime = null;
    }

    if (!spectatorMode) window.InnLedger?.action(pendingAction, player);
    resetPendingAction();
    advanceTurn();
}

function advanceTurn() {
    let next = (activeActorIdx + 1) % playerCount;
    if (next === firstActorIdx) {
        // 本动作轮所有人都走完
        if (actionNumber === 1) {
            actionNumber = 2;
            activeActorIdx = firstActorIdx;
            runActionStep();
        } else {
            runPhaseMorning();
        }
    } else {
        activeActorIdx = next;
        runActionStep();
    }
}

// --- 别馆与现金奖励瞬发逻辑 ---
function triggerAnnexImmediateEffect(card, selectedRoom) {
    if (card.annexName.includes("菜园")) {
        let redCount = player.annexes.filter(a => a.card.color === "artisan-red").length;
        addPlayerCash(redCount);
        logMessage("玩家", `菜园效果：立刻获得当前红色别馆数 ${redCount}F！`, "player");
    } 
    else if (card.annexName.includes("报摊")) {
        let blueCount = player.annexes.filter(a => a.card.color === "merchant-blue").length;
        addPlayerCash(blueCount);
        logMessage("玩家", `报摊效果：立刻获得当前蓝色别馆数 ${blueCount}F！`, "player");
    }
    else if (card.annexName.includes("祭坛")) {
        let purpleCount = player.annexes.filter(a => a.card.color === "religious-purple").length;
        addPlayerCash(purpleCount);
        logMessage("玩家", `祭坛效果：立刻获得当前紫色别馆数 ${purpleCount}F！`, "player");
    }
    else if (card.annexName.includes("厢房") || card.annexName.includes("客房服务")) {
        const room = selectedRoom || buildRoomChoices(card)[0];
        if (!room) {
            logMessage("系统", "没有可放置标记的客房。", "system");
        } else if (card.annexName.includes("厢房")) {
            room.key = 'player';
            syncAIKeys();
            logMessage("玩家", `你用自己的钥匙替换了 ${room.id} 号房的中立钥匙。`, "player");
        } else {
            setRoomService(room, 'player');
            logMessage("玩家", `已在 ${room.id} 号房布置客房服务。下次入住时收取服务费。`, "player");
        }
    }
    else if (card.annexName.includes("豪华吊灯") || card.annexName.includes("豪华餐厅") || card.annexName.includes("特大号床") || card.annexName.includes("凉亭") || card.annexName.includes("公园") || card.annexName.includes("马厩") || card.annexName.includes("杂货铺") || card.annexName.includes("主教区")) {
        let bonus = 0;
        if (card.annexName.includes("豪华吊灯")) bonus = 4;
        if (card.annexName.includes("特大号床")) bonus = 6;
        if (card.annexName.includes("豪华餐厅")) bonus = 9;
        if (card.annexName.includes("凉亭")) bonus = 18;
        if (card.annexName.includes("公园")) bonus = 4;
        if (card.annexName.includes("马厩")) bonus = 4;
        if (card.annexName.includes("杂货铺")) bonus = 4;
        if (card.annexName.includes("主教区")) bonus = 4;
        addPlayerCash(bonus);
        logMessage("玩家", `建造别馆现金大礼包：立刻获得了 ${bonus}F 赃款！`, "player");
    }

    if (card.annexName.includes("嘉年华摊位")) {
        logMessage("玩家", "嘉年华摊位开张：此后每当有嘉年华旅客入住旅馆，你将获得 3F。", "player");
    } else if (card.annexName.includes("丝绸农场")) {
        let count = rooms.filter(r => r.key === 'player' && r.occupant).length;
        addPlayerCash(count * 3);
        logMessage("玩家", `丝绸农场根据自家住客获得 ${count * 3}F。`, "player");
    } else if (card.annexName.includes("酒桶")) {
        let count = rooms.filter(r => r.key === 'neutral' && r.occupant).length;
        addPlayerCash(count * 3);
        logMessage("玩家", `酒桶根据中立住客获得 ${count * 3}F。`, "player");
    } else if (card.annexName.includes("马车站")) {
        addPlayerCash(6);
        logMessage("玩家", "【自制】马车站建成，立刻获得 6F。", "player");
    } else if (card.annexName.includes("珠宝室")) {
        addPlayerCash(8);
        logMessage("玩家", "【自制】珠宝室建成，立刻获得 8F。", "player");
    } else if (card.annexName.includes("档案室")) {
        addPlayerCash(4);
        logMessage("玩家", "【自制】档案室建成，立刻获得 4F。", "player");
    } else if (card.annexName.includes("交易所") && player.cash >= 10) {
        player.cash -= 10;
        player.checks += 1;
        logMessage("玩家", "【自制】交易所建成，立刻用 10F 买入 1 张支票。", "player");
        studyFollowExchange('player'); // 兑票动作：触发[书房]跟随
    }
}

// --- 夜晚动作：拉拢 (Bribe) ---
function initiateBribe() {
    resetPendingAction();
    pendingAction.type = 'bribe';
    logMessage("系统", "您选择了【拉拢帮凶】行动。请点击客房中的旅客或大堂酒馆的农民进行收买。", "system");
    renderUI();
    showTargetPrompt();
}

function peasantBribeLimit(seat) {
    return seat.annexes.some(a => a.card.annexName.includes("啤酒厂")) ? 4 : 2;
}

function handleBribeSelect(card, count = 1) {
    if (pendingAction.type !== 'bribe' || warnIfAwaitingPayment()) return;

    if (card.role === 'peasant') {
        if (!Number.isInteger(count) || count < 1 || count > Math.min(peasantBribeLimit(player), bistro.length)) return;
        pendingAction.targets = bistro.slice(0, count);
        finishPlayerAction();
    } else if (player.annexes.some(a => a.card.annexName.includes("商铺"))) {
        toggleSelectedTarget(card);
    } else {
        pendingAction.targets = [card];
        beginActionPayment(actionCostForTargets('bribe', card));
    }
}

// --- 夜晚动作：建造 (Build) ---
// 钥匙和客房服务使用同一组八枚标记。埋入第一具尸体时，拖车归还标记。
function remainingKeyCount(seat) {
    const key = seat === player ? 'player' : seat.idx;
    const used = rooms.reduce((n, room) => n + Number(room.key === key)
        + Number(room.serviceOwner === key), 0);
    return 8 - used - seat.annexes.filter(a => a.card.isTrailer && !a.buried.length).length;
}

function canBuildAnnex(card, seat = player) {
    return !!card && card.role !== 'peasant' && card.role !== 'police' && !card.noAnnex
        && (!card.isTrailer || remainingKeyCount(seat) > 0);
}

function validBuildTarget(card) {
    if (!canBuildAnnex(card)) return false;
    return player.hand.includes(card) || (!card.hasCoffee
        && player.objects.some(o => o.effect === 'build_from_room')
        && allOccupiedSpots().some(s => s.occupant === card));
}

function initiateBuild() {
    resetPendingAction();
    pendingAction.type = 'build';
    logMessage("系统", "您选择了【建造别馆】行动。请点击您手牌中的旅客卡牌（农民和警察无法被建造）。", "system");
    renderUI();
    showTargetPrompt();
}

function buildRoomChoices(card) {
    if (remainingKeyCount(player) <= 0) return [];
    if (card.annexName.includes("厢房")) return rooms.filter(r => r.key === 'neutral');
    if (card.annexName.includes("客房服务")) return rooms.filter(r => isOpenRoom(r) && !roomHasService(r));
    return [];
}

function chooseBuildRoom(room) {
    if (!pendingAction.roomChoices?.includes(room)) return;
    pendingAction.buildRoom = room;
    delete pendingAction.roomChoices;
    beginActionPayment(actionCostForTargets('build', pendingAction.targets));
}

function handleBuildSelect(card) {
    if (pendingAction.type !== 'build' || warnIfAwaitingPayment()) return;
    if (!validBuildTarget(card)) {
        logMessage("系统", "请选择有别馆的旅客。建造拖车还需一枚空闲钥匙。", "warn");
        return;
    }
    pendingAction.targets = [card];
    
    beginActionPayment(actionCostForTargets('build', card));
}

// --- 夜晚动作：刺杀 (Kill) ---
function initiateKill() {
    resetPendingAction();
    pendingAction.type = 'kill';
    logMessage("系统", "您选择了【刺杀房客】行动。请点击客房中的旅客进行谋杀。", "system");
    renderUI();
    showTargetPrompt();
}

function handleKillSelect(card) {
    if (pendingAction.type !== 'kill' || card.hasCoffee || warnIfAwaitingPayment()) return;
    
    let hasButcher = player.annexes.some(a => a.card.annexName.includes("肉铺"));
    if (hasButcher && card.role !== 'peasant') {
        toggleSelectedTarget(card);
    } else {
        pendingAction.targets = [card];
        beginActionPayment(actionCostForTargets('kill', card));
    }
}

// --- 夜晚动作：埋葬 (Bury) ---
function initiateBury() {
    resetPendingAction();
    if (player.corpses.length === 0) {
        document.getElementById('player-action-box').classList.add('move-warning');
        document.getElementById('action-box-desc').textContent = '你没有待埋葬的尸体，请选择其他行动。';
        return;
    }
    pendingAction.type = 'bury';
    
    let hasArchbishop = player.annexes.some(a => a.card.annexName.includes("地下墓室"));
    if (hasArchbishop) {
        logMessage("系统", "大主教别馆：您可以点击选择多具尸体一起埋葬。", "system");
    } else {
        logMessage("系统", "请先从您的未埋尸体堆中点击一具尸体。", "system");
    }
    
    renderUI();
    showTargetPrompt();
}

function handleCorpseSelect(corpse) {
    if (pendingAction.type !== 'bury' || warnIfAwaitingPayment() || pendingAction.targetCorpse) return;
    if (player.annexes.some(a => a.card.annexName.includes("地下墓室")) && player.corpses.length > 1) {
        toggleSelectedTarget(corpse);
        return;
    }
    pendingAction.targets = [corpse];
    promptBurialSlot();
}

// Reservations are provisional until the whole action, including payment, is confirmed.
function burialSlot({ uncleIdx, annexIndex }) {
    const owner = uncleIdx === undefined ? player : aiUncles[uncleIdx];
    return owner?.annexes[annexIndex];
}
function canReserveBurial(slot, corpse, isOwn, reservations = pendingAction.burials || []) {
    if (!slot || !corpse || (isOwn && corpse.specialBurial === 'bearded')) return false;
    if (slot.card.isTrailer && slot.occupant) return false;
    const reserved = reservations.reduce((count, plan) =>
        count + (burialSlot(plan) === slot ? burialSlotsNeeded(plan.corpse) : 0), 0);
    return effectiveBuried(slot) + reserved + burialSlotsNeeded(corpse) <= getAnnexCapacity(slot.card);
}
function validBurialPlan() {
    const { burials, targets } = pendingAction;
    if (!burials?.length || burials.length !== targets.length || new Set(targets).size !== targets.length) return false;
    return burials.every((plan, i) => plan.corpse === targets[i] && player.corpses.includes(plan.corpse)
        && canReserveBurial(burialSlot(plan), plan.corpse, plan.uncleIdx === undefined, burials.slice(0, i)));
}
function promptBurialSlot() {
    const plan = pendingAction.burials ??= [];
    const corpse = pendingAction.targetCorpse = pendingAction.targets[plan.length];
    const own = player.annexes.some(slot => canReserveBurial(slot, corpse, true));
    const away = aiUncles.some(u => u.annexes.some(slot => canReserveBurial(slot, corpse, false)));
    if (!own && !away && !plan.length) return cancelPendingAction(`没有可安葬${cardName(corpse)}的别馆。`);
    const count = pendingAction.targets.length;
    const hint = !own && !away ? '没有合适的空位，请退回上一步。'
        : !own ? '选择对手的别馆，双方平分收益。' : away ? '选择自己的别馆，或与对手平分收益。' : '选择自己的别馆。';
    renderUI();
    setActionPanel(`${cardName(corpse)} · 选择别馆${count > 1 ? ' ' + (plan.length + 1) + '/' + count : ''}`, hint, true);
    const area = document.getElementById('interactive-actions');
    area.classList.remove('hidden');
    area.innerHTML = `<div style="display:flex;gap:8px">${plan.length ? '<button class="btn btn-secondary" onclick="pendingAction.burials.pop();promptBurialSlot()">上一步</button>' : ''}
        <button class="btn btn-secondary" onclick="cancelPendingAction()">取消行动</button></div>`;
    revealTarget('.annex-slot-container.highlight, .uncle-annex-chip.highlight');
}
function handleAnnexSlotSelect(annexIndex, uncleIdx) {
    const corpse = pendingAction.targetCorpse;
    if (pendingAction.type !== 'bury' || !corpse || warnIfAwaitingPayment()) return;
    const plan = { corpse, annexIndex, uncleIdx };
    if (!canReserveBurial(burialSlot(plan), corpse, uncleIdx === undefined)) return;
    pendingAction.burials.push(plan);
    if (pendingAction.burials.length < pendingAction.targets.length) return promptBurialSlot();
    pendingAction.target = plan;
    pendingAction.targetCorpse = null;
    beginActionPayment(actionCostForTargets('bury', pendingAction.targets));
}

// --- 支付环节交互 ---
function beginActionPayment(cost) {
    let blockedIds = new Set();
    if (pendingAction.type === 'build') {
        pendingAction.targets.forEach(t => blockedIds.add(t.id));
    }
    let availableHelpers = player.hand.filter(c => !blockedIds.has(c.id));

    if (availableHelpers.length < cost) {
        const hint = `需要 ${cost} 张帮工牌，当前可用 ${availableHelpers.length} 张。请另选目标。`;
        logMessage("系统", hint, "warn");
        cancelPendingAction(hint);
        return;
    }

    const { type, targets } = pendingAction;
    // 在扣费前选择标记位置，中途取消不会改变客房或手牌。
    if (type === 'build' && !pendingAction.buildRoom) {
        const choices = buildRoomChoices(targets[0]);
        if (choices.length > 1) {
            pendingAction.roomChoices = choices;
            const service = targets[0].annexName.includes("客房服务");
            renderUI();
            setActionPanel(service ? '布置客房服务' : '领取客房钥匙',
                service ? '请选择一间尚无服务的开放客房，可以选他人的房间。' : '请选择一间中立客房，替换它的白色钥匙。', true);
            const area = document.getElementById('interactive-actions');
            area.classList.remove('hidden');
            area.innerHTML = '<button class="btn btn-secondary" onclick="cancelPendingAction()">取消行动</button>';
            revealTarget('.room-door.highlight');
            return;
        }
        pendingAction.buildRoom = choices[0];
    }

    // 扩展 p.13 的熊笼也可选择不使用。
    const optional = ['bribe', 'build', 'bury', 'kill'].includes(type);
    const fullCost = rawActionCost(type, targets);
    const maxCost = optional ? Math.min(fullCost, availableHelpers.length) : cost;
    if (!cost && maxCost <= 0) {
        finishPlayerAction();
        return;
    }

    pendingAction.cost = cost;
    pendingAction.maxCost = maxCost;
    pendingAction.selectedHelpers = [];
    const roomHint = pendingAction.buildRoom ? ` · ${pendingAction.buildRoom.id} 号房` : '';
    setActionPanel('支付帮工牌', `目标 · ${targets.map(cardName).join('、')}${roomHint}`, true);
    renderUI();
    renderInteractivePaymentArea();
    revealTarget('#player-hand .card.highlight');
}

function optionalReturnAnnex() {
    const name = {bury: '小教堂', bribe: '密室'}[pendingAction.type];
    return name && player.annexes.some(a => a.card.annexName.includes(name)) ? name : '';
}
function returnOptions() {
    const annex = optionalReturnAnnex();
    if (!annex || objectEffects.returnHelpersFor[pendingAction.type]) return '';
    pendingAction.releaseHelpers ??= new Set();
    return pendingAction.selectedHelpers.map((helper, i) => helper.aptitude === pendingAction.type ? '' :
        `<label class="chapel-option"><input type="checkbox" ${pendingAction.releaseHelpers.has(helper.id) ? '' : 'checked'}
            onchange="toggleHelperReturn(${i}, this.checked)">${annex}保留${cardName(helper)}（第 ${i+1} 张）</label>`).join('');
}
function toggleHelperReturn(index, keep) {
    const id = pendingAction.selectedHelpers[index].id;
    if (keep) pendingAction.releaseHelpers.delete(id);
    else pendingAction.releaseHelpers.add(id);
    const card = pendingAction.selectedHelpers[index];
    const el = document.getElementById('hand-' + id);
    el.dataset.outcome = paymentOutcome(card);
    el.setAttribute('aria-description', el.dataset.outcome);
}

function paymentOutcome(card) {
    const type = pendingAction.type;
    if (card.aptitude === type) return '特长回手';
    if (optionalReturnAnnex() && !pendingAction.releaseHelpers?.has(card.id)) return '别馆回手';
    if (!uncleHasReturnAllAnnex(player, type) && player.objects.some(o => o.effect === uncleReturnObjectEffect(type))) return '可用道具';
    return card.role === 'peasant' ? '回酒馆' : '离店';
}

function renderInteractivePaymentArea() {
    if (window.InnHelpers) return InnHelpers.render();
    const area = document.getElementById('interactive-actions');
    area.classList.remove('hidden');
    let helperNames = pendingAction.selectedHelpers.map(cardName).join("、") || "尚未选择";
    const { cost, maxCost, selectedHelpers } = pendingAction;
    const required = cost === maxCost ? cost : `${cost}–${maxCost}`;
    
    area.innerHTML = `
        <div style="font-size: 13px; margin-bottom: 10px;">
            <div>已选 ${selectedHelpers.length} / ${required} 张 · <strong>${helperNames}</strong></div>
            ${returnOptions()}
            ${cost < maxCost ? '<div>可放弃别馆折扣，多打出帮工。</div>' : ''}
        </div>
        <div style="display: flex; gap: 8px;">
            <button class="btn btn-secondary" onclick="cancelPendingAction()">取消行动</button>
            <button class="btn btn-primary" id="btn-confirm-action" onclick="finishPlayerAction()" disabled>确认执行</button>
        </div>
    `;
    
    if (selectedHelpers.length >= cost && selectedHelpers.length <= maxCost) {
        document.getElementById('btn-confirm-action').disabled = false;
    }
}

function selectHelperCard(card, redraw = true) {
    if (!pendingAction.type || pendingAction.cost === undefined) return;
    if (!player.hand.some(h => h.id === card.id)) return;
    if (pendingAction.type === 'build' && pendingAction.targets.some(t => t.id === card.id)) {
        logMessage("系统", "正在建造的目标卡不能同时作为支付费用的帮工。", "warn");
        return;
    }
    
    const el = document.getElementById('hand-' + card.id);
    let isSelected = pendingAction.selectedHelpers.some(h => h.id === card.id);
    
    if (isSelected) {
        pendingAction.selectedHelpers = pendingAction.selectedHelpers.filter(h => h.id !== card.id);
        el.classList.remove('selected');
        el.setAttribute('aria-pressed', 'false');
    } else {
        if (pendingAction.selectedHelpers.length < pendingAction.maxCost) {
            pendingAction.selectedHelpers.push(card);
            el.classList.add('selected');
            el.setAttribute('aria-pressed', 'true');
        }
    }
    
    if (redraw) renderInteractivePaymentArea();
}

function showTargetPrompt() {
    const prompts = {
        bribe: ['拉拢帮凶', bistro.length ? '选择一位旅客，或从小酒馆拉拢农民。' : '选择高亮客房中的一位旅客。', '.room-door.highlight, .annex-slot-container.highlight, .uncle-annex-chip.highlight, #peasant-bribe-list button'],
        kill: ['刺杀旅客', '选择高亮区域中的一位旅客。', '.room-door.highlight, .annex-slot-container.highlight, .uncle-annex-chip.highlight, #peasant-bribe-list button'],
        build: ['建造别馆', player.objects.some(o => o.effect === 'build_from_room') ? '选择手牌建造，或使用独轮车建造高亮客房、拖车中旅客的别馆。' : '选择一张高亮的旅客牌建造别馆。', '#player-hand .card.highlight, .room-door.highlight, .annex-slot-container.highlight, .uncle-annex-chip.highlight'],
        bury: ['埋藏尸体', player.corpses.length > 1 && discCount('地下墓室') ? '可选择多具尸体，再为每具指定别馆。' : '选择待埋葬的尸体，再选择别馆。', '#player-corpses .card.highlight']
    };
    const [title, hint, selector] = prompts[pendingAction.type];
    if (!document.querySelector(selector)) {
        cancelPendingAction(pendingAction.type === 'build' ? '暂无可建造的旅客。请先拉拢带有别馆的旅客。' : '当前没有可选目标，请选择其他行动。');
        return;
    }
    setActionPanel(title, hint, true);
    const area = document.getElementById('interactive-actions');
    area.classList.remove('hidden');
    area.innerHTML = `
        <button class="btn btn-secondary" onclick="cancelPendingAction()">取消行动</button>
    `;
    revealTarget(selector);
}

// --- 夜晚操作：洗钱 (Pass/Launder) ---
function initiateLaunder() {
    resetPendingAction();
    pendingAction.type = 'launder';
    pendingAction.checkDelta = 0;
    renderLaunderPreview();
    document.getElementById('launder-modal').classList.remove('hidden');
}

function renderLaunderPreview() {
    const delta = pendingAction.checkDelta;
    document.getElementById('launder-cash-display').textContent = player.cash - 10 * delta;
    document.getElementById('launder-checks-display').textContent = player.checks + delta;
    const confirm = document.getElementById('launder-confirm');
    if (confirm) confirm.textContent = !delta ? '直接跳过' : `确认${delta > 0 ? '购买' : '兑现'} ${Math.abs(delta)} 张支票`;
}

function adjustLaunder(type) {
    if (pendingAction.type !== 'launder') return;
    const delta = pendingAction.checkDelta + (type === 'buy-check' ? 1 : -1);
    const cash = player.cash - 10 * delta;
    if (cash < 0 || cash > 40 || player.checks + delta < 0) return;
    pendingAction.checkDelta = delta;
    renderLaunderPreview();
}

function cancelLaunder() {
    if (pendingAction.type !== 'launder') return;
    document.getElementById('launder-modal').classList.add('hidden');
    cancelPendingAction();
}

function confirmLaunder() {
    if (pendingAction.type !== 'launder') return;
    document.getElementById('launder-modal').classList.add('hidden');
    const delta = pendingAction.checkDelta;
    if (delta) {
        player.cash -= 10 * delta;
        player.checks += delta;
        const detail = delta > 0 ? `花费 ${10 * delta}F 购买 ${delta} 张支票` : `兑现 ${-delta} 张支票，获得 ${-10 * delta}F`;
        logMessage("玩家", `${detail}。`, "player");
        playEffect('launder', delta > 0 ? '支票 +' + delta : '现金 +' + (-delta * 10) + 'F', document.querySelector('.player-wealth-box'));
        if (delta > 0) studyFollowExchange('player');
    } else {
        logMessage("玩家", "跳过本次行动。", "player");
    }
    if (!spectatorMode) window.InnLedger?.action(pendingAction, player);
    resetPendingAction();
    advanceTurn();
}

// ==========================================
// 邪恶叔叔 AI 行动核心逻辑
// ==========================================
// ==========================================
// 策略叔叔（真人级）：审时度势地选择行动，而非翻固定行动卡
// ==========================================
function aiThink(self, text) {
    if (typeof self === 'string') { text = self; } // 向后兼容单参调用
    const el = document.getElementById('ai-drawn-card');
    if (el) el.innerText = '策略决策';
    logMessage("AI", text, "ai");
}

// 全局观念：早/中/晚阶段——早期重扩张与稳定收入，后期重抢劫与落袋
function getRoundPhase() {
    if (seasonNum >= 2) return 'late';
    return roundNum <= 2 ? 'early' : 'mid';
}
// 每档难度的策略性格（同一套引擎、不同权重，使 4 档各有性格又都有大局观）
// synergy：对「基于自己已建建筑调整后续行动」的领悟程度（1=完全协同思维，0=完全不懂）
const AI_PROFILES = {
    silly:      { kill: 1.0,  bribe: 0.2, room: 0.7, service: 0.7, deny: 0.2, launderAt: 36, synergy: 0.25 },
    scheming:   { kill: 0.9,  bribe: 1.2, room: 0.9, service: 0.9, deny: 0.7, launderAt: 34, synergy: 0.7 },
    murderous:  { kill: 1.3,  bribe: 0.5, room: 0.7, service: 0.7, deny: 0.9, launderAt: 34, synergy: 0.7 },
    mastermind: { kill: 1.15, bribe: 1.0, room: 1.0, service: 1.0, deny: 1.0, launderAt: 32, synergy: 1.0 },
    // 学习叔叔：先由 ml/alphazero_long_train.js 做 AlphaZero 风格长训，
    // 再用 ml/opt_ml_uncle.js 在当前真实 AI 引擎上做 ES 增量训练。
    // 历史版本评估见主线 ml/pr8-validation.json，规则变动后需重新测试。
    ml: {
        kill: 0.857, bribe: 1.016, room: 1.609, service: 1.119, deny: 0.96, launderAt: 24, synergy: 0.336,
        phase: {
            early: { kill: 1.137, room: 2.286, service: 1.855 },
            mid:   { kill: 0.776, room: 0.142, service: 1.127 },
            late:  { kill: 1.863, room: 0.05, service: 0.411 },
        },
    },
};
const PHASE_MOD = {
    early: { kill: 0.75, room: 1.8,  service: 1.7 },
    mid:   { kill: 1.0,  room: 1.0,  service: 1.0 },
    late:  { kill: 1.35, room: 0.25, service: 0.4 },
};

// 长线思维①：估算本局还剩多少轮——引擎型建筑的价值随剩余轮数折现
// （每轮消耗的旅客 ≈ 开放客房数；第一季度结束后离店堆会洗回成第二季度牌堆）
function estimateRemainingRounds() {
    let perRound = Math.max(1, openRoomCount());
    let r = Math.ceil(travelerDeck.length / perRound);
    if (seasonNum === 1) {
        // 第二季度牌堆 ≈ 当前离店堆 + 本季度还会流入离店堆的牌（按 7 折估算：部分被杀/拉拢/埋掉）
        let season2 = (exitStack.length + travelerDeck.length * 0.7);
        r += Math.ceil(season2 / perRound);
    }
    return Math.max(1, Math.min(14, r));
}

// 长线思维②：建筑协同——盘点自己已建的建筑，得到对各行动的倾向乘数
// 「我建了熊笼→杀人便宜→多杀」「我建了会客厅→拉拢便宜→多攒人」「有空坑→该去填」「没坑→先建坑」
function uncleSynergy(self, prof) {
    let w = (prof && prof.synergy !== undefined) ? prof.synergy : 1;
    const has = names => uncleDiscount(self, Array.isArray(names) ? names : [names]);
    let freeSlots = uncleFreeBuryCapacity(self);
    let syn = {
        kill: 1 + w * (0.25 * has("熊笼") + 0.12 * has("酒窖") + (freeSlots > 0 ? 0.18 : 0) + 0.2 * has("肉铺")),
        bribe: 1 + w * (0.25 * has("会客厅") + 0.18 * has("密室") + 0.1 * has("商铺")),
        build: 1 + w * (0.3 * has("车间")),
        bury: 1 + w * (0.15 * has("酒窖") + 0.18 * has("小教堂") + 0.1 * has("地下墓室")),
        notes: [],
    };
    // 没坑还压着尸体：杀人冲动降温，建坑冲动升温（在 plans 里另有 needSlots 加分，这里再压一道）
    if (self.corpses.length >= freeSlots && freeSlots === 0 && self.corpses.length > 0) {
        syn.kill *= (1 - 0.45 * w);
        syn.notes.push('坑不够，先别杀了');
    }
    if (w > 0.5) {
        if (has("熊笼")) syn.notes.push('熊笼在手，杀人省帮工');
        if (has("会客厅")) syn.notes.push('会客厅让拉拢更便宜');
        if (has("车间")) syn.notes.push('车间让扩建更划算');
    }
    return syn;
}

// ==========================================
// 真规则 AI：叔叔与人类同规则（帮工成本/手牌/别馆/埋尸/工资）
// ==========================================
// 叔叔的别馆折扣（与人类同款别馆效果）
function uncleDiscount(self, names) {
    return self.annexes.filter(a => names.some(n => a.card.annexName.includes(n))).length;
}
function uncleActionDiscount(self, type) {
    if (type === 'bribe') return uncleDiscount(self, ["会客厅"]);
    if (type === 'kill') return uncleDiscount(self, ["熊笼", "熊戏笼"]);
    if (type === 'build') return uncleDiscount(self, ["车间"]);
    if (type === 'bury') return uncleDiscount(self, ["酒窖"]);
    return 0;
}
function uncleActionCostForTargets(self, type, targets) {
    let list = Array.isArray(targets) ? targets : [targets];
    let raw = list.reduce((sum, card) => {
        if (!card) return sum;
        if (type === 'bribe' && card.role === 'peasant') return sum;
        return sum + getCardRank(card, type);
    }, 0);
    return Math.max(0, raw - uncleActionDiscount(self, type));
}
function uncleNetCost(self, type, card) {
    return uncleActionCostForTargets(self, type, card);
}
function uncleCanPay(self, cost, excludeId) {
    return self.hand.filter(c => c.id !== excludeId).length >= cost;
}
// 多目标只享受一份行动折扣。优先目标付不起时，跳过它继续看后面较低等级的旅客。
function affordableSpots(self, type, ranked) {
    let budget = self.hand.length + uncleActionDiscount(self, type);
    return ranked.filter(spot => {
        const rank = getCardRank(spot.occupant, type);
        if (rank > budget) return false;
        budget -= rank;
        return true;
    });
}
function uncleReturnObjectEffect(type) {
    return ({ build: 'return_build', bribe: 'return_bribe', kill: 'return_kill', bury: 'return_bury' })[type];
}
function uncleHasReturnAllAnnex(self, type) {
    return (type === 'bribe' && uncleDiscount(self, ["密室"]) > 0)
        || (type === 'bury' && uncleDiscount(self, ["小教堂"]) > 0);
}
// 计划用：支付 cost 张帮工的「真实损耗」估值（特长匹配回手≈0、农民回酒馆≈0.3、其余≈1.2）
function uncleHelperLoss(self, type, cost, excludeId) {
    if (cost > 0 && uncleHasReturnAllAnnex(self, type)) return 0;
    const pool = self.hand.filter(c => c.id !== excludeId);
    let loss = 0, used = pool.filter(c => c.aptitude === type).length;
    if (used >= cost) return 0;
    const returnEffect = uncleReturnObjectEffect(type);
    if (cost >= 2 && returnEffect && (self.objects || []).some(o => o.effect === returnEffect)) return 0.2;
    pool.filter(c => c.role === 'peasant' && c.aptitude !== type).forEach(() => { if (used < cost) { used++; loss += 0.3; } });
    let rest = pool.filter(c => c.aptitude !== type && c.role !== 'peasant').sort((a, b) => getCardRank(a, 'bribe') - getCardRank(b, 'bribe'));
    rest.forEach(() => { if (used < cost) { used++; loss += 1.2; } });
    return used >= cost ? loss : Infinity;
}
// 执行支付：与人类同规则（特长匹配回手 / 农民回酒馆 / 其余进离店堆）
// 长线：弃牌顺序按「建造价值升序」——最值钱的引擎建材（花园/会客厅/熊笼…）留到最后才舍得花
function uncleSpendHelpers(self, type, cost, excludeId) {
    if (cost <= 0) return { paid: [], returned: 0 };
    let pool = self.hand.filter(c => c.id !== excludeId);
    let chosen = [];
    const pick = c => { if (chosen.length < cost) chosen.push(c); };
    pool.filter(c => c.aptitude === type).forEach(pick);                                   // 特长匹配（回手，零损耗）
    pool.filter(c => c.role === 'peasant' && !chosen.includes(c)).forEach(pick);           // 农民（回酒馆）
    pool.filter(c => !chosen.includes(c) && c.aptitude !== type)
        .sort((a, b) => annexBuildValue(self, a) - annexBuildValue(self, b)).forEach(pick); // 杂牌按建造价值低者先弃
    if (chosen.length < cost) return null;
    let returnAll = uncleHasReturnAllAnnex(self, type);
    let returnEffect = uncleReturnObjectEffect(type);
    if (!returnAll && cost >= 2 && chosen.some(c => c.aptitude !== type)
        && returnEffect && (self.objects || []).some(o => o.effect === returnEffect)) {
        uncleConsumeObject(self, returnEffect);
        returnAll = true;
    }
    let returned = 0;
    chosen.forEach(helper => {
        let i = self.hand.findIndex(h => h.id === helper.id);
        if (i !== -1) self.hand.splice(i, 1);
        if (returnAll || helper.aptitude === type) { self.hand.push(helper); returned++; }
        else if (helper.role === 'peasant') bistro.push(helper);
        else exitStack.push(helper);
    });
    return { paid: chosen, returned };
}
// 叔叔别馆的空余埋尸位（占用中的拖车不算）
function uncleFreeBuryCapacity(self) {
    return self.annexes.reduce((s, a) => {
        if (a.card.isTrailer && a.occupant) return s;
        return s + Math.max(0, getAnnexCapacity(a.card) - effectiveBuried(a));
    }, 0);
}
// 叔叔建别馆的简单瞬发效果（颜色计数类 + 厢房）
function uncleAnnexImmediateEffect(self, card) {
    let selfKey = seatKeyOf(self);
    const colorCount = color => self.annexes.filter(a => a.card.color === color).length;
    if (card.annexName.includes("菜园")) addUncleCash(self, colorCount("artisan-red"));
    else if (card.annexName.includes("报摊")) addUncleCash(self, colorCount("merchant-blue"));
    else if (card.annexName.includes("祭坛")) addUncleCash(self, colorCount("religious-purple"));
    else if (card.annexName.includes("厢房") && remainingKeyCount(self) > 0) {
        let neutralRoom = rooms.find(r => r.key === 'neutral');
        if (neutralRoom) { neutralRoom.key = selfKey; syncAIKeys(); }
    }
    else if (card.annexName.includes("豪华吊灯")) addUncleCash(self, 4);
    else if (card.annexName.includes("特大号床")) addUncleCash(self, 6);
    else if (card.annexName.includes("豪华餐厅")) addUncleCash(self, 9);
    else if (card.annexName.includes("凉亭")) addUncleCash(self, 18);
    else if (card.annexName.includes("公园") || card.annexName.includes("马厩") || card.annexName.includes("杂货铺") || card.annexName.includes("主教区") || card.annexName.includes("档案室")) addUncleCash(self, 4);
    else if (card.annexName.includes("马车站")) addUncleCash(self, 6);
    else if (card.annexName.includes("珠宝室")) addUncleCash(self, 8);
    else if (card.annexName.includes("交易所") && self.cash >= 10) {
        self.cash -= 10; self.checks += 1;
    }
    else if (card.annexName.includes("客房服务") && remainingKeyCount(self) > 0) {
        let room = rooms.find(r => isOpenRoom(r) && r.key === selfKey && !roomHasService(r))
            || rooms.find(r => isOpenRoom(r) && !roomHasService(r));
        if (room) { setRoomService(room, selfKey); syncAIKeys(); }
    }
    else if (card.annexName.includes("丝绸农场")) {
        addUncleCash(self, rooms.filter(r => r.key === selfKey && r.occupant).length * 3);
    }
    else if (card.annexName.includes("酒桶")) {
        addUncleCash(self, rooms.filter(r => r.key === 'neutral' && r.occupant).length * 3);
    }
}
// 别馆「建造时确定的即时现金」——这部分任何阶段都全额值钱（与慢回报引擎区分开）
function annexInstantCash(card) {
    const an = card.annexName || '';
    if (an.includes("凉亭")) return 18;
    if (an.includes("豪华餐厅")) return 9;
    if (an.includes("珠宝室")) return 8;
    if (an.includes("特大号床") || an.includes("马车站")) return 6;
    if (an.includes("豪华吊灯") || an.includes("档案室")
        || an.includes("公园") || an.includes("杂货铺") || an.includes("主教区") || an.includes("马厩")) return 4;
    return 0;
}

// 长线思维③：建造估值 = 即时现金 + 每轮收益×剩余轮数(折现) + 折扣×预期使用次数 + 终局加成
// → 前期(剩余轮数多)引擎建筑自然胜出，终局只有即时现金还值钱——AI 自己会"知道什么牌前期建"
function annexBuildValue(self, card) {
    if (!canBuildAnnex(card, self)) return 0;
    let an = card.annexName || '';
    let selfKey = seatKeyOf(self);
    let prof = AI_PROFILES[self.difficulty] || AI_PROFILES.mastermind;
    let R = estimateRemainingRounds();        // 剩余轮数（引擎价值的折现系数）
    let v = getAnnexCapacity(card) * (2.2 + Math.min(2, self.corpses.length)); // 埋尸容量：压着尸体时更值钱

    // ── 每轮收益类（引擎）：价值 = 每轮收益 × 剩余轮数 × 0.85（执行折扣） ──
    if (an.includes("花园")) v += 2 * R * 0.85;
    if (an.includes("客房服务")) v += 1.3 * R * 0.85;          // 平均住客等级 ≈1.3
    if (isDistillery(an)) v += Math.min(1, self.hand.length / 3) * R * 0.8;
    if (card.isTrailer) v += 1 * R * 0.7;                       // 拖车 1F/晨 + 上面已算容量
    if (an.includes("嘉年华摊位") && expansionOptions.carnies) v += 1.2 * R * 0.6;

    // ── 折扣类：价值 = 省 1 张帮工(≈1.2F) × 预期还会用几次（随性格与剩余轮数） ──
    let useRate = R * 0.5; // 每 2 轮用一次同类行动的保守估计
    if (an.includes("熊笼")) v += 1.2 * useRate * prof.kill;
    if (an.includes("会客厅")) v += 1.2 * useRate * prof.bribe;
    if (an.includes("车间")) v += 1.2 * Math.min(useRate, self.hand.filter(c => c.role !== 'peasant').length);
    if (an.includes("酒窖")) v += 1.2 * useRate * prof.kill * 0.8;  // 埋葬频率跟着杀人倾向走
    if (an.includes("密室") || an.includes("小教堂")) v += 1.0 * useRate * 0.6;
    if (an.includes("肉铺") || an.includes("地下墓室") || an.includes("商铺") || an.includes("啤酒厂")) v += 2;

    // ── 终局支票加成：越早建、之后攒的每张支票越值钱 ──
    if (an.includes("温室")) v += (self.checks + R / 3) * 3 * 0.7;

    // ── 颜色协同：即时计数类 + 终局离店堆计数类（离店堆还会随轮数增长） ──
    const myColor = c => self.annexes.filter(a => a.card.color === c).length;
    if (an.includes("菜园")) v += myColor("artisan-red") + 1;
    if (an.includes("报摊")) v += myColor("merchant-blue") + 1;
    if (an.includes("祭坛")) v += myColor("religious-purple") + 1;
    const exitColor = c => exitStack.filter(x => x.color === c).length;
    if (an.includes("公园")) v += (exitColor("artisan-red") + R * 0.8) * 4 * 0.25;
    if (an.includes("杂货铺")) v += (exitColor("merchant-blue") + R * 0.8) * 4 * 0.25;
    if (an.includes("主教区")) v += (exitColor("religious-purple") + R * 0.8) * 4 * 0.25;
    if (an.includes("马厩")) v += (exitColor("noble-green") + R * 0.8) * 4 * 0.25;

    // ── 即时现金：确定收益，原值计入 ──
    let instant = 0;
    if (an.includes("凉亭")) instant = 18;
    else if (an.includes("豪华餐厅")) instant = 9;
    else if (an.includes("珠宝室")) instant = 8;
    else if (an.includes("特大号床") || an.includes("马车站")) instant = 6;
    else if (an.includes("豪华吊灯") || an.includes("档案室")) instant = 4;
    if (an.includes("议事厅")) v += (self.checks + R / 3) * 2 * 0.7;
    if (an.includes("画廊")) v += annexColorCount(self) * 2 * 0.7;
    v += instant * 0.9;
    if (an.includes("厢房") && rooms.some(r => r.key === 'neutral')) v += 1.5 * R * 0.5; // 多一间房=每轮多租金/猎物
    if (an.includes("丝绸农场")) v += rooms.filter(r => r.key === selfKey && r.occupant).length * 3 * 0.9;
    if (an.includes("酒桶")) v += rooms.filter(r => r.key === 'neutral' && r.occupant).length * 3 * 0.9;
    return v;
}

// ==========================================
// 拟人层：四叔声线 / 反应台词 / 决策噪声 / 记仇
// ==========================================
// 每档难度一种"人格嗓音"——行动后偶尔来一句（不是每次，真人也不会一直说话）
const UNCLE_VOICE = {
    silly:      { kill: '嘿嘿，口袋里的钱归我啦！', bribe: '来当我的朋友嘛~', bury: '埋好埋好，没人看见。', launder: '存起来存起来！', pass: '今天手气不太好……', build: '盖个小房子！' },
    scheming:   { kill: '抱歉了，这只是生意。', bribe: '聪明人都站我这边。', bury: '干净利落，不留把柄。', launder: '账要做得漂亮。', pass: '我在等一个更好的时机。', build: '产业才是长久之计。' },
    murderous:  { kill: '刀子比嘴快。', bribe: '活人比死人贵，将就。', bury: '土够深，话就少。', launder: '血钱也是钱。', pass: '今晚的刀有点钝。', build: '多个埋人的地方总是好的。' },
    mastermind: { kill: '风险可控，动手。', bribe: '人脉即资产。', bury: '证据归零。', launder: '落袋为安才是赢。', pass: '按兵不动也是一步棋。', build: '这笔投资两轮回本。' },
    ml:         { kill: '这是当前期望值最高的一步。', bribe: '这张牌的边际价值很高。', bury: '该压平风险曲线了。', launder: '提前锁定收益。', pass: '当前局面没有正期望行动。', build: '长线收益，建。' },
};
function uncleSay(self, key) {
    if (Math.random() < 0.5) return; // 真人不会每步都说话
    let line = (UNCLE_VOICE[self.difficulty] || {})[key];
    if (line) logMessage("AI", `${self.name}悄声道："${line}"`, "ai");
}

// 对玩家行动的桌边反应（45% 概率开口，由在场叔叔随机一位/当事叔叔发言）
const UNCLE_REACTIONS = {
    playerKill:      { silly: '哇！你下手也太快了吧！', scheming: '啧，这单生意本来该是我的。', murderous: '好刀法……我喜欢。', mastermind: '有意思，你在抢节奏。', ml: '已记录：对手偏好高风险打法。' },
    playerRobMyRoom: { silly: '喂！那是我房里的客人！', scheming: '动我房里的人？你会后悔的。', murderous: '从我嘴里抢肉……我记住了。', mastermind: '抢我的房客？我会在账上讨回来。', ml: '更新策略：对你的目标加权报复。' },
    playerFined:     { silly: '哈哈哈，警察来抓你啦！', scheming: '看吧，手脚不干净就是这个下场。', murderous: '罚款？我从来不留活口也不留把柄。', mastermind: '风险管理不及格啊。', ml: '对手现金流受损，胜率上调。' },
    playerBuryInMine:{ silly: '诶？你怎么埋到我家来了！', scheming: '用我的地还分我钱，算你懂事。', murderous: '在我的地盘埋你的人……行，钱照分。', mastermind: '互利交易，接受。', ml: '收益共享，可接受。' },
    playerBigLoot:   { silly: '好多钱！我也想要！', scheming: '赚这么狠，小心夜路。', murderous: '下一个肥的就是你。', mastermind: '领先者会被针对的，自求多福。', ml: '检测到威胁，提升拆台权重。' },
};
function uncleReact(event, specificUncle) {
    if (!aiUncles.length || Math.random() < 0.45) return;
    let u = specificUncle || aiUncles[Math.floor(Math.random() * aiUncles.length)];
    let line = (UNCLE_REACTIONS[event] || {})[u.difficulty];
    if (line) logMessage("AI", `${u.name}："${line}"`, "ai");
}

// 决策噪声：按难度温度从高分计划里软抽样——高手近乎最优，傻叔叔更随性、永不可被完全预测
const DIFF_TEMP = { silly: 3.2, scheming: 1.4, murderous: 1.6, mastermind: 0.8, ml: 0.55 };
function pickPlanSoftmax(plans, diff) {
    let temp = DIFF_TEMP[diff] || 1.0;
    let top = plans.slice(0, 4);
    if (top.length <= 1 || top[0].score >= 50) return plans[0]; // 防爆仓洗钱等保命招保持确定
    let mx = top[0].score;
    let ws = top.map(p => Math.exp((p.score - mx) / temp));
    let sum = ws.reduce((a, b) => a + b, 0);
    let r = Math.random() * sum;
    for (let i = 0; i < top.length; i++) { r -= ws[i]; if (r <= 0) return top[i]; }
    return top[0];
}

function escapeHtml(value) {
    return String(value ?? '').replace(/[&<>"']/g, ch => ({
        '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
    })[ch]);
}

function seatKeyOf(seat) {
    return seat && seat.idx === 'player' ? 'player' : seat.idx;
}

function seatNameOf(seat) {
    let key = seatKeyOf(seat);
    return key === 'player' ? (player.name || '观察席AI') : (seat && seat.name) || actorName(key);
}

function actorAnchorEl(key) {
    if (key === 'player') return document.getElementById('player-annexes') || document.querySelector('.player-dashboard');
    return document.getElementById('uncle-box-' + key) || document.querySelector('.ai-status-box');
}

function seatAnchorEl(seat) {
    return actorAnchorEl(seatKeyOf(seat));
}

function seatOwnedRoomCount(seat) {
    return rooms.filter(r => r.key === seatKeyOf(seat)).length;
}

function resetCommentary() {
    castFeed = [];
    updateCommentaryBox();
}

function updateCommentaryBox() {
    const current = document.getElementById('commentary-current');
    const feed = document.getElementById('commentary-feed');
    const box = document.getElementById('commentary-box');
    if (!current || !feed) return;
    if (box) box.classList.toggle('muted', !liveCastEnabled);
    if (!liveCastEnabled) {
        current.innerHTML = '';
        feed.innerHTML = '';
        return;
    }
    if (castFeed.length === 0) {
        current.innerHTML = `
            <div class="cast-kicker">等待夜幕落下</div>
            <div class="cast-main">AI 行动时，这里会显示它选择的方案、原因和风险。</div>
        `;
        feed.innerHTML = '';
        return;
    }
    const top = castFeed[0];
    current.innerHTML = `
        <div class="cast-kicker">${escapeHtml(top.kicker)}</div>
        <div class="cast-main">${escapeHtml(top.main)}</div>
        ${top.details.length ? `<div class="cast-details">${top.details.map(d => `<span>${escapeHtml(d)}</span>`).join('')}</div>` : ''}
    `;
    feed.innerHTML = castFeed.slice(1, 8).map(item => `
        <div class="cast-item cast-${escapeHtml(item.kind)}">
            <div class="cast-time">${escapeHtml(item.time)}</div>
            <div>
                <strong>${escapeHtml(item.kicker)}</strong>
                <p>${escapeHtml(item.main)}</p>
            </div>
        </div>
    `).join('');
}

function castLine(kicker, main, kind = 'system', details = []) {
    if (!liveCastEnabled) return;
    const time = new Date().toLocaleTimeString('zh-CN', { hour12: false, hour: '2-digit', minute: '2-digit' });
    castFeed.unshift({ kicker, main, kind, details: details.filter(Boolean), time });
    if (castFeed.length > 16) castFeed.length = 16;
    updateCommentaryBox();
}

function planActionLabel(plan) {
    return ({
        kill: '刺杀',
        multi_kill: '连环刺杀',
        bribe: '拉拢',
        multi_bribe: '连环拉拢',
        peasants: '雇农民',
        bury: '埋尸',
        multi_bury: '连续埋尸',
        build: '建造别馆',
        launder: '洗钱',
        pass: '观望'
    })[plan.type] || plan.type;
}

function planTargetText(plan) {
    if (!plan) return '';
    if ((plan.type === 'kill' || plan.type === 'bribe') && plan.spot) {
        let c = plan.spot.occupant;
        return `${plan.spot.label}的${cardName(c)}（${c.loot}F）`;
    }
    if ((plan.type === 'multi_kill' || plan.type === 'multi_bribe') && plan.spots) {
        return plan.spots.map(s => `${s.label}的${cardName(s.occupant)}`).join('、');
    }
    if (plan.type === 'bury' && plan.corpse) return `${cardName(plan.corpse)}（${plan.corpse.loot}F）`;
    if (plan.type === 'multi_bury' && plan.burials) return plan.burials.map(b => cardName(b.corpse)).join('、');
    if (plan.type === 'build' && plan.card) return `${annexLabel(plan.card)} / ${cardName(plan.card)}`;
    if (plan.type === 'launder') return '10F 现金换 1 张支票';
    if (plan.type === 'peasants') return '小酒馆里的农民';
    return '';
}

function estimatePlanConfidence(plans, picked, diff) {
    let top = plans.slice(0, 4);
    if (!top.length) return 0;
    if (top.length === 1 || top[0].score >= 50) return picked === top[0] ? 100 : 0;
    let temp = DIFF_TEMP[diff] || 1.0;
    let mx = top[0].score;
    let weights = top.map(p => Math.exp((p.score - mx) / temp));
    let sum = weights.reduce((a, b) => a + b, 0);
    let idx = top.indexOf(picked);
    return idx === -1 ? 0 : weights[idx] / sum * 100;
}

function planReasonText(self, plan, ctx) {
    const target = planTargetText(plan);
    if (plan.type === 'kill') {
        let bits = [`目标油水高，刺杀后有 ${plan.spot.occupant.loot}F 潜在收益`];
        if (plan.spot.ownerKey !== seatKeyOf(self)) bits.push('还能切断对手这轮退房收入');
        if (ctx.policeLurking) bits.push('但清晨调查会放大未埋尸风险');
        return bits.join('；') + '。';
    }
    if (plan.type === 'multi_kill') return `肉铺已经建好，一次处理 ${plan.spots.length} 名住客能把行动效率拉满，但会增加未埋尸体压力。`;
    if (plan.type === 'bribe') return `${target} 既能当帮工，也可能成为后续别馆建材；手牌价值比单纯等退房更高。`;
    if (plan.type === 'multi_bribe') return `商铺允许一次拉拢多名旅客，能同时补手牌、截断对手租金和囤建材。`;
    if (plan.type === 'peasants') return `手牌只有 ${ctx.handSize} 张，先补廉价帮工，后面刺杀、埋尸、建造才付得起成本。`;
    if (plan.type === 'bury') return `手里有 ${self.corpses.length} 具未埋尸体，${ctx.policeLurking ? '清晨要调查，先降风险' : '现在埋掉能把油水落袋'}。`;
    if (plan.type === 'multi_bury') return `地下墓室允许一次埋多具尸体，能集中落袋并显著降低警察风险。`;
    if (plan.type === 'build') return `这张牌能建成 ${target}，当前阶段更看重长期引擎和埋尸空间。`;
    if (plan.type === 'launder') return `现金已到 ${self.cash}F，接近或超过安全线，把 10F 换成支票能避免现金上限浪费。`;
    return `候选动作的收益都不够好，暂时保留帮工和现金更稳。`;
}

function castPlanAnalysis(self, plans, plan, ctx) {
    if (!liveCastEnabled || !plan) return;
    const name = seatNameOf(self);
    const confidence = estimatePlanConfidence(plans, plan, self.difficulty);
    const action = planActionLabel(plan);
    const target = planTargetText(plan);
    const chance = confidence > 0 && confidence < 1 ? '<1%' :
        confidence > 99 && confidence < 100 ? '>99%' : Math.round(confidence) + '%';
    const main = `${name}选择了${action}${target ? ' · ' + target : ''}。选中概率 ${chance}。${planReasonText(self, plan, ctx)}`;
    const alt = plans.filter(p => p !== plan).slice(0, 3)
        .map(p => `${planActionLabel(p)} ${p.score.toFixed(1)}`)
        .join(' / ');
    const details = [
        `现金 ${self.cash}F`,
        `手牌 ${self.hand.length}`,
        `未埋尸体 ${self.corpses.length}/${ctx.freeBury} 坑`,
        `阶段 ${ctx.phaseText}`,
        ctx.policeLurking ? '清晨会调查' : '暂无调查',
        alt ? `备选：${alt}` : ''
    ];
    castLine(`${name} 的算盘`, main, 'ai', details);
}

// 末轮第二步，按当前公开桌面估算立即进入清晨时的资产。不预测后手或其他人的道具。
// 需要推断离店堆颜色、对手手牌或转移收入的建筑，以及改变结算顺序的道具，保留原评分。
function priceFinalGuests(self, plans, occupied) {
    const count = name => uncleDiscount(self, [name]);
    if (uncleDiscount(self, ['公园', '杂货铺', '主教区', '马厩', '药房', '实验室', '保险库'])
        || self.objects.some(o => ['well', 'remove_corpse', 'hide_corpse', 'catchup'].includes(o.effect))) return;
    if (roundEffects.cakeTargets?.some(t => t.seat === self) || self.corpses.some(c => c.hiddenBySnow)) return;
    const key = seatKeyOf(self);
    const checkBonus = 3 * count('温室') + 2 * count('议事厅');
    const gallery = 2 * count('画廊') * annexColorCount(self);

    function estimate(removed, handSize, bodies) {
        const staying = occupied.filter(s => !removed.includes(s));
        const event = staying.some(s => s.occupant.role === 'carnie') ? currentEvent?.id : null;
        const investigate = roundEffects.forceInvestigation || event === 'blackmail'
            || (!roundEffects.skipInvestigation && event !== 'red_herring' && staying.some(s => s.occupant.role === 'police'));
        const seat = {cash: self.cash, checks: self.checks, hand: {length: handSize}, annexes: self.annexes};
        const receive = amount => { seat.cash = Math.min(40, seat.cash + amount); };
        function settle(n, investigation) {
            if (n <= 0) return;
            const options = gravediggerOptions(seat, n);
            const payment = options[investigation ? options.length - 1 : 0];
            seat.cash -= payment.cash;
            seat.checks -= payment.checks;
            bodies -= n;
        }
        if (investigate) {
            receive(2 * count('法庭'));
            settle(bodies - count('诊所'), true);
        }
        const rent = 1 + (event === 'high_season' ? 3 : roundEffects.extraRent);
        receive(2 * count('花园') + rent * staying.filter(s => s.ownerKey === key).length);
        if (roundEffects.pickpockets || event === 'pickpockets') seat.cash = Math.floor(seat.cash / 2);
        if (roundEffects.brokenSafe || event === 'broken_safe') seat.checks = Math.floor(seat.checks / 2);
        if (!roundEffects.fiasco && event !== 'fiasco') seat.cash -= wageBill(seat, event === 'extortion' ? 2 : undefined).paid;
        settle(bodies, false);
        receive(checkBonus * seat.checks + gallery);
        return seat.cash + seat.checks * 10;
    }

    let pass;
    for (const plan of plans) {
        const type = plan.type.replace(/^multi_/, '');
        if (type !== 'kill' && type !== 'bribe') continue;
        pass ??= estimate([], self.hand.length, self.corpses.length);
        const targets = plan.spots || [plan.spot];
        const allReturn = uncleHasReturnAllAnnex(self, type)
            || (plan.cost >= 2 && self.objects.some(o => o.effect === uncleReturnObjectEffect(type)));
        const spent = allReturn ? 0 : Math.max(0, plan.cost - self.hand.filter(c => c.aptitude === type).length);
        const size = self.hand.length - spent + (type === 'bribe' ? targets.length : 0);
        const bodies = self.corpses.length + (type === 'kill' ? targets.length : 0);
        const delta = estimate(targets, size, bodies) - pass;
        if (delta < 0) plan.score = Math.min(plan.score, delta);
    }
}

function aiStrategicAction(self) {
    self = self || ai;
    const checksBefore = self.checks;
    let selfKey = seatKeyOf(self);
    let selfName = seatNameOf(self);
    if (!self.name) self.name = selfName;
    let prof = AI_PROFILES[self.difficulty] || AI_PROFILES.mastermind;
    let pm = (prof.phase && prof.phase[getRoundPhase()]) || PHASE_MOD[getRoundPhase()];
    let occupied = allOccupiedSpots(); // 客房 + 拖车住客（原版：拖车视同客房，可被刺杀/拉拢）
    const isOpp = s => s.ownerKey !== selfKey && s.ownerKey !== 'neutral' && s.ownerKey !== 'closed';
    const lateGame = getRoundPhase() === 'late';
    const policeLurking = requiresInvestigation();
    const investigationAfterRemoving = removedCards => {
        let removed = Array.isArray(removedCards) ? removedCards : [removedCards];
        let removedIds = new Set(removed.filter(Boolean).map(c => c.id));
        return !!roundEffects.forceInvestigation
            || occupied.some(s => s.occupant.role === 'police' && !removedIds.has(s.occupant.id));
    };
    const handSize = self.hand.length;
    const wagePressure = Math.max(0, handSize - 4) * 1.5; // 手牌太多→明早工资负担
    const freeBury = uncleFreeBuryCapacity(self);
    const syn = uncleSynergy(self, prof); // 长线协同：基于自己已建建筑调整各行动倾向

    // 长线思维④：备料意图——手里攥着高价值建材但帮工不够建时，接下来的目标就是"凑料"
    // （这是跨步规划：先雇农民/拉便宜的人当燃料，下一轮再把引擎建起来）
    let buildables0 = self.hand.filter(c => canBuildAnnex(c, self));
    let bestBuild = buildables0.length ? buildables0.reduce((m, c) => annexBuildValue(self, c) > annexBuildValue(self, m) ? c : m, buildables0[0]) : null;
    let bestBuildVal = bestBuild ? annexBuildValue(self, bestBuild) : 0;
    let fuelShort = bestBuild ? Math.max(0, uncleNetCost(self, 'build', bestBuild) - (handSize - 1)) : 0;
    let fuelIntent = (fuelShort > 0 && !lateGame) ? Math.min(9, bestBuildVal * 0.35) * (prof.synergy !== undefined ? prof.synergy : 1) : 0;

    // 为每个可选行动按「性格 × 阶段 × 建筑协同」估收益分，再挑最高的执行（全部经过可负担性闸门）
    let plans = [];

    if (occupied.length > 0) {
        // A) 刺杀：尸体进未埋堆（钱要埋了才拿得到！）——估值要扣帮工损耗与警察风险
        const killPriority = spot => (spot.occupant.loot || 0)
            + (isOpp(spot) ? 6 * prof.deny : 0)
            + (spot.occupant.role === 'police' && self.corpses.length > 0 && !investigationAfterRemoving(spot.occupant) ? 14 : 0);
        const killOptions = occupied.filter(s => !s.occupant.hasCoffee && uncleCanPay(self, uncleNetCost(self, 'kill', s.occupant)))
            .sort((a, b) => killPriority(b) - killPriority(a));
        const killTarget = killOptions[0];
        if (killTarget) {
            const kCost = uncleNetCost(self, 'kill', killTarget.occupant);
            let loss = uncleHelperLoss(self, 'kill', kCost);
            let overflowRisk = (self.corpses.length + 1 > freeBury) ? 7 : 0; // 没坑还杀，要被警察罚
            let policeRisk = investigationAfterRemoving(killTarget.occupant) ? 5 : 0;
            let kScore = killTarget.occupant.loot * 0.8 * prof.kill * pm.kill
                - loss * 1.8 - overflowRisk - policeRisk
                + (isOpp(killTarget) ? 6 : 0) * prof.deny;
            if (kScore > 0) kScore *= syn.kill; // 协同：熊笼/空坑/酒窖让杀人更有吸引力
            plans.push({ type: 'kill', spot: killTarget, cost: kCost, score: kScore });
        }

        // A2) 肉铺：一次刺杀多名旅客。折扣按整次行动只扣一次，收益按行动压缩加权。
        if (uncleDiscount(self, ["肉铺"]) > 0 && killOptions.length > 1) {
            const payable = affordableSpots(self, 'kill', killOptions);
            let bestMulti = null;
            for (let count = 2; count <= payable.length; count++) {
                let spots = payable.slice(0, count);
                let victims = spots.map(s => s.occupant);
                let cost = uncleActionCostForTargets(self, 'kill', victims);
                if (!uncleCanPay(self, cost)) continue;
                let loss = uncleHelperLoss(self, 'kill', cost);
                let loot = victims.reduce((s, c) => s + (c.loot || 0), 0);
                let deny = spots.filter(isOpp).length * 5 * prof.deny;
                let overflowRisk = Math.max(0, self.corpses.length + count - freeBury) * 7;
                let policeRisk = investigationAfterRemoving(victims) ? 5 : 0;
                let score = loot * 0.72 * prof.kill * pm.kill + deny + (count - 1) * 4
                    - loss * 1.8 - overflowRisk - policeRisk;
                if (score > 0) score *= syn.kill;
                if (!bestMulti || score > bestMulti.score) bestMulti = { type: 'multi_kill', spots, cost, score };
            }
            if (bestMulti) plans.push(bestMulti);
        }

        // B) 拉拢：目标进手牌成为帮工燃料/建材——偏好「能建好别馆」的目标（长线：拉拢是建造的入口）
        let bribeCands = occupied.filter(s => s.occupant.role !== 'peasant'
            && uncleCanPay(self, uncleNetCost(self, 'bribe', s.occupant)));
        if (bribeCands.length > 0) {
            // 选目标改为按「未来建造价值 + 等级」综合排序，而非单看等级——AI 会盯上能建引擎的旅客
            let bribeTarget = bribeCands.slice().sort((a, b) =>
                (annexBuildValue(self, b.occupant) * 0.35 + getCardRank(b.occupant, 'bribe') * 1.2)
              - (annexBuildValue(self, a.occupant) * 0.35 + getCardRank(a.occupant, 'bribe') * 1.2))[0];
            let bCost = uncleNetCost(self, 'bribe', bribeTarget.occupant);
            let loss = uncleHelperLoss(self, 'bribe', bCost);
            let handValue = 2 + getCardRank(bribeTarget.occupant, 'bribe') * 1.2
                + annexBuildValue(self, bribeTarget.occupant) * 0.35; // 未来可建别馆的潜力（长线入口）
            // 长线意图：产业还少时，拉人就是在备料——尤其手里没建材时，拉拢能建引擎的旅客是头等大事
            let realAnnexes = self.annexes.length - 1; // 去掉起始谷仓
            let hasBuildCard = buildables0.length > 0;
            let targetIsEngine = annexBuildValue(self, bribeTarget.occupant) >= 6;
            let engineIntent = lateGame ? 0
                : (realAnnexes < 2 && !hasBuildCard && targetIsEngine ? 6      // 没引擎又没建材→去拉个工程旅客
                    : self.annexes.length < 4 ? 2.5 : 0);
            // 备料意图：便宜的拉拢（净费≤1）既添燃料又添建材
            let fuelBonus = (bCost <= 1) ? fuelIntent : 0;
            let bScore = handValue * prof.bribe - loss * 1.5 - wagePressure * 0.6 + engineIntent + fuelBonus
                + (isOpp(bribeTarget) ? 4 : 0) * prof.deny
                - (lateGame ? 3 : 0); // 终局囤人没用
            if (bScore > 0) bScore *= syn.bribe; // 协同：会客厅/密室让拉拢更划算
            plans.push({ type: 'bribe', spot: bribeTarget, cost: bCost, score: bScore });

            // B1) 商铺：一次拉拢多名旅客，尤其适合前中期补建材/帮工并压掉对手租金。
            if (uncleDiscount(self, ["商铺"]) > 0 && bribeCands.length > 1) {
                let ranked = bribeCands.slice().sort((a, b) => {
                    const va = annexBuildValue(self, a.occupant) * 0.35 + getCardRank(a.occupant, 'bribe') * 1.2 + (isOpp(a) ? 4 * prof.deny : 0);
                    const vb = annexBuildValue(self, b.occupant) * 0.35 + getCardRank(b.occupant, 'bribe') * 1.2 + (isOpp(b) ? 4 * prof.deny : 0);
                    return vb - va;
                });
                const payable = affordableSpots(self, 'bribe', ranked);
                let bestMulti = null;
                for (let count = 2; count <= payable.length; count++) {
                    let spots = payable.slice(0, count);
                    let targets = spots.map(s => s.occupant);
                    let cost = uncleActionCostForTargets(self, 'bribe', targets);
                    if (!uncleCanPay(self, cost)) continue;
                    let loss = uncleHelperLoss(self, 'bribe', cost);
                    let handValue = targets.reduce((s, c) => s + 2 + getCardRank(c, 'bribe') * 1.1 + annexBuildValue(self, c) * 0.3, 0);
                    let deny = spots.filter(isOpp).length * 3.5 * prof.deny;
                    let futureWage = Math.max(0, handSize + count - 4) * 1.1;
                    let score = handValue * prof.bribe + deny + (count - 1) * 2.5
                        - loss * 1.5 - futureWage - (lateGame ? count * 2.5 : 0);
                    if (score > 0) score *= syn.bribe;
                    if (!bestMulti || score > bestMulti.score) bestMulti = { type: 'multi_bribe', spots, cost, score };
                }
                if (bestMulti) plans.push(bestMulti);
            }
        }
    }

    // 只补足眼下需要的人手，避免啤酒厂迫使 AI 一口气负担四份工资。
    const desiredHelpers = Math.max(fuelShort, 4 - handSize);
    const peasantTake = Math.min(peasantBribeLimit(self), desiredHelpers, bistro.length);
    if (peasantTake > 0 && !lateGame) {
        plans.push({ type: 'peasants', take: peasantTake, score: peasantTake * 2.0 - handSize * 0.9 - wagePressure * 0.5 + fuelIntent + (peasantTake > 2 ? 2.5 : 0) });
    }

    // C) 埋尸：把尸体的油水真正落袋；警察临近时是救命动作
    for (const corpse of self.corpses.slice().sort((a, b) => b.loot - a.loot)) {
        let bCost = uncleNetCost(self, 'bury', corpse);
        if (!uncleCanPay(self, bCost)) continue;
        let need = burialSlotsNeeded(corpse); // 侏儒占 0、双胞胎占 2
        // 大胡子女士（原版）：必须埋进「另一名玩家」的别馆并平分——禁用自家槽位
        let ownSlot = corpse.specialBurial === 'bearded' ? null
            : self.annexes.find(a => !(a.card.isTrailer && a.occupant)
                && effectiveBuried(a) + need <= getAnnexCapacity(a.card));
        // 没有自家坑时：可埋进「任何其他玩家」的别馆并平分（原版规则）——人类与其他叔叔的别馆都算
        let rivalOwner = null, rivalSlot = null;
        if (!ownSlot) {
            let rivals = (selfKey === 'player' ? [] : [{ owner: 'player', annexes: player.annexes }])
                .concat(aiUncles.filter(x => x !== self).map(x => ({ owner: x, annexes: x.annexes || [] })));
            for (let rv of rivals) {
                let s = rv.annexes.find(a => !(a.card.isTrailer && a.occupant)
                    && effectiveBuried(a) + need <= getAnnexCapacity(a.card));
                if (s) { rivalOwner = rv.owner; rivalSlot = s; break; }
            }
        }
        if (ownSlot || rivalSlot) {
            let loss = uncleHelperLoss(self, 'bury', bCost);
            let gain = ownSlot ? corpse.loot : Math.ceil(corpse.loot / 2); // 埋对手别馆要平分
            let urgency = (policeLurking ? 14 : 0) + self.corpses.length * 2.5 + (lateGame ? 5 : 0);
            let yScore = gain * 0.6 + urgency - loss * 1.5;
            if (yScore > 0) yScore *= syn.bury; // 协同：酒窖/小教堂让埋葬更顺手
            plans.push({ type: 'bury', corpse, slot: ownSlot || rivalSlot, slotIsOwn: !!ownSlot, rivalOwner, cost: bCost, score: yScore });
            break;
        }
    }

    // C2) 地下墓室：一次埋多具尸体。这里优先使用自家可用别馆，避免复杂跨玩家分账路径。
    if (uncleDiscount(self, ["地下墓室"]) > 0 && self.corpses.length > 1) {
        const budget = self.hand.length + uncleActionDiscount(self, 'bury');
        const candidates = self.corpses
            .filter(c => c.specialBurial !== 'bearded' && getCardRank(c, 'bury') <= budget)
            .sort((a, b) => b.loot - a.loot);
        const slots = self.annexes.filter(a => !(a.card.isTrailer && a.occupant));
        let burials = [];
        // 优先高收益。若首具挤占了整次行动的预算或空位，就从下一具重新试配。
        for (let start = 0; start < candidates.length - 1 && burials.length < 2; start++) {
            const free = slots.map(slot => getAnnexCapacity(slot.card) - effectiveBuried(slot));
            let remaining = budget;
            burials = [];
            for (let i = start; i < candidates.length; i++) {
                const corpse = candidates[i];
                const rank = getCardRank(corpse, 'bury');
                if (rank > remaining) continue;
                const need = burialSlotsNeeded(corpse);
                // 双胞胎必须在同一座别馆占两格。先用单格，避免把最后一对空位拆开。
                const single = need === 1 && candidates.slice(i + 1).some(c => c.specialBurial === 'twins')
                    ? free.indexOf(1) : -1;
                const index = single >= 0 ? single : free.findIndex(space => space >= need);
                if (index < 0) continue;
                remaining -= rank;
                free[index] -= need;
                burials.push({ corpse, slot: slots[index], slotIsOwn: true });
            }
        }
        if (burials.length >= 2) {
            let corpses = burials.map(b => b.corpse);
            let cost = uncleActionCostForTargets(self, 'bury', corpses);
            if (uncleCanPay(self, cost)) {
                let loss = uncleHelperLoss(self, 'bury', cost);
                let gain = corpses.reduce((s, c) => s + (c.loot || 0), 0);
                let riskDrop = (policeLurking ? 8 : 3) * (burials.length - 1);
                let score = gain * 0.58 + riskDrop + (lateGame ? 3 * burials.length : 0) - loss * 1.5;
                if (score > 0) score *= syn.bury;
                plans.push({ type: 'multi_bury', burials, cost, score });
            }
        }
    }

    // D) 建别馆：把手牌变成埋尸坑与收入引擎
    const wheelbarrowSpots = self.objects.some(o => o.effect === 'build_from_room')
        ? occupied.filter(s => !s.occupant.hasCoffee && canBuildAnnex(s.occupant, self)) : [];
    let buildCands = buildables0.concat(wheelbarrowSpots.map(s => s.occupant))
        .filter(c => uncleCanPay(self, uncleNetCost(self, 'build', c), c.id));
    if (buildCands.length > 0) {
        let cand = buildCands.slice().sort((a, b) => annexBuildValue(self, b) - annexBuildValue(self, a))[0];
        let bCost = uncleNetCost(self, 'build', cand);
        let loss = uncleHelperLoss(self, 'build', bCost, cand.id);
        let needSlots = self.corpses.length > freeBury ? 5 + self.corpses.length * 2 : 0; // 急需埋尸坑（压尸越多越急）
        // 把估值拆成「即时现金」(任何阶段全额) 与「慢回报引擎」(后期大幅打折)，避免后期把白送的+现金别馆也压成负分
        let abv = annexBuildValue(self, cand);
        let inst = annexInstantCash(cand);
        let strat = Math.max(0, abv - inst * 0.9);
        let realAnnexes = self.annexes.length - 1; // 去掉起始谷仓
        let establish = (realAnnexes < 2 && !lateGame) ? 4.5 : 0; // 还没立起引擎→强力催建首座/次座
        let buildProf = prof.room * 0.4 + 0.6;     // 性格影响（轻；不再把建造意愿压死）
        let dScore = (inst * 0.95 + strat * (lateGame ? 0.4 : 0.9) - loss * 1.3 + needSlots + establish) * buildProf;
        if (dScore > 0) dScore *= syn.build; // 协同：车间让继续扩建更划算
        const wheelbarrowSpot = wheelbarrowSpots.find(s => s.occupant === cand);
        plans.push({ type: 'build', card: cand, cost: bCost, score: dScore, wheelbarrowSpot });
    }

    // G) 兜底：跳过（真规则：没有"白拿支票"这种行动——洗钱只是现金换支票）
    plans.push({ type: 'pass', score: 1 });
    // H) 现金接近上限就洗钱落袋（阈值随性格不同；现金不足 10F 洗不了）
    //    长线协同：建了[温室]（或自制[议事厅]）后每张支票终局更值钱 → 更早、更勤地洗钱
    let checkBonusAnnexes = uncleDiscount(self, ["温室", "议事厅"]);
    let effLaunderAt = Math.max(12, prof.launderAt - 5 * checkBonusAnnexes);
    if (self.cash >= 36) plans.push({ type: 'launder', score: 100 });
    else if (self.cash >= effLaunderAt) plans.push({ type: 'launder', score: 9 + checkBonusAnnexes * 3 });

    // 后期第一步仅能跳过时，只为第二步的自家安葬补一人。对手能抢位或另有用途时保留原策略。
    if (lateGame && actionNumber === 1 && plans.length === 1 && !handSize && bistro.length
        && self.corpses.length === 1 && !wheelbarrowSpots.length) {
        const corpse = self.corpses[0];
        const rivalCanBury = [player, ...aiUncles].some(u => u !== self
            && u.corpses.some(c => uncleCanPay(u, uncleNetCost(u, 'bury', c))));
        if (!rivalCanBury && uncleNetCost(self, 'bury', corpse) === 1
            && self.annexes.some(slot => canReserveBurial(slot, corpse, true, []))
            && occupied.every(({occupant: c}) => uncleNetCost(self, 'bribe', c) > 1 && uncleNetCost(self, 'kill', c) > 1)) {
            plans[0] = { type: 'peasants', take: 1, score: 1 };
        }
    }

    // 开局引擎建立：连第一座引擎都没有时，强力优先「攒建材→建出来」，别被即时小利(杀小鱼/洗钱)带跑。
    // 否则油水变高后 AI 会沉迷 杀-埋-洗钱 的小循环，整局零别馆——看起来很蠢。
    if (!lateGame && (self.annexes.length - 1) < 1) {
        plans.forEach(p => {
            if (p.type === 'build') p.score += 8;                                                   // 手里有建材就先建
            else if (p.type === 'peasants' && fuelShort > 0) p.score += 4.5;                         // 缺料→赶紧凑燃料
            else if (p.type === 'bribe' && p.spot && annexBuildValue(self, p.spot.occupant) >= 6) p.score += 4.5; // 没建材→拉个工程旅客
            else if (p.type === 'launder' && self.cash < 38) p.score = Math.min(p.score, 2);          // 没爆仓先别洗，钱留着养手牌
            else if (p.type === 'kill' && p.spot && (p.spot.occupant.loot || 0) <= 8) p.score -= 4;    // 别为 8F 小鱼浪费帮工
        });
    }

    // 记仇：玩家动过这位叔叔的房客/地盘后，他对玩家目标的"拆台"评分加权
    if (self.grudge && self.grudge.heat > 0) {
        plans.forEach(p => {
            if ((p.type === 'kill' || p.type === 'bribe') && p.spot && p.spot.ownerKey === 'player') {
                p.score += self.grudge.heat * 1.6;
            }
        });
    }

    if (self.difficulty === 'ml' && finalRoundPending && actionNumber === 2) {
        priceFinalGuests(self, plans, occupied);
    }
    plans.sort((a, b) => b.score - a.score);
    self._lastPlans = plans.map(p => ({ type: p.type, score: +p.score.toFixed(1) })); // 调参探针
    let plan = pickPlanSoftmax(plans, self.difficulty); // 带噪声的拟人决策
    self._lastPick = plan.type;
    castPlanAnalysis(self, plans, plan, {
        freeBury,
        handSize,
        policeLurking,
        phaseText: ({ early: '前期', mid: '中盘', late: '后期' })[getRoundPhase()] || getRoundPhase()
    });
    const anchor = id => document.getElementById(id);
    const selfEl = () => seatAnchorEl(self);
    const payLine = pay => pay && pay.paid.length
        ? `打出 ${pay.paid.length} 名帮工${pay.returned ? `（${pay.returned === pay.paid.length ? '全部' : pay.returned + ' 名'}回手）` : ''}，`
        : '';

    if (plan.type === 'kill') {
        let pay = uncleSpendHelpers(self, 'kill', plan.cost);
        let victim = plan.spot.occupant;
        let fromEl = anchor(plan.spot.anchorId);
        plan.spot.clear();
        victim.isDead = true;
        const inWell = storeUncleVictim(self, victim);
        let denial = isOpp(plan.spot) ? '，顺手断了对手的财路！' : '。';
        let killSyn = (uncleDiscount(self, ["熊笼"]) > 0 && Math.random() < 0.5) ? '（熊笼帮忙省了帮工，这单几乎没本钱）' : '';
        aiThink(self, `${self.name}${payLine(pay)}在${plan.spot.label}干掉了 ${victim.name}${denial}${inWell ? "井中取走一半油水。" : "尚待埋葬。"}${killSyn}`);
        playEffect('kill', victim.name, fromEl, victim, selfEl());
        uncleSay(self, 'kill');
    } else if (plan.type === 'multi_kill') {
        let pay = uncleSpendHelpers(self, 'kill', plan.cost);
        let killed = [];
        plan.spots.forEach(spot => {
            if (!spot.occupant) return;
            let victim = spot.occupant;
            let fromEl = anchor(spot.anchorId);
            spot.clear();
            victim.isDead = true;
            storeUncleVictim(self, victim);
            killed.push(victim);
            playEffect('kill', victim.name, fromEl, victim, selfEl());
        });
        let totalLoot = killed.reduce((s, c) => s + (c.loot || 0), 0);
        aiThink(self, `${self.name}${payLine(pay)}借[肉铺]一口气处理了 ${killed.length} 名住客（合计 ${totalLoot}F 油水）。`);
        uncleSay(self, 'kill');
    } else if (plan.type === 'bribe') {
        let pay = uncleSpendHelpers(self, 'bribe', plan.cost);
        let t = plan.spot.occupant;
        let fromEl = anchor(plan.spot.anchorId);
        plan.spot.clear();
        delete t.hasCoffee;
        self.hand.push(t); // 真规则：拉拢的客人进手牌，成为帮工/建材，明早要付工资
        let denial = isOpp(plan.spot) ? '，免得落到对手手里。' : '，收为己用。';
        aiThink(self, `${self.name}${payLine(pay)}收买了${plan.spot.label}的 ${t.name} 入伙${denial}`);
        playEffect('bribe', t.name, fromEl, t, selfEl());
        uncleSay(self, 'bribe');
    } else if (plan.type === 'multi_bribe') {
        let pay = uncleSpendHelpers(self, 'bribe', plan.cost);
        let recruited = [];
        plan.spots.forEach(spot => {
            if (!spot.occupant) return;
            let t = spot.occupant;
            let fromEl = anchor(spot.anchorId);
            spot.clear();
            delete t.hasCoffee;
            self.hand.push(t);
            recruited.push(t);
            playEffect('bribe', t.name, fromEl, t, selfEl());
        });
        aiThink(self, `${self.name}${payLine(pay)}借[商铺]连续收买了 ${recruited.length} 名住客：${recruited.map(c => c.name.split(' (')[0]).join('、')}。`);
        uncleSay(self, 'bribe');
    } else if (plan.type === 'peasants') {
        let take = Math.min(plan.take || 2, bistro.length);
        for (let i = 0; i < take; i++) self.hand.push(bistro.pop());
        aiThink(self, `${self.name}从小酒馆免费雇来 ${take} 名农民打下手。`);
        playEffect('bribe', '农民×' + take, document.getElementById('bistro-count'), self.hand.at(-1), selfEl());
    } else if (plan.type === 'bury') {
        let pay = uncleSpendHelpers(self, 'bury', plan.cost);
        let ci = self.corpses.findIndex(c => c.id === plan.corpse.id);
        if (ci !== -1) self.corpses.splice(ci, 1);
        let buryRank = getCardRank(plan.corpse, 'bury');
        const loot = plan.corpse.loot + (buryRank >= 1 && uncleConsumeObject(self, 'bury_bonus') ? 2 * buryRank : 0); // 道具[金牙]：2F×埋葬等级
        let gained;
        if (plan.slotIsOwn) {
            tuckCorpse(plan.slot, plan.corpse);
            gained = addUncleCash(self, loot);
            aiThink(self, `${self.name}${payLine(pay)}把${cardName(plan.corpse)}埋进自家「${annexLabel(plan.slot.card)}」，到账 ${cashReceipt(gained, loot)}。`);
        } else {
            // 生石灰使馆主不分成，金牙额外收益始终归使用者。
            const yours = uncleConsumeObject(self, 'quicklime') ? 0 : Math.floor(plan.corpse.loot / 2);
            const mine = loot - yours;
            tuckCorpse(plan.slot, plan.corpse);
            gained = addUncleCash(self, mine);
            const owner = plan.rivalOwner === 'player' ? player : plan.rivalOwner;
            const ownerGained = addSeatCash(owner, yours);
            const who = owner === player && !spectatorMode ? '你' : seatNameOf(owner);
            logMessage("AI", `${self.name}把${cardName(plan.corpse)}埋进${who}的「${annexLabel(plan.slot.card)}」，自己到账 ${cashReceipt(gained, mine)}，${who}到账 ${cashReceipt(ownerGained, yours)}。`, "ai");
        }
        playEffect('bury', `+${gained}F`, selfEl(), plan.corpse, plan.slotIsOwn ? selfEl() : actorAnchorEl(plan.rivalOwner === 'player' ? 'player' : plan.rivalOwner.idx));
        uncleSay(self, 'bury');
    } else if (plan.type === 'multi_bury') {
        let pay = uncleSpendHelpers(self, 'bury', plan.cost);
        let buried = [];
        let totalLoot = 0, totalGained = 0;
        plan.burials.forEach(b => {
            let ci = self.corpses.findIndex(c => c.id === b.corpse.id);
            if (ci === -1) return;
            let corpse = self.corpses.splice(ci, 1)[0];
            let buryRank = getCardRank(corpse, 'bury');
            let loot = corpse.loot + (buryRank >= 1 && uncleConsumeObject(self, 'bury_bonus') ? 2 * buryRank : 0);
            tuckCorpse(b.slot, corpse);
            totalGained += addUncleCash(self, loot);
            totalLoot += loot;
            buried.push(corpse);
        });
        aiThink(self, `${self.name}${payLine(pay)}借[地下墓室]连续埋了 ${buried.length} 具尸体，合计到账 ${cashReceipt(totalGained, totalLoot)}。`);
        playEffect('bury', `+${totalGained}F`, selfEl(), buried[0], selfEl());
        uncleSay(self, 'bury');
    } else if (plan.type === 'build') {
        let pay = uncleSpendHelpers(self, 'build', plan.cost, plan.card.id);
        if (plan.wheelbarrowSpot) {
            uncleConsumeObject(self, 'build_from_room');
            plan.wheelbarrowSpot.clear();
        } else self.hand.splice(self.hand.indexOf(plan.card), 1);
        self.annexes.push({ card: plan.card, buried: [] });
        uncleAnnexImmediateEffect(self, plan.card);
        // 长线台词：前期建引擎建筑时说出规划意图（让人感觉它"知道前期建什么"）
        let an = plan.card.annexName || '';
        let isEngine = isDistillery(an) || ["花园", "客房服务", "熊笼", "会客厅", "车间", "酒窖", "温室"].some(k => an.includes(k));
        let buildSyn = '';
        if (isEngine && getRoundPhase() !== 'late' && Math.random() < 0.6) {
            if (an.includes("熊笼")) buildSyn = '（往后每一刀都省一名帮工——接下来就该多动刀了）';
            else if (an.includes("会客厅")) buildSyn = '（拉拢从此便宜一档，先把人手攒起来）';
            else if (an.includes("车间")) buildSyn = '（扩建更便宜了，产业要一座接一座）';
            else if (an.includes("酒窖")) buildSyn = '（埋人省帮工——尸体再多也不怕了）';
            else if (an.includes("花园") || an.includes("客房服务")) buildSyn = '（每一轮都进账，越早建越赚）';
            else if (isDistillery(an)) buildSyn = '（工资省下来，养得起更多人手）';
            else if (an.includes("温室")) buildSyn = '（之后每张支票都更值钱，得勤洗钱了）';
        }
        const origin = plan.wheelbarrowSpot?.label ?? '手里';
        aiThink(self, `${self.name}${payLine(pay)}把${origin}的 ${plan.card.name} 改建成了 [${plan.card.annexName}]。${buildSyn}`);
        uncleSay(self, 'build');
        playEffect('build', plan.card.annexName, plan.wheelbarrowSpot
            ? document.getElementById(plan.wheelbarrowSpot.anchorId) : selfEl(), plan.card, selfEl());
    } else if (plan.type === 'launder') {
        self.cash = Math.max(0, self.cash - 10);
        self.checks += 1;
        aiThink(self, `现金攒得差不多了，${self.name}把 10F 洗成支票存好，落袋为安。`);
        playEffect('launder', '', selfEl() || document.querySelector('.ai-wealth-box'));
    } else {
        aiThink(self, `${self.name}扫了一眼大堂，决定这次按兵不动。`);
    }

    const complete = () => {
        renderUI();
        waitForAI(advanceTurn, 1100);
    };
    if (self.checks > checksBefore) studyFollowExchange(self, complete);
    else complete();
}

function storeUncleVictim(seat, corpse) {
    if (!uncleConsumeObject(seat, 'well')) {
        seat.corpses.push(corpse);
        return false;
    }
    const amount = Math.floor(corpse.loot / 2);
    removedStack.push(corpse);
    addSeatCash(seat, amount);
    logMessage('道具', `${seatNameOf(seat)}将${cardName(corpse)}放入井中，获得 ${amount}F。`, 'ai');
    return true;
}
function uncleConsumeObject(self, effect) {
    let i = (self.objects || []).findIndex(o => o.effect === effect);
    if (i === -1) return null;
    let o = self.objects.splice(i, 1)[0];
    logMessage("AI", `${self.name}打出了道具 [${o.name}]。`, "ai");
    playEffect('object', o.name, seatAnchorEl(self) || document.querySelector('.ai-status-box'));
    return o;
}

// 名流[书房/公证人]（正版效果）：其他玩家用现金兑支票时，书房拥有者可立即也用 10F 兑 1 张支票（不占行动）
function studyFollowExchange(exchanger, next = () => {}) {
    const source = exchanger === 'player' ? player : exchanger;
    const owner = [player, ...aiUncles].find(seat =>
        seat !== source && seat.cash >= 10 && uncleDiscount(seat, ['书房']));
    if (!owner) return next();
    function exchange() {
        owner.cash -= 10;
        owner.checks++;
        logMessage('书房', `${seatNameOf(owner)}用 10F 现金跟随兑换了一张支票。`, 'player');
        playEffect('launder', '', seatAnchorEl(owner));
        next();
    }
    if (owner !== player || spectatorMode) return exchange();
    showGameChoices('书房 · 跟随兑换', `${source.name}兑换了支票。你可以立即用 10F 换一张支票，无需消耗行动。`, [{
        name: '兑换一张支票', desc: `现金 ${owner.cash}F → ${owner.cash - 10}F`, select: exchange
    }], '保留现金', next);
}

// ==========================================
// 阶段三：清晨结算步骤
// ==========================================
function runPhaseMorning() {
    currentPhase = 'morning';
    setActionPanel('清晨结算', '依次处理调查、房租和工资。');
    renderUI();
    updateHeaderStatus("清晨结算", "morning");
    logMessage("系统", `--- 第 ${roundNum} 轮：清晨阶段 (清理大堂) ---`, "system");
    setTimeout(morningStepEvent, 800);
}

function morningStepEvent() {
    resolveCarnieEvent();
    renderUI();
    resolveTimedObjects('investigation', () => setTimeout(morningStepPolice, 800));
}

function requiresInvestigation() {
    return roundEffects.forceInvestigation ||
        (!roundEffects.skipInvestigation && allOccupiedSpots().some(s => s.occupant.role === 'police'));
}

function morningStepPolice() {
    let policeInRooms = requiresInvestigation();
    
    if (policeInRooms) {
        logMessage("警察", "警察在旅馆展开调查。", "police");
        playEffect('police');
        // 先等玩家确定支付方式，再结算其他席位，避免选择时提前退房。
        inspectSeat(player, () => {
            aiUncles.forEach(u => inspectSeat(u));
            finishInvestigation();
        });
    } else {
        logMessage("系统", "本轮免于调查。", "system");
        finishInvestigation();
    }
}

function finishInvestigation() {
    renderUI();
    setTimeout(morningStepRent, 1000);
}

// 每具 10F。支票按整张使用，资产不足时尽付所有现金和支票。
function gravediggerOptions(seat, count) {
    const total = Math.min(count * 10, seat.cash + seat.checks * 10);
    const minChecks = Math.max(0, Math.ceil((total - seat.cash) / 10));
    const maxChecks = Math.min(count, seat.checks);
    const options = [];
    for (let checks = minChecks; checks <= maxChecks; checks++) {
        options.push({ cash: total - checks * 10, checks });
    }
    return options;
}

// 终局默认尽量用现金，保留温室计算时仍持有的支票。
function payGravedigger(seat, exposed, payment = gravediggerOptions(seat, exposed.length)[0]) {
    if (!exposed.length) return;
    if (seat === player && !spectatorMode) window.InnLedger?.fine(exposed.length);
    seat.cash -= payment.cash;
    seat.checks -= payment.checks;
    removedStack.push(...exposed);
    seat.corpses = seat.corpses.filter(c => !exposed.includes(c));
    const paid = payment.cash + 10 * payment.checks;
    const due = 10 * exposed.length;
    const who = seat === player ? (spectatorMode ? player.name : '你') : seat.name;
    logMessage("掘墓人", `${who}移出 ${exposed.length} 具尸体，应付 ${due}F，实付 ${paid}F（现金 ${payment.cash}F、支票 ${payment.checks} 张）。${paid < due ? '余款免除。' : ''}`, "warn");
}

function inspectSeat(seat, next) {
    const human = seat === player && !spectatorMode;
    const who = human ? '你' : seat.name;
    const courts = uncleDiscount(seat, ['法庭']);
    if (courts) {
        addSeatCash(seat, 2 * courts);
        logMessage("系统", `【自制】${who}的法庭在调查前获得 ${2 * courts}F。`, "system");
    }
    const exposedTarget = visibleUnburiedCorpses(seat)[0];
    if (!human && exposedTarget && uncleConsumeObject(seat, 'remove_corpse')) {
        const corpse = seat.corpses.splice(seat.corpses.indexOf(exposedTarget), 1)[0];
        removedStack.push(corpse);
        const loot = Math.floor((corpse.loot || 0) / 2);
        addSeatCash(seat, loot);
        logMessage("AI", `${who}使用墓碑移出 ${cardName(corpse)}，获得 ${loot}F。`, "ai");
    }
    const visible = visibleUnburiedCorpses(seat);
    if (!human && visible.length && uncleConsumeObject(seat, 'hide_corpse')) {
        visible.shift().hiddenBySnow = true;
    }
    const exposed = visible.slice(uncleDiscount(seat, ['诊所']));
    const hidden = seat.corpses.length - exposed.length;
    if (hidden) logMessage("系统", `${who}有 ${hidden} 具尸体受保护，留在未埋尸体堆中。`, "system");
    if (!exposed.length) {
        if (human && !hidden) logMessage("玩家", "你没有未埋的尸体。", "player");
        next?.();
        return;
    }

    const options = gravediggerOptions(seat, exposed.length);
    function settle(payment) {
        payGravedigger(seat, exposed, payment);
        if (human) uncleReact('playerFined');
        next?.();
    }
    if (!human || options.length === 1) {
        // 清晨 AI 优先保留付工资所需的现金。
        settle(options[options.length - 1]);
        return;
    }
    showGameChoices('支付掘墓费',
        `发现 ${exposed.length} 具未埋尸体，需付 ${exposed.length * 10}F。你有 ${seat.cash}F 现金和 ${seat.checks} 张支票。稍后发工资只能使用现金。`,
        options.map(payment => ({
            name: [payment.cash && `现金 ${payment.cash}F`, payment.checks && `支票 ${payment.checks} 张`].filter(Boolean).join(' + '),
            desc: `付后剩余 ${seat.cash - payment.cash}F 现金、${seat.checks - payment.checks} 张支票`,
            select: () => settle(payment)
        }))
    );
}

function morningStepRent() {
    logMessage("系统", "房客退房结算房租...", "system");
    const seats = [player, ...aiUncles];
    const rent = 1 + (roundEffects.extraRent || 0);

    function payRent(seat, amount, reason, anchor) {
        const gained = addSeatCash(seat, amount);
        const human = seat === player && !spectatorMode;
        const who = human ? '你' : seatNameOf(seat);
        logMessage(human ? '玩家' : 'AI', `${who}的${reason}到账 ${cashReceipt(gained, amount)}。`, human ? 'player' : 'ai');
        playEffect('rent', `+${gained}F`, anchor || seatAnchorEl(seat));
    }

    function payGardens(seat) {
        const gardens = uncleDiscount(seat, ['花园']);
        if (gardens) payRent(seat, 2 * gardens, '花园收益');
    }

    function checkOut(spot) {
        const card = spot.occupant;
        // 蛋糕在黄昏锁定住客，只有该旅客正常退房才生效。
        const index = roundEffects.cakeTargets.findIndex(t => t.id === card.id);
        if (index !== -1) {
            const { seat, rank } = roundEffects.cakeTargets.splice(index, 1)[0];
            payRent(seat, 2 * rank, `蛋糕收益（${cardName(card)}离店）`);
        }
        delete card.hasCoffee;
        exitStack.push(card);
        spot.occupant = null;
    }

    payGardens(player);
    for (const room of rooms) {
        if (!room.occupant) continue;
        const owner = isHumanRoom(room) ? player : uncleOfRoom(room);
        if (owner) payRent(owner, rent, `${room.id} 号房租金`, document.getElementById('room-' + room.id));
        checkOut(room);
    }
    for (const seat of seats) {
        for (const slot of seat.annexes) {
            if (!slot.card.isTrailer || !slot.occupant) continue;
            payRent(seat, rent, `拖车「${cardName(slot.card)}」租金`);
            checkOut(slot);
        }
    }
    aiUncles.forEach(payGardens);
    for (const seat of seats) {
        const labs = uncleDiscount(seat, ['实验室']);
        if (labs && seats.some(other => other !== seat && visibleUnburiedCorpses(other).length)) {
            payRent(seat, 3 * labs, '实验室收益');
        }
    }

    if (roundEffects.pickpockets) {
        const lost = Math.ceil(player.cash / 2);
        [player, ...aiUncles].forEach(seat => { seat.cash = Math.floor(seat.cash / 2); });
        logMessage("事件", `扒手横行：每人失去一半现金，向上取整。你损失了 ${lost}F。`, "warn");
        playEffect('object');
    }
    // [破保险箱]事件（官方时点：房客退房之后才扣支票）
    if (roundEffects.brokenSafe) {
        let playerLost = Math.ceil(player.checks / 2);
        player.checks = Math.max(0, player.checks - playerLost);
        aiUncles.forEach(u => { u.checks = Math.max(0, u.checks - Math.ceil(u.checks / 2)); });
        logMessage("事件", `破保险箱（房客退房后结算）：所有人各失去约一半支票（你失去 ${playerLost} 张）。`, "warn");
    }

    renderUI();
    setTimeout(morningStepWages, 1000);
}

// 扩展规则第 10、17–20 页。按主理人起的座次依次决定，同一时点
// 每用掉一张牌便重新计算合法目标，避免咖啡与毒药等效果发生冲突。
function timedObjectTargets(seat, effect, phase) {
    const others = [player, ...aiUncles].filter(s => s !== seat);
    const options = [];
    const option = (name, desc, score, apply) => options.push({ name, desc, score, apply });
    if (phase === 'welcome') {
        if (effect === 'force_police') {
            const score = Math.max(...others.map(s => s.corpses.length)) - seat.corpses.length;
            option('举报信', '清晨所有人都要为暴露的尸体付费。', score, () => {
                roundEffects.forceInvestigation = true;
            });
        } else if (effect === 'claim_corpse') {
            for (const corpse of seat.corpses) for (const other of others) {
                option(cardName(corpse) + ' → ' + seatNameOf(other), '转交一具未埋尸体', 15 - corpse.loot, () => {
                    seat.corpses.splice(seat.corpses.indexOf(corpse), 1);
                    other.corpses.push(corpse);
                });
            }
        } else if (['poison', 'coffee', 'extra_rent'].includes(effect)) {
            for (const spot of allOccupiedSpots()) {
                const guest = spot.occupant;
                const rank = getCardRank(guest, 'bribe');
                const title = spot.label + ' · ' + cardName(guest);
                if (effect === 'poison') {
                    const owner = actorSeat(spot.ownerKey);
                    if (guest.hasCoffee || !owner) continue;
                    option(title, '尸体归' + seatNameOf(owner) + ' · ' + guest.loot + 'F',
                        owner === seat ? guest.loot - 10 : 0, () => {
                            spot.clear();
                            guest.isDead = true;
                            owner.corpses.push(guest);
                        });
                } else if (effect === 'coffee' && !guest.hasCoffee) {
                    option(title, '立刻获得 ' + rank + 'F', rank, () => {
                        guest.hasCoffee = true;
                        addSeatCash(seat, rank);
                    });
                } else if (effect === 'extra_rent') {
                    option(title, '清晨退房时获得 ' + 2 * rank + 'F', rank, () => {
                        roundEffects.cakeTargets.push({ id: guest.id, rank, seat });
                    });
                }
            }
        }
    } else if (phase === 'investigation') {
        if (effect === 'hide_corpse') {
            const danger = requiresInvestigation() || others.some(other => uncleDiscount(other, ['实验室']));
            for (const corpse of visibleUnburiedCorpses(seat)) {
                option(cardName(corpse), '藏入雪堆 · ' + corpse.loot + 'F', danger ? corpse.loot : 0, () => {
                    corpse.hiddenBySnow = true;
                });
            }
        } else if (effect === 'remove_corpse' && requiresInvestigation()) {
            for (const owner of [seat, ...others]) for (const corpse of visibleUnburiedCorpses(owner)) {
                const amount = Math.floor(corpse.loot / 2);
                option(seatNameOf(owner) + ' · ' + cardName(corpse), '免掘墓费，你获得 ' + amount + 'F',
                    amount + (owner === seat ? 10 : 0), () => {
                        owner.corpses.splice(owner.corpses.indexOf(corpse), 1);
                        removedStack.push(corpse);
                        addSeatCash(seat, amount);
                    });
            }
        }
    } else if (phase === 'end' && effect === 'catchup') {
        const max = Math.max(...others.map(annexBuriedCount));
        if (annexBuriedCount(seat) < max) {
            const leaders = others.filter(other => annexBuriedCount(other) === max);
            const limit = leaders.length === 1 ? 6 : 3;
            const amount = leaders.reduce((sum, other) => sum + Math.min(limit, other.cash), 0);
            option(leaders.map(seatNameOf).join('、'), '向埋尸最多的对手收取 ' + amount + 'F', amount, () => {
                for (const other of leaders) other.cash -= Math.min(limit, other.cash);
                addSeatCash(seat, amount);
            });
        }
    }
    return options;
}

function addSeatCash(seat, amount) {
    if (!seat) return 0;
    const before = seat.cash;
    seat.cash = Math.max(0, Math.min(40, before + amount));
    const gained = seat.cash - before;
    if (amount > gained) routeSafeOverflow(seat === player ? 'player' : seat.idx, amount - gained);
    return gained;
}

function resolveTimedObjects(phase, next, index = 0) {
    if (!expansionOptions.objects || index >= turnOrder.length) return next();
    const seat = actorSeat(turnOrder[(firstActorIdx + index) % turnOrder.length]);
    const human = seat === player && !spectatorMode;
    const pass = () => resolveTimedObjects(phase, next, index + 1);
    const available = seat.objects.map(obj => ({
        obj, targets: timedObjectTargets(seat, obj.effect, phase)
    })).filter(item => item.targets.length);
    if (!available.length) return pass();
    function use(obj, target) {
        seat.objects.splice(seat.objects.indexOf(obj), 1);
        target.apply();
        logMessage('道具', `${seatNameOf(seat)}使用了「${obj.name}」 · ${target.name}`, human ? 'player' : 'ai');
        playEffect('object', obj.name, seatAnchorEl(seat));
        renderUI();
        resolveTimedObjects(phase, next, index);
    }
    if (!human) {
        for (const { obj, targets } of available) {
            const best = targets.sort((a, b) => b.score - a.score)[0];
            if (best.score > 0) return use(obj, best);
        }
        return pass();
    }
    const label = { welcome: '迎客完成', investigation: '调查前', end: '本轮结束' }[phase];
    const skip = { welcome: '进入夜晚', investigation: '继续结算', end: '结束本轮' }[phase];
    function chooseObject() {
        const choices = available.map(({ obj, targets }) => ({
            name: obj.name, desc: obj.desc, select() {
                if (targets.length === 1 && obj.effect === 'force_police') return use(obj, targets[0]);
                showGameChoices(obj.name, obj.desc, targets.map(target => ({
                    name: target.name, desc: target.desc, select: () => use(obj, target)
                })), '返回', chooseObject);
            }
        }));
        showGameChoices(label + ' · 姑妈道具', '选择一张道具使用，或保留至之后的回合。', choices, skip, pass);
    }
    chooseObject();
}

function resolveAfterWageEvents(next) {
    if (roundEffects.cirrhosis && bistro.length) {
        removedStack.push(bistro.pop());
        logMessage("事件", "酒精中毒：发薪后小酒馆一名农民被移出本局。", "warn");
    }
    resolveTimedObjects('end', next);
}

function morningStepWages() {
    logMessage("系统", "开始支付帮工工资...", "system");

    if (roundEffects.fiasco && player.hand.length > 0) {
        let dismissed = player.hand.splice(0);
        dismissed.forEach(c => {
            if (c.role === 'peasant') bistro.push(c);
            else exitStack.push(c);
        });
        showBanner('💥 惨败事件！', `你的 ${dismissed.length} 名帮工全部四散离去（事件效果，所有玩家同样遭殃）`, 'wage');
        logMessage("事件", `惨败事件：你的 ${dismissed.length} 名帮工四散离去（农民回酒馆、其余进离店堆），本轮无需再支付这些工资。`, "warn");
        playEffect('wage', '帮工四散', document.querySelector('.player-wealth-box'));
    }
    // 惨败事件对所有玩家生效（原版："the players"）——叔叔们的帮工也四散
    if (roundEffects.fiasco) {
        aiUncles.forEach(u => {
            if ((u.hand || []).length > 0) {
                let n = u.hand.length;
                u.hand.splice(0).forEach(c => { if (c.role === 'peasant') bistro.push(c); else exitStack.push(c); });
                logMessage("事件", `惨败事件：${u.name}的 ${n} 名帮工也四散离去。`, "warn");
            }
        });
    }


    // 名流[药房/药剂师]（原版）：退房时若「另一名玩家」手中帮工 ≥3 张，每座药房获得 2F
    let pharmCount = player.annexes.filter(a => a.card.annexName.includes("药房")).length;
    if (pharmCount > 0 && aiUncles.some(u => (u.hand || []).length >= 3)) {
        addPlayerCash(2 * pharmCount);
        logMessage("玩家", `[药房] 有对手囤了一手帮工（≥3 张），你获得 ${2 * pharmCount}F。`, "player");
    }
    // 对称：叔叔的[药房]——若「另一名玩家(含人类与其它叔叔)」手中帮工 ≥3 张，每座 +2F
    aiUncles.forEach(u => {
        let pharms = (u.annexes || []).filter(a => a.card.annexName.includes("药房")).length;
        if (pharms > 0 && (player.hand.length >= 3 || aiUncles.some(x => x !== u && (x.hand || []).length >= 3))) {
            addUncleCash(u, 2 * pharms);
            logMessage("AI", `${u.name}的[药房]：有对手囤了一手帮工（≥3 张），他获得 ${2 * pharms}F。`, "ai");
        }
    });

    settleMorningWages(player, () => {
        aiUncles.forEach(u => settleMorningWages(u));
        finishMorningWages();
    });
}

function finishMorningWages() {
    roundEffects.wagesSettled = true;
    resolveAfterWageEvents(() => {
        renderUI();
        setTimeout(checkGameEndOrNextRound, 1000);
    });
}

// 酒厂免去一名帮工的全部工资，敲诈事件只影响其余帮工。
function wageBill(seat, rate = 1 + (roundEffects.wageSurcharge || 0)) {
    const exempt = Math.min(seat.hand.length, seat.annexes.filter(a => isDistillery(a.card.annexName)).length);
    const due = (seat.hand.length - exempt) * rate;
    const paid = Math.min(seat.cash, due);
    const keep = exempt + Math.floor(paid / rate);
    return { rate, exempt, due, paid, keep };
}

function renderWageForecast() {
    const label = document.getElementById('hand-count');
    const count = `${player.hand.length} 张`;
    label.style.color = '';
    if (!player.hand.length || roundEffects.wagesSettled || currentPhase === 'gameover') {
        label.innerText = count;
        return;
    }
    // 黄昏和夜晚预估事件费用时，仍需旅馆中有嘉年华住客。
    const event = currentEvent && anyCarnieInPlay() ? currentEvent.id : null;
    if (event === 'fiasco' || roundEffects.fiasco) {
        label.innerText = count + ' · 惨败生效时，帮工全部离开';
        return;
    }
    const {due} = wageBill(player, event === 'extortion' ? 2 : undefined);
    const short = Math.max(0, due - player.cash);
    label.innerText = count + ` · 预计工资 ${due}F` + (short ? ` · 现金还差 ${short}F` : '');
    if (short) label.style.color = '#ff9985';
}

function settleMorningWages(seat, next) {
    if (!seat.hand.length) return next?.();
    const human = seat === player && !spectatorMode;
    const bill = wageBill(seat);
    const unpaid = seat.hand.length - bill.keep;
    function settle(dismissed) {
        seat.cash -= bill.paid;
        seat.hand = seat.hand.filter(c => !dismissed.includes(c));
        for (const card of dismissed) {
            (card.role === 'peasant' ? bistro : exitStack).push(card);
        }
        const who = human ? '你' : seat.name;
        const discount = bill.exempt ? `酒厂免去 ${bill.exempt} 人的工资，` : '';
        const left = unpaid ? `${dismissed.map(cardName).join('、')} 因未获全薪而离开。` : '';
        logMessage(human ? "玩家" : "AI", `${who}的${discount}工资应付 ${bill.due}F，实付 ${bill.paid}F。${left}`, unpaid ? 'warn' : (human ? 'player' : 'ai'));
        if (human && unpaid) showBanner('现金不足', `${unpaid} 名帮工离开，保留 ${bill.keep} 人`, 'wage');
        else if (human && bill.paid) playEffect('wage', `-${bill.paid}F`, document.querySelector('.player-wealth-box'));
        next?.();
    }
    // 全是农民时任意留用组合都相同，直接结算，避免无意义的选择。
    if (!unpaid || !bill.keep || seat.hand.every(card => card.role === 'peasant')) {
        settle(seat.hand.slice(0, unpaid));
    } else if (human) {
        choosePaidHelpers(seat, bill, settle);
    } else {
        // AI 优先放走农民和建造价值低的帮工。
        const sorted = seat.hand.slice().sort((a, b) => {
            if ((a.role === 'peasant') !== (b.role === 'peasant')) return a.role === 'peasant' ? -1 : 1;
            return annexBuildValue(seat, a) - annexBuildValue(seat, b);
        });
        settle(sorted.slice(0, unpaid));
    }
}

function choosePaidHelpers(seat, bill, settle) {
    const modal = document.getElementById('choice-modal');
    const list = document.getElementById('choice-list');
    const confirm = document.getElementById('choice-skip');
    const kept = new Set();
    const discount = bill.exempt ? `酒厂免去 ${bill.exempt} 人的工资。` : '';
    document.getElementById('choice-title').textContent = `选择保留的 ${bill.keep} 名帮工`;
    document.getElementById('choice-hint').textContent =
        `现金 ${seat.cash}F，每人 ${bill.rate}F，应付 ${bill.due}F。工资不能用支票支付。${discount}未保留的农民回酒馆，其他帮工进入离店堆。`;
    function updateCount() {
        confirm.textContent = `确认留用（${kept.size} / ${bill.keep}）`;
        confirm.disabled = kept.size !== bill.keep;
    }
    list.replaceChildren();
    for (const card of seat.hand) {
        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'pay-card dropped';
        button.setAttribute('aria-pressed', 'false');
        button.innerHTML = `<span class="pay-name">${cardName(card)}</span>
            <span class="pay-cost">${getRankDisplay(card)}</span>
            <span class="pay-desc">${annexLabel(card) || ROLE_NAMES[card.role]}</span>
            <span class="pay-state">离开</span>`;
        button.onclick = () => {
            const selected = !kept.has(card);
            if (selected) kept.add(card);
            else kept.delete(card);
            button.className = 'pay-card ' + (selected ? 'kept' : 'dropped');
            button.setAttribute('aria-pressed', String(selected));
            button.querySelector('.pay-state').textContent = selected ? '✓ 留用' : '离开';
            updateCount();
        };
        list.appendChild(button);
    }
    confirm.hidden = false;
    confirm.onclick = () => {
        if (confirm.disabled) return;
        confirm.disabled = true;
        confirm.onclick = null;
        modal.classList.add('hidden');
        settle(seat.hand.filter(c => !kept.has(c)));
    };
    updateCount();
    modal.classList.remove('hidden');
    if (modal.open) list.firstElementChild?.focus();
}

function checkGameEndOrNextRound() {
    if (finalRoundPending || (seasonNum === 2 && travelerDeck.length === 0)) {
        triggerGameOver();
        return;
    }

    if (seasonNum === 1 && travelerDeck.length === 0) {
        prepareSecondSeason();
    }
    
    roundNum++;
    firstActorIdx = (firstActorIdx + 1) % playerCount; // 主理人轮换到下一座位
    aiUncles.forEach(u => { if (u.grudge && u.grudge.heat > 0) u.grudge.heat -= 1; }); // 仇恨随时间淡去
    logMessage("系统", `--- 第 ${roundNum} 轮即将开始，主理人换人！ ---`, "system");
    runPhaseWelcome();
}

function triggerGameOver() {
    if (currentPhase === 'gameover') return;
    currentPhase = 'gameover';
    updateHeaderStatus("游戏结束", "gameover");
    logMessage("系统", "旅客牌堆耗尽，开始终局结算。", "system");

    // 最后一次迎客人数不足时不进入夜晚或清晨，余客也要先计入离店堆。
    allOccupiedSpots().forEach(spot => {
        exitStack.push(spot.occupant);
        spot.clear();
    });
    const seats = [player, ...aiUncles];
    for (const seat of seats) payGravedigger(seat, seat.corpses);
    const colorCounts = {};
    for (const card of exitStack) colorCounts[card.color] = (colorCounts[card.color] || 0) + 1;
    for (const seat of seats) awardFinalAnnexBonuses(seat, colorCounts);
    renderUI();
    showFinalStandings(finalStandings(seats));
}

function awardFinalAnnexBonuses(seat, colorCounts) {
    const who = seat === player ? (spectatorMode ? player.name : '你') : seat.name;
    for (const {card} of seat.annexes) {
        const name = card.annexName;
        let bonus = 0;
        if (name.includes("温室")) bonus = seat.checks * 3;
        else if (name.includes("公园")) bonus = (colorCounts['artisan-red'] || 0) * 4;
        else if (name.includes("杂货铺")) bonus = (colorCounts['merchant-blue'] || 0) * 4;
        else if (name.includes("主教区")) bonus = (colorCounts['religious-purple'] || 0) * 4;
        else if (name.includes("马厩")) bonus = (colorCounts['noble-green'] || 0) * 4;
        else if (name.includes("议事厅")) bonus = seat.checks * 2;
        else if (name.includes("画廊")) bonus = annexColorCount(seat) * 2;
        if (!bonus) continue;
        const before = seat.cash;
        addSeatCash(seat, bonus);
        const gained = seat.cash - before;
        const capped = gained < bonus ? `（应得 ${bonus}F，现金上限 40F）` : '';
        logMessage("结算", `${who}的${annexLabel(card)}入账 ${gained}F${capped}。`, "system");
    }
}

function finalStandings(seats) {
    // 跨埋按别馆主人计数。财富和尸体数都相同的席位共享名次。
    const rows = seats.map(seat => ({
        name: seat === player ? (spectatorMode ? '观察席AI' : '你') : seat.name,
        isHuman: seat === player && !spectatorMode,
        cash: seat.cash,
        checks: seat.checks,
        total: seat.cash + seat.checks * 10,
        buried: annexBuriedCount(seat)
    }));
    rows.sort((a, b) => b.total - a.total || b.buried - a.buried);
    rows.forEach((row, i) => {
        const prev = rows[i - 1];
        const tied = prev && prev.total === row.total && prev.buried === row.buried;
        row.rank = tied ? prev.rank : i + 1;
    });
    return rows;
}

function showFinalStandings(rows) {
    const leaders = rows.filter(row => row.rank === 1);
    const winner = leaders[0];
    const tie = leaders.length > 1;
    const header = '<div class="score-row header"><span>排名与资产明细</span><span>总资产</span></div>';
    const board = document.querySelector('#gameover-modal .score-board');
    if (board) board.innerHTML = header + rows.map(s =>
        `<div class="score-row ${s.isHuman ? 'you' : ''} ${s.rank === 1 ? 'total' : ''}">
            <span>${s.rank}. ${s.name}<br><small>现金 ${s.cash}F · 支票 ${s.checks * 10}F · 已埋 ${s.buried} 具</small></span>
            <span>${s.total}F</span>
        </div>`).join('');

    let verdict;
    if (tie) {
        verdict = `${leaders.map(s => s.name).join('、')} 同为 ${winner.total}F，别馆下各有 ${winner.buried} 具尸体，本局平局。`;
    } else if (rows[1]?.total === winner.total) {
        verdict = `总资产同为 ${winner.total}F，${winner.name}的别馆下尸体最多（${winner.buried} 具），赢得本局。`;
    } else {
        verdict = `${winner.name}以 ${winner.total}F 的总资产获胜。`;
    }
    document.getElementById('game-verdict').innerText = verdict;
    if (window.InnLedger && !spectatorMode) {
        const report = InnLedger.finish(player, rows);
        window.InnBook?.results(report);
    }
    document.getElementById('gameover-modal').classList.remove('hidden');
    if (spectatorMode || tie) return;
    if (winner.isHuman) { playSound('win'); confettiRain(); }
    else playSound('lose');
}

// ==========================================
// 辅助计算与钱包管理
// ==========================================
// 名流[保险库/银行家]拥有者（'player' | 叔叔 idx | null）
function safeOwnerKey() {
    if (player.annexes.some(a => a.card.annexName && a.card.annexName.includes("保险库"))) return 'player';
    let u = aiUncles.find(x => (x.annexes || []).some(a => a.card.annexName && a.card.annexName.includes("保险库")));
    return u ? u.idx : null;
}
// 把某人溢出 40F 上限的现金转给[保险库]拥有者（原版：只截获「对手」的溢出，拥有者自己的溢出仍然作废）
function routeSafeOverflow(fromKey, overflow) {
    if (overflow <= 0) return;
    let ownerKey = safeOwnerKey();
    if (ownerKey === null || ownerKey === fromKey) return; // 无保险库，或正是拥有者自己溢出→作废
    if (ownerKey === 'player') {
        let g = Math.max(0, Math.min(overflow, 40 - player.cash));
        player.cash += g;
        if (g > 0) logMessage("玩家", `[保险库] 截获了对手溢出 40F 上限的 ${g}F！`, "player");
    } else {
        let u = aiUncles.find(x => x.idx === ownerKey);
        if (u) {
            let g = Math.max(0, Math.min(overflow, 40 - u.cash));
            u.cash += g;
            if (g > 0) logMessage("AI", `${u.name}的[保险库]截获了对手溢出 40F 上限的 ${g}F。`, "ai");
        }
    }
}
function addPlayerCash(amount) { return addSeatCash(player, amount); }
function addUncleCash(u, amount) { return addSeatCash(u?.idx === 'player' ? player : u, amount); }
function addAICash(amount) { return addUncleCash(ai, amount); }

function cashReceipt(gained, amount) {
    return gained < amount ? `${gained}F（应得 ${amount}F，受 40F 上限少收 ${amount - gained}F）` : `${gained}F`;
}

// 把尸体塞入别馆下；双胞胎额外塞一张占位，使其占 2 个埋尸位、计为 2 具尸体
function tuckCorpse(slot, corpse) {
    slot.buried.push(corpse);
    if (corpse.specialBurial === 'twins') {
        slot.buried.push({ name: '双胞胎之二', loot: 0, isTwinPlaceholder: true, color: corpse.color });
    }
}

// 分别选择地点，整批行动只支付一次。金牙的额外收益归使用者。
function executeBurial(plan) {
    const { corpse, uncleIdx, annexIndex } = plan;
    const slot = burialSlot(plan);
    const owner = aiUncles[uncleIdx];
    player.corpses.splice(player.corpses.indexOf(corpse), 1);
    tuckCorpse(slot, corpse);
    const share = owner && !consumeQuicklime(corpse) ? Math.floor(corpse.loot / 2) : 0;
    const mine = corpse.loot - share + consumeGoldTeeth(corpse);
    const gained = addPlayerCash(mine);
    const theirs = owner && share ? addUncleCash(owner, share) : 0;
    if (owner) uncleReact('playerBuryInMine', owner);
    else if (gained >= 15) uncleReact('playerBigLoot');
    logMessage("玩家", `${cardName(corpse)}埋入${owner?.name ?? '你的'}「${annexLabel(slot.card)}」，你得 ${cashReceipt(gained, mine)}${share ? '，馆主得 ' + cashReceipt(theirs, share) : ''}。`, "player");
    const to = owner ? document.getElementById('uncle-box-' + uncleIdx) : document.querySelectorAll('#player-annexes .annex-slot-container')[annexIndex];
    playEffect('bury', `+${gained}F${gained < mine ? ' · 已达上限' : ''}`, document.getElementById('corpse-' + corpse.id), corpse, to);
}

// ==========================================
// 界面更新渲染 (UI Renderer)
// ==========================================
function updateHeaderStatus(phaseText, statusType) {
    const indicator = document.getElementById('current-phase');
    indicator.innerText = phaseText;
    
    indicator.className = 'phase-label';
    if (statusType === 'welcome') indicator.classList.add('welcome-style');
    if (statusType === 'action') indicator.classList.add('action-style');
    if (statusType === 'morning') indicator.classList.add('morning-style');
    
    document.getElementById('current-round').innerText = `第 ${roundNum} 轮`;
    document.getElementById('current-season').innerText = (seasonNum === 1) ? '第一季度' : '第二季度';

}

function shortDiffName(d) {
    return ({ silly: '傻', scheming: '阴险', murderous: '嗜血', mastermind: '策略', ml: 'ML' })[d] || d;
}
function renderSeatOrder() {
    window.InnTable?.seats();
}

// 对手牌桌区：像坐在桌边一样看到每个叔叔的手牌(背面)、别馆田园、未埋尸体
// 埋尸阶段还可以点击叔叔的别馆——把尸体埋进对方家、按原版规则平分赃款
function renderExtraUncles() {
    let box = document.getElementById('extra-uncles');
    if (!box) return;
    if (aiUncles.length === 0) { box.innerHTML = ''; box.classList.add('hidden'); return; }
    box.classList.remove('hidden');
    let buryMode = !isAwaitingPayment() && pendingAction.type === 'bury' && pendingAction.targetCorpse;
    let corpse = pendingAction.targetCorpse;


    box.innerHTML = `<h4><i data-lucide="users"></i> 对手牌桌</h4>` + aiUncles.map(u => {
        let handBacks = (u.hand || []).slice(0, 9).map(() => `<span class="mini-back">🂠</span>`).join('')
            + ((u.hand || []).length > 9 ? `<span class="mini-more">+${u.hand.length - 9}</span>` : '');
        let annexChips = (u.annexes || []).map((a, ai2) => {
            let cap = getAnnexCapacity(a.card);
            let canBuryHere = buryMode && canReserveBurial(a, corpse, false);
            const selectable = canSelectTrailer(a);
            let chipCls = 'uncle-annex-chip' + (canBuryHere || selectable ? ' clickable highlight' : '');
            let occ = a.card.isTrailer && a.occupant ? ` 🛏${cardName(a.occupant).slice(0, 4)}${guestTreatments(a.occupant)}` : '';
            let click = canBuryHere ? ` onclick="handleUncleAnnexSlotSelect(${u.idx}, ${ai2})"` : selectable ? ` onclick="selectTrailer(${u.idx}, ${ai2})"` : '';
            return `<span class="${chipCls}" data-slot="${ai2}"${click} title="${a.card.annexDesc || ''}">${a.card.annexName.split(' (')[0]} ⚰${effectiveBuried(a)}/${cap}${occ}</span>`;
        }).join('');
        let corpseBacks = u.corpses.map(() => `<span class="mini-corpse">🩸</span>`).join('');
        // 回合聚光灯：轮到这位叔叔时牌桌发光 + 思考表情
        let inAction = currentPhase === 'action1' || currentPhase === 'action2';
        let isActing = inAction && turnOrder[activeActorIdx] === u.idx;
        return `
        <div class="uncle-card${isActing ? ' active-turn thinking' : ''}" id="uncle-box-${u.idx}">
            <div class="uncle-head"><span class="uncle-name">${u.name}</span><span class="uncle-diff">${shortDiffName(u.difficulty)}</span></div>
            <div class="uncle-stats">
                <span>💰 ${u.cash}F</span><span>🎫 ${formatChecks(u.checks)}</span><span>⚰️ 馆内 ${annexBuriedCount(u)}</span>
            </div>
            <div class="uncle-zone"><label>手牌</label><div class="zone-cards">${handBacks || '<span class="zone-empty">无</span>'}</div></div>
            <div class="uncle-zone"><label>别馆</label><div class="zone-cards">${annexChips || '<span class="zone-empty">无</span>'}</div></div>
            <div class="uncle-zone"><label>未埋</label><div class="zone-cards">${corpseBacks || '<span class="zone-empty">无</span>'}</div></div>
        </div>`;
    }).join('');
}

// 玩家把尸体埋进叔叔的别馆（原版：可埋别人家、平分尸体口袋里的钱）
function handleUncleAnnexSlotSelect(uncleIdx, annexIndex) {
    handleAnnexSlotSelect(annexIndex, uncleIdx);
}

// 50F 支票（扩展）：随时可用 5 张 10F 支票兑换 1 张 50F、不占行动——数字版自动捆票显示
function formatChecks(n) {
    let fifty = Math.floor(n / 5), ten = n % 5;
    if (fifty === 0) return `10F支票 x${ten}`;
    return `支票 ${n * 10}F (50F×${fifty}${ten ? ` + 10F×${ten}` : ''})`;
}

const ROLE_NAMES = {
    artisan: '工匠', merchant: '商贩', religious: '神职', noble: '贵族',
    police: '警察', peasant: '农民', carnie: '嘉年华', notable: '名流'
};

function guestTreatments(guest) {
    const marks = [];
    if (guest.hasCoffee) marks.push(T('咖啡', 'Coffee'));
    if (roundEffects.cakeTargets?.some(target => target.id === guest.id)) marks.push(T('蛋糕', 'Cake'));
    return marks.join(' · ');
}

function renderUI() {
    hideCardTip();
    if (window.InnLedger && !spectatorMode) {
        const standings = InnLedger.status?.challenge?.id === 'crown' ? finalStandings([player, ...aiUncles]) : undefined;
        window.InnBook?.track(InnLedger.update(player, standings));
    }
    const choosingTargets = !isAwaitingPayment() && !pendingAction.roomChoices;
    let annexTitle = document.getElementById('player-annex-title');
    if (annexTitle) annexTitle.innerText = spectatorMode ? '观察席AI别馆 & 墓穴' : '您的别馆 & 墓穴';
    let corpseTitle = document.getElementById('player-corpse-title');
    if (corpseTitle) corpseTitle.innerText = spectatorMode ? '观察席AI未埋尸体堆' : '您的未埋尸体堆';
    let handTitle = document.getElementById('player-hand-title');
    if (handTitle) handTitle.innerText = spectatorMode ? '观察席AI帮凶手牌' : '您的帮凶手牌';

    renderExtraUncles();
    renderSeatOrder();

    const roomsGrid = document.getElementById('inn-rooms-grid');
    roomsGrid.innerHTML = '';
    
    rooms.forEach(room => {
        let doorDiv = document.createElement('div');
        doorDiv.id = `room-${room.id}`;
        let openClass = isOpenRoom(room) ? 'open' : 'closed-room';
        doorDiv.className = `room-door ${openClass} ${room.occupant ? 'occupied' : ''}`;
        
        if (currentPhase === 'welcome' && pendingWelcomeCard && isHumanHost() && isOpenRoom(room) && !room.occupant) {
            doorDiv.classList.add('clickable', 'highlight');
            doorDiv.onclick = () => handleWelcomeRoomSelect(room.id);
        } else if (pendingAction.roomChoices?.includes(room)) {
            doorDiv.classList.add('clickable', 'highlight');
            doorDiv.onclick = () => chooseBuildRoom(room);
        } else if (choosingTargets && pendingAction.type === 'bribe' && room.occupant) {
            doorDiv.classList.add('clickable', 'highlight');
            doorDiv.onclick = () => handleBribeSelect(room.occupant);
        } else if (choosingTargets && pendingAction.type === 'build' && validBuildTarget(room.occupant)) {
            doorDiv.classList.add('clickable', 'highlight');
            doorDiv.onclick = () => handleBuildSelect(room.occupant);
        } else if (choosingTargets && pendingAction.type === 'kill' && room.occupant && !room.occupant.hasCoffee) {
            doorDiv.classList.add('clickable', 'highlight');
            doorDiv.onclick = () => handleKillSelect(room.occupant);
        }
        
        let keyClass = isHumanRoom(room) ? 'key-player' : (isAIRoom(room) ? 'key-ai' : `key-${room.key}`);
        let keyLetter = isHumanRoom(room) ? 'P' : (isAIRoom(room) ? 'U' + (room.key + 1) : (room.key === 'neutral' ? 'N' : 'X'));

        const owner = isHumanRoom(room) ? actorName('player') : isAIRoom(room) ? actorName(room.key) : room.key === 'neutral' ? '公共客房' : '未开放';
        let markerHtml = `<div class="room-key-icon ${keyClass}" data-owner="${keyLetter}" title="${owner}">${keyLetter}</div>`;
        if (roomHasService(room)) {
            let serviceClass = room.serviceOwner === 'player' ? 'service-player' : (typeof room.serviceOwner === 'number' ? 'service-ai' : '');
            const owner = room.serviceOwner ?? room.key;
            markerHtml += `<div class="room-service-icon service-icon ${serviceClass}" title="客房服务收入归${actorName(owner)}">S·${owner === 'player' ? 'P' : owner + 1}</div>`;
        }
        
        if (!isOpenRoom(room)) {
            doorDiv.innerHTML = `
                <div class="room-badge">${room.id} 号客房</div>
                <div class="room-markers">${markerHtml}</div>
                <div class="empty-room-inner">
                    <i data-lucide="lock"></i>
                    <span>未开放</span>
                </div>
            `;
        } else if (room.occupant) {
            let card = room.occupant;
            const treatments = guestTreatments(card);
            doorDiv.innerHTML = `
                <div class="room-badge">${room.id} 号${treatments ? ' ' + treatments : '客房'}</div>
                <div class="room-markers">${markerHtml}</div>
                <div class="card ${card.color}">
                    <div class="card-header">
                        <span class="card-rank">${getRankDisplay(card)}</span>
                        <div class="card-icon-aptitude">${getAptitudeIcon(card.aptitude)}</div>
                    </div>
                    <div class="card-body">
                        <span class="card-name">${cardName(card)}</span>
                        <span class="card-role-label">${T(ROLE_NAMES[card.role] || card.role, card.role)}</span>
                        <div class="card-loot">${card.loot}F</div>
                    </div>
                    <div class="card-footer">
                        <span class="annex-title">${annexLabel(card)}</span>
                        <span class="annex-ability">${card.annexDesc}</span>
                    </div>
                </div>
            `;
            let cardEl = doorDiv.querySelector('.card');
            cardEl.insertAdjacentHTML('afterbegin', cardArtHTML(card));
            attachCardTip(cardEl, card, 'room');
            if (pendingAction.targets.some(target => target.id === card.id)) cardEl.classList.add('selected');
            // 房号、钥匙与卡面共享一个点击区域和键盘焦点。
            if (doorDiv.onclick) window.InnTable?.bindTarget(doorDiv, card);
        } else {
            doorDiv.innerHTML = `
                <div class="room-badge">${room.id} 号客房</div>
                <div class="room-markers">${markerHtml}</div>
                <div class="empty-room-inner">
                    <i data-lucide="door-closed"></i>
                    <span>空闲中</span>
                </div>
            `;
        }
        roomsGrid.appendChild(doorDiv);
    });
    
    let rate = rooms.filter(r => isOpenRoom(r) && r.occupant).length;
    document.getElementById('occupancy-rate').innerText = `${rate}/${openRoomCount()}`;
    
    const handDiv = document.getElementById('player-hand');
    handDiv.innerHTML = '';
    player.hand.forEach(card => {
        let cardDiv = document.createElement('div');
        cardDiv.id = `hand-${card.id}`;
        cardDiv.className = `card ${card.color}`;
        
        if (pendingAction.cost !== undefined) {
            let blockedForPayment = pendingAction.type === 'build' && pendingAction.targets.some(t => t.id === card.id);
            if (blockedForPayment) {
                cardDiv.classList.add('payment-blocked');
            } else {
                cardDiv.classList.add('clickable', 'highlight');
                cardDiv.onclick = () => selectHelperCard(card);
                const outcome = paymentOutcome(card);
                cardDiv.dataset.outcome = outcome;
                cardDiv.setAttribute('aria-description', outcome);
                cardDiv.setAttribute('aria-pressed', String(pendingAction.selectedHelpers.includes(card)));
            }
            if (pendingAction.selectedHelpers.some(h => h.id === card.id)) {
                cardDiv.classList.add('selected');
            }
        } else if (choosingTargets && pendingAction.type === 'build' && canBuildAnnex(card)) {
            cardDiv.classList.add('clickable', 'highlight');
            cardDiv.onclick = () => handleBuildSelect(card);
        }
        
        cardDiv.innerHTML = `
            <div class="card-header">
                <span class="card-rank">${getRankDisplay(card)}</span>
                <div class="card-icon-aptitude">${getAptitudeIcon(card.aptitude)}</div>
            </div>
            <div class="card-body">
                <span class="card-name">${cardName(card)}</span>
                <span class="card-role-label">${T(ROLE_NAMES[card.role] || card.role, card.role)}</span>
                <div class="card-loot">${card.loot}F</div>
            </div>
            <div class="card-footer">
                <span class="annex-title">${annexLabel(card)}</span>
                <span class="annex-ability">${card.annexDesc}</span>
            </div>
        `;
        cardDiv.insertAdjacentHTML('afterbegin', cardArtHTML(card));
        attachCardTip(cardDiv, card, 'hand');
        if (cardDiv.onclick) window.InnTable?.bindTarget(cardDiv, card);
        handDiv.appendChild(cardDiv);
    });
    renderWageForecast();
    
    const annexesDiv = document.getElementById('player-annexes');
    annexesDiv.innerHTML = '';
    player.annexes.forEach((slot, index) => {
        let slotContainer = document.createElement('div');
        slotContainer.className = 'annex-slot-container';

        let isTrailerSlot = !!slot.card.isTrailer;
        // 埋尸：仅当坑位真的放得下才可点击（满坑不再误导玩家；占用中的拖车不能埋；大胡子不能埋自家别馆）
        if (choosingTargets && pendingAction.type === 'bury' && pendingAction.targetCorpse) {
            if (canReserveBurial(slot, pendingAction.targetCorpse, true)) {
                slotContainer.classList.add('clickable', 'highlight');
                slotContainer.onclick = () => handleAnnexSlotSelect(index);
            }
        }
        else if (canSelectTrailer(slot)) {
            slotContainer.classList.add('clickable', 'highlight');
            slotContainer.onclick = () => selectTrailer('player', index);
        }

        let card = slot.card;
        let buriedHtml = '';
        if (slot.buried.length > 0) {
            buriedHtml += '<div class="buried-corpse-stack">';
            slot.buried.forEach(b => {
                buriedHtml += `<div class="mini-corpse-badge"><span>💀 ${b.name}</span><strong>+${b.loot}F</strong></div>`;
            });
            buriedHtml += '</div>';
        }
        // 拖车住客（视同客房旅客）
        let occupantHtml = '';
        if (isTrailerSlot && slot.occupant) {
            let o = slot.occupant;
            occupantHtml = `<div class="trailer-occupant" title="拖车住客">🛏 ${cardName(o)} · ${o.loot}F ${guestTreatments(o)}</div>`;
        }

        slotContainer.innerHTML = `
            <div class="card ${card.color}">
                <div class="card-header">
                    <span class="card-rank">${getRankDisplay(card)}</span>
                </div>
                <div class="card-body">
                    <span class="card-name">${annexLabel(card)}</span>
                    <span class="card-role-label">${isTrailerSlot ? '拖车' : '别馆'}</span>
                    <span style="font-size: 8px; color: #daa520; margin-top: 4px;">容量: ${effectiveBuried(slot)}/${getAnnexCapacity(card)}</span>
                </div>
                <div class="card-footer">
                    <span class="annex-ability">${card.annexDesc}</span>
                </div>
            </div>
            ${occupantHtml}
            ${buriedHtml}
        `;
        let aCard = slotContainer.querySelector('.card');
        if (aCard) { aCard.insertAdjacentHTML('afterbegin', cardArtHTML(card)); attachCardTip(aCard, card, 'annex'); }
        if (slotContainer.onclick && slot.occupant) window.InnTable?.bindTarget(slotContainer, slot.occupant);
        annexesDiv.appendChild(slotContainer);
    });
    document.getElementById('player-annex-count').innerText = player.annexes.length;
    
    const corpsesDiv = document.getElementById('player-corpses');
    corpsesDiv.innerHTML = '';
    player.corpses.forEach(card => {
        let cardDiv = document.createElement('div');
        cardDiv.id = `corpse-${card.id}`;
        cardDiv.className = `card ${card.color} dead`;
        
        if (choosingTargets && pendingAction.type === 'bury' && !pendingAction.targetCorpse) {
            cardDiv.classList.add('clickable', 'highlight');
            if (pendingAction.targets.some(target => target.id === card.id)) cardDiv.classList.add('selected');
            cardDiv.onclick = () => handleCorpseSelect(card);
        }
        
        cardDiv.innerHTML = `
            <div class="card-header">
                <span class="card-rank">${getRankDisplay(card)}</span>
            </div>
            <div class="card-body">
                <span class="card-name">${cardName(card)}</span>
                <span class="card-role-label">尸体</span>
                <div class="card-loot">${card.loot}F</div>
            </div>
        `;
        cardDiv.insertAdjacentHTML('afterbegin', cardArtHTML(card));
        attachCardTip(cardDiv, card, 'corpse');
        if (cardDiv.onclick) window.InnTable?.bindTarget(cardDiv, card);
        corpsesDiv.appendChild(cardDiv);
    });
    document.getElementById('player-corpse-count').innerText = player.corpses.length;
    
    // 渲染酒馆中的农民指示
    const bistroSection = document.getElementById('bistro-count').closest('.deck-stat');
    if (bistroSection) {
        bistroSection.classList.add('bistro-box');
        let peasantContainer = document.getElementById('peasant-bribe-list');
        if (!peasantContainer) {
            peasantContainer = document.createElement('div');
            peasantContainer.id = 'peasant-bribe-list';
            peasantContainer.style.display = 'flex';
            peasantContainer.style.gap = '4px';
            peasantContainer.style.marginTop = '6px';
            peasantContainer.style.flexWrap = 'wrap';
            bistroSection.appendChild(peasantContainer);
        }
        peasantContainer.innerHTML = '';
        
        if (choosingTargets && (pendingAction.type === 'bribe' || pendingAction.type === 'kill') && bistro.length > 0) {
            const bribe = pendingAction.type === 'bribe';
            const limit = bribe ? Math.min(peasantBribeLimit(player), bistro.length) : 1;
            const sample = bistro[0];
            for (let count = 1; count <= limit; count++) {
                const button = document.createElement('button');
                button.className = 'btn btn-secondary';
                button.textContent = bribe ? `拉拢 ${count} 人` : '刺杀农民';
                button.onclick = () => bribe ? handleBribeSelect(sample, count) : handleKillSelect(sample);
                peasantContainer.appendChild(button);
            }
        }
    }
    
    // 真规则 AI 状态：手牌（只给你看张数——牌背）/ 别馆与埋尸 / 客房 / 未埋尸体
    document.getElementById('ai-stat-bribe').innerText = `${(ai.hand || []).length} 张`;
    let aiSlots = (ai.annexes || []).reduce((s, a) => s + getAnnexCapacity(a.card), 0);
    const aiUsed = ai.annexes.reduce((s, a) => s + effectiveBuried(a), 0);
    document.getElementById('ai-stat-kill').innerText = `${(ai.annexes || []).length} 座 (占用 ${aiUsed}/${aiSlots})`;
    syncAIKeys();
    document.getElementById('ai-stat-rooms').innerText = `${ai.keys.length} 间`;
    document.getElementById('ai-stat-corpses').innerText = `${ai.corpses.length} 具`;
    let aiTitle = document.getElementById('ai-status-title');
    if (aiTitle) aiTitle.innerText = `${ai.name} 状态` + (playerCount > 2 ? '（叔叔①）' : '');
    let aiStrat = document.getElementById('ai-strategy-label');
    if (aiStrat) aiStrat.innerText = DIFF_LABELS[ai.difficulty] || ai.difficulty;
    
    document.getElementById('traveler-deck-count').innerText = travelerDeck.length;
    const deckBack = document.getElementById('traveler-deck-back');
    if (deckBack) {
        if (travelerDeck.length > 0) {
            // 入店牌堆正面朝上：牌堆顶旅客的身份可见
            let top = travelerDeck[travelerDeck.length - 1];
            deckBack.innerHTML = `牌堆顶(正面): <strong>${cardName(top)}</strong>`;
        } else {
            deckBack.innerText = '牌堆已空';
        }
    }
    document.getElementById('exit-stack-count').innerText = exitStack.length;
    document.getElementById('bistro-count').innerText = bistro.length;
    const eventName = document.getElementById('event-card-name');
    if (eventName) {
        eventName.innerText = currentEvent ? currentEvent.name : (expansionOptions.carnieEvents ? '等待嘉年华' : '未加入');
        eventName.title = currentEvent?.desc || '';
    }
    renderObjectCards();
    if (currentPhase === 'welcome' && pendingWelcomeCard && isHumanHost()) renderWelcomeCard();
    document.querySelectorAll('#game-screen .clickable').forEach(el => {
        if (!el.onclick) return;
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
    });
    window.InnTable?.render();
    refreshIcons();
}

// 原创派系徽记（纯 SVG，自绘，无任何第三方版权素材）
const ROLE_EMBLEMS = {
    barn: '<svg viewBox="0 0 64 64"><path d="M3 27 15 10l18-6 17 7 11 17-5 2-10-14-13-5-15 5L8 31z"/><path fill-rule="evenodd" d="M11 31 21 18l12-4 11 5 9 12v26H11zm12 25V32h19v24zm5-35h9v7h-9z"/><path stroke="currentColor" stroke-width="3" d="m23 32 19 24m-19 0 19-24"/></svg>',
    // 手工业者：锤子
    artisan: '<svg viewBox="0 0 64 64"><rect x="29" y="22" width="6" height="34" rx="2"/><path d="M16 12h24l6 8-6 8H16l5-8z"/></svg>',
    // 商贾：钱币（环形）
    merchant: '<svg viewBox="0 0 64 64"><path fill-rule="evenodd" d="M32 10a22 22 0 1 0 0 44 22 22 0 0 0 0-44zm0 9a13 13 0 1 1 0 26 13 13 0 0 1 0-26z"/><rect x="29" y="22" width="6" height="20"/><rect x="25" y="26" width="14" height="5" rx="2"/></svg>',
    // 神职：十字架
    religious: '<svg viewBox="0 0 64 64"><rect x="28" y="8" width="8" height="48" rx="2"/><rect x="16" y="22" width="32" height="8" rx="2"/></svg>',
    // 贵族：王冠
    noble: '<svg viewBox="0 0 64 64"><path d="M10 50 5 18l16 13L32 12l11 19 16-13-5 32z"/><rect x="10" y="50" width="44" height="7" rx="2"/></svg>',
    // 警察：五角星
    police: '<svg viewBox="0 0 64 64"><polygon points="32,6 39,24 58,24 43,36 48,56 32,44 16,56 21,36 6,24 25,24"/></svg>',
    // 农民：麦穗
    peasant: '<svg viewBox="0 0 64 64"><rect x="30" y="28" width="4" height="28" rx="2"/><ellipse cx="32" cy="18" rx="6" ry="12"/><ellipse cx="21" cy="25" rx="5" ry="10" transform="rotate(-28 21 25)"/><ellipse cx="43" cy="25" rx="5" ry="10" transform="rotate(28 43 25)"/></svg>',
    // 嘉年华：马戏帐篷
    carnie: '<svg viewBox="0 0 64 64"><rect x="30" y="5" width="3" height="9"/><path d="M33 6l10 4-10 4z"/><path d="M32 12 11 55h42z"/><path d="M32 12 24 55M32 12l8 43" stroke="rgba(0,0,0,.28)" stroke-width="2"/></svg>',
    // 名流：高礼帽
    notable: '<svg viewBox="0 0 64 64"><rect x="22" y="9" width="20" height="31" rx="2"/><rect x="22" y="33" width="20" height="5" fill="rgba(0,0,0,.32)"/><rect x="11" y="40" width="42" height="7" rx="3"/></svg>'
};
function getRoleEmblem(role) {
    return ROLE_EMBLEMS[role] || '';
}

// 卡面图：若本地存在 cards/<英文名>.png 则用作卡面，否则回退到原创徽记。
// （cards/ 目录已 gitignore，玩家可放入自有 PNP 素材本地游玩，不随公开仓库发布）
function cardImgKey(card) {
    if (card.artKey) return card.artKey;
    let b = splitBilingual(card.name || '');
    let base = (b.en || b.zh || 'card').replace(/[^a-zA-Z0-9]+/g, '_').replace(/^_+|_+$/g, '');
    return base || 'card';
}
// 同一局只探测一次缺失的本地卡图，后续重绘直接使用徽记。
const missingArt = new Set();
function cardArtHTML(card) {
    const key = cardImgKey(card);
    const local = window.location?.protocol === 'file:' || ['localhost', '127.0.0.1', '[::1]'].includes(window.location?.hostname);
    const image = (!local || card.role === 'barn' || missingArt.has(key)) ? '' :
        `<img class="card-art" src="cards/${key}.png" alt="" loading="lazy" onerror="missingArt.add('${key}');this.remove()">`;
    const portrait = card.role === 'barn' ? '' : '<div class="print-portrait" aria-hidden="true"></div>';
    return image + portrait +
           `<div class="card-emblem">${getRoleEmblem(card.role)}</div>` +
           (card.fanMade ? `<div class="fan-badge" title="非官方同人卡（本数字版自制扩展）">同人</div>` : '');
}

// ==========================================
// 双语 + 卡牌悬浮提示（费用/效果明细）
// ==========================================
let lang = 'zh'; // 'zh' | 'en'

// 卡名形如 "菜农 (Cultivator)"：按语言取中文或英文部分
function splitBilingual(s) {
    if (!s) return { zh: '', en: '' };
    let m = s.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
    if (!m) return { zh: s, en: s };
    return { zh: m[1].trim(), en: m[2].trim() };
}
function cardName(card) {
    if (!card) return '';
    let b = splitBilingual(card.name);
    return lang === 'en' ? (b.en || b.zh) : b.zh;
}
function annexLabel(card) {
    let b = splitBilingual(card.annexName || '');
    return lang === 'en' ? (b.en || b.zh) : (b.zh || b.en);
}

// 当前各类减免（基于玩家已建别馆与道具）
function discCount(name) { return player.annexes.filter(a => a.card.annexName.includes(name)).length; }
function bribeCostInfo(card) { let raw = getCardRank(card, 'bribe'), d = discCount("会客厅"); return { raw, disc: d, net: Math.max(0, raw - d) }; }
function killCostInfo(card) { let raw = getCardRank(card, 'kill'), d = discCount("熊笼") + discCount("熊戏笼"); return { raw, disc: d, net: Math.max(0, raw - d) }; }
function buildCostInfo(card) { let raw = getCardRank(card, 'build'), d = discCount("车间"); return { raw, disc: d, net: Math.max(0, raw - d) }; }
function buryCostInfo(card) { let raw = getCardRank(card, 'bury'), d = discCount("酒窖"); return { raw, disc: d, net: Math.max(0, raw - d) }; }

function T(zh, en) { return lang === 'en' ? en : zh; }

function costRow(label, info) {
    let discTxt = info.disc > 0 ? `<span class="tip-disc">${T('原 ' + info.raw + '，减免 ' + info.disc, 'was ' + info.raw + ', −' + info.disc)}</span>` : '';
    return `<div class="tip-cost"><span>${label}</span><b>${info.net} ${T('张帮工牌', info.net === 1 ? 'card' : 'cards')}</b>${discTxt}</div>`;
}

function buildCardTip(card, ctx) {
    if (!card) return '';
    let rows = [`<div class="tip-name">${cardName(card)}</div>`];
    if (card.specialBurial) rows.push(`<div class="tip-eff">${card.annexDesc}</div>`);
    let rankTxt = (card.buildRank !== undefined && card.buildRank !== card.rank)
        ? T(`住等级 ${card.rank} / ${card.noAnnex ? '埋葬' : '建埋'}等级 ${card.buildRank}`, `inn rank ${card.rank} / ${card.noAnnex ? 'burial' : 'annex'} rank ${card.buildRank}`)
        : T(`等级 ${card.rank}`, `rank ${card.rank}`);
    rows.push(`<div class="tip-sub">${rankTxt} · ${T('身上油水', 'loot')} ${card.loot}F</div>`);

    if (ctx === 'room') {
        rows.push(costRow(T('拉拢（收为帮凶）', 'Bribe (recruit)'), bribeCostInfo(card)));
        if (card.hasCoffee) rows.push(`<div class="tip-note">${T('咖啡保护中，可拉拢', 'Coffee protection. Bribery allowed.')}</div>`);
        else if (card.role !== 'peasant') rows.push(costRow(T('刺杀（变尸体）', 'Kill (→ corpse)'), killCostInfo(card)));
        if (card.annexName) rows.push(`<div class="tip-eff"><b>${T('若日后建成别馆：', 'If later built as annex:')}</b> ${T(splitBilingual(card.annexName).zh, splitBilingual(card.annexName).en)}<br>${card.annexDesc || '—'}</div>`);
    } else if (ctx === 'hand') {
        if (card.role !== 'peasant' && card.role !== 'police' && card.annexName) {
            rows.push(costRow(T('建造此别馆', 'Build this annex'), buildCostInfo(card)));
            rows.push(`<div class="tip-eff"><b>${T('建成后效果：', 'Annex effect:')}</b> ${card.annexDesc || '—'}</div>`);
        } else {
            rows.push(`<div class="tip-note">${T('这张牌没有别馆', 'This guest has no annex')}</div>`);
        }
        rows.push(`<div class="tip-note">${T('作为帮凶，每个清晨需付 1F 工资', 'As an accomplice, costs 1F wage each morning')}</div>`);
    } else if (ctx === 'corpse') {
        let info = buryCostInfo(card);
        rows.push(costRow(T('埋葬此尸体', 'Bury this corpse'), info));
        rows.push(`<div class="tip-eff">${T('埋葬可掠夺', 'Burying claims')} <b>${card.loot}F</b>${card.specialBurial === 'bearded' ? T('（大胡子：与对手平分）', ' (bearded: split with rival)') : ''}</div>`);
        if (info.disc > 0) rows.push(`<div class="tip-note">${T('当前埋葬减免', 'Current bury discount')}: −${info.disc}</div>`);
    } else if (ctx === 'annex') {
        rows.push(`<div class="tip-eff"><b>${T('此别馆当前为你提供：', 'This annex currently gives you:')}</b><br>${card.annexDesc || '—'}</div>`);
        rows.push(`<div class="tip-note">${T('埋尸容量', 'Burial capacity')}: ${getAnnexCapacity(card)}</div>`);
    }
    return rows.join('');
}

function ensureCardTip() {
    let tip = document.getElementById('card-tip');
    if (!tip) {
        tip = document.createElement('div');
        tip.id = 'card-tip';
        tip.className = 'card-tip hidden';
        tip.setAttribute('role', 'tooltip');
        document.body.appendChild(tip);
    }
    return tip;
}
function showCardTip(card, ctx, anchorEl) {
    if (!card) return;
    const tip = ensureCardTip();
    tip.innerHTML = buildCardTip(card, ctx);
    tip.classList.remove('hidden');
    const r = anchorEl.getBoundingClientRect();
    if (document.activeElement === anchorEl) {
        cardTipOwner = { el: anchorEl, x: r.x, y: r.y };
        anchorEl.setAttribute('aria-describedby', tip.id);
    }
    let x = r.right + 10, y = r.top;
    if (x + tip.offsetWidth + 8 > window.innerWidth) x = r.left - tip.offsetWidth - 10;
    if (x < 8) {
        // 窄屏优先贴近卡牌的上、下边，避免挡住当前查看的卡牌。
        x = (window.innerWidth - tip.offsetWidth) / 2;
        y = r.top > tip.offsetHeight + 16 ? r.top - tip.offsetHeight - 8 : r.bottom + 8;
    }
    const action = document.getElementById('player-action-box').getBoundingClientRect();
    const dock = document.getElementById('table-dock').getBoundingClientRect();
    const floor = dock.height ? dock.top : window.innerHeight;
    if (r.right <= action.left && x + tip.offsetWidth > action.left) x = Math.max(8, r.left - tip.offsetWidth - 10);
    const top = action.right > r.left && action.left < r.right ? Math.max(8, action.bottom + 4) : 8;
    y = Math.max(8, Math.min(Math.max(y, top), floor - tip.offsetHeight - 8));
    tip.style.left = x + 'px';
    tip.style.top = y + 'px';
}
let cardTipDelay, cardTipOwner;
function hideCardTip() {
    clearTimeout(cardTipDelay);
    cardTipOwner?.el.removeAttribute('aria-describedby');
    cardTipOwner = null;
    const tip = document.getElementById('card-tip');
    if (tip) tip.classList.add('hidden');
}
function attachCardTip(el, card, ctx) {
    if (!el || !card) return;
    // 仅在选择行动前允许键盘查牌，选目标和付款时仍由原按钮处理。
    const inspect = !pendingAction.type && currentPhase.startsWith('action') && isHumanTurn() && !el.closest('.clickable');
    if (inspect) {
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
        el.setAttribute('aria-label', T(`查看${cardName(card)}的详情`, `Inspect ${cardName(card)}`));
        el.addEventListener('keydown', e => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            e.preventDefault();
            if (e.repeat) return;
            // WebKit 可能稍后才完成 Tab 滚动。先就近对齐卡牌，再让提示记录位置。
            clearTimeout(cardTipDelay);
            el.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
            el.click();
            if (cardTipOwner?.el === el) cardTipOwner.keyboard = true;
        });
        el.addEventListener('blur', hideCardTip);
    }
    // WebKit 的触摸序列可能以模拟鼠标 click 收尾，按最初的指针类型区分。
    let touch = false;
    el.addEventListener('pointerdown', e => { touch = e.pointerType === 'touch'; });
    // 焦点滚动也会让其他牌经过静止的鼠标，不能用悬停事件替换或关闭键盘提示。
    el.addEventListener('pointerenter', e => {
        if (cardTipOwner?.keyboard || e.pointerType !== 'mouse' || !matchMedia('(any-hover: hover)').matches || isAwaitingPayment()) return;
        hideCardTip();
        cardTipDelay = setTimeout(() => {
            if (el.isConnected && !document.querySelector('dialog[open]')) showCardTip(card, ctx, el);
        }, 340);
    });
    el.addEventListener('pointerleave', () => {
        if (!cardTipOwner?.keyboard) hideCardTip();
    });
    el.addEventListener('click', e => {
        if ((touch || (inspect && e.detail === 0)) && el.isConnected && !el.closest('.clickable') && !isAwaitingPayment()) {
            showCardTip(card, ctx, el);
        }
    });
}

document.addEventListener('scroll', () => {
    // Tab 滚动通知可能晚于回车。牌的位置没变时保留刚打开的提示。
    if (cardTipOwner) {
        const r = cardTipOwner.el.getBoundingClientRect();
        if (r.x === cardTipOwner.x && r.y === cardTipOwner.y) return;
    }
    hideCardTip();
}, true);
document.addEventListener('pointerdown', hideCardTip);
document.addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]') || e.repeat) return;
    if (e.key === 'Escape') {
        hideCardTip();
        if (pendingAction.type && isHumanTurn() && currentPhase.startsWith('action')) cancelPendingAction();
    }
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches('#game-screen .clickable[role="button"]')) {
        e.preventDefault();
        e.target.click();
    }
});

function getAptitudeIcon(aptitude) {
    if (aptitude === 'bribe') return '<i style="width: 14px; height: 14px;" data-lucide="handshake" title="拉拢特长"></i>';
    if (aptitude === 'build') return '<i style="width: 14px; height: 14px;" data-lucide="hammer" title="建造特长"></i>';
    if (aptitude === 'kill') return '<i style="width: 14px; height: 14px;" data-lucide="swords" title="刺杀特长"></i>';
    if (aptitude === 'bury') return '<i style="width: 14px; height: 14px;" data-lucide="shovel" title="埋尸特长"></i>';
    return '';
}

function renderObjectCards() {
    const section = document.getElementById('player-objects-section');
    const container = document.getElementById('player-objects');
    const counter = document.getElementById('object-count');
    if (!section || !container || !counter) return;

    section.classList.toggle('hidden', !expansionOptions.objects);
    counter.innerText = player.objects.length;
    container.innerHTML = '';

    player.objects.forEach(obj => {
        let objDiv = document.createElement('button');
        objDiv.className = 'object-card';
        objDiv.disabled = spectatorMode;
        if (!spectatorMode) objDiv.onclick = () => playObject(obj.instanceId);
        objDiv.innerHTML = `
            <span class="object-name">${obj.name}</span>
            <span class="object-cost">${obj.cost}F</span>
            <span class="object-timing">${obj.timing}</span>
            <span class="object-desc">${obj.desc}</span>
        `;
        container.appendChild(objDiv);
    });
}

// 道具只能在各自的时点使用。点击清单查看规则，不预先消耗。
function playObject(instanceId) {
    const obj = player.objects.find(o => o.instanceId === instanceId);
    if (!obj || spectatorMode) return;
    const wheelbarrow = obj.effect === 'build_from_room';
    const canStart = wheelbarrow && currentPhase.startsWith('action') && isHumanTurn() && !pendingAction.type;
    const help = wheelbarrow ? '建造时可直接选择高亮的客房或拖车，确定建造后才消耗。'
        : '符合使用条件时会自动询问，保留道具不会消耗行动。';
    showGameChoices(obj.name + ' · ' + obj.timing, obj.desc, [{
        name: canStart ? '开始建造' : '知道了', desc: help, select: () => { if (canStart) initiateBuild(); }
    }], canStart ? '返回' : undefined, canStart ? () => {} : undefined);
}

// ==========================================
// 弹窗与日志控制
// ==========================================
function toggleHelpModal() {
    const modal = document.getElementById('help-modal');
    modal.classList.toggle('hidden');
    refreshIcons();
}

// ==========================================
// 新手教程（原创讲解，分步引导）
// ==========================================
const TUTORIAL_PAGES = [
    {
        title: "🎯 你的目标",
        body: `<p>你是 1831 年法国乡村一家<strong>黑店</strong>的老板。在游戏的<strong>两个季度</strong>里，把投宿的旅客拉拢、谋杀、埋掉，攒下尽可能多的<strong>法郎(F)</strong>。</p>
               <p>结算时，<strong>谁的总财富多谁就赢</strong> —— 桌上还有 1~3 位 AI 叔叔，他们和你<strong>用完全相同的规则</strong>玩：拉拢帮工、付工资、建别馆、埋尸体、躲警察。</p>
               <p class="tut-tip">💡 这是一款关于精打细算的"犯罪经营"游戏，每一步都要权衡风险与收益。</p>`
    },
    {
        title: "🌗 一轮分三个阶段",
        body: `<ul class="tut-list">
                 <li><strong>① 黄昏·迎客</strong>：本轮"主理人"把入店牌堆顶的旅客逐个安排进<strong>每一间开放客房</strong>（牌堆正面朝上）。开放客房 = 有钥匙的门：每人 1 间起始房 + 中立房（2~3 人 3 间、<strong>4 人全 8 间开放</strong>）。</li>
                 <li><strong>② 夜晚·行动</strong>：从主理人开始，每人依次行动一次，再按相同顺序行动一次。</li>
                 <li><strong>③ 清晨·结算</strong>：警察调查 → 房客退房收租 → 给帮凶发工资。</li>
               </ul>
               <p>每轮结束后，<strong>主理人轮换</strong>到另一方。</p>`
    },
    {
        title: "🎨 六大派系（旅客颜色）",
        body: `<ul class="tut-list">
                 <li><span class="tut-chip red">红</span> 手工业者 — 擅长<strong>建造别馆</strong></li>
                 <li><span class="tut-chip blue">蓝</span> 商贾 — 擅长<strong>拉拢帮凶</strong></li>
                 <li><span class="tut-chip purple">紫</span> 神职 — 擅长<strong>埋葬尸体</strong></li>
                 <li><span class="tut-chip green">绿</span> 贵族 — 没有特长，多数别馆建成后会给你现金</li>
                 <li><span class="tut-chip grey">灰</span> 警察 — 擅长<strong>刺杀</strong>，但清晨留在店里会<strong>引来查案</strong></li>
                 <li><span class="tut-chip yellow">黄</span> 农民 — 等级 0 的<strong>廉价劳力</strong></li>
               </ul>`
    },
    {
        title: "🎲 五种行动",
        body: `<p>夜晚每次行动，从下面选<strong>一项</strong>：</p>
               <ul class="tut-list">
                 <li><strong>拉拢</strong>：将一名旅客收入手牌，或从小酒馆免费拉拢 1 至 2 名农民。</li>
                 <li><strong>建造</strong>：把手牌里的旅客翻成"别馆"，享受它的能力。</li>
                 <li><strong>刺杀</strong>：把旅客就地变成尸体（放在你面前）。</li>
                 <li><strong>埋尸</strong>：埋在自己的别馆可独得收益，埋在对手的别馆要与馆主平分。</li>
                 <li><strong>洗钱/放弃</strong>：选择一个方向兑换现金和 10F 支票，也可以直接跳过。</li>
               </ul>
               <p class="tut-tip">💡 前四种行动的<strong>费用 = 目标的等级</strong>：要打出等量的帮凶牌；其中"特长"和本行动匹配的帮凶会<strong>回到手里</strong>，其余被弃掉。农民打出后回小酒馆。</p>`
    },
    {
        title: "💰 怎么赚钱",
        body: `<ul class="tut-list">
                 <li><strong>抢劫</strong>：刺杀旅客 → 埋尸拿走他的油水（等级越高越值钱，最高 26F）。</li>
                 <li><strong>别馆</strong>：多数贵族别馆建成时给你现金。车间减建造费，酒厂减工资。</li>
                 <li><strong>收租</strong>：清晨你名下客房有住客，每间收 1F。</li>
                 <li><strong>存钱</strong>：现金上限 <strong>40F</strong>，提前兑成支票能腾出收款空间。支票不能用来发工资。</li>
               </ul>`
    },
    {
        title: "🚓 当心警察！",
        body: `<p>清晨的<strong>警察调查</strong>是本游戏最大的风险：</p>
               <p>只要旅馆里<strong>还有警察</strong>，而你名下有<strong>未埋的尸体</strong>，每具就要付掘墓人 <strong>10F</strong>！付不起会被没收全部赃款。</p>
               <p class="tut-tip">💡 所以：杀人后要尽快<strong>埋尸</strong>，别让尸体在有警察的夜里过夜；或先把警察处理掉。</p>`
    },
    {
        title: "🏆 怎么获胜",
        body: `<p>第二次用完入店堆，完成本轮后结算。如果迎客后旅客数少于玩家人数，直接结算。每具未埋尸体先付 10F，再计别馆奖励。</p>
               <p style="text-align:center;font-size:15px;color:#ffca28;">现金（含别馆奖励，上限 40F）+ 支票总额</p>
               <p><strong>总财富最高者获胜。</strong>同分时比较各自别馆下的尸体数，更多者胜。仍相同则并列。</p>
               <p class="tut-tip">💡 叔叔们与你同规则同资源：盯着对手牌桌上的<strong>手牌数、未埋尸体和别馆</strong>，像在真桌上一样读他们的局势。你还可以把尸体<strong>埋进对手的别馆</strong>——按规矩与他平分赃款。</p>`
    }
];
let tutorialPage = 0;

function openTutorial() {
    tutorialPage = 0;
    renderTutorial();
    document.getElementById('tutorial-modal').classList.remove('hidden');
}
function closeTutorial() {
    document.getElementById('tutorial-modal').classList.add('hidden');
}
function tutorialNav(dir) {
    let next = tutorialPage + dir;
    if (next < 0) return;
    if (next >= TUTORIAL_PAGES.length) { closeTutorial(); return; }
    tutorialPage = next;
    renderTutorial();
}
function renderTutorial() {
    const p = TUTORIAL_PAGES[tutorialPage];
    document.getElementById('tutorial-title').innerHTML = p.title;
    document.getElementById('tutorial-body').innerHTML = p.body;
    document.getElementById('tutorial-step-label').innerText = `第 ${tutorialPage + 1} / ${TUTORIAL_PAGES.length} 步`;
    document.getElementById('tutorial-dots').innerHTML =
        TUTORIAL_PAGES.map((_, i) => `<button type="button" aria-label="第 ${i + 1} 步" aria-current="${i === tutorialPage ? 'step' : 'false'}" class="tut-dot ${i === tutorialPage ? 'on' : ''}" onclick="tutorialPage=${i};renderTutorial();"></button>`).join('');
    document.getElementById('tutorial-prev').disabled = tutorialPage === 0;
    document.getElementById('tutorial-next').innerHTML = tutorialPage === TUTORIAL_PAGES.length - 1
        ? '完成教程 <i data-lucide="check"></i>'
        : '下一步 <i data-lucide="chevron-right"></i>';
    refreshIcons();
}

const logClock = new Intl.DateTimeFormat('zh-CN', {
    hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
});
let logFramePending = false;
function logMessage(sender, text, type = 'system') {
    const logDiv = document.getElementById('game-log');
    // 多条行动可能在一帧内连续结算。追加前只测一次，翻看旧记录时保留位置。
    if (!logFramePending) {
        const top = logDiv.scrollTop;
        const follow = logDiv.scrollHeight - logDiv.clientHeight - top <= 2;
        logFramePending = true;
        requestAnimationFrame(() => {
            logFramePending = false;
            if (follow && logDiv.scrollTop >= top) logDiv.scrollTop = logDiv.scrollHeight;
        });
    }
    const time = logClock.format(new Date());
    let entry = document.createElement('div');
    entry.className = `log-entry log-${type}`;
    entry.innerHTML = `[${time}] <strong>${sender}:</strong> ${text}`;
    logDiv.appendChild(entry);
}

function ensureEffectLayer() {
    let layer = document.getElementById('effect-layer');
    if (!layer) {
        layer = document.createElement('div');
        layer.id = 'effect-layer';
        layer.setAttribute('aria-hidden', 'true');
        document.body.appendChild(layer);
    }
    return layer;
}

// 居中过场横幅（开局 / 季度更替 / 新一轮），带音效
function showBanner(title, subtitle, soundType) {
    const layer = ensureEffectLayer();
    layer.querySelector('.fx-banner')?.remove();
    const banner = document.createElement('div');
    banner.className = 'fx-banner';
    banner.innerHTML = `<div class="fx-banner-title">${title}</div>${subtitle ? `<div class="fx-banner-sub">${subtitle}</div>` : ''}`;
    layer.appendChild(banner);
    if (soundType) playSound(soundType);
    setTimeout(() => banner.remove(), 1900);
}

// ==========================================
// 音效引擎：用 Web Audio 实时合成，零外部音频文件
// ==========================================
let audioCtx = null;
function getAudioCtx() {
    if (!audioCtx) {
        try { audioCtx = new (window.AudioContext || window.webkitAudioContext)(); }
        catch (e) { return null; }
    }
    if (audioCtx.state === 'suspended') { try { audioCtx.resume(); } catch (e) {} }
    return audioCtx;
}

// 与粒子一样，音效使用单独的随机序列，避免声卡采样率或静音开关影响牌序和 AI。
let noiseSeed = Date.now() >>> 0;
// 一段噪声（用于刀刺、铲土、锤击等打击质感）
function _noise(ctx, t0, dur, opts = {}) {
    const { gain = 0.12, filter = 1200, type = 'lowpass' } = opts;
    const len = Math.max(1, Math.floor(ctx.sampleRate * dur));
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) {
        noiseSeed = (Math.imul(1664525, noiseSeed) + 1013904223) >>> 0;
        data[i] = (noiseSeed / 2147483648 - 1) * (1 - i / len);
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const bp = ctx.createBiquadFilter();
    bp.type = type;
    bp.frequency.value = filter;
    const g = ctx.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(bp).connect(g).connect(ctx.destination);
    src.start(t0);
    src.stop(t0 + dur + 0.02);
}

function playSound(type) {
    if (!expansionOptions.sound) return;
    const ctx = getAudioCtx();
    if (!ctx) return;
    const t = ctx.currentTime;
    // 纸张、落印、敲门等短音效只用滤波噪声。声音与粒子的开关彼此独立。
    const hit = (after, length, filter, gain, mode = 'lowpass') =>
        _noise(ctx, t + after, length, { filter, gain, type: mode });
    try {
        switch (type) {
            case 'pick':
                hit(0, .048, 2600, .065);
                hit(.028, .055, 570, .12);
                break;
            case 'checkin':
                hit(0, .075, 1800, .08);
                hit(.05, .19, 425, .33);
                break;
            case 'flip': case 'round': case 'bribe':
                hit(0, .15, 3400, .04, 'bandpass');
                hit(.06, .09, 1450, .09);
                break;
            case 'kill':
                hit(0, .16, 1900, .16, 'bandpass');
                hit(.042, .31, 295, .42);
                break;
            case 'build': case 'police':
                hit(0, .15, 550, .24);
                hit(.106, .22, 760, .26);
                if (type === 'police') hit(.29, .26, 415, .35);
                break;
            case 'bury':
                hit(0, .25, 980, .095);
                hit(.17, .33, 340, .27);
                break;
            case 'rent': case 'wage': case 'service': case 'launder':
                hit(0, .065, 4500, .06, 'bandpass');
                hit(.032, .12, 2800, .1, 'bandpass');
                hit(.08, .08, 1150, .105);
                break;
            case 'object': case 'carnie':
                hit(0, .12, 2050, .09);
                hit(.042, .3, 4600, .04, 'bandpass');
                break;
            case 'win': case 'seal':
                hit(0, .14, 3300, .05, 'bandpass');
                hit(.095, .07, 1900, .17);
                hit(.1, .33, 420, .45);
                break;
            case 'gamestart': case 'season': case 'lose':
                hit(0, .65, 750, .16);
                hit(.21, .52, 250, .37);
                break;
            default:
                hit(0, .12, 1150, .15);
        }
    } catch { /* 音频设备暂不可用时继续对局。 */ }
}

// ==========================================
// 视觉特效引擎：飘字 + 粒子 + 锚定到具体房间/资产
// ==========================================
function confettiRain() {
    window.TableFX?.celebrate();
}

function playEffect(type, detail = '', anchorEl = null, card = null, destination = null) {
    playSound(type);
    window.TableFX?.play(type, detail, anchorEl, card, destination);
}
