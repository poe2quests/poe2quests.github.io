import type { GuideEntry } from './types';

export const GUIDES_PART_2: GuideEntry[] = [
  {
    slug: 'discarded-prototype',
    actKey: 'act6',
    actLabelEn: 'Act 6',
    actLabelKo: '6막 (Act 6)',
    category: 'Side Objective',
    permanentBuff: false,
    skipSafe: true,
    relatedSlugs: ['the-beast', 'ancient-beacons', 'third-ascendancy'],
    en: {
      title: 'Discarded Prototype PoE 2 — Rewards & Skip Verdict',
      shortTitle: 'Discarded Prototype',
      metaDescription:
        "Does Discarded Prototype in Act 6 Doryani's Dream give permanent passive points or stats in Path of Exile 2? No—it only drops normal loot and is safe to skip.",
      zone: "Act 6 — Doryani's Dream (Lv. 61, via Corrupted Expanse)",
      typeLabel: 'Side Rare / Optional Boss',
      permanentBuffText: 'No (Safe to Skip)',
      reward: 'Normal XP & regular item drops only',
      tldr: "Discarded Prototype in Act 6 Doryani's Dream (via Corrupted Expanse) is a fixed rare-monster side objective that grants NO permanent passive points or stat buffs. Safe to skip during campaign speedruns.",
      steps: [
        "Enter Act 6 — Corrupted Expanse and take the transition into Doryani's Dream (Lv. 61).",
        'If you choose to fight it, locate the Discarded Prototype rare encounter inside the zone.',
        'Defeat it for standard experience and regular loot drops.',
        'Speedrun verdict: skip it if you are rushing endgame, as it gives zero permanent character power.',
      ],
      pitfallTitle: 'Skip Verdict',
      pitfallNote:
        'Confirmed in PoE 2 1.0: Discarded Prototype does NOT award weapon set points, Spirit, or permanent resistances.',
      faqs: [
        {
          q: 'Does Discarded Prototype give passive skill points or permanent stats?',
          a: 'No. It only gives normal XP and standard drops—no permanent buff or skill points.',
        },
        {
          q: 'Should I detour to kill Discarded Prototype while leveling?',
          a: 'You can safely skip it on campaign runs unless you happen to pass right by it for extra XP.',
        },
      ],
      searchKeywords: ['discarded prototype', 'doryanis dream', "doryani's dream", 'corrupted expanse', 'skip', 'act 6'],
    },
    ko: {
      title: 'PoE 2 폐기된 프로토타입 (Discarded Prototype) 보상 및 스킵 여부 — 6막',
      shortTitle: '폐기된 프로토타입 (스킵 가능)',
      metaDescription:
        '패스 오브 엑자일 2 6막 도리아니의 꿈에 등장하는 폐기된 프로토타입(Discarded Prototype) 처치 시 영구 패시브 포인트나 스탯 보상이 있는지 확인해 드립니다.',
      zone: '6막 — 도리아니의 꿈 (Doryani\'s Dream, Lv.61 / Corrupted Expanse 경유)',
      typeLabel: '선택형 희귀 몬스터 목표',
      permanentBuffText: '아니오 (스킵 권장)',
      reward: '일반 경험치 및 일반 드롭 아이템만 제공',
      tldr: '6막 도리아니의 꿈에 있는 폐기된 프로토타입은 고정 희귀 몬스터 부가 목표일 뿐, 영구 패시브 포인트나 스탯 보상이 전혀 없습니다. 빠른 육성/스피드런 시 안전하게 스킵해도 됩니다.',
      steps: [
        '6막 Corrupted Expanse에서 도리아니의 꿈(Doryani\'s Dream, Lv.61)으로 진입합니다.',
        '굳이 잡으려면 구역 내 고정 희귀 인카운터인 폐기된 프로토타입(Discarded Prototype)을 찾습니다.',
        '처치 시 일반 경험치와 평범한 아이템만 드롭됩니다.',
        '결론: 영구 보상이 없으므로 캠페인 돌파 중이라면 돌아가지 말고 바로 지나가세요.',
      ],
      pitfallTitle: '육성 시 스킵 판정',
      pitfallNote:
        'PoE 2 1.0 기준 폐기된 프로토타입은 패시브 포인트, 정신력(Spirit), 영구 저항 보상을 일절 주지 않습니다.',
      faqs: [
        {
          q: '폐기된 프로토타입을 잡으면 영구 스탯이나 스킬 포인트를 주나요?',
          a: '아니오. 일반 경험치와 일반 드롭만 주며 영구 보상은 없습니다.',
        },
        {
          q: '캠페인 밀 때 안 잡고 넘어가도 되나요?',
          a: '네, 아무런 불이익이 없으므로 스피드런 시 완전히 스킵하셔도 됩니다.',
        },
      ],
      searchKeywords: ['폐기된 프로토타입', 'discarded prototype', '도리아니의 꿈', '스킵', '6막'],
    },
  },
  {
    slug: 'greentusk',
    actKey: 'act1',
    actLabelEn: 'Act 1',
    actLabelKo: '1막 (Act 1)',
    category: 'Unique Item',
    permanentBuff: false,
    relatedSlugs: ['pragmatism', 'fierce-greathelm', 'knights-sword'],
    en: {
      title: 'How to Get Greentusk in PoE 2 — Finn Gamble & Build Guide',
      shortTitle: 'Greentusk (Unique Sword)',
      metaDescription:
        'Greentusk is NOT a quest reward in PoE 2. Learn how to farm it at Lv.10+ by gambling Sanctuary Swords from Finn in Act 1 Clearfell and why Engage builds use it.',
      zone: 'Act 1 — Clearfell (Finn Gambling, Lv. 10+)',
      typeLabel: 'Unique One-Handed Sword (Not a Quest)',
      permanentBuffText: 'No (Unique Equipment)',
      reward: 'Greentusk Unique Sanctuary Sword',
      tldr: "Greentusk is a low-level Unique Sanctuary Sword, NOT a quest drop. Reach Lv. 10+ and gamble Sanctuary Swords from Finn in Act 1 Clearfell (farm gamble charges by Ctrl+Clicking Beira of the Rotten Pack) or buy it on trade.",
      steps: [
        'Note: Greentusk does not drop from a fixed quest or boss—it is a low-level Unique Sanctuary Sword.',
        'Level your character to Lv. 10+ so Sanctuary Sword bases appear in Finn\'s gambling window in Act 1 Clearfell.',
        'Farm gold/gamble attempts quickly by Ctrl+Clicking the Clearfell instance to repeatedly kill Beira of the Rotten Pack.',
        'Gamble Sanctuary Swords at Finn until Greentusk hits, or purchase one directly on the trade site.',
      ],
      pitfallTitle: 'Why Players Search Greentusk',
      pitfallNote:
        'Core item for Duelist/Warrior Engage + Eviscerate/Cyclone builds: in off-hand with Engage it rapidly generates Frenzy Charges and applies Parried, while main-hand lets attacks benefit without consuming Parried.',
      faqs: [
        {
          q: 'Is Greentusk a guaranteed quest reward in PoE 2?',
          a: 'No. It is a Unique Sanctuary Sword best obtained by gambling Sanctuary Swords from Finn in Act 1 Clearfell at Lv. 10+ or via trade.',
        },
        {
          q: 'What level do I need to gamble Greentusk from Finn?',
          a: 'Reach character Lv. 10 or higher so Sanctuary Sword appears in Finn’s Act 1 Clearfell gamble pool.',
        },
      ],
      searchKeywords: ['greentusk', 'green tusk', 'green tusk poe2', 'sanctuary sword', 'finn', 'clearfell', 'gamble', 'beira', 'engage', 'eviscerate'],
    },
    ko: {
      title: 'PoE 2 초록엄니 (Greentusk) 얻는 법 — 핀 도박 파밍 & 1막 클리어펠',
      shortTitle: '초록엄니 (Greentusk)',
      metaDescription:
        '패스 오브 엑자일 2 인기 저레벨 고유 한손검 초록엄니(Greentusk) 획득 방법. 퀘스트 보상이 아니며 Lv.10+ 이후 1막 클리어펠 핀(Finn) 도박으로 노리는 법을 정리했습니다.',
      zone: '1막 — 클리어펠 (Clearfell / 핀 도박, Lv.10+)',
      typeLabel: '고유 한손검 (퀘스트 아이템 아님)',
      permanentBuffText: '아니오 (고유 장비)',
      reward: '초록엄니 (Greentusk) 고유 생츄어리 소드',
      tldr: '초록엄니는 퀘스트 보상이나 고정 보스 드롭이 아닙니다. 캐릭터 Lv.10+ 달성 후 1막 클리어펠의 핀(Finn)에게 Sanctuary Sword를 도박(베이라 반복 런으로 도박 횟수 수급)하거나 거래소에서 구매하세요.',
      steps: [
        '초록엄니(Greentusk)는 퀘스트 보상이 아닌 저레벨 고유 한손검(Unique Sanctuary Sword)입니다.',
        '캐릭터 레벨 10 이상을 달성해 1막 클리어펠(Clearfell) 핀(Finn)의 도박 목록에 Sanctuary Sword 베이스가 뜨도록 합니다.',
        '도박 횟수와 골드가 부족하면 클리어펠을 Ctrl+클릭으로 리셋하며 썩은 무리의 베이라(Beira)를 반복 처치해 도박 횟수를 모읍니다.',
        '핀에게 Sanctuary Sword를 집중 도박하거나 거래소에서 직접 구매합니다.',
      ],
      pitfallTitle: '인기 이유 (Engage 빌드 핵심)',
      pitfallNote:
        '듀얼리스트/워리어의 Engage + Eviscerate / Cyclone 빌드에 쓰입니다. 보조 무기로 격분(Frenzy) 충전과 Parried 취약 상태를 빠르게 걸거나, 주 무기로 Parried를 소모하지 않고 효과를 챙길 수 있습니다.',
      faqs: [
        {
          q: '초록엄니는 특정 퀘스트를 깨면 확정으로 주나요?',
          a: '아니오. 퀘스트 보상이 아니며, Lv.10+ 이후 1막 핀(Finn) 도박이나 거래소를 통해 구해야 합니다.',
        },
        {
          q: '핀 도박 횟수는 어떻게 빨리 모으나요?',
          a: '1막 클리어펠 인스턴스를 Ctrl+클릭으로 초기화하면서 Beira of the Rotten Pack을 반복 처치하면 도박 횟수를 빠르게 쌓을 수 있습니다.',
        },
      ],
      searchKeywords: ['초록엄니', 'greentusk', '핀', 'finn', '도박', '클리어펠', 'sanctuary sword', '베이라'],
    },
  },
  {
    slug: 'fierce-greathelm',
    actKey: 'endgame',
    actLabelEn: 'Lv. 51 Base',
    actLabelKo: 'Lv.51 베이스',
    category: 'Base Item',
    permanentBuff: false,
    relatedSlugs: ['greentusk', 'third-ascendancy'],
    en: {
      title: 'Fierce Greathelm PoE 2 — Blood Price Base (Not a Quest)',
      shortTitle: 'Fierce Greathelm',
      metaDescription:
        'Fierce Greathelm is not a quest item in PoE 2. It is the Lv. 51 Strength helmet base (94 Str) used for the popular Blood Price unique helmet.',
      zone: 'Lv. 51+ Drops (94 Strength Requirement)',
      typeLabel: 'Strength Helmet Base (Not a Quest)',
      permanentBuffText: 'No (Crafting / Chance Base)',
      reward: 'Base item for Blood Price unique helmet',
      tldr: 'Fierce Greathelm is NOT a quest item—it is a Lv. 51 high-Armour Strength helmet base (94 Str). Players hunt it because it is the base type for the meta unique helmet Blood Price.',
      steps: [
        'Clarification: Do not look for an NPC turn-in—Fierce Greathelm is an equippable Lv. 51 Strength helmet base.',
        'Ensure you are farming Lv. 51+ zones (late campaign / endgame) with 94 Strength to equip it.',
        'Pick up white/normal Fierce Greathelm bases if you plan to Orb of Chance / craft toward the Blood Price unique.',
        'Blood Price grants Blood Magic, added Physical Damage based on Life cost, and Life reservation around nearby enemies (popular on Master at Arms builds).',
      ],
      faqs: [
        {
          q: 'Is Fierce Greathelm a quest item in PoE 2?',
          a: 'No. It is a Lv. 51 Strength helmet base (requires 94 Strength), not a quest item.',
        },
        {
          q: 'Why is Fierce Greathelm so searched in PoE 2 1.0?',
          a: 'It is the base item for the popular unique helmet Blood Price, used in Blood Magic and Master at Arms builds.',
        },
      ],
      searchKeywords: ['fierce greathelm', 'blood price', 'helmet base', 'strength', 'master at arms', 'blood magic'],
    },
    ko: {
      title: 'PoE 2 사나운 대형 투구 (Fierce Greathelm) — 피의 대가 베이스 아이템',
      shortTitle: '사나운 대형 투구 (Fierce Greathelm)',
      metaDescription:
        '패스 오브 엑자일 2 사나운 대형 투구(Fierce Greathelm)는 퀘스트 아이템이 아니라 Lv.51 힘 베이스 투구이며, 인기 고유 투구 피의 대가(Blood Price)의 베이스입니다.',
      zone: 'Lv.51+ 지역 드롭 (요구 힘 94)',
      typeLabel: '힘 베이스 투구 (퀘스트 아이템 아님)',
      permanentBuffText: '아니오 (고유 베이스 아이템)',
      reward: '인기 고유 투구 피의 대가 (Blood Price) 베이스',
      tldr: '사나운 대형 투구는 퀘스트 아이템이 아니라 Lv.51(힘 94 요구) 고방어도 힘 투구 베이스입니다. 1.0 인기 고유 투구 "피의 대가(Blood Price)"의 베이스이기 때문에 검색량이 많습니다.',
      steps: [
        '핵심 확인: NPC에게 반납하는 퀘스트 아이템이 아니라 일반 Lv.51 힘 베이스 투구입니다.',
        '장착에는 레벨 51과 힘 94가 필요하므로 캠페인 후반 또는 엔드게임 지역에서 드롭됩니다.',
        '고유 투구 "피의 대가(Blood Price)"를 노린다면 일반(흰색) 사나운 대형 투구 베이스를 모아 제작/확률 오브에 활용합니다.',
        '피의 대가는 혈마법(Blood Magic), 생명력 소모 비례 물리 피해 추가, 주변 적 생명력 점유 효과로 Master at Arms 빌드 등에 널리 쓰입니다.',
      ],
      faqs: [
        {
          q: '사나운 대형 투구는 퀘스트 아이템인가요?',
          a: '아니오. 퀘스트와는 무관한 Lv.51 힘(94) 방어구 베이스 아이템입니다.',
        },
        {
          q: '왜 사람들이 사나운 대형 투구를 많이 찾나요?',
          a: '1.0 메타 고유 투구인 피의 대가(Blood Price)의 원본 베이스 아이템이기 때문입니다.',
        },
      ],
      searchKeywords: ['사나운 대형 투구', 'fierce greathelm', '피의 대가', 'blood price', '베이스', '투구'],
    },
  },
  {
    slug: 'shark-fin',
    actKey: 'act4',
    actLabelEn: 'Act 4',
    actLabelKo: '4막 (Act 4)',
    category: 'Hidden Quest',
    permanentBuff: true,
    video: {
      id: 'U-yzuZ_5Olc',
      title: 'How to Use Shark Fin in Path of Exile 2 - Tribal Medicine Quest',
      channel: 'Watermaron',
    },
    relatedSlugs: ['hideouts', 'ichor-of-isolation', 'well-of-souls'],
    en: {
      title: "Shark Fin PoE 2 — Kaimana Locations & Kaom's vs Rakiata's",
      shortTitle: 'Shark Fin (Tribal Medicine)',
      metaDescription:
        "Where to get Shark Fin in PoE 2 Act 4 Whakapanu Island, all 3 Kaimana NPC turn-in locations, and permanent reward choice: Kaom's Lesson vs Rakiata's Lesson.",
      zone: 'Act 4 — Whakapanu Island (Shark Pit)',
      typeLabel: 'Quest & Permanent Buff',
      permanentBuffText: "Yes (Permanent Choice: Kaom's or Rakiata's Lesson)",
      reward: "Kaom's Lesson (+30% Global Defences) OR Rakiata's Lesson",
      tldr: "Kill The Great White One in Act 4 Whakapanu Island's Shark Pit for the Shark Fin (Tribal Medicine). Turn it in to Kaimana (at Ngakanu, Ngakanu Medicine Circle, or Kingsmarch docks) for a permanent, irreversible choice between Kaom's Lesson and Rakiata's Lesson.",
      steps: [
        'Travel to Act 4 — Whakapanu Island and find the coastal Shark Pit area.',
        'Defeat the optional boss The Great White One to loot the Shark Fin quest item (Tribal Medicine).',
        'Turn in Shark Fin to Kaimana at one of 3 possible locations depending on story progress: (1) Ngakanu village, (2) Ngakanu Medicine Circle, or (3) beside the Karui ship at Kingsmarch docks after Act 4.',
        "Pick your permanent reward carefully (cannot be changed later): Kaom's Lesson (+30% global Armour/Evasion/ES) or Rakiata's Lesson (15% of Armour applies to Elemental Damage / 12% Evasion deflection).",
      ],
      pitfallTitle: 'Irreversible Permanent Choice',
      pitfallNote:
        "You cannot respec between Kaom's Lesson and Rakiata's Lesson once chosen. Kaom's Lesson is the universal scaling pick (+30% global Armour/Evasion/ES), while Rakiata's Lesson fits Armour/Evasion mitigation builds.",
      faqs: [
        {
          q: 'Where is Kaimana to turn in the Shark Fin in PoE 2?',
          a: 'Check 3 spots based on your Act 4 progress: Ngakanu village first, then Ngakanu Medicine Circle later in the act, or by the Karui ship at Kingsmarch docks once Act 4 is cleared.',
        },
        {
          q: "Should I pick Kaom's Lesson or Rakiata's Lesson?",
          a: "Kaom's Lesson gives +30% global Armour/Evasion/Energy Shield and works on almost any build; Rakiata's Lesson gives 15% Armour to Elemental / 12% Evasion deflection. The choice is permanent.",
        },
      ],
      searchKeywords: ['shark fin', 'tribal medicine', 'kaimana', 'whakapanu island', 'great white one', 'kaoms lesson', 'rakiatas lesson', 'act 4'],
    },
    ko: {
      title: 'PoE 2 상어 지느러미 (Shark Fin) 반납 위치 & 영구 보상 선택 공략',
      shortTitle: '상어 지느러미 (Shark Fin)',
      metaDescription:
        '패스 오브 엑자일 2 4막 와카파누 섬 상어 지느러미(부족의 의학) 드롭 위치, 카이마나(Kaimana) NPC 3곳 위치, 카옴의 가르침 vs 라키아타의 가르침 영구 보상 선택 가이드.',
      zone: '4막 — 와카파누 섬 (Whakapanu Island) Shark Pit',
      typeLabel: '퀘스트 & 영구 스탯 보상',
      permanentBuffText: '예 (영구 버프 2택 1 — 변경 불가)',
      reward: 'Kaom\'s Lesson (전역 방어 +30%) 또는 Rakiata\'s Lesson',
      tldr: '4막 와카파누 섬 해변 Shark Pit에서 선택 보스 The Great White One을 처치해 상어 지느러미를 얻은 뒤, 카이마나(Kaimana)에게 반납하면 영구 버프(변경 불가)를 2가지 중 1개 선택합니다.',
      steps: [
        '4막 와카파누 섬(Whakapanu Island) 해변의 Shark Pit 구역으로 이동합니다.',
        '선택형 보스 The Great White One을 처치해 퀘스트 아이템 상어 지느러미(부족의 의학 / Tribal Medicine)를 획득합니다.',
        '진행도에 따라 카이마나(Kaimana) NPC의 3곳 중 한 곳을 찾아 반납합니다: ① Ngakanu 마을 → ② 스토리 진행 후 Ngakanu Medicine Circle → ③ 4막 완료 후 킹스마치 부두 카루이 배 옆.',
        '영구 보상 2가지 중 하나를 신중히 선택합니다 (선택 후 변경 불가): Kaom\'s Lesson (+30% 전역 방어도/회피/에너지 보호막) 또는 Rakiata\'s Lesson (방어도 15% 원소 피해 적용 / 회피 12% 편향).',
      ],
      pitfallTitle: '영구 보상 — 선택 후 변경 불가',
      pitfallNote:
        '한 번 고르면 바꿀 수 없습니다. 범용성 면에서는 전역 방어도/회피/에쉴 +30%를 주는 Kaom\'s Lesson이 가장 무난하며, 원소 방어 및 회피 편향 세팅이면 Rakiata\'s Lesson을 고릅니다.',
      faqs: [
        {
          q: '상어 지느러미를 얻었는데 카이마나가 안 보여요.',
          a: '4막 진행도에 따라 위치가 바뀝니다. Ngakanu 마을 → Ngakanu Medicine Circle → 4막 클리어 후에는 킹스마치 부두의 카루이 배 옆을 확인하세요.',
        },
        {
          q: 'Kaom\'s Lesson과 Rakiata\'s Lesson 중 무엇이 좋나요?',
          a: '대부분의 빌드는 +30% 전역 방어도/회피/에쉴을 주는 Kaom\'s Lesson이 유리합니다. 선택 후 변경할 수 없으니 빌드 방어 기제를 보고 결정하세요.',
        },
      ],
      searchKeywords: ['상어 지느러미', 'shark fin', '부족의 의학', '카이마나', 'kaimana', '와카파누 섬', 'kaoms lesson', 'rakiatas lesson', '4막'],
    },
  },
  {
    slug: 'ancient-beacons',
    actKey: 'act3',
    actLabelEn: 'Act 3 + Interludes',
    actLabelKo: '3막 + 막간 (Interludes)',
    category: 'Unlock',
    permanentBuff: true,
    video: {
      id: '2twQT_e2gUs',
      title: 'PoE 2: How to Unlock Vaal Temple in 0.5 (All Ancient Beacons Locations)',
      channel: 'TheBugWarrior',
    },
    relatedSlugs: ['vaal-ruins', 'gnawing-alcove', 'third-ascendancy'],
    en: {
      title: 'Ancient Beacons PoE 2 — Act 3 Bug & Temple Unlock',
      shortTitle: 'Ancient Beacons (12/12)',
      metaDescription:
        "Stuck on Ancient Beacons (Fate of the Vaal) in PoE 2 Act 3? Activate 6 beacons in Act 3 and 6 in Interludes (Ashen Forest) to unlock Atziri's Temple.",
      zone: 'Act 3 (Present) + Interludes (Past, e.g. Ashen Forest)',
      typeLabel: 'Quest & Endgame Unlock',
      permanentBuffText: "Yes (Unlocks Vaal Ruins / Atziri's Temple)",
      reward: "Vaal Ruins / Temple Console & Atziri's Temple path",
      tldr: "Fate of the Vaal requires activating 12 Ancient Beacons across TWO phases: 6 in Act 3 and 6 in the Interludes (such as Ashen Forest). Clearing Act 3 and still seeing it incomplete is completely normal.",
      steps: [
        'In Act 3, clear monsters around each of the 6 Ancient Beacons to gather Energised Crystals and charge/activate them.',
        'Do not panic if the Fate of the Vaal quest stays incomplete after finishing all 6 beacons in Act 3—this is intended.',
        'Progress into the Interludes (Past timeline), including zones like Ashen Forest, and activate the remaining 6 Ancient Beacons (12 total).',
        "Completing all 12 unlocks the Vaal Ruins / Temple Console and opens the path toward endgame Atziri's Temple.",
      ],
      pitfallTitle: 'Why It Looks Stuck in Act 3',
      pitfallNote:
        'Act 3 only contains half (6 of 12) of the Ancient Beacons. You must continue into the Interludes to finish the remaining 6.',
      faqs: [
        {
          q: 'I cleared all of Act 3—why is Ancient Beacons (Fate of the Vaal) still incomplete?',
          a: 'That is normal. Act 3 only has the first 6 beacons; the other 6 beacons are located in the Interludes (e.g., Ashen Forest).',
        },
        {
          q: 'What does activating all 12 Ancient Beacons unlock?',
          a: "It unlocks the Vaal Ruins / Temple Console and the endgame Atziri's Temple progression route.",
        },
      ],
      searchKeywords: ['ancient beacons', 'fate of the vaal', 'energised crystals', 'ashen forest', 'interludes', 'atziri', 'temple console', 'act 3'],
    },
    ko: {
      title: 'PoE 2 고대 봉화 (Ancient Beacons) 3막 미완료 해결 & 아지리 사원 해금',
      shortTitle: '고대 봉화 (Ancient Beacons)',
      metaDescription:
        '패스 오브 엑자일 2 3막 바알의 운명(Fate of the Vaal) 고대 봉화 퀘스트가 3막을 다 밀어도 완료되지 않는 이유. 막간(Interludes) 재의 숲 등 나머지 6개 활성화 방법.',
      zone: '3막 (현재) + 막간 Interludes (과거 / 예: 재의 숲)',
      typeLabel: '퀘스트 & 엔드게임 해금',
      permanentBuffText: '예 (신전 콘솔 / 아지리 사원 루트 해금)',
      reward: 'Vaal Ruins / Temple Console 및 엔드게임 Atziri\'s Temple 루트 개방',
      tldr: '바알의 운명(Fate of the Vaal) 퀘스트는 3막에서 6개, 막간(Interludes, 예: 재의 숲)에서 6개—총 12개의 고대 봉화를 켜야 완료됩니다. 3막을 다 돌았는데 미완료로 남아 있는 것이 정상입니다.',
      steps: [
        '3막 각 지역의 고대 봉화 주변 몬스터를 처치해 Energised Crystals를 모아 1단계 봉화 6개를 모두 활성화합니다.',
        '3막에서 6개를 다 켰는데도 퀘스트가 완료되지 않는 것은 버그가 아닌 정상 진행입니다.',
        '스토리를 진행해 막간(Interludes, 과거 시간대)의 재의 숲(Ashen Forest) 등으로 넘어가 나머지 고대 봉화 6개를 마저 활성화합니다(총 12개).',
        '12개를 모두 완료하면 Vaal Ruins / Temple Console과 엔드게임 Atziri\'s Temple 루트가 열립니다.',
      ],
      pitfallTitle: '3막에서 막힌 것처럼 보이는 이유',
      pitfallNote:
        '3막에는 전체 12개 중 절반(6개)만 배치되어 있습니다. 3막을 샅샅이 뒤져도 나머지는 없으니 바로 막간(Interludes)으로 넘어가세요.',
      faqs: [
        {
          q: '3막의 고대 봉화를 다 켰는데 퀘스트가 안 끝나요.',
          a: '정상입니다. 3막에는 6개만 있고, 나머지 6개는 이후 막간(Interludes / 예: 재의 숲) 지역에서 활성화해야 합니다.',
        },
        {
          q: '고대 봉화 12개를 다 켜면 무엇이 열리나요?',
          a: 'Vaal Ruins / 신전 콘솔(Temple Console)과 엔드게임 아지리의 사원(Atziri\'s Temple) 루트가 해금됩니다.',
        },
      ],
      searchKeywords: ['고대 봉화', 'ancient beacons', '바알의 운명', 'fate of the vaal', '재의 숲', '막간', 'interludes', '아지리', '3막'],
    },
  },
  {
    slug: 'well-of-souls',
    actKey: 'act2',
    actLabelEn: 'Act 2',
    actLabelKo: '2막 (Act 2)',
    category: 'Unlock',
    permanentBuff: true,
    video: {
      id: 'Dn3p6ZCrja0',
      title: 'Path of Exile 2: How to UNLOCK The Well of Souls (Full Guide)',
      channel: 'DOKH0',
    },
    relatedSlugs: ['forged-in-blood', 'genesis-tree', 'third-ascendancy'],
    en: {
      title: 'Well of Souls PoE 2 — Waypoint & Abyss Reveal Guide',
      shortTitle: 'Well of Souls',
      metaDescription:
        'Unlock the Well of Souls waypoint via Lightless Passage in PoE 2 Act 2 Mastodon Badlands, then use it to Reveal hidden Abyss mods on gear and Waystones.',
      zone: 'Act 2 — Mastodon Badlands → Lightless Passage',
      typeLabel: 'Waypoint & Abyss Crafting Unlock',
      permanentBuffText: 'Yes (Permanent Waypoint & Abyss Reveal Bench)',
      reward: 'Well of Souls Waypoint + Abyss 3-choice Reveal crafting',
      tldr: 'Take the southwest cave entrance to Lightless Passage in Act 2 Mastodon Badlands, reach the end, and talk to the Hooded Man to permanently unlock the Well of Souls waypoint—used to Reveal (pick 1 of 3) Abyss mods on rare items and Waystones.',
      steps: [
        'Go to Act 2 — Mastodon Badlands and head toward the southwest edge to find the Lightless Passage cave entrance.',
        'Traverse Lightless Passage to the end and interact with the Hooded Man.',
        'This permanently unlocks the Well of Souls waypoint for your character.',
        'Use the Well of Souls whenever you apply Abyss bone materials to rare gear or Waystones: place the item in the bench and click Reveal to choose 1 of 3 powerful hidden modifiers.',
      ],
      faqs: [
        {
          q: 'How do I unlock the Well of Souls in PoE 2?',
          a: 'Enter Lightless Passage from the southwest side of Mastodon Badlands in Act 2, reach the end, and speak with the Hooded Man.',
        },
        {
          q: 'What is the Well of Souls used for?',
          a: 'It is the Abyss crafting station where you Reveal (choose 1 of 3) hidden Abyss modifiers applied with Abyss bones onto rare items or Waystones.',
        },
      ],
      searchKeywords: ['well of souls', 'lightless passage', 'mastodon badlands', 'abyss', 'reveal', 'hooded man', 'waystone', 'act 2'],
    },
    ko: {
      title: 'PoE 2 영혼의 우물 (Well of Souls) 해금 위치 & 심연 제작 사용법 — 2막',
      shortTitle: '영혼의 우물 (Well of Souls)',
      metaDescription:
        '패스 오브 엑자일 2 2막 마스토돈 황무지 빛 없는 통로(Lightless Passage)를 거쳐 영혼의 우물(Well of Souls) 웨이포인트를 해금하고 심연 옵션을 해독(Reveal)하는 방법.',
      zone: '2막 — 마스토돈 황무지 → 빛 없는 통로 (Lightless Passage)',
      typeLabel: '웨이포인트 & 심연 제작 해금',
      permanentBuffText: '예 (영구 웨이포인트 & 심연 제작대)',
      reward: '영혼의 우물 웨이포인트 + 심연 3택 1 옵션 해독(Reveal)',
      tldr: '2막 마스토돈 황무지 남서쪽 동굴 입구(빛 없는 통로) 끝에서 후드 쓴 남자(Hooded Man)와 대화하면 영혼의 우물 웨이포인트가 영구 해금됩니다. 심연 뼈 재료로 붙인 숨겨진 옵션을 3택 1로 해독(Reveal)하는 제작대입니다.',
      steps: [
        '2막 마스토돈 황무지(Mastodon Badlands) 남서쪽 가장자리에서 빛 없는 통로(Lightless Passage) 동굴 입구를 찾습니다.',
        '빛 없는 통로를 끝까지 돌파한 뒤 후드 쓴 남자(Hooded Man)와 상호작용합니다.',
        '영혼의 우물(Well of Souls) 웨이포인트가 영구적으로 해금됩니다.',
        '희귀 장비나 경로석(Waystone)에 심연 뼈 재료로 숨겨진 속성을 부여한 뒤, 이곳에서 Reveal 버튼을 눌러 3가지 옵션 중 1개를 골라 확정할 수 있습니다.',
      ],
      faqs: [
        {
          q: '영혼의 우물은 어디서 해금하나요?',
          a: '2막 마스토돈 황무지 남서쪽의 빛 없는 통로(Lightless Passage) 끝까지 가서 후드 쓴 남자와 대화하면 됩니다.',
        },
        {
          q: '영혼의 우물은 어디에 쓰나요?',
          a: '심연(Abyss) 핵심 제작대로, 심연 뼈 재료로 장비나 경로석에 붙인 미확인 속성을 3개 중 1개 선택(Reveal)해 강력한 옵션을 뽑는 데 씁니다.',
        },
      ],
      searchKeywords: ['영혼의 우물', 'well of souls', '빛 없는 통로', '마스토돈 황무지', '심연', 'abyss', 'reveal', '2막'],
    },
  },
  {
    slug: 'third-ascendancy',
    actKey: 'endgame',
    actLabelEn: 'Endgame (Lv. 60+)',
    actLabelKo: '엔드게임 (Lv.60+)',
    category: 'Unlock',
    permanentBuff: true,
    video: {
      id: 'A7WHJclX-ss',
      title: '[POE 2] Guide to getting your 3rd Ascension | Floor 1-3 Guide | Trial of Sekhemas',
      channel: 'Sheepishly',
    },
    relatedSlugs: ['ascendancy-points', 'ancient-beacons', 'well-of-souls'],
    en: {
      title: 'PoE 2 Third Ascendancy — Points 5 & 6 (Sekhemas / Chaos)',
      shortTitle: '3rd Ascendancy (Points 5–6)',
      metaDescription:
        'Unlock PoE 2 3rd Ascendancy (Points 5 & 6): clear Floor 3 with a Lv.60+ Djinn Barya (Sekhemas) or 10 rounds with a Lv.75+ Inscribed Ultimatum (Chaos).',
      zone: 'Endgame / Late Campaign (Lv. 60+)',
      typeLabel: 'Ascendancy Unlock (Points 5 & 6)',
      permanentBuffText: 'Yes (+2 Ascendancy Passive Points)',
      reward: 'Ascendancy Points 5 & 6',
      tldr: 'Unlock Ascendancy Points 5–6 via either: (1) Trial of the Sekhemas using a Lv. 60+ Djinn Barya and clearing Floor 3, OR (2) Trial of Chaos using a Lv. 75+ Inscribed Ultimatum and clearing 10 rounds. Always verify the green text "Will grant Ascendancy Points" on the key before entering.',
      steps: [
        'Route A — Trial of the Sekhemas: Obtain a Djinn Barya with area level 60+ and check its green tooltip.',
        'Clear through Floor 3 of the Trial of the Sekhemas to earn your 5th and 6th Ascendancy Points.',
        'Route B — Trial of Chaos: Obtain an Inscribed Ultimatum with area level 75+ (10 trials).',
        'Complete all 10 rounds of the Trial of Chaos to claim your 5th and 6th Ascendancy Points.',
      ],
      pitfallTitle: 'Check the Green Tooltip Before Entering!',
      pitfallNote:
        'Hover over your Djinn Barya or Inscribed Ultimatum before starting the run—make sure the bottom green line explicitly says "Will grant Ascendancy Points". Lower-level keys will NOT award points.',
      faqs: [
        {
          q: 'What level Djinn Barya do I need for the 3rd Ascendancy in PoE 2?',
          a: 'You need a Lv. 60+ Djinn Barya (3 floors) and must clear Floor 3 of the Trial of the Sekhemas.',
        },
        {
          q: 'What level Inscribed Ultimatum gives the 3rd Ascendancy?',
          a: 'You need a Lv. 75+ Inscribed Ultimatum with 10 rounds in the Trial of Chaos.',
        },
      ],
      searchKeywords: ['third ascendancy', '3rd ascendancy', 'ascendancy points', 'djinn barya', 'trial of the sekhemas', 'inscribed ultimatum', 'trial of chaos'],
    },
    ko: {
      title: 'PoE 2 3차 전직 (5~6포인트) 여는 법 — 시련의 사원 vs 혼돈의 시련',
      shortTitle: '3차 전직 (전직 포인트 5~6)',
      metaDescription:
        '패스 오브 엑자일 2 3차 전직(5~6번째 전직 포인트) 해금 조건 완벽 정리. Lv.60+ 진 바랴(시련의 사원 3층) 또는 Lv.75+ 기록된 울티메텀(혼돈의 시련 10라운드) 주의사항.',
      zone: '캠페인 후반 / 엔드게임 (Lv.60+)',
      typeLabel: '전직 포인트 해금 (5~6pt)',
      permanentBuffText: '예 (영구 전직 포인트 +2)',
      reward: '전직 패시브 포인트 5~6번째 해금',
      tldr: '3차 전직(5~6포인트)은 ① 시련의 사원(Lv.60+ 진 바랴로 3층 클리어) 또는 ② 혼돈의 시련(Lv.75+ 기록된 울티메텀으로 10라운드 완주) 두 가지 루트 중 하나로 해금합니다. 입장 전 반드시 입장권 하단 초록색 문구를 확인하세요.',
      steps: [
        '루트 ① 시련의 사원 (Trial of the Sekhemas): 지역 레벨 60 이상의 진 바랴(Djinn Barya)를 준비합니다.',
        '시련의 사원 3층(Floor 3)까지 모두 클리어하면 5~6번째 전직 포인트를 획득합니다.',
        '루트 ② 혼돈의 시련 (Trial of Chaos): 지역 레벨 75 이상의 기록된 울티메텀(Inscribed Ultimatum, 10라운드)을 준비합니다.',
        '혼돈의 시련 10라운드를 모두 완주하면 동일하게 3차 전직 포인트를 획득합니다.',
      ],
      pitfallTitle: '입장 전 초록색 문구 필수 확인!',
      pitfallNote:
        '진 바랴 또는 울티메텀에 마우스를 올렸을 때 하단 초록 글씨로 "전직 포인트를 부여합니다 (Will grant Ascendancy Points)"가 적혀 있어야만 포인트가 지급됩니다. 레벨이 낮은 입장권은 포인트를 주지 않습니다.',
      faqs: [
        {
          q: '3차 전직은 진 바랴 몇 레벨부터 가능한가요?',
          a: '시련의 사원 루트는 Lv.60 이상의 진 바랴(Djinn Barya)로 3층을 클리어해야 합니다.',
        },
        {
          q: '혼돈의 시련으로 3차 전직을 하려면 조건이 뭔가요?',
          a: 'Lv.75 이상의 기록된 울티메텀(Inscribed Ultimatum)을 사용해 10라운드를 완료해야 합니다.',
        },
      ],
      searchKeywords: ['3차 전직', '전직 포인트', '진 바랴', 'djinn barya', '시련의 사원', '혼돈의 시련', '울티메텀', 'third ascendancy'],
    },
  },
  {
    slug: 'bubbling-respite',
    actKey: 'act3',
    actLabelEn: 'Act 3',
    actLabelKo: '3막 (Act 3)',
    category: 'Side Objective',
    permanentBuff: false,
    skipSafe: true,
    relatedSlugs: ['gnawing-alcove', 'peculiar-fortunes', 'forged-in-blood'],
    en: {
      title: 'Bubbling Respite PoE 2 — Location, Mushrooms & Reward',
      shortTitle: 'Bubbling Respite',
      metaDescription:
        'How to complete Bubbling Respite in PoE 2 Act 3 Apex of Filth. Find the Red, Green, and Blue Mushrooms for the Cauldron Keeper to earn 2 Magic Flasks.',
      zone: 'Act 3 — Apex of Filth',
      typeLabel: 'Hidden Side Objective (Flasks)',
      permanentBuffText: 'No (2 Upgraded Magic Flasks)',
      reward: '2 Upgraded Magic Flasks',
      tldr: 'In Act 3 Apex of Filth, collect the Red, Green, and Blue Mushrooms dropped in the zone and interact with the Cauldron Keeper’s bubbling cauldron to brew 2 upgraded Magic Flasks. No permanent passive points, so safe to skip in speedruns.',
      steps: [
        'Enter Act 3 — Apex of Filth and clear monsters while exploring the zone.',
        'Pick up all three quest mushrooms: Red Mushroom, Green Mushroom, and Blue Mushroom.',
        'Locate the Cauldron Keeper NPC standing beside the bubbling cauldron in the same map.',
        'Interact with the cauldron while carrying all three mushrooms to receive 2 upgraded Magic Flasks.',
      ],
      pitfallTitle: 'Do Not Die Before Turning In',
      pitfallNote:
        'If you die or reset the instance before turning the mushrooms in at the cauldron, you may need to collect them again. It only grants flasks (no permanent stats), so feel free to skip if your flasks are already set.',
      faqs: [
        {
          q: 'Where is Bubbling Respite in PoE 2?',
          a: 'Bubbling Respite is located in the Apex of Filth in Act 3, right beside the Cauldron Keeper NPC.',
        },
        {
          q: 'What is the reward for the Red, Green, and Blue Mushrooms?',
          a: 'Turning all three mushrooms into the Cauldron Keeper’s bubbling cauldron rewards 2 upgraded Magic Flasks. It does not grant permanent character buffs or passive points.',
        },
      ],
      searchKeywords: ['bubbling respite', 'red blue green mushroom', 'cauldron keeper', 'apex of filth', 'act 3', 'magic flask', 'reward'],
    },
    ko: {
      title: 'PoE 2 Bubbling Respite 공략 — 빨강/초록/파랑 버섯 위치 및 보상',
      shortTitle: 'Bubbling Respite (버섯 솥)',
      metaDescription:
        '패스 오브 엑자일 2 3막 오물의 정점(Apex of Filth) Bubbling Respite 공략. 빨간/초록/파란 버섯을 솥 지기에게 전달하고 마법 플라스크 2개를 얻는 법.',
      zone: '3막 — 오물의 정점 (Apex of Filth)',
      typeLabel: '숨겨진 보조 목표 (플라스크)',
      permanentBuffText: '아니오 (강화 마법 플라스크 2개)',
      reward: '강화 마법 플라스크 2개',
      tldr: '3막 오물의 정점에서 빨강·초록·파랑 버섯 3종을 모두 주운 뒤 같은 맵의 솥 지기(Cauldron Keeper) 옆 끓는 솥과 상호작용하면 마법 플라스크 2개를 받습니다. 영구 스탯 보상은 없어 스킵해도 무방합니다.',
      steps: [
        '3막 오물의 정점(Apex of Filth)에 입장해 맵을 탐색하며 몬스터를 처치합니다.',
        '퀘스트 아이템인 빨간 버섯, 초록 버섯, 파란 버섯 3개를 모두 획득합니다.',
        '같은 구역에 있는 솥 지기(Cauldron Keeper)와 끓는 솥을 찾습니다.',
        '버섯 3개를 소지한 상태로 솥과 상호작용해 강화 마법 플라스크 2개를 수령합니다.',
      ],
      pitfallTitle: '반납 전 사망 주의',
      pitfallNote:
        '버섯을 넣기 전에 사망하거나 인스턴스를 초기화하면 다시 주워야 할 수 있습니다. 영구 버프는 없으므로 플라스크가 충분하다면 건너뛰어도 됩니다.',
      faqs: [
        {
          q: 'Bubbling Respite 보상은 영구 스탯인가요?',
          a: '아닙니다. 강화 마법 플라스크 2개만 지급되며 패시브 포인트나 영구 스탯 보상은 없습니다.',
        },
        {
          q: '빨강, 초록, 파랑 버섯은 어디에 쓰나요?',
          a: '오물의 정점에 있는 솥 지기(Cauldron Keeper)의 끓는 솥에 모두 넣으면 보상을 받을 수 있습니다.',
        },
      ],
      searchKeywords: ['bubbling respite', '오물의 정점', '빨강 초록 파랑 버섯', 'cauldron keeper', '3막', '플라스크'],
    },
  },
  {
    slug: 'peculiar-fortunes',
    actKey: 'act3',
    actLabelEn: 'Act 3',
    actLabelKo: '3막 (Act 3)',
    category: 'Side Objective',
    permanentBuff: false,
    skipSafe: true,
    relatedSlugs: ['sacrificial-heart', 'golden-emblem', 'bubbling-respite'],
    en: {
      title: 'Peculiar Fortunes & Treasures PoE 2 — Idol Locations & Gold',
      shortTitle: 'Peculiar Fortunes (Idols)',
      metaDescription:
        'What to do with Golden, Glorious, Grand, Exquisite, Elegant & Exceptional Idols in PoE 2 Act 3 (Utzaal & Aggorat). Sell them to Oswald for Gold.',
      zone: 'Act 3 — Utzaal & Aggorat',
      typeLabel: 'Optional Treasure Items (Gold)',
      permanentBuffText: 'No (Vendor for Gold)',
      reward: 'Gold (500–1,000 per idol via Oswald)',
      tldr: 'The Act 3 quest-labeled Idols found in Utzaal (Golden, Glorious, Grand) and Aggorat (Exquisite, Elegant, Exceptional) are optional treasures. Sell them directly to Oswald in the Ziggurat Encampment for Gold—there is no permanent passive reward.',
      steps: [
        'Explore Act 3 — Utzaal to pick up the Golden Idol, Glorious Idol, and Grand Idol.',
        'Explore Act 3 — Aggorat to pick up the Exquisite Idol, Elegant Idol, and Exceptional Idol.',
        'Return to town (Ziggurat Encampment) and speak with Oswald, the treasure hunter vendor.',
        'Sell the idols to Oswald for Gold (roughly 500–1,000 Gold each) to free up inventory space.',
      ],
      pitfallTitle: 'Not Required for Campaign Progression',
      pitfallNote:
        'Even though they carry a quest-item label, these idols grant zero passive points or permanent buffs. Only grab them if you want quick Gold for vendor gear or respecs.',
      faqs: [
        {
          q: 'Where do I turn in the Golden, Glorious, and Grand Idols in PoE 2?',
          a: 'Sell them directly to Oswald in the Ziggurat Encampment (Act 3 town) to receive Gold.',
        },
        {
          q: 'Do Peculiar Treasures idols give permanent stats?',
          a: 'No. They are optional vendor treasures that only convert into Gold (around 500–1,000 Gold per piece).',
        },
      ],
      searchKeywords: ['peculiar fortunes', 'peculiar treasures', 'golden idol', 'glorious idol', 'grand idol', 'exquisite idol', 'oswald', 'utzaal', 'aggorat', 'act 3'],
    },
    ko: {
      title: 'PoE 2 Peculiar Fortunes 공략 — 3막 우상(Idol) 판매처 및 보상',
      shortTitle: 'Peculiar Fortunes (우상)',
      metaDescription:
        '패스 오브 엑자일 2 3막 웃잘(Utzaal)과 아고랏(Aggorat)에서 얻는 황금/영광/거대 우상 등 퀘스트 아이템 용도. 지구라트 야영지 오스왈드에게 팔아 골드로 교환하세요.',
      zone: '3막 — 웃잘(Utzaal) & 아고랏(Aggorat)',
      typeLabel: '선택형 보물 아이템 (골드)',
      permanentBuffText: '아니오 (상점 골드 판매)',
      reward: '골드 (개당 약 500~1,000 골드)',
      tldr: '3막 웃잘(Utzaal)과 아고랏(Aggorat)에서 줍는 퀘스트 표시 우상(Golden/Glorious/Grand/Exquisite/Elegant/Exceptional Idol)은 지구라트 야영지(Ziggurat Encampment)의 오스왈드(Oswald)에게 판매해 골드로 바꾸는 선택형 보물입니다.',
      steps: [
        '3막 웃잘(Utzaal)을 탐색하며 Golden Idol, Glorious Idol, Grand Idol을 획득합니다.',
        '3막 아고랏(Aggorat)에서 Exquisite Idol, Elegant Idol, Exceptional Idol을 획득합니다.',
        '마을인 지구라트 야영지(Ziggurat Encampment)로 돌아가 오스왈드(Oswald)를 찾습니다.',
        '우상들을 오스왈드에게 판매해 골드를 받고 인벤토리 공간을 비웁니다.',
      ],
      pitfallTitle: '영구 보상 없음 — 스킵 가능',
      pitfallNote:
        '인벤토리에는 퀘스트 아이템으로 표시되지만 패시브 포인트나 영구 스탯은 주지 않습니다. 스킬 초기화나 상점 구매용 골드가 필요할 때만 챙기세요.',
      faqs: [
        {
          q: '웃잘·아고랏에서 얻은 우상은 어디에 쓰나요?',
          a: '3막 마을 지구라트 야영지의 보물 사냥꾼 오스왈드(Oswald)에게 판매해 골드로 교환하면 됩니다.',
        },
        {
          q: 'Peculiar Treasures 우상을 다 모으면 숨겨진 보상이 있나요?',
          a: '아니오, 별도의 영구 스탯이나 패시브 포인트 보상은 없으며 골드 수급용 아이템입니다.',
        },
      ],
      searchKeywords: ['peculiar fortunes', 'peculiar treasures', '우상', 'golden idol', 'oswald', '웃잘', '아고랏', '3막'],
    },
  },
  {
    slug: 'spirit-quests',
    actKey: 'act5',
    actLabelEn: 'Act 1 / 3 / 5',
    actLabelKo: '1막 / 3막 / 5막',
    category: 'Unlock',
    permanentBuff: true,
    relatedSlugs: ['sacrificial-heart', 'shark-fin', 'pragmatism'],
    en: {
      title: 'PoE 2 1.0 All Permanent Spirit Quests (+100 Spirit Guide)',
      shortTitle: 'All Spirit Quests (+100)',
      metaDescription:
        'Complete Path of Exile 2 (1.0) permanent Spirit checklist: Act 1 Freythorn (+30), Act 3 Azak Bog (+30), and Act 5 Blighted Crypt Gemcrust Skull (+40) for 100 total Spirit.',
      zone: 'Act 1 Freythorn • Act 3 Azak Bog • Act 5 Blighted Crypt',
      typeLabel: 'Permanent Character Buff (Spirit)',
      permanentBuffText: 'Yes (+100 Total Permanent Spirit)',
      reward: '+100 Permanent Spirit (30 + 30 + 40)',
      tldr: 'In PoE 2 1.0, you earn 100 base permanent Spirit from three campaign bosses: King in the Mists (Act 1 Freythorn, +30), Ignagduk the Bog Witch (Act 3 Azak Bog, +30), and Heart of the Blight (Act 5 Blighted Crypt, +40 Gemcrust Skull). Right-click each dropped skull/relic in your inventory to claim the Spirit.',
      steps: [
        'Act 1 — Freythorn (+30 Spirit): Enter via Hunting Grounds, complete the Ritual Altars (Ominous Altars), defeat The King in the Mists, and right-click the dropped skull/item in your inventory.',
        'Act 3 — The Azak Bog (+30 Spirit): Locate and defeat Ignagduk, the Bog Witch, then right-click the dropped relic/skull in your inventory to absorb +30 Spirit.',
        'Act 5 — Blighted Crypt (+40 Spirit): Enter the Lv. 58 Blighted Crypt side area, destroy the Heart of the Blight (The Blighted quest), and consume the Gemcrust Skull from your inventory for the final +40 Spirit.',
        'Verify your total base Spirit reads 100 on your character sheet before scaling further with Sceptres, Solar Amulets, or Soul Cores.',
      ],
      pitfallTitle: 'Must Right-Click the Skull Items',
      pitfallNote:
        'Permanent Spirit is NOT granted automatically on boss kill. You must manually right-click each dropped skull/relic item in your inventory to absorb the bonus.',
      faqs: [
        {
          q: 'How much permanent Spirit do you get from the PoE 2 1.0 campaign?',
          a: '100 total permanent Spirit: +30 in Act 1 (Freythorn), +30 in Act 3 (The Azak Bog), and +40 in Act 5 (Blighted Crypt, Gemcrust Skull).',
        },
        {
          q: 'Where do I get the Gemcrust Skull in PoE 2?',
          a: 'Defeat the Heart of the Blight in the Act 5 Blighted Crypt (Lv. 58) side area and right-click the Gemcrust Skull to gain +40 permanent Spirit.',
        },
        {
          q: 'Why did my Spirit not increase after killing King in the Mists or Ignagduk?',
          a: 'Check your inventory for the dropped skull/quest item and right-click it to manually consume the permanent Spirit bonus.',
        },
      ],
      searchKeywords: ['poe2 1.0 spirit quests', 'spirit quest', 'permanent spirit', 'gemcrust skull', 'gembloom skull', 'freythorn', 'azak bog', 'blighted crypt', 'king in the mists', 'ignagduk'],
    },
    ko: {
      title: 'PoE 2 1.0 영구 정신력(Spirit) 퀘스트 총정리 (+100 정신력)',
      shortTitle: '영구 정신력 퀘스트 (+100)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 캠페인에서 영구 정신력 100을 모두 얻는 3곳 정리: 1막 프레이쏜(+30), 3막 아작 늪지대(+30), 5막 역병 걸린 지하실 Gemcrust Skull(+40).',
      zone: '1막 프레이쏜 · 3막 아작 늪지대 · 5막 역병 걸린 지하실',
      typeLabel: '영구 캐릭터 스탯 (정신력)',
      permanentBuffText: '예 (총 +100 영구 정신력)',
      reward: '영구 정신력 +100 (30 + 30 + 40)',
      tldr: 'PoE 2 1.0에서는 1막 프레이쏜(안개 속의 왕, +30), 3막 아작 늪지대(이그낙둑, +30), 5막 역병 걸린 지하실(Heart of the Blight / Gemcrust Skull, +40) 보스를 잡고 드롭된 아이템을 우클릭해야 총 100의 영구 정신력을 얻습니다.',
      steps: [
        '1막 프레이쏜(Freythorn, +30): 사냥터에서 진입해 의식 제단(Ominous Altars)을 완료하고 안개 속의 왕(The King in the Mists)을 처치한 뒤 드롭 아이템을 우클릭합니다.',
        '3막 아작 늪지대(The Azak Bog, +30): 구역을 탐색해 늪의 마녀 이그낙둑(Ignagduk)을 처치하고 드롭된 유물/해골을 우클릭해 정신력을 흡수합니다.',
        '5막 역병 걸린 지하실(Blighted Crypt, Lv.58, +40): Heart of the Blight를 파괴해 Gemcrust Skull을 획득한 뒤 인벤토리에서 우클릭합니다.',
        '세 곳을 모두 완료했다면 캐릭터 창에서 기본 정신력이 100인지 확인합니다.',
      ],
      pitfallTitle: '드롭 아이템을 직접 우클릭해야 적용',
      pitfallNote:
        '보스를 처치하는 것만으로 정신력이 자동 증가하지 않습니다. 반드시 인벤토리에 들어온 해골/유물 아이템을 우클릭해 사용해야 영구 보너스가 적용됩니다.',
      faqs: [
        {
          q: 'PoE 2 1.0 캠페인에서 얻을 수 있는 영구 정신력은 총 얼마인가요?',
          a: '총 100입니다. 1막(+30), 3막(+30), 5막(+40)에서 각각 획득할 수 있습니다.',
        },
        {
          q: 'Gemcrust Skull은 어디서 얻나요?',
          a: '5막 역병 걸린 지하실(Blighted Crypt)에서 Heart of the Blight를 처치하면 드롭되며, 우클릭 시 영구 정신력 +40을 줍니다.',
        },
      ],
      searchKeywords: ['정신력 퀘스트', '영구 정신력', 'spirit quest', '프레이쏜', '아작 늪지대', 'blighted crypt', 'gemcrust skull', '안개 속의 왕', '이그낙둑'],
    },
  },
  {
    slug: 'statue-puzzle',
    actKey: 'act5',
    actLabelEn: 'Act 5',
    actLabelKo: '5막 (Act 5)',
    category: 'Side Objective',
    permanentBuff: false,
    relatedSlugs: ['dark-descent', 'hidden-room', 'ornate-display'],
    en: {
      title: 'PoE 2 Statue Puzzle Solution — Eternal Pantheon Ring of Statues',
      shortTitle: 'Statue Puzzle (Pantheon)',
      metaDescription:
        'How to solve the Act 5 Eternal Pantheon Ring of Statues puzzle in Path of Exile 2 1.0. Raise all 8 amber staffs using the 1-3-4-6-7 clockwise sequence for Unique jewelry.',
      zone: 'Act 5 — Eternal Pantheon (Central Pavilion)',
      typeLabel: 'Optional Puzzle (Unique Reward)',
      permanentBuffText: 'No (One-time Unique Jewelry)',
      reward: 'Unique Jewelry (Belt / Ring) from central sarcophagus',
      tldr: 'In Act 5 Eternal Pantheon, click statues in the 8-statue ring so all 8 raise glowing amber staffs. Each click flips the statue plus its left and right neighbors. If 3 down statues are in a row, click the middle one; otherwise pick any down statue as #1 and click 1, 3, 4, 6, 7 clockwise to solve.',
      steps: [
        'Find the circular pavilion near the center of Act 5 — Eternal Pantheon (roughly northwest of the waypoint).',
        'Goal: Make all 8 statues raise their staffs upward with an amber glow. Clicking one flips itself plus both immediate neighbors (#8 and #1 wrap around).',
        'Shortcut: If you see 3 lowered statues in a row, click the middle one once to raise all three.',
        'Universal rule: Designate any remaining lowered statue as #1 and click clockwise in the sequence 1, 3, 4, 6, 7 (skip 2, 5, and 8) to flip only #1 without breaking the rest.',
        'Once all 8 staffs glow upward, open the unlocked central sarcophagus/chest to claim your Unique jewelry reward.',
      ],
      pitfallTitle: 'One-Time Campaign Reward',
      pitfallNote:
        'The Ring of Statues chest only grants Unique jewelry once per campaign character. Resetting the zone will not yield extra Uniques.',
      faqs: [
        {
          q: 'What is the easiest solution to the PoE 2 Pantheon statue puzzle?',
          a: 'Each click toggles 3 adjacent statues. Pick any single lowered statue as #1 and click clockwise in order: 1, 3, 4, 6, 7 to flip that single statue cleanly. Repeat if needed.',
        },
        {
          q: 'What is the reward for the Eternal Pantheon statue puzzle?',
          a: 'The sealed central sarcophagus unlocks and drops Unique jewelry (such as a Unique ring or belt). It gives no permanent passive points.',
        },
      ],
      searchKeywords: ['poe2 statue puzzle', 'poe 2 puzzle', 'pantheon puzzle', 'eternal pantheon', 'ring of statues', 'virtuous statues', 'act 5'],
    },
    ko: {
      title: 'PoE 2 석상 퍼즐(Statue Puzzle) 정답 — 5막 영원의 판테온',
      shortTitle: '석상 퍼즐 (영원의 판테온)',
      metaDescription:
        '패스 오브 엑자일 2 5막 영원의 판테온(Eternal Pantheon) 원형 석상 퍼즐 해법. 시계 방향 1-3-4-6-7 공식으로 8개 석상을 모두 올려 고유 장신구 보상을 받으세요.',
      zone: '5막 — 영원의 판테온 (Eternal Pantheon, 중앙 정자)',
      typeLabel: '선택형 퍼즐 (고유 장신구 보상)',
      permanentBuffText: '아니오 (1회성 고유 보상)',
      reward: '중앙 석관에서 고유 장신구(반지/허리띠) 드롭',
      tldr: '5막 영원의 판테온 중앙 원형 구역의 8개 석상 지팡이를 모두 위로(호박색 빛) 올리면 됩니다. 하나를 누르면 양옆 석상도 함께 반전됩니다. 내려간 석상이 3개 연속이면 가운데를 클릭하고, 남은 내려간 석상을 1번으로 잡아 시계 방향으로 1, 3, 4, 6, 7번을 순서대로 클릭하면 깔끔하게 풀립니다.',
      steps: [
        '5막 영원의 판테온(Eternal Pantheon) 웨이포인트에서 북서쪽 중앙 원형 정자를 찾습니다.',
        '목표는 8개 석상의 지팡이를 모두 위로 올려 호박색 빛이 나게 하는 것입니다. 석상을 클릭하면 자신과 양옆 2개가 동시에 바뀝니다 (8번과 1번도 서로 인접).',
        '빠른 풀이: 내려간 석상이 3개 연속으로 붙어 있다면 가운데 석상만 한 번 클릭해 3개를 동시에 올립니다.',
        '만능 공식: 남은 내려간 석상 하나를 1번으로 정하고 시계 방향으로 1, 3, 4, 6, 7번을 클릭합니다 (2, 5, 8번 건너뛰기). 다른 석상을 망가뜨리지 않고 1번만 반전됩니다.',
        '8개 모두 올라가면 중앙 석관이 열리며 고유 장신구 보상을 획득할 수 있습니다.',
      ],
      pitfallTitle: '캐릭터당 1회성 보상',
      pitfallNote:
        '석상 퍼즐 보상은 캐릭터당 1회만 제공됩니다. 구역을 초기화해도 추가 고유 장신구는 나오지 않습니다.',
      faqs: [
        {
          q: '영원의 판테온 석상 퍼즐을 한 번에 푸는 공식이 있나요?',
          a: '내려간 석상 하나를 1번으로 잡고 시계 방향으로 1, 3, 4, 6, 7번만 클릭하면 나머지 상태는 그대로 둔 채 해당 석상만 바뀝니다.',
        },
        {
          q: '석상 퍼즐을 풀면 영구 스탯이나 스킬 포인트를 주나요?',
          a: '아니오. 중앙 석관이 열리며 고유 장신구(반지/허리띠 등)를 드롭하는 1회성 보상입니다.',
        },
      ],
      searchKeywords: ['석상 퍼즐', 'statue puzzle', '판테온 퍼즐', '영원의 판테온', 'eternal pantheon', '5막'],
    },
  },
  {
    slug: 'golden-emblem',
    actKey: 'act3',
    actLabelEn: 'Act 3',
    actLabelKo: '3막 (Act 3)',
    category: 'Side Objective',
    permanentBuff: false,
    skipSafe: true,
    relatedSlugs: ['peculiar-fortunes', 'ancient-beacons', 'gnawing-alcove'],
    en: {
      title: 'Golden Emblem PoE 2 — Where to Use & Sell (Act 3)',
      shortTitle: 'Golden Emblem (Gold)',
      metaDescription:
        "What to do with the Golden Emblem quest item in Path of Exile 2 Act 3 Jiquani's Sanctum. Sell it to Oswald in Ziggurat Encampment for ~6,000 Gold—no permanent buff.",
      zone: "Act 3 — Jiquani's Sanctum (Oathwatch, Royal Colossus)",
      typeLabel: 'Optional Quest Treasure (Gold)',
      permanentBuffText: 'No (Vendor for Gold)',
      reward: '~6,000 Gold (sell to Oswald)',
      tldr: "The Golden Emblem drops from the optional boss Oathwatch, Royal Colossus in Act 3 Jiquani's Sanctum (near the Medium Soul Core Corruption Altar). Despite being labeled a quest item, it grants NO permanent stats—simply sell it to Oswald in the Ziggurat Encampment for roughly 6,000 Gold.",
      steps: [
        "In Act 3 — Jiquani's Sanctum, power the Corruption Altar using a Medium Soul Core.",
        'Defeat the optional boss Oathwatch, Royal Colossus to loot the Golden Emblem quest item.',
        'Return to the Act 3 town (Ziggurat Encampment) and open Oswald’s vendor/trade window.',
        'Sell the Golden Emblem directly to Oswald to receive around 6,000 Gold for gambling or respecs.',
      ],
      pitfallTitle: 'Not for Story Progression',
      pitfallNote:
        'Just like the Act 3 Idols from Peculiar Fortunes, the Golden Emblem does NOT unlock passives, Spirit, or any secret door—safe to skip on speedruns or cash in for Gold.',
      faqs: [
        {
          q: 'Where do I turn in the Golden Emblem in PoE 2?',
          a: 'Sell it directly to Oswald in the Ziggurat Encampment (Act 3 town) for around 6,000 Gold.',
        },
        {
          q: 'Does Golden Emblem give a permanent buff or passive point?',
          a: 'No. It only converts into Gold when sold to Oswald.',
        },
      ],
      searchKeywords: ['golden emblem poe2', 'poe2 golden emblem', 'jiquani sanctum', 'oathwatch royal colossus', 'oswald', 'act 3'],
    },
    ko: {
      title: 'PoE 2 황금 문장 (Golden Emblem) 사용처 & 판매처 — 3막',
      shortTitle: '황금 문장 (Golden Emblem)',
      metaDescription:
        '패스 오브 엑자일 2 3막 지콰니의 성소(Jiquani\'s Sanctum)에서 얻는 황금 문장(Golden Emblem) 용도. 영구 보상은 없으며 오스왈드에게 판매해 약 6,000 골드를 받으세요.',
      zone: '3막 — 지콰니의 성소 (Jiquani\'s Sanctum)',
      typeLabel: '선택형 퀘스트 보물 (골드)',
      permanentBuffText: '아니오 (상점 골드 판매)',
      reward: '약 6,000 골드 (오스왈드 판매)',
      tldr: '황금 문장(Golden Emblem)은 3막 지콰니의 성소에서 중형 영혼 코어로 타락 제단을 가동해 선택 보스 Oathwatch, Royal Colossus를 처치하면 떨어집니다. 퀘스트 아이템 표시가 있지만 영구 보상은 없으며, 지구라트 야영지의 오스왈드에게 팔아 약 6,000 골드로 바꾸면 됩니다.',
      steps: [
        '3막 지콰니의 성소(Jiquani\'s Sanctum)에서 중형 영혼 코어로 타락의 제단(Corruption Altar)을 활성화합니다.',
        '등장하는 선택형 보스 Oathwatch, Royal Colossus를 처치해 황금 문장(Golden Emblem)을 줍습니다.',
        '지구라트 야영지(Ziggurat Encampment)로 돌아가 오스왈드(Oswald)에게 말을 겁니다.',
        '상점 판매 창으로 황금 문장을 넘기면 약 6,000 골드를 획득할 수 있습니다.',
      ],
      pitfallTitle: '영구 보상 없음 — 스킵 가능',
      pitfallNote:
        'Peculiar Fortunes의 우상들과 마찬가지로 패시브 포인트나 영구 스탯을 주지 않습니다. 골드가 필요할 때만 챙겨서 오스왈드에게 파세요.',
      faqs: [
        {
          q: '황금 문장(Golden Emblem)은 어디에 반납하나요?',
          a: '3막 마을 지구라트 야영지의 오스왈드(Oswald)에게 상점 판매하면 약 6,000 골드로 바뀝니다.',
        },
        {
          q: '황금 문장을 쓰면 영구 스탯이나 비밀 문이 열리나요?',
          a: '아니오, 단순 골드 교환용 보물 아이템입니다.',
        },
      ],
      searchKeywords: ['황금 문장', 'golden emblem', '지콰니의 성소', '오스왈드', 'oswald', '3막'],
    },
  },
  {
    slug: 'hidden-room',
    actKey: 'act5',
    actLabelEn: 'Act 5',
    actLabelKo: '5막 (Act 5)',
    category: 'Hidden Quest',
    permanentBuff: false,
    relatedSlugs: ['ornate-display', 'dark-descent', 'statue-puzzle'],
    en: {
      title: 'Hidden Room PoE 2 — Estate of the High Templar Golden Bust',
      shortTitle: 'Hidden Room (Estate Bust)',
      metaDescription:
        'How to open the Hidden Room in Path of Exile 2 Act 5 Estate of the High Templar. Click the Golden Bust in Dominus’ Bedchamber to slide open the secret wall by the stairs.',
      zone: 'Act 5 — Estate of the High Templar (Upper Floor)',
      typeLabel: 'Hidden Secret Room / Puzzle',
      permanentBuffText: 'No (Bonus Loot & Lore)',
      reward: 'Bonus loot chests & secret Map Device lore room',
      tldr: 'In Act 5 Estate of the High Templar, go upstairs to Dominus’ Bedchamber (large canopy bed and Golden Wardrobe) and click the Golden Bust on the nearby table. You will see "Something slides open elsewhere in the house"—return to the top of the main staircase to enter the opened Hidden Room.',
      steps: [
        'Clear the ground floor of Act 5 — Estate of the High Templar and climb the main staircase to the upper floor.',
        'Locate Dominus’ Bedchamber on the second floor, identified by the large canopy bed and a Golden Wardrobe.',
        'Click the Golden Bust resting on the table/desk right next to the Golden Wardrobe.',
        'Confirm the prompt "Something slides open elsewhere in the house", then walk back out to the hallway near the top of the central staircase.',
        'Step through the newly opened secret doorway to loot the bonus chests and inspect the hidden Map Device.',
      ],
      pitfallTitle: 'Stuck on Exhibit of Wealth Too?',
      pitfallNote:
        'Completing the Bust interaction on the Estate upper floor also helps players who hit the Ornate Display / Exhibit of Wealth click-hitbox bug in the same zone.',
      faqs: [
        {
          q: 'How do I open the hidden room in the Estate of the High Templar in PoE 2?',
          a: 'Go upstairs to Dominus’ Bedchamber, click the Golden Bust next to the Golden Wardrobe, then return to the top of the main staircase where the hidden wall has slid open.',
        },
        {
          q: 'Does the Act 5 Hidden Room grant permanent passive points?',
          a: 'No. It contains bonus loot chests and a secret Map Device lore area—no permanent stats or passive points.',
        },
      ],
      searchKeywords: ['hidden room poe2', 'poe 2 hidden room', 'estate of the high templar', 'golden bust', 'dominus bedchamber', 'secret room', 'act 5'],
    },
    ko: {
      title: 'PoE 2 숨겨진 방(Hidden Room) 여는 법 — 5막 고위 대제사장의 저택',
      shortTitle: '숨겨진 방 (황금 흉상)',
      metaDescription:
        '패스 오브 엑자일 2 5막 고위 대제사장의 저택(Estate of the High Templar) 숨겨진 방 여는 방법. 2층 도미누스 침실 황금 흉상(Golden Bust)을 클릭해 계단 옆 비밀 문을 여세요.',
      zone: '5막 — 고위 대제사장의 저택 (Estate of the High Templar 2층)',
      typeLabel: '숨겨진 비밀 방 / 기믹',
      permanentBuffText: '아니오 (보너스 상자 & 로어)',
      reward: '추가 전리품 상자 및 숨겨진 지도 장치(Map Device) 공간',
      tldr: '5막 고위 대제사장의 저택 2층 도미누스 침실(큰 침대와 황금 옷장)에서 책상 위 황금 흉상(Golden Bust)을 클릭하면 "저택 어딘가에서 문이 미끄러져 열렸다"는 메시지가 뜹니다. 중앙 큰 계단 위 복도로 돌아가면 숨겨진 방 입구가 열려 있습니다.',
      steps: [
        '5막 고위 대제사장의 저택(Estate of the High Templar) 1층을 정리하고 중앙 계단을 통해 2층으로 올라갑니다.',
        '2층에서 큰 침대와 황금 옷장(Golden Wardrobe)이 놓인 도미누스의 침실을 찾습니다.',
        '황금 옷장 바로 옆 책상/탁자 위에 있는 황금 흉상(Golden Bust)을 클릭합니다.',
        '"Something slides open elsewhere in the house" 메시지가 뜨면 침실을 나와 중앙 큰 계단 꼭대기 복도로 돌아갑니다.',
        '계단 근처에 새로 열린 비밀 통로로 들어가 보너스 전리품 상자와 숨겨진 지도 장치를 확인합니다.',
      ],
      pitfallTitle: '같은 구역 Ornate Display 팁',
      pitfallNote:
        '고위 대제사장의 저택에서 부의 전시관(Ornate Display)이 클릭되지 않는 버그가 발생했을 때도 2층 흉상 상호작용을 먼저 진행한 뒤 다시 시도하면 해결되는 경우가 많습니다.',
      faqs: [
        {
          q: '5막 저택 숨겨진 방(Hidden Room) 스위치는 어디에 있나요?',
          a: '2층 도미누스 침실의 황금 옷장 옆 책상에 놓인 황금 흉상(Golden Bust)을 클릭하면 중앙 계단 꼭대기 근처의 비밀 벽이 열립니다.',
        },
        {
          q: '숨겨진 방에서 영구 스탯이나 패시브 포인트를 주나요?',
          a: '아니오. 추가 전리품 상자와 숨겨진 로어(지도 장치)가 있는 선택형 비밀 구역입니다.',
        },
      ],
      searchKeywords: ['hidden room', '숨겨진 방', '고위 대제사장의 저택', '황금 흉상', 'golden bust', '도미누스 침실', '5막'],
    },
  },
  {
    slug: 'dark-descent',
    actKey: 'act5',
    actLabelEn: 'Act 5',
    actLabelKo: '5막 (Act 5)',
    category: 'Hidden Quest',
    permanentBuff: false,
    relatedSlugs: ['statue-puzzle', 'hidden-room', 'ornate-reserves'],
    en: {
      title: 'Dark Descent PoE 2 — Hidden Switch & Shrine Location (Act 5)',
      shortTitle: 'Dark Descent (Hidden Lift)',
      metaDescription:
        'How to find and finish Dark Descent in Path of Exile 2 Act 5 Eternal Pantheon. Locate the concealed floor lift switch beside the Shrine of the Dark Brother.',
      zone: 'Act 5 — Eternal Pantheon (via Plaza of Patrons)',
      typeLabel: 'Hidden Side Encounter',
      permanentBuffText: 'No (Optional Rare & Completion)',
      reward: 'Rare monster loot & clears the Dark Descent map icon',
      tldr: 'Dark Descent in Act 5 Eternal Pantheon (via Plaza of Patrons) points to a hidden downward lift. Find the long cathedral hall ending at the Shrine of the Dark Brother, step onto the concealed floor platform in the corner beside the shrine, click the Switch to ride down, and defeat the rare monster below.',
      steps: [
        'Enter Act 5 — Eternal Pantheon (reached via the Plaza of Patrons) and check the map clue ("a ladder, tucked away, forgotten...").',
        'Explore until you reach a long cathedral hall with a corrupted shrine at the far end (Shrine of the Dark Brother).',
        'Check the floor corners right beside the shrine to spot a concealed platform/lift.',
        'Step onto the platform and click the Switch to descend into the hidden sub-chamber.',
        'Defeat the hidden rare monster inside; the Dark Descent skull marker on your world map will darken to confirm completion.',
      ],
      pitfallTitle: 'Easy to Walk Right Past the Switch',
      pitfallNote:
        'The lift platform blends into the stone floor near the Shrine of the Dark Brother. Hug the corners beside the shrine and sweep your cursor until the Switch label highlights.',
      faqs: [
        {
          q: 'Where is the Dark Descent entrance in PoE 2?',
          a: 'Inside Act 5 Eternal Pantheon, go to the end of the long cathedral hall at the Shrine of the Dark Brother and click the hidden lift Switch in the corner beside the shrine.',
        },
        {
          q: 'Does Dark Descent give permanent stats or passive points?',
          a: 'No. Killing the rare monster in the hidden sub-chamber drops regular rare loot and marks the Dark Descent map icon complete.',
        },
      ],
      searchKeywords: ['dark descent poe2', 'poe 2 dark descent', 'eternal pantheon', 'plaza of patrons', 'shrine of the dark brother', 'hidden switch', 'act 5'],
    },
    ko: {
      title: 'PoE 2 Dark Descent 공략 — 5막 영원의 판테온 숨겨진 스위치 위치',
      shortTitle: 'Dark Descent (숨겨진 승강기)',
      metaDescription:
        '패스 오브 엑자일 2 5막 영원의 판테온(Eternal Pantheon) Dark Descent 숨겨진 목표 공략. Shrine of the Dark Brother 옆 바닥 승강기 스위치를 찾아 지하 희귀 몬스터를 처치하세요.',
      zone: '5막 — 영원의 판테온 (Eternal Pantheon / Plaza of Patrons 경유)',
      typeLabel: '숨겨진 부가 인카운터',
      permanentBuffText: '아니오 (희귀 드롭 & 지도 완료)',
      reward: '지하 희귀 몬스터 전리품 & 지도 아이콘 완료 처리',
      tldr: '5막 영원의 판테온의 Dark Descent 목표는 긴 대성당 복도 끝 "Shrine of the Dark Brother" 옆 구석 바닥에 숨겨진 승강기 플랫폼과 스위치를 찾아 작동시키면 됩니다. 아래 방으로 내려가 희귀 몬스터를 잡으면 지도 아이콘이 완료(어두워짐) 처리됩니다.',
      steps: [
        '5막 Plaza of Patrons를 거쳐 영원의 판테온(Eternal Pantheon)으로 진입합니다.',
        '끝부분에 타락한 성소(Shrine of the Dark Brother)가 있는 긴 대성당 복도 구역을 찾습니다.',
        '성소 바로 옆 양쪽 구석 바닥을 살펴 숨겨진 플랫폼/승강기를 확인합니다.',
        '플랫폼 위로 올라가 스위치(Switch)를 클릭해 지하 비밀 방으로 내려갑니다.',
        '지하의 희귀 몬스터를 처치한 뒤 캠페인 지도에서 Dark Descent 아이콘이 어두워졌는지 확인합니다.',
      ],
      pitfallTitle: '바닥과 색이 비슷해 놓치기 쉬움',
      pitfallNote:
        '승강기 발판이 성소 주변 바닥 타일과 비슷해 그냥 지나치기 쉽습니다. Shrine of the Dark Brother 옆 구석을 훑으며 마우스 커서를 올려 Switch 표시가 뜨는지 확인하세요.',
      faqs: [
        {
          q: 'Dark Descent 입구나 사다리를 못 찾겠어요.',
          a: '영원의 판테온의 Shrine of the Dark Brother 성소 바로 옆 구석 바닥에 숨겨진 승강기 플랫폼과 스위치가 있습니다.',
        },
        {
          q: 'Dark Descent를 깨면 영구 보상이 있나요?',
          a: '아니오. 지하 희귀 몬스터 전리품과 지도 아이콘 완료 처리만 주어집니다.',
        },
      ],
      searchKeywords: ['dark descent', '영원의 판테온', 'eternal pantheon', 'shrine of the dark brother', '숨겨진 스위치', '5막'],
    },
  },
  {
    slug: 'sacrificial-heart',
    actKey: 'act3',
    actLabelEn: 'Act 3',
    actLabelKo: '3막 (Act 3)',
    category: 'Hidden Quest',
    permanentBuff: true,
    relatedSlugs: ['peculiar-fortunes', 'golden-emblem', 'spirit-quests'],
    en: {
      title: 'Sacrificial Heart PoE 2 — Aggorat Altar & +2 Passive Points',
      shortTitle: 'Sacrificial Heart (+2 Passives)',
      metaDescription:
        'How to use the Sacrificial Heart quest item in Path of Exile 2 Act 3. Farm it from Vaal Goliaths in Utzaal/Aggorat and stab it at the Aggorat altar for +2 Weapon Set Passive Skill Points.',
      zone: 'Act 3 — Utzaal & Aggorat (Blood Altar)',
      typeLabel: 'Hidden Quest & Permanent Passives',
      permanentBuffText: 'Yes (+2 Weapon Set Passive Skill Points)',
      reward: 'Permanent +2 Weapon Set Passive Skill Points',
      tldr: 'The Sacrificial Heart drops from Vaal Goliath enemies in Act 3 Utzaal and Aggorat. Bring it to the ritual blood altar in Aggorat, place the heart on the altar, and click the nearby Sacrificial Dagger to stab it for a permanent +2 Weapon Set Passive Skill Points.',
      steps: [
        'Explore Act 3 — Utzaal and Aggorat (past timeline) and kill Vaal Goliath enemies until the Sacrificial Heart quest item drops.',
        'Carry the Sacrificial Heart through Aggorat until you find the raised ritual blood altar area.',
        'Interact with the blood altar to place the Sacrificial Heart onto it.',
        'Pick up / click the Sacrificial Dagger beside the altar to stab the heart and immediately claim your permanent +2 Weapon Set Passive Skill Points.',
      ],
      pitfallTitle: 'Do Not Leave It Sitting in Your Inventory',
      pitfallNote:
        'Always sacrifice the heart in Aggorat before finishing Act 3 and moving on—leaving it unused wastes 2 permanent passive points until you return to the Aggorat altar.',
      faqs: [
        {
          q: 'Where do I use the Sacrificial Heart in PoE 2?',
          a: 'Take it to the ritual blood altar in Act 3 Aggorat, place the heart on the altar, and click the Sacrificial Dagger next to it.',
        },
        {
          q: 'What is the reward for Sacrificial Heart in PoE 2?',
          a: 'You permanently receive +2 Weapon Set Passive Skill Points (Weapon Specialisation passive points).',
        },
      ],
      searchKeywords: ['poe2 sacrificial heart', 'sacrificial heart', 'aggorat altar', 'sacrificial dagger', 'weapon set passive points', 'utzaal', 'vaal goliath', 'act 3'],
    },
    ko: {
      title: 'PoE 2 희생의 심장(Sacrificial Heart) 사용처 — 3막 영구 +2 패시브 포인트',
      shortTitle: '희생의 심장 (+2 패시브)',
      metaDescription:
        '패스 오브 엑자일 2 3막 웃잘·아고랏(Aggorat)에서 드롭되는 희생의 심장(Sacrificial Heart) 사용법. 아고랏 제단에 올리고 단검으로 찔러 영구 무기 세트 패시브 +2 포인트를 받으세요.',
      zone: '3막 — 웃잘(Utzaal) & 아고랏(Aggorat) 피의 제단',
      typeLabel: '숨겨진 퀘스트 & 영구 패시브',
      permanentBuffText: '예 (영구 무기 세트 패시브 +2)',
      reward: '영구 무기 세트 패시브 스킬 포인트 +2',
      tldr: '희생의 심장(Sacrificial Heart)은 3막 과거 시간대의 웃잘/아고랏에서 바알 골리앗(Vaal Goliath)이 드롭합니다. 아고랏의 피의 제단에 심장을 올려두고 옆의 희생의 단검(Sacrificial Dagger)으로 찌르면 영구 무기 세트 패시브 포인트 +2를 획득합니다.',
      steps: [
        '3막 웃잘(Utzaal) 및 아고랏(Aggorat)에서 바알 골리앗(Vaal Goliath) 몬스터를 처치해 퀘스트 아이템 희생의 심장을 획득합니다.',
        '희생의 심장을 소지한 채 아고랏(Aggorat) 내부의 의식용 피의 제단(Blood Altar) 구역을 찾습니다.',
        '제단과 상호작용해 희생의 심장을 제단 위에 올려놓습니다.',
        '제단 옆의 희생의 단검(Sacrificial Dagger)을 클릭해 심장을 찌르면 영구 무기 세트 패시브 스킬 포인트 +2가 즉시 지급됩니다.',
      ],
      pitfallTitle: '3막을 넘기기 전에 꼭 제단에서 사용',
      pitfallNote:
        '인벤토리에 넣어둔 채로 지나가면 영구 패시브 2포인트를 놓친 상태로 진행하게 되므로, 아고랏에서 바로 제단 의식을 완료하세요.',
      faqs: [
        {
          q: '희생의 심장(Sacrificial Heart)은 어디에 쓰나요?',
          a: '3막 아고랏(Aggorat)의 피의 제단에 심장을 올린 뒤 옆의 희생의 단검으로 찌르면 됩니다.',
        },
        {
          q: '희생의 심장 보상은 무엇인가요?',
          a: '영구적으로 무기 세트 패시브 스킬 포인트(Weapon Set Passive Skill Points) +2를 줍니다.',
        },
      ],
      searchKeywords: ['희생의 심장', 'sacrificial heart', '아고랏', 'aggorat', '웃잘', '무기 세트 패시브', '3막'],
    },
  },
  {
    slug: 'hideouts',
    actKey: 'act4',
    actLabelEn: 'Act 4 + Endgame',
    actLabelKo: '4막 + 엔드게임',
    category: 'Unlock',
    permanentBuff: true,
    relatedSlugs: ['atlas-tree', 'mageblood', 'shark-fin'],
    en: {
      title: 'PoE 2 1.0 Hideouts Unlock Guide — Free Campaign & Atlas Locations',
      shortTitle: 'All Free Hideouts Unlock',
      metaDescription:
        'How to unlock your first free Hideout in PoE 2 1.0 (Act 4 Hostile Takeover / Shoreline Hideout) plus all 4 free Endgame Atlas hideouts: Canal, Felled, Limestone & Shrine.',
      zone: 'Act 4 Kingsmarch (Singing Caverns) + Endgame Atlas',
      typeLabel: 'Permanent Account Unlock',
      permanentBuffText: 'Yes (Account-Wide Hideout Hub)',
      reward: 'Shoreline Hideout + 4 Atlas Hideouts (Canal, Felled, Limestone, Shrine)',
      tldr: 'In PoE 2 1.0, unlock your first free hideout during Act 4 by taking the "Hostile Takeover" quest from Ange in Kingsmarch and defeating Diamora in Whakapanu Island’s Singing Caverns (Shoreline Hideout). In Endgame, clear Atlas map nodes marked with the blue Fleur-de-lis icon to unlock Canal, Felled, Limestone, and Shrine Hideouts account-wide.',
      steps: [
        'Campaign First Hideout (Act 4): Reach Kingsmarch in Act 4 and pick up the "Hostile Takeover" quest from Ange.',
        'Travel to Whakapanu Island → Singing Caverns, defeat the boss Diamora, and talk to Ange to claim your first free Shoreline Hideout.',
        'Endgame Atlas Hideouts: After finishing the campaign, scan your Atlas for map nodes displaying a blue Fleur-de-lis icon (Canal, Felled, Limestone, or Shrine Hideout).',
        'Run that Atlas node with a Waystone and clear every monster including the boss without dying—once cleared, the hideout tileset is unlocked account-wide.',
      ],
      pitfallTitle: 'Do Not Die Before Clearing Atlas Hideout Nodes',
      pitfallNote:
        'Endgame hideout nodes require a full clear (all monsters + boss) to unlock. Failing the map means you must locate another blue Fleur-de-lis hideout node on your Atlas.',
      faqs: [
        {
          q: 'When do you unlock your first hideout in PoE 2 1.0?',
          a: 'In Act 4 via Ange’s "Hostile Takeover" quest in Kingsmarch—defeat Diamora in Singing Caverns (Whakapanu Island) to unlock Shoreline Hideout.',
        },
        {
          q: 'What are the free endgame Atlas hideouts in PoE 2?',
          a: 'Canal Hideout, Felled Hideout, Limestone Hideout, and Shrine Hideout—look for the blue Fleur-de-lis icon on Atlas nodes and full-clear the map.',
        },
      ],
      searchKeywords: ['poe2 hideouts', 'poe 2 hideout unlock', 'shoreline hideout', 'hostile takeover', 'ange', 'diamora', 'singing caverns', 'canal hideout', 'felled hideout', 'limestone hideout', 'shrine hideout'],
    },
    ko: {
      title: 'PoE 2 1.0 은신처(Hideouts) 해금 총정리 — 4막 무료 은신처 & 아틀라스 4종',
      shortTitle: '무료 은신처 해금 총정리',
      metaDescription:
        '패스 오브 엑자일 2 1.0 무료 은신처 해금 방법: 4막 킹스마치 Ange의 Hostile Takeover 퀘스트(Shoreline) 및 엔드게임 아틀라스 무료 은신처 4종(Canal·Felled·Limestone·Shrine).',
      zone: '4막 킹스마치 (Singing Caverns) + 엔드게임 아틀라스',
      typeLabel: '영구 계정 공통 해금',
      permanentBuffText: '예 (계정 공통 은신처 해금)',
      reward: 'Shoreline 은신처 + 아틀라스 무료 은신처 4종',
      tldr: 'PoE 2 1.0에서는 4막 킹스마치의 Ange에게 "Hostile Takeover" 퀘스트를 받아 와카파누 섬 Singing Caverns의 Diamora를 처치하면 첫 무료 은신처(Shoreline Hideout)가 열립니다. 엔드게임에서는 아틀라스 지도의 파란 백합 문양(Fleur-de-lis) 노드를 완전 소탕해 Canal·Felled·Limestone·Shrine 4종을 계정 공통으로 해금합니다.',
      steps: [
        '4막 첫 무료 은신처: 4막 킹스마치(Kingsmarch)에 도착해 Ange에게 "Hostile Takeover" 퀘스트를 수락합니다.',
        '와카파누 섬(Whakapanu Island)의 Singing Caverns로 이동해 보스 Diamora를 처치한 뒤 Ange에게 보고하면 Shoreline Hideout이 해금됩니다.',
        '엔드게임 무료 은신처 4종: 아틀라스 지도에서 파란색 백합 문양(Fleur-de-lis) 아이콘이 표시된 노드를 찾습니다 (Canal / Felled / Limestone / Shrine).',
        '해당 노드에 Waystone을 넣고 입장해 보스를 포함한 모든 몬스터를 전멸시키면 은신처가 계정 전체에 영구 해금됩니다.',
      ],
      pitfallTitle: '아틀라스 은신처 노드는 사망 주의',
      pitfallNote:
        '엔드게임 은신처 노드는 맵 내 모든 몬스터와 보스를 완전히 처치해야 해금됩니다. 도중에 사망해 맵에 실패하면 아틀라스에서 다른 파란 아이콘 노드를 다시 찾아야 합니다.',
      faqs: [
        {
          q: 'PoE 2 1.0에서 첫 은신처는 언제 열리나요?',
          a: '4막 킹스마치에서 Ange의 "Hostile Takeover" 퀘스트를 받아 Singing Caverns의 Diamora를 처치하면 바로 해금됩니다.',
        },
        {
          q: '엔드게임에서 무료로 얻을 수 있는 은신처는 몇 개인가요?',
          a: 'Canal, Felled, Limestone, Shrine 4종이며, 아틀라스의 파란 백합 문양 노드를 완전 소탕하면 계정 공통으로 열립니다.',
        },
      ],
      searchKeywords: ['은신처', 'hideouts', 'poe2 은신처', 'shoreline hideout', 'hostile takeover', 'diamora', '아틀라스 은신처', '4막'],
    },
  },
  {
    slug: 'pragmatism',
    actKey: 'endgame',
    actLabelEn: 'Endgame Boss',
    actLabelKo: '엔드게임 보스',
    category: 'Unique Item',
    permanentBuff: false,
    relatedSlugs: ['pale-sovereign', 'makoto', 'greentusk'],
    en: {
      title: 'Pragmatism PoE 2 — How to Get Maji Platemail Unique Armour',
      shortTitle: 'Pragmatism (Unique Armour)',
      metaDescription:
        'How to get Pragmatism (Maji Platemail) in Path of Exile 2 1.0. Boss-exclusive drop from The King in the Mists (Crux of Nothingness) using An Audience with the King.',
      zone: 'Endgame — Crux of Nothingness (The King in the Mists)',
      typeLabel: 'Boss-Restricted Unique Body Armour',
      permanentBuffText: 'No (Pinnacle Boss Unique)',
      reward: 'Pragmatism Unique Maji Platemail',
      tldr: 'Pragmatism (Maji Platemail) is NOT a quest reward or world drop—it is a boss-restricted unique dropped exclusively by The King in the Mists pinnacle encounter at the Crux of Nothingness (accessed with "An Audience with the King" from Ritual Tribute) or bought via trade.',
      steps: [
        'Clarification: Pragmatism cannot drop randomly during the campaign—it is exclusive to The King in the Mists pinnacle boss.',
        'Farm Ritual encounters in Endgame maps and spend Tribute to obtain the boss fragment "An Audience with the King" (or buy the fragment on trade).',
        'Insert An Audience with the King into your Atlas Map Device to open the Crux of Nothingness encounter.',
        'Defeat The King in the Mists for a chance to drop Pragmatism (Maji Platemail), which disables standard charm triggers in exchange for Wildwood Empowerment bonuses.',
      ],
      pitfallTitle: 'RNG Boss Drop — Trade Is Faster',
      pitfallNote:
        'Pragmatism is a rare drop from The King in the Mists and may take multiple "An Audience with the King" runs. For non-SSF players, checking the trade market is usually more cost-effective.',
      faqs: [
        {
          q: 'Where does Pragmatism drop in PoE 2?',
          a: 'Exclusively from The King in the Mists pinnacle boss at the Crux of Nothingness, accessed via the Ritual boss fragment "An Audience with the King".',
        },
        {
          q: 'Can you chance or world-drop Pragmatism in PoE 2?',
          a: 'No. Pragmatism is a boss-restricted unique drop from The King in the Mists (or acquired from other players via trade).',
        },
      ],
      searchKeywords: ['pragmatism poe2', 'poe 2 pragmatism', 'maji platemail', 'king in the mists', 'crux of nothingness', 'audience with the king', 'wildwood empowerment'],
    },
    ko: {
      title: 'PoE 2 실용주의(Pragmatism) 얻는 법 — 안개 속의 왕 보스 전용 고유 갑옷',
      shortTitle: 'Pragmatism (고유 갑옷)',
      metaDescription:
        '패스 오브 엑자일 2 1.0 고유 갑옷 Pragmatism(Maji Platemail) 획득처. 월드 드롭이 아니며 의식(Ritual) 파편 "An Audience with the King"으로 입장하는 안개 속의 왕 전용 드롭입니다.',
      zone: '엔드게임 — Crux of Nothingness (안개 속의 왕)',
      typeLabel: '보스 전용 고유 갑옷',
      permanentBuffText: '아니오 (엔드게임 보스 고유)',
      reward: 'Pragmatism 고유 Maji Platemail 갑옷',
      tldr: 'Pragmatism(Maji Platemail)은 캠페인이나 일반 월드 드롭이 아니라, 엔드게임 피너클 보스 "안개 속의 왕(The King in the Mists / Crux of Nothingness)" 전용 드롭 고유 갑옷입니다. 의식(Ritual)에서 "An Audience with the King" 조각을 얻어 도전하거나 거래소에서 구매하세요.',
      steps: [
        '핵심 확인: Pragmatism은 퀘스트 보상이나 일반 필드 드롭이 아닌 보스 전용 고유 아이템입니다.',
        '엔드게임 지도에서 의식(Ritual)을 파밍해 보스 입장 조각인 "An Audience with the King"을 확보(또는 거래소 구매)합니다.',
        '지도 장치에 조각을 넣어 Crux of Nothingness(안개 속의 왕) 보스전을 엽니다.',
        '안개 속의 왕을 처치해 확률 드롭으로 Pragmatism(일반 부적 발동을 비활성화하고 Wildwood Empowerment 보너스로 전환)을 획득합니다.',
      ],
      pitfallTitle: '확률 드롭 — 비-SSF는 거래소 권장',
      pitfallNote:
        '보스 처치 시 확정 드롭이 아니므로 여러 번 입장 조각이 필요할 수 있습니다. 일반 리그라면 입장권 가격과 완성품 시세를 비교해 거래소 구매를 고려하세요.',
      faqs: [
        {
          q: 'Pragmatism 갑옷은 어디서 드롭되나요?',
          a: '엔드게임 피너클 보스 안개 속의 왕(The King in the Mists, Crux of Nothingness) 전용 드롭입니다.',
        },
        {
          q: '안개 속의 왕 보스전 입장권은 어떻게 구하나요?',
          a: '엔드게임 의식(Ritual) 보상 창에서 공물(Tribute)로 "An Audience with the King" 조각을 구매하거나 거래소에서 구할 수 있습니다.',
        },
      ],
      searchKeywords: ['pragmatism', 'maji platemail', '안개 속의 왕', 'king in the mists', 'crux of nothingness', 'audience with the king', '고유 갑옷'],
    },
  },
];
