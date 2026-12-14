# PoE 2 1.0 任务物品 / 隐藏解谜 / 奖励速查站（英韩双语 `github.io` 建站规划）

> 数据来源：Google Trends 近 7 天 + 近 24 小时飙升词（2026/12/7 – 2026/12/14）+ 全网多源核实（poe2db、Mobalytics、Sportskeeda、Reddit、Inven）。
> 技术栈建议：使用 `pnpm` + 最新版 **Astro + Tailwind CSS + Preact + Adsterra + Umami** 纯静态方案（托管于 GitHub Pages）。

---

## 一、站点定位与架构规划

### 1. `github.io` 组织/仓库命名建议（免费二级域名）
优先选短、含 `poe2` + 核心意图的组织名：
- `poe2quests.github.io`（最直观，覆盖任务与支线）
- `poe2secrets.github.io`（覆盖隐藏解谜、任务道具与奖励）
- `poe2checklist.github.io`（覆盖可勾选开荒进度清单 + 速查）

### 2. URL 结构与英韩双语 `hreflang` 规范
- 英文默认根路径：`/`、`/guides/<slug>/`
- 韩文子路径：`/kr/`、`/kr/guides/<slug>/`
- 每个页面双向声明：
  - `<link rel="alternate" hreflang="en" href="https://<site>/guides/<slug>/" />`
  - `<link rel="alternate" hreflang="ko" href="https://<site>/kr/guides/<slug>/" />`
  - `<link rel="alternate" hreflang="x-default" href="https://<site>/guides/<slug>/" />`
- 首页核心交互：**Act 1 – Act 6 可勾选进度总表（`localStorage` 持久化）+ 即时关键词搜索过滤**，每条勾选卡片右侧链接到对应的详细图文/步骤独立页。

---

## 二、已全网核实的 15 个高热独立页内容清单

> **注**：Google Trends 飙升词中的 `solved exile` 经核实是社区配装工具（类似 PoB），并非剧情任务，已从本站剔除。以下 **15 个独立专题页**（其中 `forged-in-blood` 与 `blood-basin` 拆分为两页互相内链）全部有明确可核实答案，按类别整理如下：

### A. 1.0 隐藏任务物品 & 机关解谜（最核心，跳出率最低、最易出排名）

