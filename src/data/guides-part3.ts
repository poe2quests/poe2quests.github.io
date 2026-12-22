import type { GuideEntry } from './types';

export const GUIDES_PART_3: GuideEntry[] = [
  {
    slug: 'makoto',
    actKey: 'endgame',
    actLabelEn: 'Endgame Secret',
    actLabelKo: '엔드게임 숨겨진 기믹',
    category: 'Unique Item',
    permanentBuff: false,
    relatedSlugs: ['pale-sovereign', 'pragmatism', 'statue-puzzle'],
    en: {
      title: 'Makoto PoE 2 — Secret Hushed Sanctuary Statue Recipe & Perfect Draw',
      shortTitle: 'Makoto (Secret Cursed Blade)',
      metaDescription:
        'How to get Makoto (Cursed Blade) in Path of Exile 2 1.0 using the secret Hushed Sanctuary map statue interaction with Hiltless, plus Perfect Draw mechanics.',
      zone: 'Endgame — Hushed Sanctuary Map (Secret Statue Altar)',
      typeLabel: 'Secret Map Interaction / Unique Two-Handed Sword',
      permanentBuffText: 'No (Secret Unique Transformation)',
      reward: 'Makoto Unique Cursed Blade (Lv. 65, Grants Perfect Draw)',
      tldr: 'Beyond rare high-level core drops or trade, Makoto (Cursed Blade) can be obtained through a secret Endgame map interaction: bring a Hiltless unique sword into a Hushed Sanctuary map, locate the glowing statue/altar, attack the statue with Hiltless, and interact with it to transform it into Makoto.',
      steps: [
        'Acquire a Hiltless unique sword (via drop or trade) and bring it with you before opening your Endgame map.',
        'Open and run a Hushed Sanctuary map on your Endgame Atlas.',
        'Explore the map until you find the special statue/altar (it reacts/glows when you meet the Hiltless requirement).',
        'Equip Hiltless and attack the statue directly, then interact with the altar to transform it into Makoto, Cursed Blade (Lv. 65).',
        'Build tip: Makoto grants Level 15 Perfect Draw and converts 73% of Sword Physical Damage to Chaos; execute Perfect Timing strikes to clear Entropic Wasting Chaos DoT stacks.',
      ],
      pitfallTitle: 'Manage Entropic Wasting & Weapon Swap Setup',
      pitfallNote:
        'Missing Perfect Timing stacks Entropic Wasting (Chaos damage over time while not on Low Life). Most players map with fast Dual Daggers on Weapon Set I and swap to Makoto on Weapon Set II for boss-bursting with Perfect Draw.',
      faqs: [
        {
          q: 'How do you get Makoto in PoE 2 1.0?',
          a: 'Either as a rare Endgame drop / trade purchase, or via the secret recipe: enter a Hushed Sanctuary map with a Hiltless unique sword, attack the glowing statue with Hiltless, and interact with it to receive Makoto.',
        },
        {
          q: 'What skill does Makoto grant in Path of Exile 2?',
          a: 'Makoto (Cursed Blade, Lv. 65) grants Perfect Draw—a channeled samurai-style strike with Perfect Timing that clears Entropic Wasting stacks and deals massive single-target burst.',
        },
      ],
      searchKeywords: ['makoto', 'makoto poe2', 'cursed blade', 'perfect draw', 'hiltless', 'hushed sanctuary', 'entropic wasting', 'secret unique'],
    },
    ko: {
      title: 'PoE 2 마코토 (Makoto) 얻는 법 — Hushed Sanctuary 석상 숨겨진 기믹 공략',
      shortTitle: '마코토 (Makoto 숨겨진 검)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 고유 양손검 마코토(Makoto / 저주받은 칼날) 획득 방법. Hiltless 검을 들고 Hushed Sanctuary 지도 석상을 공격해 변환하는 숨겨진 기믹과 완벽한 발도(Perfect Draw) 팁.',
      zone: '엔드게임 — Hushed Sanctuary 지도 (숨겨진 석상/제단)',
      typeLabel: '숨겨진 지도 기믹 / 고유 양손검',
      permanentBuffText: '아니오 (숨겨진 고유 아이템 변환)',
      reward: '마코토 (Makoto) 고유 저주받은 칼날 (Lv.65, 완벽한 발도 부여)',
      tldr: '고유 양손검 마코토(Makoto / 저주받은 칼날)는 엔드게임 드롭·거래 외에 숨겨진 기믹으로 확정 변환할 수 있습니다. 고유 검 Hiltless를 준비해 Hushed Sanctuary 지도에 입장한 뒤, 빛나는 석상을 Hiltless로 공격하고 상호작용하면 마코토로 바뀝니다.',
      steps: [
        '고유 검 Hiltless를 미리 구해 인벤토리 또는 무기 슬롯에 챙겨둡니다.',
        '엔드게임 아틀라스에서 Hushed Sanctuary 지도를 열어 입장합니다.',
        '지도 내부를 탐색해 조건 충족 시 반응(발광)하는 특수 석상/제단을 찾습니다.',
        'Hiltless를 장착한 상태로 석상을 공격한 뒤 제단과 상호작용하면 마코토(저주받은 칼날, Lv.65)로 변환됩니다.',
        '운용 팁: 검 물리 피해의 73%를 카오스로 전환하며 스킬 "완벽한 발도(Perfect Draw)"를 부여합니다. 완벽한 타이밍에 맞추면 엔트로피 피폐(Entropic Wasting) 스택이 초기화됩니다.',
      ],
      pitfallTitle: '엔트로피 피폐 자해 & 무기 스왑 운용 팁',
      pitfallNote:
        '완벽한 타이밍을 놓치면 낮은 생명력(Low Life)이 아닐 때 초당 카오스 피해를 입는 엔트로피 피폐가 중첩됩니다. 맵핑은 1번 무기(쌍수 단검 등)로 돌고 보스전에서만 2번 무기 마코토로 스왑해 폭딜하는 세팅이 가장 인기입니다.',
      faqs: [
        {
          q: '마코토(Makoto)는 어디서 확정으로 얻을 수 있나요?',
          a: 'Hiltless 고유 검을 챙겨 Hushed Sanctuary 지도에 들어간 뒤, 맵 안의 특수 석상을 Hiltless로 공격하고 상호작용하면 마코토로 변환됩니다.',
        },
        {
          q: '마코토의 완벽한 발도(Perfect Draw)는 어떤 빌드에서 쓰나요?',
          a: '어쌔신/찰율라의 수행사제 등 카오스·치명타 기반 근접 빌드에서 2번 무기 스왑용 보스 극딜기로 주로 사용합니다.',
        },
      ],
      searchKeywords: ['마코토', 'makoto', '저주받은 칼날', 'cursed blade', '완벽한 발도', 'perfect draw', 'hiltless', 'hushed sanctuary', '엔트로피 피폐'],
    },
  },
  {
    slug: 'pale-sovereign',
    actKey: 'endgame',
    actLabelEn: 'Endgame Pinnacle',
    actLabelKo: '엔드게임 피너클 보스',
    category: 'Unique Item',
    permanentBuff: false,
    relatedSlugs: ['pragmatism', 'makoto', 'atlas-tree'],
    en: {
      title: "Pale Sovereign's Demand PoE 2 — Sevira Boss Drop & Affinity Rules",
      shortTitle: "Pale Sovereign's Demand",
      metaDescription:
        "How to get Pale Sovereign's Demand unique Diamond jewel in PoE 2 1.0 from pinnacle boss Sevira, Sovereign of Silas (~13% drop rate), plus 2-mod vs 3-mod Divine Orb rules.",
      zone: 'Endgame — Sanguar Sanctuary (Sevira, Sovereign of Silas)',
      typeLabel: 'Pinnacle Boss Unique Diamond Jewel',
      permanentBuffText: 'No (Boss-Exclusive Unique Jewel)',
      reward: "Pale Sovereign's Demand (2–3 Affinity Modifiers)",
      tldr: "Pale Sovereign's Demand is a boss-exclusive Unique Diamond Jewel dropped by Sevira, Sovereign of Silas (estimated ~13% drop rate). Unlock Sevira's initial encounter through the Sanguar Sanctuary questline (collecting Sevira's Signets across castle areas), or farm repeat kills with endgame boss fragments.",
      steps: [
        "Unlock the boss route: Progress the Sovereign of Silas storyline at the Sanguar Sanctuary and gather the required Sevira's Signets across castle zones (Rathmire, Lazarin, Morukoa).",
        'For repeat Endgame farming, acquire Sevira boss-access fragments/rings from high-tier mapping or the trade market.',
        "Defeat Sevira, Sovereign of Silas for a ~13% chance to drop Pale Sovereign's Demand (can drop identified or unidentified).",
        'Socket the jewel into your passive tree and meet the gear/stat modifier thresholds to activate its 2 to 3 powerful Affinity modifiers (including Greater Affinity).',
      ],
      pitfallTitle: 'Divine Orb Rule: 2-Mod Cannot Roll Into 3-Mod!',
      pitfallNote:
        'Using a Divine Orb on an uncorrupted 3-mod Pale Sovereign’s Demand rerolls all three Affinity modifiers while keeping 3 mods—but a 2-mod jewel can NEVER be divined into a 3-mod jewel. Always check the mod count before buying or divining.',
      faqs: [
        {
          q: "Where does Pale Sovereign's Demand drop in PoE 2?",
          a: 'Exclusively from the Conquerors of Wraeclast pinnacle boss Sevira, Sovereign of Silas (~13% estimated drop rate per kill).',
        },
        {
          q: "Can you Divine a 2-mod Pale Sovereign's Demand into a 3-mod version?",
          a: 'No. Divine Orbs reroll the Affinity modifiers while preserving the existing modifier count—a 2-mod jewel stays 2-mod, and a 3-mod jewel stays 3-mod.',
        },
      ],
      searchKeywords: ['pale sovereign', 'pale sovereign poe2', "pale sovereign's demand", 'sevira', 'sovereign of silas', 'sanguar sanctuary', 'affinity jewel', 'seviras signets'],
    },
    ko: {
      title: 'PoE 2 창백한 군주의 요구 (Pale Sovereign) 드롭처 & 신성한 오브 주의사항',
      shortTitle: '창백한 군주의 요구 (고유 주얼)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 피너클 보스 Sevira, Sovereign of Silas 전용 고유 다이아몬드 주얼 창백한 군주의 요구(Pale Sovereign\'s Demand) 획득 방법(드롭률 약 13%) 및 2옵·3옵 신성한 오브 규칙.',
      zone: '엔드게임 — Sanguar Sanctuary (Sevira, Sovereign of Silas)',
      typeLabel: '피너클 보스 전용 고유 다이아몬드 주얼',
      permanentBuffText: '아니오 (보스 전용 고유 주얼)',
      reward: '창백한 군주의 요구 (친화력 Affinities 2~3줄)',
      tldr: '창백한 군주의 요구(Pale Sovereign\'s Demand)는 1.0 피너클 보스 Sevira, Sovereign of Silas 전용 드롭 다이아몬드 주얼(추정 드롭률 약 13%)입니다. Sanguar Sanctuary 퀘스트라인(Sevira\'s Signets 수집)으로 보스 루트를 해금하거나 입장 조각으로 반복 파밍해 획득합니다.',
      steps: [
        '보스 해금: Sanguar Sanctuary에서 Sovereign of Silas 스토리라인을 진행하며 성곽 지역(Rathmire, Lazarin, Morukoa)에서 Sevira\'s Signets를 수집합니다.',
        '엔드게임 반복 파밍 시에는 고티어 맵핑이나 거래소에서 Sevira 보스 입장 조각/반지를 확보합니다.',
        '피너클 보스 Sevira, Sovereign of Silas를 처치하면 약 13% 확률로 창백한 군주의 요구(미확인 또는 확인 상태)가 드롭됩니다.',
        '패시브 트리에 장착한 뒤 장비 태그/스탯 조건을 맞춰 2~3개의 친화력(Affinity / 상급 친화력) 버프를 활성화합니다.',
      ],
      pitfallTitle: '신성한 오브 주의: 2옵은 3옵으로 바뀌지 않습니다!',
      pitfallNote:
        '타락하지 않은 3옵 주얼에 신성한 오브(Divine Orb)를 쓰면 3줄을 유지한 채 친화력 옵션이 다시 굴려지지만, 2옵 주얼은 아무리 돌려도 3옵이 되지 않습니다. 구매·제작 전 반드시 옵션 개수를 먼저 확인하세요.',
      faqs: [
        {
          q: '창백한 군주의 요구 주얼은 어디서 나오나요?',
          a: '엔드게임 피너클 보스 Sevira, Sovereign of Silas 전용 드롭이며 커뮤니티 집계 기준 처치당 약 13% 확률입니다.',
        },
        {
          q: '2옵 창백한 군주의 요구를 신성한 오브로 3옵으로 만들 수 있나요?',
          a: '아니오. 신성한 오브는 기존 옵션 개수(2줄 또는 3줄)를 유지한 채 친화력 종류만 재설정합니다.',
        },
      ],
      searchKeywords: ['창백한 군주', '창백한 군주의 요구', 'pale sovereign', "pale sovereign's demand", 'sevira', '친화력', 'affinity', '고유 주얼'],
    },
  },
  {
    slug: 'genesis-tree',
    actKey: 'endgame',
    actLabelEn: 'Endgame Breach',
    actLabelKo: '엔드게임 균열 해금',
    category: 'Unlock',
    permanentBuff: true,
    relatedSlugs: ['well-of-souls', 'atlas-tree', 'ancient-beacons'],
    en: {
      title: 'Genesis Tree PoE 2 — How to Unlock (Ailith) & Hiveblood Crafting',
      shortTitle: 'Genesis Tree Unlock',
      metaDescription:
        'How to unlock the Genesis Tree in Path of Exile 2 1.0 by speaking with Ailith in the Monastery of the Keepers. Feed Breach Hiveblood and Wombgifts for Catalysts, Breachstones & bases.',
      zone: 'Endgame — Monastery of the Keepers (Ailith)',
      typeLabel: 'Endgame Crafting Tree Unlock',
      permanentBuffText: 'Yes (Permanent Endgame Breach Crafting Tree)',
      reward: 'Dedicated Genesis Tree (Catalysts, Breachstones, Exclusive Jewelry/Bases)',
      tldr: 'Unlock the Genesis Tree in PoE 2 by speaking with Ailith in the Monastery of the Keepers. It is a dedicated Breach endgame crafting and progression tree where you feed Hiveblood and Wombgifts from Breach maps to grow Catalysts, Breachstones, currency, and exclusive rings, amulets, and belts.',
      steps: [
        'Progress into Endgame Breach content and travel to the Monastery of the Keepers.',
        'Interact with Ailith to unlock the Genesis Tree and open its dedicated passive/management interface (separate from your character and Atlas trees).',
        'Farm Breach-heavy Endgame maps (boosted with Precursor Tablets) to collect Hiveblood and Wombgifts.',
        'Feed Hiveblood and Wombgifts into the Genesis Tree to generate targeted rewards (Reaver/Sibilant/Necrotic/Skittering Catalysts, Breachstones, and exclusive jewelry bases) while earning Genesis passive points to specialize specific "wombs".',
      ],
      pitfallTitle: 'Specialize One Womb Branch First',
      pitfallNote:
        'Because Genesis Tree points grow as you craft/process materials, spreading points thinly dilutes profit. Pick one target output first (e.g., high-demand Catalysts or exclusive ring/belt bases) before expanding into other womb branches.',
      faqs: [
        {
          q: 'Where do I unlock the Genesis Tree in PoE 2?',
          a: 'Travel to the Monastery of the Keepers and interact with Ailith to unlock the Genesis Tree interface.',
        },
        {
          q: 'What materials fuel the Genesis Tree?',
          a: 'It consumes Hiveblood and Wombgifts farmed from Endgame Breach encounters to produce Catalysts, Breachstones, specialized currency, and exclusive item bases.',
        },
      ],
      searchKeywords: ['genesis tree', 'poe2 genesis tree', 'ailith', 'monastery of the keepers', 'hiveblood', 'wombgifts', 'breach crafting', 'catalysts'],
    },
    ko: {
      title: 'PoE 2 창세의 나무 (제네시스 트리 / Genesis Tree) 해금 위치 & 하이브 블러드 제작법',
      shortTitle: '창세의 나무 (제네시스 트리)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 엔드게임 균열 제작 시스템 창세의 나무(제네시스 트리) 해금 방법: 수호자의 수도원 에일리스(Ailith) 대화 및 하이브 블러드·태아 선물 파밍 가이드.',
      zone: '엔드게임 — 수호자의 수도원 (Monastery of the Keepers / 에일리스)',
      typeLabel: '엔드게임 균열 제작 트리 해금',
      permanentBuffText: '예 (영구 엔드게임 제작/성장 시스템)',
      reward: '창세의 나무 전용 트리 (촉매제·균열석·전용 반지/목걸이/허리띠 제작)',
      tldr: '창세의 나무(제네시스 트리)는 수호자의 수도원(Monastery of the Keepers)에서 에일리스(Ailith)와 대화해 해금하는 엔드게임 균열(Breach) 전용 제작 트리입니다. 균열에서 모은 하이브 블러드(Hiveblood)와 태아 선물(Wombgifts)을 투입해 촉매제, 균열석, 전용 장신구 베이스를 생산합니다.',
      steps: [
        '엔드게임 균열(Breach) 콘텐츠를 진행해 수호자의 수도원(Monastery of the Keepers)으로 이동합니다.',
        'NPC 에일리스(Ailith)와 상호작용하면 캐릭터·아틀라스 트리와 별개인 창세의 나무 전용 인터페이스가 해금됩니다.',
        '서판(Tablet)으로 균열을 강화한 엔드게임 지도를 돌아 하이브 블러드(Hiveblood)와 태아 선물(Wombgifts)을 파밍합니다.',
        '재료를 나무에 투입해 아이템을 산출할 때마다 패시브 포인트가 쌓이며, 원하는 구역(Wombs)에 투자해 촉매제·균열석·전용 장신구 확률을 집중 끌어올립니다.',
      ],
      pitfallTitle: '초반에는 한 가지 산출 라인에 포인트 집중',
      pitfallNote:
        '포인트를 여러 갈래에 분산 투자하면 기대 수익이 떨어집니다. 초반에는 시세가 높은 촉매제(Catalysts) 또는 전용 반지/허리띠 베이스 한 분야에 집중 투자하는 것이 효율적입니다.',
      faqs: [
        {
          q: '창세의 나무(제네시스 트리)는 어디서 해금하나요?',
          a: '수호자의 수도원(Monastery of the Keepers)에 있는 NPC 에일리스(Ailith)와 대화하면 해금됩니다.',
        },
        {
          q: '창세의 나무에 들어가는 핵심 재료는 무엇인가요?',
          a: '엔드게임 균열(Breach)에서 얻는 하이브 블러드(Hiveblood)와 태아 선물(Wombgifts)을 소모해 보상과 포인트를 얻습니다.',
        },
      ],
      searchKeywords: ['창세의 나무', '제네시스 트리', 'genesis tree', '에일리스', 'ailith', '수호자의 수도원', '하이브 블러드', '태아 선물', '균열'],
    },
  },
  {
    slug: 'atlas-tree',
    actKey: 'endgame',
    actLabelEn: 'Endgame Atlas',
    actLabelKo: '엔드게임 아틀라스',
    category: 'Unlock',
    permanentBuff: true,
    relatedSlugs: ['genesis-tree', 'hideouts', 'ascendancy-points'],
    en: {
      title: 'PoE 2 Atlas Tree Points Unlock Checklist — Fortress, Masters & League Trees',
      shortTitle: 'Atlas Tree Points Checklist',
      metaDescription:
        'How to unlock all Atlas Passive Skill Points in Path of Exile 2 1.0: Core Precursor Fortress & Arbiter of Divinity, Atlas Masters (Hilda, Jado, Doryani), and League Mechanic trees.',
      zone: 'Endgame Atlas (Precursor Fortress & Master Quests)',
      typeLabel: 'Permanent Atlas Progression Checklist',
      permanentBuffText: 'Yes (Permanent Account-Wide Atlas Passives)',
      reward: 'Core Atlas Points + Master Panels + League Mechanic Sub-Trees',
      tldr: 'Atlas Passive Points in PoE 2 1.0 come from three separate tracks: (1) Core Atlas Tree via Precursor Fortress icons, Eastern/Western Gateways, and Arbiter of Ash / Arbiter of Divinity; (2) Atlas Masters Hilda, Jado, and Doryani questlines; and (3) individual League Mechanic sub-trees (Breach, Delirium, Ritual, Expedition) via their pinnacle bosses.',
      steps: [
        'Core Atlas Tree (Precursor Fortress): Complete marked Precursor Fortress map nodes, clear the Eastern & Western Gateways, and defeat the Arbiter of Ash to unlock deeper fortress layers.',
        'Fast-track Fortress Wings: Defeating the Arbiter of Divinity and interacting with the central tower lets you unlock fortress wings and claim Core Atlas points without grinding every single tile one-by-one.',
        'Atlas Masters (Hilda, Jado, Doryani): Complete Hilda’s Great Beast hunts, Jado’s vault/artifact maps, and Doryani’s Corrupted Nexus objectives to unlock specialized Master passive panels.',
        'League Mechanic Sub-Trees: Run Breach, Delirium, Ritual, and Expedition encounters, progress their quests, and kill each mechanic’s pinnacle boss to unlock its dedicated sub-tree points.',
      ],
      pitfallTitle: 'Do Not Brick Master Quest Maps',
      pitfallNote:
        'Certain notable clusters on the Core Atlas Tree stay locked until you clear Gateways or Enigma Chambers. Also play carefully inside Atlas Master quest maps (Hilda/Jado/Doryani), as dying can force you to locate a fresh quest node.',
      faqs: [
        {
          q: 'How do you get Core Atlas Tree passive points fast in PoE 2 1.0?',
          a: 'Progress the Precursor Fortress Gateways, defeat Arbiter of Ash, and farm Arbiter of Divinity at the central tower to unlock entire fortress wings and claim Core Atlas points efficiently.',
        },
        {
          q: 'Who are the three Atlas Masters that grant extra Atlas points?',
          a: 'Hilda (Great Beast hunting missions), Jado (vault/spycraft artifact maps), and Doryani (Corrupted Nexus objectives).',
        },
      ],
      searchKeywords: ['atlas tree', 'poe2 atlas tree', 'atlas passive points', 'precursor fortress', 'arbiter of divinity', 'arbiter of ash', 'hilda', 'jado', 'doryani'],
    },
    ko: {
      title: 'PoE 2 1.0 아틀라스 패시브 트리 (Atlas Tree) 포인트 해금 총정리',
      shortTitle: '아틀라스 트리 포인트 해금',
      metaDescription:
        '패스 오브 엑자일 2 1.0 아틀라스 패시브 포인트 전체 해금 체크리스트: 코어 트리(Precursor Fortress·Arbiter of Divinity), 3대 마스터(Hilda·Jado·Doryani), 리그 콘텐츠 서브 트리.',
      zone: '엔드게임 아틀라스 (Precursor Fortress & 마스터 퀘스트)',
      typeLabel: '영구 아틀라스 패시브 해금 체크리스트',
      permanentBuffText: '예 (계정 공통 영구 아틀라스 패시브)',
      reward: '코어 아틀라스 포인트 + 마스터 패널 + 리그별 서브 트리 포인트',
      tldr: 'PoE 2 1.0의 아틀라스 패시브 포인트는 크게 3갈래로 해금합니다: ① 코어 트리(Precursor Fortress 관문 및 Arbiter of Ash / Arbiter of Divinity 처치), ② 아틀라스 마스터 3인(Hilda·Jado·Doryani) 퀘스트라인, ③ 균열·환영·의식 등 각 리그 콘텐츠 피너클 보스 격파.',
      steps: [
        '코어 아틀라스 트리: 지도에서 Precursor Fortress 아이콘 노드를 밀고 동/서 관문(Gateways) 및 Arbiter of Ash를 처치해 심층 구역을 엽니다.',
        '요새 구역 일괄 해금 팁: 중앙 탑의 Arbiter of Divinity를 반복 처치하면 내부 타일을 일일이 다 돌지 않고도 요새 구역과 코어 포인트를 빠르게 챙길 수 있습니다.',
        '아틀라스 마스터 3인: Hilda(거대 야수 사냥), Jado(금고/유물 회수 지도), Doryani(타락한 넥서스 정화) 미션을 완료해 전용 마스터 패널 포인트를 해금합니다.',
        '리그 콘텐츠 서브 트리: 균열(Breach), 환영(Delirium), 의식(Ritual) 등 각 콘텐츠의 전용 퀘스트와 피너클 보스를 처치해 개별 서브 트리 포인트를 획득합니다.',
      ],
      pitfallTitle: '마스터 퀘스트 맵 사망 주의',
      pitfallNote:
        '코어 트리의 일부 핵심 노드는 관문(Gateways)이나 Enigma Chambers 클리어 전까지 잠겨 있습니다. Hilda·Jado·Doryani 마스터 퀘스트 지도에서 사망하면 새 노드를 다시 찾아야 하므로 안정적인 세팅으로 입장하세요.',
      faqs: [
        {
          q: '코어 아틀라스 트리의 잠긴 노드는 어떻게 푸나요?',
          a: 'Precursor Fortress의 동/서 관문, Enigma Chambers, 그리고 중앙 보스(Arbiter of Ash / Arbiter of Divinity)를 처치하면 잠긴 핵심 클러스터가 열립니다.',
        },
        {
          q: '아틀라스 마스터 3명은 각각 어떤 미션을 주나요?',
          a: 'Hilda는 거대 야수 추적, Jado는 특수 금고 유물 회수, Doryani는 타락한 넥서스(Corrupted Nexus) 목표를 제공합니다.',
        },
      ],
      searchKeywords: ['아틀라스 트리', 'atlas tree', '아틀라스 포인트', 'precursor fortress', 'arbiter of divinity', 'hilda', 'jado', 'doryani'],
    },
  },
  {
    slug: 'ascendancy-points',
    actKey: 'endgame',
    actLabelEn: 'Act 2 → Endgame',
    actLabelKo: '2막 → 엔드게임 (1~8pt)',
    category: 'Unlock',
    permanentBuff: true,
    relatedSlugs: ['third-ascendancy', 'spirit-quests', 'atlas-tree'],
    en: {
      title: 'PoE 2 All 8 Ascendancy Points Guide — 1st to 4th Trials & Respec',
      shortTitle: 'All 8 Ascendancy Points',
      metaDescription:
        'Complete roadmap to unlock all 8 Ascendancy Points (1st, 2nd, 3rd, and 4th Ascendancy) in Path of Exile 2 1.0 via Trial of the Sekhemas and Trial of Chaos, plus how to respec your Ascendancy.',
      zone: 'Act 2 (Sekhemas) → Act 3 (Chaos) → Endgame (Lv. 60+ & Lv. 75+)',
      typeLabel: 'Complete Ascendancy Unlock Roadmap (8/8 Points)',
      permanentBuffText: 'Yes (+8 Permanent Ascendancy Passive Points)',
      reward: 'All 8 Ascendancy Points (4 Pairs of 2) + Class Respec Method',
      tldr: 'You earn 8 Ascendancy Points total in 4 pairs of 2: Points 1–2 in Act 2 Trial of the Sekhemas (Balbala’s Barya, Floor 1), Points 3–4 in Act 3 Trial of Chaos (or 2-floor Barya), Points 5–6 in Endgame (Lv. 60+ 3-floor Barya or 10-trial Ultimatum), and Points 7–8 in Deep Endgame (Lv. 75+ 4-floor Zarokh or 10-trial Trialmaster).',
      steps: [
        'Points 1 & 2 (1st Ascendancy — Act 2): Defeat Balbala in Traitor’s Passage to get Balbala’s Barya, then clear Floor 1 of Trial of the Sekhemas (Rattlecage) and pick your Ascendancy class.',
        'Points 3 & 4 (2nd Ascendancy — Act 3): Defeat Xyclucian in Chimeral Wetlands for a Chimeral Inscribed Ultimatum and clear the Act 3 Trial of Chaos (or clear a 2-floor Djinn Barya).',
        'Points 5 & 6 (3rd Ascendancy — Lv. 60+): Clear Floor 3 with a Lv. 60+ 3-floor Djinn Barya, or complete a 10-trial Inscribed Ultimatum (Lv. 65–75+).',
        'Points 7 & 8 (4th Ascendancy — Lv. 75+): Clear all 4 floors of a Lv. 75+ Djinn Barya (defeating Zarokh, the Temporal) OR beat the Trialmaster in a high-tier 10-trial Ultimatum.',
        'How to Respec Ascendancy: Refund all current Ascendancy passive points, complete a Trial at the same tier you have already unlocked, and interact with the Altar of Ascendancy to switch subclasses.',
      ],
      pitfallTitle: 'You Can Mix & Match Trials — Always Check Green Text',
      pitfallNote:
        'Sekhemas and Chaos are interchangeable at every tier. Before inserting any Djinn Barya or Inscribed Ultimatum, hover over it and verify the green line says "Will grant Ascendancy Points".',
      faqs: [
        {
          q: 'How many total Ascendancy Points can you get in PoE 2 1.0?',
          a: '8 Ascendancy Points total, awarded in 4 pairs of 2 points across Act 2, Act 3, Endgame (Lv. 60+), and Deep Endgame (Lv. 75+).',
        },
        {
          q: 'Can you change/respec your Ascendancy class in PoE 2 1.0?',
          a: 'Yes. Empty your allocated Ascendancy passives, clear a Trial of equal depth to your highest completed tier, and use the Altar of Ascendancy to switch classes.',
        },
      ],
      searchKeywords: ['ascendancy poe2', 'poe2 ascendancy points', 'all 8 ascendancy points', '1st 2nd 3rd 4th ascendancy', 'respec ascendancy', 'zarokh', 'trialmaster', 'balbala'],
    },
    ko: {
      title: 'PoE 2 전직 포인트 8점 (1차~4차 전직) 전체 해금 & 전직 변경 총정리',
      shortTitle: '전직 포인트 1~8pt 총정리',
      metaDescription:
        '패스 오브 엑자일 2 1.0 전직 포인트 8점(1차·2차·3차·4차 전직) 완벽 해금 루트: 2막 시련의 사원, 3막 혼돈의 시련, 엔드게임 3층/4층(자로크·트라이얼마스터) 및 전직 변경 방법.',
      zone: '2막 (시련의 사원) → 3막 (혼돈의 시련) → 엔드게임 (Lv.60+ / Lv.75+)',
      typeLabel: '전직 포인트 전체 해금 로드맵 (8/8pt)',
      permanentBuffText: '예 (영구 전직 패시브 포인트 총 8점)',
      reward: '1차~4차 전직 포인트 8점 + 전직 클래스 변경 방법',
      tldr: 'PoE 2 1.0의 전직 포인트는 총 8점(2점씩 4단계)입니다: 1차(2막 시련의 사원 1층), 2차(3막 혼돈의 시련 또는 2층 진 바랴), 3차(Lv.60+ 3층 진 바랴 또는 10라운드 울티메텀), 4차(Lv.75+ 4층 자로크 또는 10라운드 트라이얼마스터 처치).',
      steps: [
        '1차 전직 (1~2pt / 2막): 배신자의 통로(Traitor\'s Passage)에서 발발라를 처치해 발발라의 바랴를 얻고, 시련의 사원 1층 보스(Rattlecage)를 격파해 전직 클래스를 선택합니다.',
        '2차 전직 (3~4pt / 3막): 키메라 습지(Chimeral Wetlands) 보스 처치 후 얻는 울티메텀으로 3막 혼돈의 시련을 클리어합니다 (또는 2층 진 바랴 대체 가능).',
        '3차 전직 (5~6pt / Lv.60+): Lv.60+ 3층 진 바랴로 시련의 사원 3층을 클리어하거나, 10라운드 기록된 울티메텀을 완주합니다.',
        '4차 전직 (7~8pt / Lv.75+): Lv.75+ 4층 진 바랴 최종 보스 자로크(Zarokh)를 처치하거나, 고티어 10라운드 혼돈의 시련에서 트라이얼마스터(Trialmaster)를 격파합니다.',
        '전직 변경(리스펙) 방법: 현재 찍은 전직 노드를 모두 초기화한 뒤, 이미 깬 최고 단계와 동급의 시련을 클리어하고 전직 제단에서 클래스를 변경할 수 있습니다.',
      ],
      pitfallTitle: '시련의 사원·혼돈의 시련 교차 진행 가능 (초록 문구 확인)',
      pitfallNote:
        '어느 단계든 시련의 사원과 혼돈의 시련 중 편한 쪽을 섞어 진행할 수 있습니다. 단, 입장 전 입장권 툴팁 하단에 "전직 포인트를 부여합니다" 초록 문구가 있는지 반드시 확인하세요.',
      faqs: [
        {
          q: 'PoE 2 1.0에서 얻을 수 있는 최대 전직 포인트는 몇 점인가요?',
          a: '총 8점(1차~4차, 단계당 2포인트)입니다.',
        },
        {
          q: '전직을 한 번 고르면 나중에 바꿀 수 있나요?',
          a: '네. 찍어둔 전직 패시브를 모두 비운 뒤 현재 해금한 최고 단계와 같은 난이도의 시련을 클리어하고 제단과 상호작용하면 전직을 변경할 수 있습니다.',
        },
      ],
      searchKeywords: ['전직 포인트', 'ascendancy points', '1차 전직', '2차 전직', '3차 전직', '4차 전직', '전직 변경', '자로크', '트라이얼마스터'],
    },
  },
  {
    slug: 'blazing-vortex',
    actKey: 'endgame',
    actLabelEn: 'Lv. 50 Unique Bow',
    actLabelKo: 'Lv.50 고유 활 스킬',
    category: 'Unique Item',
    permanentBuff: false,
    relatedSlugs: ['greentusk', 'makoto', 'pragmatism'],
    en: {
      title: 'Blazing Vortex PoE 2 — Not a Skill Gem! How to Get The Flame of Hope Bow',
      shortTitle: 'Blazing Vortex (Flame of Hope)',
      metaDescription:
        'Can’t find Blazing Vortex in the PoE 2 skill gem menu? It is granted exclusively by the Lv. 50 Unique Tribal Bow The Flame of Hope—dropped by Astral monsters in Mirages (cannot be chanced).',
      zone: 'Mirages — Astral Monsters (Drop-Restricted Unique)',
      typeLabel: 'Unique-Granted Skill (Not a Craftable Gem)',
      permanentBuffText: 'No (Unique Bow Skill)',
      reward: 'The Flame of Hope Unique Tribal Bow (Grants Blazing Vortex)',
      tldr: 'Blazing Vortex is NOT a normal Skill Gem you can cut from an Uncut Skill Gem—it is granted exclusively by equipping the Level 50 Unique Tribal Bow "The Flame of Hope". The bow only drops from Astral monsters inside Mirages and CANNOT be obtained with an Orb of Chance.',
      steps: [
        'Clarification: Stop searching Uncut Skill Gems—Blazing Vortex only comes built into the Unique Tribal Bow The Flame of Hope (Lv. 50).',
        'Where it drops: Farm Astral monsters inside Mirage encounters (it is drop-restricted to Mirages and can also roll Foulborn variants).',
        'Do NOT waste Orbs of Chance on white Tribal Bows—The Flame of Hope cannot be chanced.',
        'Fastest route in Trade League: Buy The Flame of Hope directly on the trade market, then pair Blazing Vortex with projectile skills like Ice Shot or Gas Arrow so the vortex sucks in and spits out rings of copied projectiles.',
      ],
      pitfallTitle: 'Cannot Be Chanced With Orbs of Chance',
      pitfallNote:
        'Because The Flame of Hope is drop-restricted to Astral monsters in Mirages, using Orbs of Chance on normal Tribal Bow bases will never produce it.',
      faqs: [
        {
          q: 'Why can’t I find Blazing Vortex in the Uncut Skill Gem menu in PoE 2?',
          a: 'Because Blazing Vortex is not a standalone Skill Gem—it is an item-granted skill exclusive to the Lv. 50 Unique Tribal Bow "The Flame of Hope".',
        },
        {
          q: 'How do you farm The Flame of Hope bow in PoE 2?',
          a: 'Kill Astral monsters inside Mirage encounters (cannot be chanced with Orbs of Chance) or buy it from other players on trade.',
        },
      ],
      searchKeywords: ['blazing vortex', 'blazing vortex poe2', 'the flame of hope', 'tribal bow', 'mirage', 'astral monsters', 'deadeye', 'infiltrator'],
    },
    ko: {
      title: 'PoE 2 타오르는 소용돌이 (Blazing Vortex) 스킬 없는 이유 — 희망의 불꽃 활 획득처',
      shortTitle: 'Blazing Vortex (고유 활 스킬)',
      metaDescription:
        '패스 오브 엑자일 2 스킬 젬 목록에 Blazing Vortex가 없는 이유: Lv.50 고유 활 The Flame of Hope 장착 전용 스킬입니다. Mirage의 Astral 몬스터 전용 드롭(기회의 오브 불가) 안내.',
      zone: 'Mirages — Astral 몬스터 (드롭 제한 고유 활)',
      typeLabel: '고유 장비 부여 스킬 (일반 스킬 젬 아님)',
      permanentBuffText: '아니오 (고유 활 전용 스킬)',
      reward: 'The Flame of Hope 고유 Tribal Bow (Blazing Vortex 부여)',
      tldr: 'Blazing Vortex는 미가공 스킬 젬으로 깎을 수 있는 일반 스킬이 아니라, Lv.50 고유 활 "The Flame of Hope(Tribal Bow)"에 내장된 전용 스킬입니다. 이 활은 Mirage 내부의 Astral 몬스터에게만 드롭되며 기회의 오브(Orb of Chance)로 뽑을 수 없습니다.',
      steps: [
        '핵심 확인: 스킬 젬 창에서 찾지 마세요—Blazing Vortex는 고유 활 The Flame of Hope(Lv.50)를 장착해야 생기는 전용 스킬입니다.',
        '획득처: Mirage 콘텐츠 내부의 Astral 몬스터를 처치해 확률 드롭으로 노립니다 (Foulborn 변형 포함).',
        '주의: 일반 흰색 Tribal Bow에 기회의 오브(Orb of Chance)를 써도 절대 나오지 않으니 재화를 낭비하지 마세요.',
        '거래 리그에서는 거래소 구매가 가장 빠르며, 소용돌이 안에 화살(Ice Shot / Gas Arrow 등)을 쏴 투사체를 원형으로 복제하는 Deadeye·Infiltrator 빌드 핵심으로 씁니다.',
      ],
      pitfallTitle: '기회의 오브(Chance Orb) 제작 불가!',
      pitfallNote:
        'The Flame of Hope는 Mirage의 Astral 몬스터 전용 드롭 제한이 걸려 있어 흰색 베이스에 기회의 오브를 사용해도 얻을 수 없습니다.',
      faqs: [
        {
          q: '스킬 젬 목록에서 Blazing Vortex가 안 보여요.',
          a: '일반 스킬 젬이 아니라 Lv.50 고유 활 The Flame of Hope에 부여된 전용 스킬이기 때문입니다.',
        },
        {
          q: 'The Flame of Hope 활은 기회의 오브로 띄울 수 있나요?',
          a: '아니오. Mirage의 Astral 몬스터 전용 드롭이므로 직접 파밍하거나 거래소에서 구매해야 합니다.',
        },
      ],
      searchKeywords: ['blazing vortex', '타오르는 소용돌이', 'the flame of hope', '희망의 불꽃', 'tribal bow', 'mirage', 'astral', '고유 활'],
    },
  },
  {
    slug: 'mageblood',
    actKey: 'endgame',
    actLabelEn: 'Endgame Chase',
    actLabelKo: '엔드게임 최상급 고유',
    category: 'Unique Item',
    permanentBuff: false,
    relatedSlugs: ['headhunter', 'hideouts', 'atlas-tree'],
    en: {
      title: 'Mageblood PoE 2 1.0 — New Rework, Red Atlas Hideout Nodes & Farming',
      shortTitle: 'Mageblood (1.0 Rework & Farm)',
      metaDescription:
        'How to get Mageblood in Path of Exile 2 1.0: new Utility Belt rework (4 random Mage’s Legacy effects), Red Player Hideout Atlas nodes, Ritual farming, and loot filter warning.',
      zone: 'Endgame Atlas (Lv. 75+ Maps, Red Player Hideouts & Ritual)',
      typeLabel: 'Tier-0 Chase Unique Utility Belt',
      permanentBuffText: 'No (Endgame Chase Unique)',
      reward: 'Mageblood Unique Utility Belt (Lv. 55+, 4 Mage’s Legacy Mods)',
      tldr: 'In PoE 2 1.0, Mageblood is reworked into a Lv. 55+ Unique Utility Belt with 1–3 Charm slots, 20% instant flask recovery, and 4 random "Mage’s Legacy" effects. Target-farm it by scanning your Atlas for red Player Hideout nodes with listed rewards, running high-tier Rituals (Foretold Bounties), or saving 300–500+ Divine Orbs for trade.',
      steps: [
        'Check Atlas Red Player Hideouts: Type "hideout" or "player hideout" in your Atlas search bar to locate red-icon Other Players’ Hideout nodes—some explicitly roll Mageblood as a target completion reward.',
        'High-Tier World Drops: Farm Lv. 75+ (T15/T16) maps, corrupted towers, and endgame bosses where Mageblood can drop natively.',
        'Ritual & Foretold Bounties: Spec Ritual on your Atlas tree and use Precursor Tablets / Foretold Bounties to cycle large volumes of unique items in Tribute windows.',
        'Trade Market Reality: For non-SSF players, farming Divine Orbs and buying Mageblood on trade (typically 300–500+ Divines depending on Mage’s Legacy rolls) is far more reliable than raw RNG.',
      ],
      pitfallTitle: 'Double-Check Unique Utility Belts on Loot Filters!',
      pitfallNote:
        'Because Mageblood shares the Utility Belt base type, some standard loot filters may not play a distinct Tier-0 alert sound for it. Always inspect unique Utility Belt drops in Lv. 75+ maps.',
      faqs: [
        {
          q: 'How is Mageblood different in PoE 2 1.0 compared to PoE 1?',
          a: 'Instead of keeping utility flasks permanently active, PoE 2’s Mageblood is a Utility Belt granting 1–3 Charm slots, 20% instant flask recovery, and four random "Mage’s Legacy" modifiers that scale with duplicate rolls.',
        },
        {
          q: 'Can you get Mageblood from Atlas Player Hideouts in PoE 2 1.0?',
          a: 'Yes—search "hideout" on your Endgame Atlas to spot red-icon Other Players’ Hideout nodes, which display explicit target rewards that can occasionally include Mageblood.',
        },
      ],
      searchKeywords: ['mageblood', 'poe2 mageblood', 'mageblood poe2', 'mages legacy', 'utility belt', 'player hideout', 'ritual', 'foretold bounties'],
    },
    ko: {
      title: 'PoE 2 1.0 메이지블러드 (Mageblood) 개편 효과 & 아틀라스 은신처·의식 파밍법',
      shortTitle: '메이지블러드 (1.0 획득처)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 최상급 고유 허리띠 메이지블러드(Mageblood) 변경 효과(Mage\'s Legacy 4줄) 및 획득처: 아틀라스 빨간 플레이어 은신처 노드, 의식(Ritual) 파밍, 루트 필터 주의사항.',
      zone: '엔드게임 아틀라스 (Lv.75+ 지도 / 빨간 플레이어 은신처 / 의식)',
      typeLabel: '0티어 체이스 고유 허리띠 (Utility Belt)',
      permanentBuffText: '아니오 (엔드게임 최상급 고유)',
      reward: '메이지블러드 고유 Utility Belt (Lv.55+, Mage\'s Legacy 4줄)',
      tldr: 'PoE 2 1.0의 메이지블러드는 1~3 부적 슬롯, 20% 즉시 플라스크 회복, 무작위 4개의 "Mage\'s Legacy" 효과를 지닌 Utility Belt로 개편되었습니다. 아틀라스 검색창에서 빨간 아이콘의 다른 플레이어 은신처 보상 노드를 찾거나, T15/T16 맵·의식(Ritual) 파밍 또는 거래소(약 300~500+ 디바인)로 구합니다.',
      steps: [
        '아틀라스 빨간 플레이어 은신처 확인: 아틀라스 검색창에 "hideout"을 입력해 빨간 아이콘의 다른 플레이어 은신처 노드를 찾습니다. 일부 노드는 클리어 보상으로 메이지블러드가 명시되기도 합니다.',
        '고티어 월드 드롭: 아이템 레벨 75 이상(T15/T16 맵, 타락 탑, 보스전)에서 일반 월드 드롭으로 노립니다.',
        '의식(Ritual) & 예언 현상금: 아틀라스 의식 트리와 서판(Foretold Bounties)을 활용해 공물 창에서 고유 아이템 리롤 횟수를 극대화합니다.',
        '거래소 구매: 일반 리그에서는 직접 드롭보다 디바인 오브를 모아 거래소에서 원하는 Mage\'s Legacy 옵션을 구매하는 편이 훨씬 현실적입니다.',
      ],
      pitfallTitle: '루트 필터 알림 누락 주의 (Utility Belt 확인)',
      pitfallNote:
        '다른 고유 Utility Belt와 베이스를 공유하기 때문에 기본 루트 필터에서 0티어 전용 효과음이 울리지 않을 수 있습니다. 75레벨 이상 맵에서 떨어진 고유 Utility Belt는 반드시 직접 확인하세요.',
      faqs: [
        {
          q: 'PoE 2 메이지블러드는 PoE 1과 효과가 다른가요?',
          a: '네. 플라스크 상시 유지 대신 부적 슬롯 1~3개, 20% 즉시 플라스크 회복, 그리고 중복 시 중첩 강화되는 4개의 무작위 Mage\'s Legacy 효과를 제공합니다.',
        },
        {
          q: '아틀라스에서 메이지블러드를 확정 보상으로 주는 노드가 있나요?',
          a: '아틀라스의 빨간 아이콘 플레이어 은신처(Other Players\' Hideouts) 노드 중 일부가 목표 보상으로 메이지블러드를 띄우는 사례가 보고되어 있으니 수시로 검색해 확인하세요.',
        },
      ],
      searchKeywords: ['메이지블러드', 'mageblood', 'poe2 mageblood', 'utility belt', '플레이어 은신처', '의식', 'ritual', '체이스 유니크'],
    },
  },
  {
    slug: 'headhunter',
    actKey: 'endgame',
    actLabelEn: 'Endgame Chase',
    actLabelKo: '엔드게임 최상급 고유',
    category: 'Unique Item',
    permanentBuff: false,
    relatedSlugs: ['mageblood', 'greentusk', 'atlas-tree'],
    en: {
      title: 'Headhunter PoE 2 — Can You Chance Heavy Belts? Drop & Ritual Guide',
      shortTitle: 'Headhunter (Chance & Farm)',
      metaDescription:
        'How to get Headhunter in Path of Exile 2 1.0: Orb of Chance odds on white Heavy Belts (SSF vs Trade warning), Lv. 50+ world drops, and Ritual reroll farming.',
      zone: 'Endgame Maps (Lv. 50+ Global Drop / Ritual / Chance Orb)',
      typeLabel: 'Tier-0 Chase Unique Heavy Belt',
      permanentBuffText: 'No (Endgame Chase Unique)',
      reward: 'Headhunter Unique Heavy Belt (Steals Rare Monster Modifiers)',
      tldr: 'Yes—you CAN use Orbs of Chance on normal (white) Heavy Belts to roll Headhunter in PoE 2, and it drops globally in Lv. 50+ zones. However, because it is a Tier-0 unique sharing the Heavy Belt pool with other uniques, chancing takes thousands of Orbs on average—only recommended for SSF; Trade players should farm Divine Orbs or high-reroll Rituals.',
      steps: [
        'Orb of Chance Route (SSF / Gambling): Collect normal (white) Heavy Belt bases and apply Orbs of Chance—each attempt either upgrades to a Heavy Belt unique (including Waistgate, Zerphi’s Genesis, or Headhunter) or destroys the base.',
        'Natural World Drops: Headhunter enters the global drop pool at area/item level 50+ from rare monsters and bosses, scaled by dense juiced maps (Breach, Delirium, Expedition).',
        'Ritual Farming: Run Ritual with reroll Precursor Tablets so you can cycle through high volumes of unique item offerings in Tribute windows.',
        'Trade League Verdict: Buying Headhunter directly with farmed Divine Orbs is almost always cheaper than burning thousands of Orbs of Chance.',
      ],
      pitfallTitle: 'Orb of Chance Trap in Trade League',
      pitfallNote:
        'Community testing shows chancing a Tier-0 Heavy Belt routinely burns thousands of Orbs of Chance and white bases—often costing more than simply buying Headhunter on the trade market.',
      faqs: [
        {
          q: 'Can you use an Orb of Chance to get Headhunter in PoE 2?',
          a: 'Yes, using Orbs of Chance on normal (white) Heavy Belts can roll Headhunter, though it is a Tier-0 lottery outcome that destroys the base on failure.',
        },
        {
          q: 'What is the minimum level for Headhunter to drop in PoE 2?',
          a: 'Headhunter can drop naturally in zones/item levels 50 and above, with dense Endgame Ritual and high-rarity mapping offering the best drop volume.',
        },
      ],
      searchKeywords: ['headhunter', 'headhunter poe2', 'poe2 headhunter', 'heavy belt', 'orb of chance', 'ritual', 'waistgate', 'tier 0 unique'],
    },
    ko: {
      title: 'PoE 2 헤드헌터 (Headhunter) 얻는 법 — Heavy Belt 기회의 오브 확률 & 의식 파밍',
      shortTitle: '헤드헌터 (기회의 오브·파밍)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 고유 허리띠 헤드헌터(Headhunter) 획득 정리: 흰색 Heavy Belt 기회의 오브(Orb of Chance) 가능 여부, Lv.50+ 월드 드롭 및 의식(Ritual) 리롤 파밍 팁.',
      zone: '엔드게임 지도 (Lv.50+ 글로벌 드롭 / 의식 / 기회의 오브)',
      typeLabel: '0티어 체이스 고유 허리띠 (Heavy Belt)',
      permanentBuffText: '아니오 (엔드게임 최상급 고유)',
      reward: '헤드헌터 고유 Heavy Belt (희귀 몬스터 속성 강탈)',
      tldr: 'PoE 2에서 헤드헌터는 흰색 Heavy Belt에 기회의 오브(Orb of Chance)를 써서 뽑을 수 있으며 Lv.50+ 전역 드롭 풀에도 포함됩니다. 다만 0티어 극악 확률이라 평균 수천 개의 기회의 오브가 소모되므로 SSF가 아니라면 의식(Ritual) 파밍이나 거래소 구매를 권장합니다.',
      steps: [
        '기회의 오브(SSF/도박): 흰색(일반) Heavy Belt 베이스를 모아 기회의 오브를 바릅니다. 실패 시 베이스가 파괴되며 성공 시 Heavy Belt 고유 풀(Waistgate·Zerphi\'s Genesis·헤드헌터) 중 하나가 뜹니다.',
        '글로벌 월드 드롭: 지역/아이템 레벨 50 이상에서 희귀 몬스터·보스 처치 시 전역 드롭되며, 균열·환영·탐험 등 희귀 몹 밀도가 높은 맵일수록 유리합니다.',
        '의식(Ritual) 파밍: 리롤 서판을 활용해 의식 공물 창에서 고유 아이템 노출 횟수를 극대화하는 전략이 가장 인기입니다.',
        '거래 리그 권장: 일반 리그에서는 기회의 오브 도박 비용이 완성품 시세를 넘기는 경우가 많아 디바인 오브를 모아 거래소에서 사는 것이 안전합니다.',
      ],
      pitfallTitle: '거래 리그 기회의 오브 도박 주의',
      pitfallNote:
        'Heavy Belt 고유 풀을 다른 고유 허리띠들과 공유하는 0티어 아이템이라 수천 번 시도해도 나오지 않을 수 있습니다. SSF가 아니라면 재화를 모아 직접 구매하세요.',
      faqs: [
        {
          q: 'PoE 2에서 흰색 Heavy Belt에 기회의 오브를 쓰면 헤드헌터가 나오나요?',
          a: '네, 가능합니다. 다만 실패 시 베이스가 사라지고 0티어 초저확률이라 엄청난 수량이 필요합니다.',
        },
        {
          q: '헤드헌터는 몇 레벨 지역부터 드롭되나요?',
          a: '지역/아이템 레벨 50 이상부터 전역 드롭 풀에 포함되며, 엔드게임 의식(Ritual) 및 고밀도 맵핑에서 주로 노립니다.',
        },
      ],
      searchKeywords: ['헤드헌터', 'headhunter', 'headhunter poe2', 'heavy belt', '기회의 오브', 'orb of chance', '의식', 'ritual'],
    },
  },
  {
    slug: 'bloodmark',
    actKey: 'endgame',
    actLabelEn: 'Endgame Crafting',
    actLabelKo: '엔드게임 제작 기믹',
    category: 'Unlock',
    permanentBuff: false,
    relatedSlugs: ['forged-in-blood', 'well-of-souls', 'genesis-tree'],
    en: {
      title: 'Bloodmark PoE 2 — Bloodvials & Bloodforged Modifiers Guide',
      shortTitle: 'Bloodmark (Bloodforged Craft)',
      metaDescription:
        'How Bloodmarks work in Path of Exile 2 1.0: apply endgame boss Bloodvials (Komaki, Sevira) to convert a suffix into a Bloodmark, then Reforge for exclusive Bloodforged modifiers.',
      zone: 'Endgame Crafting — Reforging Bench (Boss Bloodvials)',
      typeLabel: '1.0 Endgame Crafting Mechanic',
      permanentBuffText: 'No (Item Crafting System)',
      reward: 'Exclusive Bloodforged Modifiers (1 Bloodmark per item)',
      tldr: 'Bloodmarks are a PoE 2 1.0 endgame crafting mechanic similar to Forgemarks. Apply a boss-dropped Bloodvial (such as Bloodvial of Komaki or Bloodvial of Sevira) to a non-unique item to turn one suffix into a Bloodmark, then Reforge it to roll an exclusive Bloodforged Modifier (max 1 Bloodmark per item).',
      steps: [
        'Unlock the Reforging Bench first (via Varric’s Act 1 Forged in Blood questline) and progress to Endgame bosses to acquire Bloodvials (e.g., Bloodvial of Komaki, Bloodvial of Sevira).',
        'Apply a Bloodvial onto a non-unique piece of gear (weapon, armour, or accessory) to convert one existing suffix into a Bloodmark.',
        'Reforge the item to transform the Bloodmark into an exclusive Bloodforged Modifier—these grant build-defining triggered effects, granted skills, or elemental/ailment conversions unavailable in standard crafting pools.',
        'Plan your suffixes before slamming: because each item can only hold a SINGLE Bloodmark at a time, prepare your base mods carefully before committing expensive Bloodvials.',
      ],
      pitfallTitle: 'Limit: One Bloodmark Per Item & Non-Unique Only',
      pitfallNote:
        'Bloodvials only work on non-unique equipment and overwrite a suffix into a single Bloodmark slot. Check the Bloodforged modifier pool for your specific item slot (weapon vs armour vs jewelry) before reforging.',
      faqs: [
        {
          q: 'How do you get Bloodmarks in PoE 2 1.0?',
          a: 'Use endgame boss-dropped Bloodvials (like Bloodvial of Komaki or Bloodvial of Sevira) on a non-unique item to convert a suffix into a Bloodmark, then Reforge it into a Bloodforged Modifier.',
        },
        {
          q: 'Can an item have multiple Bloodmarks in PoE 2?',
          a: 'No. An item can only have a single Bloodmark at a time.',
        },
      ],
      searchKeywords: ['bloodmark', 'bloodmark poe2', 'bloodforged', 'bloodvial', 'bloodvial of komaki', 'bloodvial of sevira', 'reforging bench', 'forgemark'],
    },
    ko: {
      title: 'PoE 2 블러드마크 (Bloodmark) 제작법 — 블러드바이얼 & Bloodforged 옵션',
      shortTitle: '블러드마크 (Bloodforged 제작)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 신규 엔드게임 제작 시스템 블러드마크(Bloodmark) 정리: 코마키·세비라 Bloodvial로 접미사를 변환해 재련(Reforge)으로 전용 Bloodforged 옵션을 띄우는 방법.',
      zone: '엔드게임 제작 — 제련 작업대 (보스 드롭 Bloodvials)',
      typeLabel: '1.0 엔드게임 제작 메커니즘',
      permanentBuffText: '아니오 (장비 제작 시스템)',
      reward: '전용 Bloodforged 옵션 부여 (장비당 블러드마크 1개 제한)',
      tldr: '블러드마크(Bloodmark)는 포지마크(Forgemark)와 유사한 PoE 2 1.0 엔드게임 제작 시스템입니다. 엔드게임 보스 재료인 Bloodvial(예: Komaki, Sevira)을 일반/희귀 장비에 발라 접미사 하나를 블러드마크로 바꾼 뒤, 재련(Reforge)을 통해 일반 제작 풀에 없는 전용 Bloodforged 옵션을 얻습니다.',
      steps: [
        '먼저 1막 Varric의 Forged in Blood 퀘스트로 제련 작업대(Reforging Bench)를 해금하고, 엔드게임 보스전에서 Bloodvial(Bloodvial of Komaki, Bloodvial of Sevira 등)을 확보합니다.',
        '고유 아이템이 아닌 장비(무기·방어구·장신구)에 Bloodvial을 사용해 접미사(Suffix) 1줄을 블러드마크로 변환합니다.',
        '해당 장비를 재련(Reforge)하면 블러드마크가 전용 Bloodforged 옵션(특수 발동 스킬, 조건부 트리거, 속성/상태이상 메커니즘 변경 등)으로 바뀝니다.',
        '장비 하나당 블러드마크는 최대 1개만 유지되므로, 비싼 Bloodvial을 쓰기 전에 원하는 부위와 나머지 옵션을 먼저 세팅해 두세요.',
      ],
      pitfallTitle: '장비당 1개 제한 & 비고유 아이템 전용',
      pitfallNote:
        '고유 장비에는 사용할 수 없으며 접미사 1줄을 블러드마크로 덮어씌웁니다. 무기·방어구·장신구 부위별로 나오는 Bloodforged 옵션 풀이 다르니 재련 전 반드시 확인하세요.',
      faqs: [
        {
          q: 'PoE 2 블러드마크는 어떻게 부여하나요?',
          a: '엔드게임 보스가 드롭하는 Bloodvial을 비고유 장비에 사용하면 접미사 1개가 블러드마크로 바뀌며, 이를 재련(Reforge)해 Bloodforged 옵션으로 전환합니다.',
        },
        {
          q: '한 장비에 블러드마크를 여러 개 붙일 수 있나요?',
          a: '아니오. 아이템 하나당 블러드마크는 최대 1개만 가질 수 있습니다.',
        },
      ],
      searchKeywords: ['블러드마크', 'bloodmark', 'bloodforged', 'bloodvial', '코마키', '세비라', '제련 작업대', 'forgemark'],
    },
  },
  {
    slug: 'vaal-ruins',
    actKey: 'endgame',
    actLabelEn: 'Act 3 → Endgame',
    actLabelKo: '3막 → 엔드게임 바알 사원',
    category: 'Unlock',
    permanentBuff: true,
    relatedSlugs: ['ancient-beacons', 'atlas-tree', 'genesis-tree'],
    en: {
      title: 'Vaal Ruins PoE 2 — Temple Console 9x9 Grid & Atziri Guide',
      shortTitle: 'Vaal Ruins (Temple Console)',
      metaDescription:
        'How to enter Vaal Ruins in PoE 2 1.0, use the 9x9 Temple Console grid with Room Cards & Medallions, avoid destabilization wiping rooms, and reach Atziri, Queen of the Vaal.',
      zone: 'Act 3 / Endgame Atlas (Ziggurat Encampment Hub)',
      typeLabel: 'Temple-Building Mechanic & Pinnacle Boss Path',
      permanentBuffText: 'Yes (Unlocks Vaal Temple & Atziri Progression)',
      reward: 'Tier 3 Temple Rooms & Atziri, Queen of the Vaal encounter',
      tldr: 'Charge 6 Ancient Beacons to open the portal to the Vaal Ruins (and access its Endgame hub near the Ziggurat Encampment). Inside, use the 9×9 Temple Console with Room Cards and Temple Medallions to link paths toward Tier 3 reward rooms and Atziri, Queen of the Vaal—while watching destabilization so rooms are not overwritten.',
      steps: [
        'Open the Portal: Kill corrupted packs around 6 Ancient Beacons to energize them and open the portal into the Vaal Ruins (see our Ancient Beacons guide for all 12 campaign/Interlude beacons).',
        'Access the Temple Console: In Endgame, use the Ziggurat Encampment Atlas hub to launch your 9×9 Vaal Temple board.',
        'Build Connected Paths: Spend Room Cards and Temple Medallions to place, link, and upgrade connected rooms across the 9×9 grid toward Tier 3 reward nodes.',
        'Manage Destabilization & Reach Atziri: Avoid leaving disconnected or unstable layouts that let destabilization eat your valuable rooms, and connect a clean path to Atziri’s Lair to fight Atziri, Queen of the Vaal.',
      ],
      pitfallTitle: 'Watch Out for Destabilization Wiping Rooms',
      pitfallNote:
        'Poorly connected 9×9 layouts can trigger destabilization that overwrites or "eats" rooms you already upgraded. Prioritize keeping a continuous path to your target Tier 3 rooms and Atziri’s Lair before branching out.',
      faqs: [
        {
          q: 'How do you open the Vaal Ruins in PoE 2?',
          a: 'Defeat the monsters around 6 Ancient Beacons to energize them and spawn the portal to the Vaal Ruins. In Endgame, the hub sits near the Ziggurat Encampment on your Atlas.',
        },
        {
          q: 'What is the goal of the 9x9 Temple Console inside Vaal Ruins?',
          a: 'Connect Room Cards and Temple Medallions to upgrade rooms to Tier 3 and build a path to fight Atziri, Queen of the Vaal for high-value uniques and currency.',
        },
      ],
      searchKeywords: ['vaal ruins', 'vaal ruins poe2', 'vaal temple', 'temple console', 'atziri', 'room cards', 'temple medallions', 'ziggurat encampment', 'destabilization'],
    },
    ko: {
      title: 'PoE 2 바알 유적 (Vaal Ruins) 진입 & 9×9 신전 콘솔·아지리 공략',
      shortTitle: '바알 유적 (신전 콘솔)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 바알 유적(Vaal Ruins) 포탈 여는 법과 내부 9×9 신전 콘솔(Temple Console) 배치 팁. 불안정화(Destabilization) 방지 및 아지리(Atziri) 진입 가이드.',
      zone: '3막 / 엔드게임 아틀라스 (Ziggurat Encampment 인근 허브)',
      typeLabel: '신전 건설 콘텐츠 & 아지리 보스 루트',
      permanentBuffText: '예 (바알 신전 및 아지리 진행 루트 해금)',
      reward: '3티어 신전 보상 방 & 아지리(Atziri, Queen of the Vaal) 조우',
      tldr: '고대 봉화 6개를 충전하면 바알 유적(Vaal Ruins) 포탈이 열리며, 엔드게임에서는 Ziggurat Encampment 인근 허브에서 진행합니다. 내부의 9×9 신전 콘솔(Temple Console)에 방 카드와 메달리온을 배치해 경로를 연결하고 불안정화를 피하면서 3티어 보상 방과 아지리의 소굴로 향하세요.',
      steps: [
        '포탈 개방: 지역 내 고대 봉화 6개 주변 몬스터를 처치해 에너지를 채우면 바알 유적 포탈이 열립니다 (캠페인 12개 전체는 고대 봉화 공략 참고).',
        '엔드게임 허브: 맵핑 단계에서는 아틀라스 Ziggurat Encampment 주변 허브를 통해 9×9 신전 보드에 접근합니다.',
        '9×9 콘솔 연결: 방 카드(Room Cards)와 신전 메달리온(Temple Medallions)을 사용해 방을 배치·연결·업그레이드하며 3티어 보상 루트를 만듭니다.',
        '아지리 진입: 불안정화(Destabilization)로 공들인 방이 덮어씌워지지 않도록 경로를 관리하고, 아지리의 소굴까지 길을 이어 Atziri, Queen of the Vaal을 처치합니다.',
      ],
      pitfallTitle: '불안정화(Destabilization)로 방 소실 주의',
      pitfallNote:
        '경로 설계가 끊기거나 불안정화가 쌓이면 이미 업그레이드한 방이 다른 방에 먹혀 사라질 수 있습니다. 욕심내어 가지치기하기 전에 목표 3티어 방과 아지리 소굴로 이어지는 핵심 동선부터 고정하세요.',
      faqs: [
        {
          q: '바알 유적(Vaal Ruins)은 어떻게 들어가나요?',
          a: '고대 봉화 6개 주변 몬스터를 잡아 충전하면 바알 유적 포탈이 열립니다. 엔드게임에서는 아틀라스의 Ziggurat Encampment 부근 허브에서 반복 진행할 수 있습니다.',
        },
        {
          q: '9×9 신전 콘솔의 최종 목표는 무엇인가요?',
          a: '방을 연결해 3티어 보상을 챙기고, 아지리의 소굴 문을 열어 Atziri, Queen of the Vaal에게 도전하는 것입니다.',
        },
      ],
      searchKeywords: ['바알 유적', 'vaal ruins', '신전 콘솔', 'temple console', '아지리', 'atziri', '방 카드', '메달리온', '불안정화'],
    },
  },
  {
    slug: 'the-beast',
    actKey: 'act6',
    actLabelEn: 'Act 6 Finale',
    actLabelKo: '6막 최종 보스',
    category: 'Side Objective',
    permanentBuff: true,
    relatedSlugs: ['discarded-prototype', 'atlas-tree', 'ascendancy-points'],
    en: {
      title: 'The Beast PoE 2 — Act 6 Final Boss Phases, Tips & Rewards',
      shortTitle: 'The Beast (Act 6 Final Boss)',
      metaDescription:
        'How to beat The Beast in Path of Exile 2 Act 6 (Nexus of Nightmare, The Edge of Oblivion). Quick 3-phase breakdown, elemental resistance tips, and Atlas unlock reward.',
      zone: 'Act 6 — Nexus of Nightmare (via Domain of the Beast)',
      typeLabel: 'Act 6 Final Boss (Campaign Finale)',
      permanentBuffText: 'Yes (Weapon Set Passive Points + Atlas Unlock)',
      reward: 'Permanent Weapon Set Passive Points + Endgame Atlas Access',
      tldr: 'The Beast is the 3-phase final boss of the PoE 2 campaign in Act 6 (Nexus of Nightmare, quest "The Edge of Oblivion"). Cap your elemental resistances before entering, step across sweeping Phase 1 beams early, hug close/dodge slams in Phase 2, and stay mobile against boiling blood pools in Phase 3 to claim permanent passive points and unlock the Endgame Atlas.',
      steps: [
        'Preparation: Cap Fire, Cold, and Lightning resistances before entering Domain of the Beast → Nexus of Nightmare.',
        'Phase 1 (The Heart & Sweeping Beams): Do NOT try to outrun sweeping laser beams lengthwise—step across the line early into safe gaps, and clear spawned minions quickly.',
        'Phase 2 (Elemental Escalation & Slams): Dodge Fire/Cold/Lightning beams and bone spikes; when The Beast winds up heavy targeted slams, dodge-roll outward or hug right at its base ("in the pocket") to avoid overlapping AoE hits.',
        'Phase 3 (Final Form): Keep moving to avoid fast tentacle strikes, boiling blood pools, and projectile rings; punish stun/vulnerability windows to finish the fight and unlock the Endgame Atlas.',
      ],
      pitfallTitle: 'Do Not Outrun Phase 1 Beams Lengthwise',
      pitfallNote:
        'Most Act 6 wipes happen in Phase 1 from running along the sweeping laser instead of crossing into the gap early, or entering Phase 2 with uncapped elemental resistances.',
      faqs: [
        {
          q: 'Where do you fight The Beast in PoE 2?',
          a: 'In Act 6 at the Nexus of Nightmare (accessed via Domain of the Beast) at the end of "The Edge of Oblivion" main quest.',
        },
        {
          q: 'What do you get for beating The Beast in PoE 2 Act 6?',
          a: 'Permanent Weapon Set Passive points plus access to the Endgame Atlas mapping system.',
        },
      ],
      searchKeywords: ['the beast', 'poe2 the beast', 'act 6 final boss', 'nexus of nightmare', 'domain of the beast', 'the edge of oblivion', 'unlock atlas'],
    },
    ko: {
      title: 'PoE 2 더 비스트 (The Beast) 6막 최종 보스 3페이즈 공략 & 보상',
      shortTitle: '더 비스트 (6막 최종 보스)',
      metaDescription:
        '패스 오브 엑자일 2 6막 최종 보스 더 비스트(The Beast / Nexus of Nightmare) 3페이즈 핵심 패턴 파훼법, 원소 저항 준비사항 및 영구 무기 세트 패시브·아틀라스 해금 보상.',
      zone: '6막 — Nexus of Nightmare (Domain of the Beast 경유)',
      typeLabel: '6막 최종 보스 (캠페인 피날레)',
      permanentBuffText: '예 (영구 무기 세트 패시브 포인트 + 아틀라스 해금)',
      reward: '영구 무기 세트 패시브 포인트 + 엔드게임 아틀라스 개방',
      tldr: '더 비스트(The Beast)는 6막 최종 지역 Nexus of Nightmare(퀘스트: The Edge of Oblivion)에 등장하는 3페이즈 최종 보스입니다. 입장 전 원소 저항을 최대치로 맞추고, 1페이즈 빔은 옆으로 가로질러 피하며, 처치 시 영구 무기 세트 패시브 포인트와 엔드게임 아틀라스가 해금됩니다.',
      steps: [
        '사전 준비: Domain of the Beast → Nexus of Nightmare 입장 전 화염·냉기·번개 저항을 모두 최대치(캡)로 맞춥니다.',
        '1페이즈 (심장 & 회전 빔): 빔을 따라 길게 도망가지 말고 미리 안전 틈으로 가로질러 넘어가세요. 소환된 잡몹은 바닥 장판과 겹치기 전에 빠르게 정리합니다.',
        '2페이즈 (원소 공세 & 강타): 화염/냉기/번개 빔과 뼈 가시를 피하며, 보스의 강한 내려찍기는 바깥으로 구르거나 보스 바로 밑("포켓")에 바짝 붙어 중첩 범위를 회피합니다.',
        '3페이즈 (최종 형태): 빠른 촉수 공격, 끓어오르는 피 웅덩이, 투사체 고리를 피하며 계속 이동하다가 기절/취약 타이밍에 딜을 몰아넣어 마무리합니다.',
      ],
      pitfallTitle: '1페이즈 빔은 따라 뛰지 말고 가로질러 회피!',
      pitfallNote:
        '6막 보스전에서 가장 많이 죽는 원인은 1페이즈 빔을 따라 뛰다가 맞는 것과, 원소 저항을 덜 맞춘 상태로 2페이즈 원소 패턴을 맞는 것입니다.',
      faqs: [
        {
          q: '더 비스트(The Beast)는 어디서 만나나요?',
          a: '6막 메인 퀘스트 "The Edge of Oblivion" 마지막에 Domain of the Beast를 거쳐 Nexus of Nightmare에서 상대합니다.',
        },
        {
          q: '더 비스트를 잡으면 어떤 영구 보상을 주나요?',
          a: '영구 무기 세트 패시브 포인트를 지급하며, 곧바로 엔드게임 아틀라스 맵핑 시스템이 열립니다.',
        },
      ],
      searchKeywords: ['더 비스트', 'the beast', '6막 최종 보스', 'nexus of nightmare', 'domain of the beast', 'the edge of oblivion', '아틀라스 해금'],
    },
  },
];
