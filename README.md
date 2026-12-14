# 血腥旅馆 · The Bloody Inn （网页版 / Web Edition）

[English](#english) · [中文](#中文)

A fan-made **web adaptation** of the board game *The Bloody Inn* — run a murderous 1831 French inn and out-earn **1–3 AI "Evil Uncle" rivals** (2–4 players: you + 1/2/3 AI). Your seat is randomized and each AI's difficulty is chosen independently.
《血腥旅馆》桌游的**非官方粉丝网页版**：你经营一家 1831 年法国乡村黑店，与 **1~3 个「邪恶叔叔」AI**（2~4 人：你 + 1/2/3 个 AI）比拼谁更有钱。座位随机，每个 AI 的难度可单独选择。

> **Disclaimer / 版权声明**: Unofficial fan project based on the rules of *The Bloody Inn*. Original game by **Nicolas Robert**, published by **Pearl Games**, illustrations by **Weberson Santiago**. This repository contains **no official rulebooks or card art**. The menu uses an original AI-generated night scene and portraits.
> 本项目为基于《The Bloody Inn》规则的非官方粉丝改编。原作设计 Nicolas Robert，出版 Pearl Games，插画 Weberson Santiago。**本仓库不含任何官方规则书或卡牌美术**。菜单夜景和对手头像为 AI 生成的原创插画。

**[在线试玩 · Play online](https://bloody-inn.try-board-game.uk/)** · [GitHub Pages](https://ethan9123.github.io/bloody-inn/)

---

## English

### Run locally
Pure static site, no build step:
```bash
# just open it
start index.html          # Windows
open index.html           # macOS
# or serve it (recommended)
python -m http.server 4173    # → http://localhost:4173
```

### How to play (short version)
You compete over **two seasons** to amass the most **francs (F)**. Each round has three phases:
1. **Evening – Welcome**: the host places arriving travelers into rooms (the entrance stack is face-up).
2. **Night – Actions**: in seat order, you and each AI uncle take **2 actions** — Bribe / Build an annex / Kill / Bury a corpse / Pass (launder). The host (first seat) rotates every round.
3. **Morning – End of round**: police investigation → rent → wages.

A built-in **interactive tutorial** (on the setup screen) walks new players through everything. **Hover any card** to see its exact **bribe / kill / build / bury cost** (including your current discounts), its loot, and what its annex does.

### Features
- Six optional challenges each have a Normal and a Heroic table. The goals are original to this fan edition. In White Linen, you must keep the inn profitable without taking a Kill action. The standard rules and final scores still apply.
- Earn 15 awards in free play or challenges. The book saves results and personal bests in this browser on the current site. Spectating and games abandoned before settlement do not count.
- The base game and three expansion modules are available. Carnies can be played with or without events. See [rules and tests](RULES.md) for the choices made in the digital version.
- **Optional fan-made module** "New Faces in Town" (clearly marked **unofficial**, off by default): 8 original notables designed for this digital edition; they carry a "同人/fan" badge and never replace official cards.
- **2–4 players**: you + **1/2/3 AI uncles**, your seat **randomized**, and each AI's difficulty picked **independently**.
- **5 AI difficulties** (Silly / Scheming / Murderous / **Mastermind (human-like)** / **ML-tuned**) — each uses one phase-aware strategy engine that robs high-value guests for cash, denies your rooms, expands early, and banks winnings late, narrating its reasoning.
- **中文 / English** toggle for card names, tooltips, challenges and awards. The rest of the interface is in Chinese.
- Select a seat to compare cash, cheques and annexes. On phones, the bottom bar jumps between rooms, hand, annexes, rivals and the log.
- Selecting an action shows its current helper costs. Auto-fill keeps your manual choices and can be undone. Confirm even when the minimum cost is zero. The speed button changes AI delays only.
- Hover over a card or tap it before choosing an action to inspect costs and effects. Press Esc to cancel a pending selection.
- Watch AI players compete or take a seat. Returning to setup ends the match and keeps your settings in this tab when session storage is available.
- Full animation & sound layer (synthesized via Web Audio — **no external audio files**), transition banners, reduced-motion support.
- New-player **tutorial**.
- The sparkle button toggles card motion and particles independently of sound. The default follows the operating system's reduced motion setting.
- **Optional local card art**. Only when opening the file locally or on a loopback server, images at `cards/<EnglishName>.png` take priority over the original profession portraits and emblems. The local card folder is excluded from Git.

### Tech
Keep `index.html`, the root CSS and JavaScript files and the entire `assets/` directory together. No build or backend is required. The Lucide icons and fonts (Cinzel, Outfit and a Noto Serif SC subset) load locally. See `assets/*-LICENSE.txt` for their licenses.

---

## 中文

### 本地运行
纯静态站点，无需构建：
```bash
# 直接打开
start index.html          # Windows
open index.html           # macOS
# 或起一个本地服务器（推荐）
python -m http.server 4173    # → http://localhost:4173
```

### 怎么玩（速览）
在**两个季度**里攒下最多的**法郎(F)**。每轮三个阶段：
1. **黄昏·迎客**：主理人把入店牌堆顶（正面朝上）的旅客安排进客房。
2. **夜晚·行动**：按座位顺序，你和每个 AI 叔叔各做 **2 次行动** —— 拉拢 / 建造别馆 / 刺杀 / 埋尸 / 洗钱放弃。主理人（首座）每轮轮换。
3. **清晨·结算**：警察调查 → 收租 → 发工资。

设置界面内置**新手教程**，分步讲清规则。**把鼠标移到任意卡牌上**，即可看到它的**拉拢 / 刺杀 / 建造 / 埋葬具体费用**（含你当前的各种减免）、身上油水，以及别馆能为你带来什么。

### 功能
- 主页的「特殊挑战」有 6 个故事，每个有普通、英雄两种难度。选好后会自动设置对手、局长和扩展。挑战只附加通关条件，原有的对局计分和胜负判定照常进行。
- 自由对局和挑战都可以解锁 15 枚成就。通关记录、最高资产和成就只保存在当前站点的本机浏览器里。两个网址的进度各自独立。观战和中途离开不计入。
- 支持基础版与三个扩展模块（嘉年华员工、名流、姑妈道具）。嘉年华事件可单独开关。[规则对照与测试](RULES.md)列出了数字版的处理方式。
- **可选自制模块**「镇上的新面孔」（**明确标注非官方**，默认关闭）：本数字版原创的 8 张名流，卡面带「同人」角标，加入牌堆但不替换任何官方卡。
- **2~4 人对局**：你 + **1/2/3 个 AI 叔叔**，你的**座位随机**，每个 AI 的难度可**单独选择**。
- **5 档 AI 难度**（傻 / 阴险 / 嗜血 / **策略（真人级）** / **学习（ML调优）**）—— 同一套「分阶段」策略引擎：抢劫肥羊换现金、专断你房间财路、早期扩张地盘、后期洗钱落袋，并全程"思考"旁白。
- **中文 / English** 一键切换（卡名、悬浮提示、挑战和成就）。
- 点座位对比全桌的资产与别馆。手机底栏可以直达客房、手牌、别馆、对手和日志。客房可切换精简牌面。用 AI 倍速按钮缩短电脑迎客和行动的等待时间。
- 选择行动后看每张牌的实际费用。支付时可以一键选齐到最低费用，再单独撤回自动补的帮工。即使不需要帮工，仍需确认消耗一次行动。
- 鼠标悬停或在选择行动前轻点卡牌，查看费用、效果和减免明细。按 Esc 可取消尚未确认的选择。
- 开局可选择亲自对战或 AI 观战。返回对局设置会结束当前对局。浏览器允许会话存储时，同一标签页会保留上一局的选项。
- 右上角的星光按钮可以单独切换出牌动效，默认跟随系统的减少动态效果设置。支付时，手牌会预告回手、离店或回酒馆。
- 新手**教程**。
- 仅在本地打开文件或通过回环地址访问时，才会优先读取 `cards/<英文名>.png`。缺图时使用原创职业头像与徽记。Git 已忽略 `cards/` 目录。

### 技术
本地运行或部署时，请一起保留 `index.html`、根目录下的 CSS 和 JS 文件，以及完整的 `assets/` 目录。无需构建或后端服务。Lucide 图标、Cinzel、Outfit 和思源宋体（Noto Serif SC）子集均从本地加载，授权文件见 `assets/*-LICENSE.txt`。

---

### Credits / 致谢
Designer: Nicolas Robert · Publisher: Pearl Games · Illustrations: Weberson Santiago. Fan web adaptation — not affiliated with or endorsed by the rights holders.