| # | 英文 Slug / 目标词 | 韩文目标词 / 译名参考 | 章节 & 地点 | 核实后的核心答案（位置 / 做法 / 奖励） |
|---|---|---|---|---|
| 1 | `knights-sword`<br>`knights sword poe2`, `poe2 knights sword quest item`, `knight's sword poe2` | `poe2 기사의 검`（+2,300%）<br>**기사의 검** | **Act 1** — Cemetery of the Eternals（영원의 묘지） | **获取**：区域内击杀小怪随机掉落（提示 "yearns to be returned"）。<br>**做法**：在地图中/东北部找到带围栏与雕像的墓碑（*The Oathsworn*，碑文 *"Until the leaves wilt, and my sword falls..."*），交互放回长剑。<br>**奖励**：**Orb of Alchemy**（前期开荒极稀缺的点金石）。 |
| 2 | `forged-in-blood`<br>`forged in blood poe2`（飙升） | **피로 벼려낸** | **Act 1** — Mausoleum of the Praetor（프라에토어의 영묘, Lv.8） | **完整流程**：和 **Varric（바릭）** 接任务 → 进英灵墓地寻找 *"Rite of Blood"* → 打开 Blood Basin 密室 → 击杀 **Sanguar Acolyte（혈귀 조수）** → 拾取 **Reforging Hammer（제련 망치）**。<br>**奖励**：解锁 **Varric's Reforging Bench（제련 작업대 / Forgemarks 系统）** + **Crimson Copper（붉은 구리）**。 |
| 3 | `blood-basin`<br>`poe2 blood basin`（+3,700%） | **피의 대야 (Blood Basin)** | **Act 1** — Mausoleum of the Praetor（프라에토어의 영묘） | **高频痛点**：玩家找到带窗户的血池密室但进不去。<br>**解法**：贴着地牢外墙角落找到封锁房 → **点击门外旁边柱子上的隐藏开关**即可打开石门（与 `forged-in-blood` 互做内链）。 |
| 4 | `gnawing-alcove`<br>`gnawing alcove poe2`（+3,400%） | **Gnawing Alcove** / 오물의 정점 | **Act 3** — Apex of Filth（오물의 정점） | **任务链**：Varric 的 *Pact of Blood* 后续（*Blood Among Filth / 진흙 속의 피*）。<br>**做法**：进入 Apex of Filth 后召唤 Varric 更新任务，在地图中部或 Boss 房附近随机刷新的 **Gnawing Alcove** 入口进入，击杀其中的 **Sanguar Acolyte** 推进任务链。 |
| 5 | `ichor-of-isolation`<br>`ichor of isolation poe2`（+4,100%） | **격리의 이코르** / 단독 격리실 | **Act 4** — Solitary Confinement（단독 격리실, Lv.47，由 Abandoned Prison 分支进入） | **任务链**：Varric 的 *Blood Behind Bars（철창 뒤의 피）* 支线。<br>**做法**：在 Solitary Confinement 找到带血迹提示（*"blood flows from a sealed passage"*）的密室/Blood Basin，触发并击败 Sanguar Acolyte / 稀有遭遇战。<br>**奖励**：为 Kingsmarch 军队系统解锁 **Spined Necromancer** 兵种（可复活敌人尸体的亡灵法师单位）。 |
| 6 | `the-rat-eater`<br>`the rat eater poe2`（+4,950%） | **The Rat Eater** / 지하묘지 레이프(Rafe) | **Act 5** — The Undercroft（지하묘지）内 Makeshift Prison（임시 감옥） | **做法**：在高阶圣堂武士庄园下方地牢的牢房里，与关了 20 年靠吃老鼠为生的疯狂囚犯 **Rafe（레이프）** 对话。他会陆续给出 Act 5 隐藏宝藏线索（如 The Cisterns 下水道的 Smuggler's Stashes、Blighted Crypt、Den of Pleasure）。<br>**奖励**：完成/跟进其线索链可获得 **Tier 13 Spirit Gem**。 |
| 7 | `ornate-display`<br>`poe2 ornate display`（+2,850% / 24h +60%） | **Ornate Display** / 부의 전시관 | **Act 5** — Estate of the High Templar（고위 대제사장의 저택）内 *Exhibit of Wealth* | **痛点**：玩家点玻璃展柜没反应，以为有隐藏前置。<br>**做法**：设计机制是直接点击打破玻璃拿里面的通货；当前版本存在交互判定 Bug，**需紧贴展柜多次连点**，或先完成同区域 **Busts（흉상）** 支线目标后再试；仍卡死则 `Ctrl+Click` 重置副本实例。 |
| 8 | `ornate-reserves`<br>`ornate reserves poe2`（飙升 / +140%）, **`poe2 forgotten tithings`（+160%）** | **Ornate Reserves** / **잊혀진 십일조** | **Act 5** — Procession Hall（행렬의 홀）内 *Forgotten Tithings* | **做法 & 避坑**：与 Ornate Display 同类的华丽通货圣物盒，交互打开可掉通货；页面标题同时覆盖 `Forgotten Tithings & Ornate Reserves`。同样存在偶发无法点击的 Bug，建议贴近多次点击或重置副本实例。 |
| 9 | `discarded-prototype`<br>`poe2 discarded prototype`（+3,800% / 24h +200%） | **폐기된 프로토타입** / 도리아니의 꿈 | **Act 6** — Doryani's Dream（도리아니의 꿈, Lv.61，经 Corrupted Expanse 进入） | **痛点**：玩家想知道打完有没有**永久天赋点/永久属性加成**，值不值得绕路打。<br>**结论**：属于固定稀有怪支线目标，**无任何永久属性/天赋点奖励**，只给普通经验与掉落；速通开荒可安全跳过。 |

---

### B. 1.0 热门装备/暗金避坑与获取页（极高搜索意图，属于“以为是任务道具/不知道怎么刷”）

| # | 英文 Slug / 目标词 | 韩文目标词 / 译名参考 | 类型 | 核实后的核心答案 |
|---|---|---|---|---|
| 10 | `greentusk`<br>`poe2 greentusk`（+2,750%） | **초록엄니 (Greentusk)** | 低级暗金单手剑（Unique Sanctuary Sword） | **获取方式**：非任务奖励/非固定 Boss 掉落，最主流方式是角色 Lv.10+ 后在 **Act 1 Clearfell 找 Finn 赌博 Sanctuary Sword**（常配合 `Ctrl+Click` 刷 *Beira of the Rotten Pack* 攒赌博次数），或直接市集购买。<br>**为什么火**：Duelist / Warrior 的 *Engage + Eviscerate / Cyclone* 核心装——副手配合 Engage 可疯狂产 Frenzy 球并挂 Parried 易伤，主手可让攻击不消耗 Parried 却享受消耗收益。 |
| 11 | `fierce-greathelm`<br>`fierce greathelm poe2`（飙升 / 24h +40%） | **사나운 대형 투구 (Fierce Greathelm)** | Lv.51 力量底材头盔（非任务道具） | **核心澄清**：**不是任务物品**，而是 Lv.51（需求 94 力量）的高护甲力量头盔底材。<br>**为什么火**：它是 1.0 热门暗金头盔 **Blood Price（피의 대가）** 的底材（提供 Blood Magic、按生命消耗附加物理伤、保留周围敌人生命，常用于 Master at Arms 等构筑）。 |

---

### C. 24 小时最新补充的热门任务 / 解锁刚需页

| # | 英文 Slug / 目标词 | 韩文目标词 / 译名参考 | 章节 & 地点 | 核实后的核心答案 |
|---|---|---|---|---|
| 12 | `shark-fin`<br>**`shark fin poe2`（TOP 9，极高搜索量！）** | **상어 지느러미 (Shark Fin)** / 부족의 의학 | **Act 4** — Whakapanu Island（와카파누 섬）Shark Pit | **获取**：击杀海边可选 Boss *The Great White One* 掉落任务道具（*Tribal Medicine* 支线）。<br>**交任务 NPC（Kaimana / 카이마나）3 个可能位置**：① Ngakanu 村落 → ② 剧情推进后移至 Ngakanu Medicine Circle → ③ 过了 Act 4 后在 **Kingsmarch 码头 Karui 船边**。<br>**永久奖励（二选一，不可更改）**：**Kaom's Lesson**（+30% 全局护甲/闪避/ES）或 **Rakiata's Lesson**（15% 护甲防元素 / 12% 闪避偏斜）。 |
| 13 | `ancient-beacons`<br>**`ancient beacons poe2`（+50%）** | **고대 봉화 (Ancient Beacons)** | **Act 3（现在）+ Interludes（过去）** | **机制**：*Fate of the Vaal* 支线，分两阶段各激活 **6 座高台/烽火（共 12 座）**；清理周围怪物收集 *Energised Crystals* 充能。<br>**卡关痛点**：Act 3 全清后任务仍显示未完成是正常现象，需推进到 Interludes（如 *Ashen Forest / 재의 숲*）激活剩余 6 座。<br>**奖励**：开启 Vaal Ruins / Temple Console（神庙控制台）与终局 *Atziri's Temple* 路线。 |
| 14 | `well-of-souls`<br>**`poe2 well of souls`（+50%）** | **영혼의 우물 (Well of Souls)** | **Act 2** — Mastodon Badlands（마스토돈 황무지）→ Lightless Passage（빛 없는 통로） | **解锁**：穿过西南侧洞口 *Lightless Passage* 到达终点并与 Hooded Man 交互，永久解锁传送点。<br>**用途**：深渊（Abyss）核心制作台——用深渊骨材给稀有装备/Waystone 附上隐藏词缀后，在此点击 **Reveal（3 选 1）** 定向解锁强力词缀。 |
| 15 | `third-ascendancy`<br>`poe2 third ascendancy` | **`poe2 3차 전직`（+50%，韩服刚需词！）** | **Endgame / Act 后期**（Lv.60+） | **双路线解锁第 5–6 点升华天赋**：<br>① **시련의 사원（Trial of the Sekhemas）**：使用 **Lv.60+ Djinn Barya（진 바랴）** 通关 **Floor 3**。<br>② **혼돈의 시련（Trial of Chaos）**：使用 **Lv.75+ Inscribed Ultimatum（기록된 울티메텀）** 完成 10 轮试炼。<br>**避坑**：进本前鼠标悬停门票，确认底部绿字写明 *"Will grant Ascendancy Points"*。 |

> **最终体量**：**1 个可勾选总表首页 + 15 个高热独立页** × **英/韩双语** = **32 个高精准静态页面**。
> **第二批预留扩展词**：`poe2 spirit`（全剧情永久精魂获取清单，TOP 14）、`poe2 hideout`（1.0 藏身处解锁清单，+50%）。

---

## 三、单页模板结构（极速满足意图 + 高广告可见度）

每个独立页统一采用 **“先给 10 秒直答，再给步骤与避坑”** 的结构：
1. **TL;DR Quick Answer 卡片（首屏直答）**：
   - Type（Hidden Quest / Side Objective / Unique Item / Base Item / Unlock）
   - Act & Zone（如 `Act 1 — Cemetery of the Eternals`）
   - Permanent Buff?（`Yes / No` 显眼徽章——PoE 玩家最关心这个）
   - Reward（如 `Orb of Alchemy` / `Unlocks Reforging Bench` / `Kaom's or Rakiata's Lesson`）
2. **Step-by-Step 简明步骤**（3–5 步，含关键地标与开关/Bug 避坑提示）
3. **Adsterra 响应式 Banner 位（桌面 728×90 / 移动 320×50）**
4. **FAQ（2–3 条真实高频追问，带 `FAQPage` JSON-LD）**
5. **同章节 / 相关任务内链卡片**（如 *Forged in Blood* → *Blood Basin* → *Gnawing Alcove* → *Ichor of Isolation* 串联整条 Varric 任务链）
6. **页面底部 Native Banner**

---

## 四、技术与上线清单
- **框架**：`pnpm create astro@latest` + `@astrojs/preact` + `@tailwindcss/vite`
- **SEO 基础**：
  - 全站 `trailingSlash: 'always'`、规范 `canonical`、双向 `hreflang`（`en` / `ko` / `x-default`）
  - 自定义 `sitemap.xml.ts`（覆盖全部 32 个英/韩 URL）+ `robots.txt`
  - 结构化数据：`WebSite` / `Article` / `FAQPage` / `BreadcrumbList`
- **广告与统计**：
  - 复用 `AdBanner.astro`（桌面 728×90 / 移动 320×50 动态二选一，零 CLS）+ 底部 Native Banner（待新建 Adsterra 站点后填入新 key）
  - 接入 Umami 统计与 GSC 验证 meta 标签
