import type { GuideEntry } from './types';

export const GUIDES_PART_1: GuideEntry[] = [
  {
    slug: 'knights-sword',
    actKey: 'act1',
    actLabelEn: 'Act 1',
    actLabelKo: '1막 (Act 1)',
    category: 'Hidden Quest',
    permanentBuff: false,
    video: {
      id: 'BUPtugmkYn0',
      title: 'Path of Exile 2 - Part 5 - Clearing the Cemetery of the Eternals',
      channel: 'Eletodd Games',
    },
    relatedSlugs: ['forged-in-blood', 'blood-basin', 'greentusk'],
    en: {
      title: "Knight's Sword PoE 2 — Location & Orb of Alchemy Reward",
      shortTitle: "Knight's Sword",
      metaDescription:
        "Where to use the Knight's Sword quest item in Path of Exile 2 Act 1 Cemetery of the Eternals. Return it to The Oathsworn grave for a free Orb of Alchemy.",
      zone: 'Act 1 — Cemetery of the Eternals',
      typeLabel: 'Hidden Quest Item',
      permanentBuffText: 'No (Currency Reward)',
      reward: '1× Orb of Alchemy',
      tldr: "Kill mobs in Cemetery of the Eternals until Knight's Sword drops, then place it on The Oathsworn fenced statue grave in the central/northeast area for an Orb of Alchemy.",
      steps: [
        'Clear monsters in Act 1 — Cemetery of the Eternals until the Knight\'s Sword quest item drops randomly (item flavor text mentions it "yearns to be returned").',
        'Explore the central to northeastern section of Cemetery of the Eternals for a fenced stone grave with a statue called The Oathsworn.',
        'Check the inscription ("Until the leaves wilt, and my sword falls...") and click the grave to return the Knight\'s Sword.',
        'Loot the guaranteed Orb of Alchemy dropped as your reward.',
      ],
      faqs: [
        {
          q: "Where do I return the Knight's Sword in PoE 2?",
          a: 'Return it to The Oathsworn grave—a fenced monument with a statue located in the central or northeastern part of the Cemetery of the Eternals in Act 1.',
        },
        {
          q: 'Is there any permanent passive or stat buff from Knight\'s Sword?',
          a: 'No. It rewards an Orb of Alchemy, which is still very valuable early in a league start for upgrading a rare weapon or jewelry.',
        },
      ],
      searchKeywords: ['knights sword', "knight's sword", 'oathsworn', 'cemetery of the eternals', 'orb of alchemy', 'act 1'],
    },
    ko: {
      title: 'PoE 2 기사의 검 (Knight\'s Sword) 위치 및 사용처 — 영원의 묘지 퀘스트',
      shortTitle: '기사의 검 (Knight\'s Sword)',
      metaDescription:
        '패스 오브 엑자일 2 1막 영원의 묘지에서 드롭되는 퀘스트 아이템 기사의 검 사용 방법과 서약의 기사(The Oathsworn) 무덤 위치, 연금술의 오브 보상 정리.',
      zone: '1막 — 영원의 묘지 (Cemetery of the Eternals)',
      typeLabel: '숨겨진 퀘스트 아이템',
      permanentBuffText: '아니오 (화폐 보상)',
      reward: '연금술의 오브 (Orb of Alchemy) 1개',
      tldr: '영원의 묘지에서 몬스터를 잡아 기사의 검을 획득한 뒤, 맵 중앙~북동쪽의 울타리와 석상이 있는 무덤(The Oathsworn)에 반납하면 연금술의 오브를 얻습니다.',
      steps: [
        '1막 영원의 묘지(Cemetery of the Eternals)에서 일반 몬스터를 처치하다 보면 퀘스트 아이템 "기사의 검(Knight\'s Sword)"이 무작위로 드롭됩니다.',
        '맵 중앙에서 북동쪽 구역을 탐색해 울타리와 석상이 세워진 무덤(The Oathsworn)을 찾습니다.',
        '무덤 비문("Until the leaves wilt, and my sword falls...")을 확인하고 상호작용하여 기사의 검을 돌려놓습니다.',
        '보상으로 떨어지는 연금술의 오브(Orb of Alchemy)를 획득합니다.',
      ],
      faqs: [
        {
          q: '기사의 검을 주웠는데 어디에 쓰나요?',
          a: '영원의 묘지 맵 내부 중앙 또는 북동쪽에 있는 울타리 친 석상 무덤(The Oathsworn)을 클릭해 반납하면 됩니다.',
        },
        {
          q: '기사의 검 퀘스트는 영구 능력치나 패시브 포인트를 주나요?',
          a: '아니오. 영구 스탯은 없으며 초반 육성에 귀한 연금술의 오브 1개를 확정 보상으로 줍니다.',
        },
      ],
      searchKeywords: ['기사의 검', 'knights sword', '영원의 묘지', '연금술의 오브', 'oathsworn', '1막'],
    },
  },
  {
    slug: 'forged-in-blood',
    actKey: 'act1',
    actLabelEn: 'Act 1',
    actLabelKo: '1막 (Act 1)',
    category: 'Unlock',
    permanentBuff: true,
    relatedSlugs: ['blood-basin', 'bloodmark', 'gnawing-alcove', 'ichor-of-isolation'],
    en: {
      title: 'Forged in Blood PoE 2 — Reforging Hammer & Bench Unlock',
      shortTitle: 'Forged in Blood',
      metaDescription:
        "PoE 2 Act 1 Forged in Blood walkthrough: open the Blood Basin room in Mausoleum of the Praetor, defeat Sanguar Acolyte, and unlock Varric's Reforging Bench.",
      zone: 'Act 1 — Mausoleum of the Praetor (Lv. 8)',
      typeLabel: 'Quest & System Unlock',
      permanentBuffText: 'Yes (Unlocks Reforging Bench / Forgemarks)',
      reward: "Varric's Reforging Bench + Crimson Copper",
      tldr: "Accept Forged in Blood from Varric, find the 'Rite of Blood' in Mausoleum of the Praetor, open the Blood Basin secret room via the pillar switch, kill Sanguar Acolyte, and loot the Reforging Hammer.",
      steps: [
        'Speak with Varric to pick up the Forged in Blood quest and head into the Mausoleum of the Praetor (Lv. 8).',
        'Search the dungeon for the "Rite of Blood" objective and locate the sealed Blood Basin chamber.',
        'Click the hidden switch on the pillar right outside the sealed chamber door to open it (see our Blood Basin guide if stuck).',
        'Defeat the Sanguar Acolyte inside and pick up the Reforging Hammer.',
        "Return to unlock Varric's Reforging Bench (Forgemarks crafting system) and receive Crimson Copper.",
      ],
      faqs: [
        {
          q: 'What does Forged in Blood unlock in PoE 2?',
          a: "It permanently unlocks Varric's Reforging Bench and the Forgemarks system, plus gives Crimson Copper to start using it.",
        },
        {
          q: 'How do I get past the sealed door in Mausoleum of the Praetor?',
          a: 'Look at the pillar directly outside the sealed Blood Basin room—there is a small clickable switch on the pillar that opens the stone door.',
        },
      ],
      searchKeywords: ['forged in blood', 'varric', 'reforging hammer', 'reforging bench', 'forgemarks', 'crimson copper', 'mausoleum of the praetor'],
    },
    ko: {
      title: 'PoE 2 피로 벼려낸 (Forged in Blood) 공략 — 제련 작업대 해금',
      shortTitle: '피로 벼려낸 (Forged in Blood)',
      metaDescription:
        '패스 오브 엑자일 2 1막 프라에토어의 영묘에서 진행하는 피로 벼려낸 퀘스트 공략. 피의 대야 밀실 여는 법, 제련 망치 획득 및 바릭의 제련 작업대 해금 방법.',
      zone: '1막 — 프라에토어의 영묘 (Mausoleum of the Praetor, Lv.8)',
      typeLabel: '퀘스트 & 시스템 해금',
      permanentBuffText: '예 (제련 작업대 / Forgemarks 해금)',
      reward: '바릭의 제련 작업대 해금 + 붉은 구리 (Crimson Copper)',
      tldr: '바릭에게 퀘스트를 받고 프라에토어의 영묘에서 피의 대야 밀실 기둥 스위치를 눌러 문을 연 뒤, 혈귀 조수(Sanguar Acolyte)를 처치해 제련 망치를 얻으면 제련 작업대가 해금됩니다.',
      steps: [
        '바릭(Varric)에게 "피로 벼려낸(Forged in Blood)" 퀘스트를 수락하고 1막 프라에토어의 영묘(Lv.8)로 이동합니다.',
        '던전 내에서 "Rite of Blood" 목표를 찾고 창문이 달린 밀실(Blood Basin)을 발견합니다.',
        '잠긴 돌문 바로 바깥쪽 기둥에 붙은 숨겨진 스위치를 클릭해 밀실 문을 엽니다.',
        '밀실 안의 혈귀 조수(Sanguar Acolyte)를 처치하고 제련 망치(Reforging Hammer)를 줍습니다.',
        '퀘스트를 완료해 바릭의 제련 작업대(Forgemarks 시스템)를 해금하고 붉은 구리(Crimson Copper)를 받습니다.',
      ],
      faqs: [
        {
          q: '피로 벼려낸 퀘스트를 깨면 무엇이 해금되나요?',
          a: '장비 제작에 쓰이는 바릭의 제련 작업대(Reforging Bench / Forgemarks)가 영구 해금되며, 초기 재료인 붉은 구리를 지급받습니다.',
        },
        {
          q: '밀실 문이 잠겨 있는데 어떻게 들어가나요?',
          a: '문 바로 옆 벽 기둥에 있는 작은 스위치를 클릭하면 돌문이 열립니다. 자세한 위치는 피의 대야(Blood Basin) 가이드를 참고하세요.',
        },
      ],
      searchKeywords: ['피로 벼려낸', 'forged in blood', '바릭', '제련 작업대', '제련 망치', '붉은 구리', '프라에토어의 영묘'],
    },
  },
  {
    slug: 'blood-basin',
    actKey: 'act1',
    actLabelEn: 'Act 1',
    actLabelKo: '1막 (Act 1)',
    category: 'Hidden Quest',
    permanentBuff: true,
    relatedSlugs: ['forged-in-blood', 'gnawing-alcove', 'ichor-of-isolation'],
    en: {
      title: 'PoE 2 Blood Basin Puzzle — Open the Sealed Mausoleum Room',
      shortTitle: 'Blood Basin Switch',
      metaDescription:
        'Stuck outside the Blood Basin room in Path of Exile 2 Mausoleum of the Praetor? Click the hidden switch on the pillar outside the sealed stone door.',
      zone: 'Act 1 — Mausoleum of the Praetor',
      typeLabel: 'Hidden Puzzle / Door',
      permanentBuffText: 'Yes (Part of Reforging Bench Unlock)',
      reward: 'Access to Sanguar Acolyte & Reforging Hammer',
      tldr: 'Hug the outer dungeon wall corners in Mausoleum of the Praetor to find the sealed Blood Basin chamber, then click the hidden switch on the pillar right outside the door.',
      steps: [
        'In Act 1 Mausoleum of the Praetor, follow the outer perimeter walls until you spot a sealed room with barred windows showing a blood pool inside.',
        'Do not look for a lever inside—walk up to the stone doorway on the outside.',
        'Inspect the pillar immediately next to the sealed door and click the small hidden switch mounted on it.',
        'The stone door will slide open, letting you fight Sanguar Acolyte for Forged in Blood.',
      ],
      pitfallTitle: 'Common Mistake',
      pitfallNote:
        'Many players circle the windowed wall thinking there is a breakable wall or teleporter. The clickable switch is always on the pillar directly beside the sealed door.',
      faqs: [
        {
          q: 'Why can I see the Blood Basin through the window but cannot enter?',
          a: 'The room is locked behind a stone door whose switch is hidden on the pillar right outside the doorway.',
        },
        {
          q: 'Does the Blood Basin spawn every time in Mausoleum of the Praetor?',
          a: 'Yes, when you are on the Forged in Blood quest, the Blood Basin chamber spawns along the outer edges of the dungeon.',
        },
      ],
      searchKeywords: ['blood basin', 'sealed room', 'switch', 'pillar', 'mausoleum of the praetor', 'forged in blood'],
    },
    ko: {
      title: 'PoE 2 피의 대야 (Blood Basin) 밀실 여는 법 — 기둥 스위치 위치',
      shortTitle: '피의 대야 (Blood Basin)',
      metaDescription:
        '패스 오브 엑자일 2 1막 프라에토어의 영묘에서 창문 너머로 피의 대야가 보이지만 들어갈 수 없을 때 해결 방법. 문 옆 기둥의 숨겨진 스위치 위치를 안내합니다.',
      zone: '1막 — 프라에토어의 영묘 (Mausoleum of the Praetor)',
      typeLabel: '숨겨진 퍼즐 / 밀실',
      permanentBuffText: '예 (제련 작업대 해금 필수 경로)',
      reward: '혈귀 조수 조우 & 제련 망치 획득 가능',
      tldr: '던전 외곽 벽 모서리를 따라 돌다가 봉쇄된 피의 대야 방을 찾은 뒤, 돌문 바로 바깥쪽 기둥에 붙은 숨겨진 스위치를 클릭하면 문이 열립니다.',
      steps: [
        '1막 프라에토어의 영묘(Mausoleum of the Praetor)에서 외곽 벽면을 따라 이동하며 창문 너머로 붉은 피의 대야가 보이는 방을 찾습니다.',
        '창문 쪽에는 입구가 없으므로 방의 출입구(봉쇄된 돌문) 쪽으로 돌아갑니다.',
        '돌문 바로 옆에 서 있는 기둥을 마우스로 훑어 숨겨진 스위치를 클릭합니다.',
        '돌문이 열리면 내부로 진입해 혈귀 조수를 처치하고 제련 망치를 회수하세요.',
      ],
      pitfallTitle: '자주 겪는 막힘 포인트',
      pitfallNote:
        '창문 앞에서 이동기나 파괴 가능한 벽을 찾는 경우가 많지만, 스위치는 반드시 문 바깥쪽 바로 옆 기둥에 있습니다.',
      faqs: [
        {
          q: '피의 대야 방이 보이는데 들어가는 길이 없어요.',
          a: '창문이 아니라 돌문 바깥쪽 옆 기둥에 작은 클릭 가능한 스위치가 숨겨져 있습니다.',
        },
        {
          q: '피의 대야는 어떤 퀘스트와 연결되나요?',
          a: '바릭의 1막 퀘스트 "피로 벼려낸(Forged in Blood)"의 핵심 단계입니다.',
        },
      ],
      searchKeywords: ['피의 대야', 'blood basin', '밀실', '스위치', '프라에토어의 영묘', '피로 벼려낸'],
    },
  },
  {
    slug: 'gnawing-alcove',
    actKey: 'act3',
    actLabelEn: 'Act 3',
    actLabelKo: '3막 (Act 3)',
    category: 'Hidden Quest',
    permanentBuff: false,
    relatedSlugs: ['forged-in-blood', 'ichor-of-isolation', 'bubbling-respite'],
    en: {
      title: 'Gnawing Alcove PoE 2 — Location, Quest & Reward (Act 3)',
      shortTitle: 'Gnawing Alcove',
      metaDescription:
        'Find the Gnawing Alcove in PoE 2 Act 3 Apex of Filth. Exact spawn spots, how to trigger Blood Among Filth with Varric, and what reward it unlocks.',
      zone: 'Act 3 — Apex of Filth',
      typeLabel: 'Hidden Quest / Side Area',
      permanentBuffText: 'No (Quest Chain Progression)',
      reward: 'Advances Varric Pact of Blood chain → Act 4 unlock',
      tldr: 'Enter Act 3 Apex of Filth, summon Varric to update Blood Among Filth, then find the randomly spawned Gnawing Alcove entrance near the center or boss arena and kill the Sanguar Acolyte inside.',
      steps: [
        'Progress Varric\'s Pact of Blood storyline until you receive "Blood Among Filth".',
        'Enter Act 3 — Apex of Filth and summon/talk to Varric to update your quest objective.',
        'Search around the middle of the map or near the boss room for the Gnawing Alcove side entrance (spawn position varies per instance).',
        'Enter the Gnawing Alcove and defeat the Sanguar Acolyte inside to advance the questline toward Act 4.',
      ],
      faqs: [
        {
          q: 'Where does Gnawing Alcove spawn in Apex of Filth?',
          a: 'Its entrance spawns randomly, most commonly in the central section of Apex of Filth or close to the boss arena.',
        },
        {
          q: 'What if I do not see the Gnawing Alcove entrance?',
          a: 'Make sure you summoned Varric inside Apex of Filth to update the "Blood Among Filth" quest first, then sweep the center and boss-adjacent paths.',
        },
      ],
      searchKeywords: ['gnawing alcove', 'apex of filth', 'blood among filth', 'pact of blood', 'varric', 'sanguar acolyte', 'act 3'],
    },
    ko: {
      title: 'PoE 2 Gnawing Alcove 위치 공략 — 3막 오물의 정점 진흙 속의 피',
      shortTitle: 'Gnawing Alcove (오물의 정점)',
      metaDescription:
        '패스 오브 엑자일 2 3막 오물의 정점(Apex of Filth)에서 진행하는 바릭 연계 퀘스트 진흙 속의 피(Blood Among Filth)와 Gnawing Alcove 입구 찾는 법.',
      zone: '3막 — 오물의 정점 (Apex of Filth)',
      typeLabel: '숨겨진 퀘스트 / 연계 지역',
      permanentBuffText: '아니오 (퀘스트 연계 진행)',
      reward: '바릭 피의 서약(Pact of Blood) 연퀘 진행 → 4막 보상 연결',
      tldr: '3막 오물의 정점에 입장한 뒤 바릭을 소환해 퀘스트를 갱신하고, 맵 중앙 또는 보스방 근처에 무작위 생성되는 Gnawing Alcove 입구로 들어가 혈귀 조수를 처치하세요.',
      steps: [
        '바릭(Varric)의 피의 서약(Pact of Blood) 연계 퀘스트를 진행해 "진흙 속의 피(Blood Among Filth)"를 받습니다.',
        '3막 오물의 정점(Apex of Filth)에 들어가 바릭을 소환하여 퀘스트 상태를 갱신합니다.',
        '맵 중앙부 또는 보스방 주변을 탐색해 무작위로 생성된 Gnawing Alcove 입구를 찾습니다.',
        '안으로 들어가 혈귀 조수(Sanguar Acolyte)를 처치하면 4막 후속 퀘스트로 이어집니다.',
      ],
      faqs: [
        {
          q: '오물의 정점에서 Gnawing Alcove 입구가 안 보여요.',
          a: '먼저 오물의 정점 안에서 바릭을 소환해 퀘스트를 갱신했는지 확인하고, 맵 중앙과 보스방 입구 주변을 우선 탐색하세요.',
        },
        {
          q: '이 퀘스트를 꼭 깨야 하나요?',
          a: '4막 단독 격리실(Solitary Confinement)에서 킹스마치 군대 특수 병종(Spined Necromancer)을 해금하기 위한 필수 선행 단계입니다.',
        },
      ],
      searchKeywords: ['gnawing alcove', '오물의 정점', '진흙 속의 피', '바릭', '피의 서약', '3막'],
    },
  },
  {
    slug: 'ichor-of-isolation',
    actKey: 'act4',
    actLabelEn: 'Act 4',
    actLabelKo: '4막 (Act 4)',
    category: 'Unlock',
    permanentBuff: true,
    relatedSlugs: ['gnawing-alcove', 'forged-in-blood', 'shark-fin'],
    en: {
      title: 'Ichor of Isolation PoE 2 — Location & Reward (Act 4)',
      shortTitle: 'Ichor of Isolation',
      metaDescription:
        'Where to get Ichor of Isolation in PoE 2 Act 4 Solitary Confinement and its reward: unlocks the Spined Necromancer unit for your Kingsmarch army.',
      zone: 'Act 4 — Solitary Confinement (Lv. 47, via Abandoned Prison)',
      typeLabel: 'Quest & Army Unlock',
      permanentBuffText: 'Yes (Unlocks Kingsmarch Spined Necromancer)',
      reward: 'Spined Necromancer unit for Kingsmarch Army',
      tldr: 'In Act 4 Solitary Confinement (reached from Abandoned Prison), find the sealed passage with the "blood flows from a sealed passage" prompt, defeat the Sanguar Acolyte/rare encounter, and unlock Spined Necromancer for Kingsmarch.',
      steps: [
        'Finish Varric\'s Act 3 Gnawing Alcove step so "Blood Behind Bars" is active.',
        'Travel to Act 4 Abandoned Prison and take the branch into Solitary Confinement (Lv. 47).',
        'Search the cells for the hidden chamber/Blood Basin marked by the hint "blood flows from a sealed passage".',
        'Open the passage, defeat the Sanguar Acolyte / rare encounter, and claim the Ichor of Isolation.',
        'This unlocks the Spined Necromancer unit (which raises enemy corpses) for your Kingsmarch army.',
      ],
      faqs: [
        {
          q: 'What does Ichor of Isolation unlock in PoE 2?',
          a: 'It unlocks the Spined Necromancer unit for the Kingsmarch army system, a necromancer unit capable of resurrecting enemy corpses.',
        },
        {
          q: 'Where is Solitary Confinement located?',
          a: 'Solitary Confinement (Lv. 47) is a branch zone accessed from the Abandoned Prison in Act 4.',
        },
      ],
      searchKeywords: ['ichor of isolation', 'blood behind bars', 'solitary confinement', 'abandoned prison', 'spined necromancer', 'kingsmarch', 'act 4'],
    },
    ko: {
      title: 'PoE 2 격리의 이코르 (Ichor of Isolation) 공략 — 4막 단독 격리실',
      shortTitle: '격리의 이코르 (Ichor of Isolation)',
      metaDescription:
        '패스 오브 엑자일 2 4막 단독 격리실(Solitary Confinement) 철창 뒤의 피 퀘스트 공략 및 킹스마치 군대 Spined Necromancer 병종 해금 방법.',
      zone: '4막 — 단독 격리실 (Solitary Confinement, Lv.47 / 버려진 감옥 분기)',
      typeLabel: '퀘스트 & 병종 해금',
      permanentBuffText: '예 (킹스마치 Spined Necromancer 해금)',
      reward: '킹스마치 군대 병종: Spined Necromancer 해금',
      tldr: '4막 버려진 감옥에서 단독 격리실로 이동한 뒤, "blood flows from a sealed passage" 문구가 뜨는 밀실을 열어 혈귀 조수/희귀 인카운터를 처치하면 킹스마치용 Spined Necromancer 병종이 해금됩니다.',
      steps: [
        '3막 Gnawing Alcove 단계를 마쳐 바릭의 "철창 뒤의 피(Blood Behind Bars)" 퀘스트를 활성화합니다.',
        '4막 버려진 감옥(Abandoned Prison)에서 분기 경로를 통해 단독 격리실(Solitary Confinement, Lv.47)로 들어갑니다.',
        '구역을 수색해 핏자국 힌트("blood flows from a sealed passage")가 나오는 밀실/Blood Basin을 찾습니다.',
        '밀실을 열어 혈귀 조수 및 희귀 몬스터 조우를 처치하고 격리의 이코르(Ichor of Isolation)를 획득합니다.',
        '보상으로 적 시체를 부활시킬 수 있는 킹스마치 군대 병종 Spined Necromancer가 해금됩니다.',
      ],
      faqs: [
        {
          q: '격리의 이코르 보상은 무엇인가요?',
          a: '킹스마치(Kingsmarch) 군대 시스템에서 적의 시체를 부활시키는 사령술사 병종인 Spined Necromancer를 해금해 줍니다.',
        },
        {
          q: '단독 격리실은 어디에서 들어가나요?',
          a: '4막 버려진 감옥(Abandoned Prison) 내부의 연결 통로를 통해 Lv.47 구역인 단독 격리실로 진입할 수 있습니다.',
        },
      ],
      searchKeywords: ['격리의 이코르', 'ichor of isolation', '단독 격리실', '철창 뒤의 피', 'spined necromancer', '킹스마치', '4막'],
    },
  },
  {
    slug: 'the-rat-eater',
    actKey: 'act5',
    actLabelEn: 'Act 5',
    actLabelKo: '5막 (Act 5)',
    category: 'Hidden Quest',
    permanentBuff: false,
    video: {
      id: 'n8wkiBOHHqw',
      title: 'All Secrets & Puzzles in The Cisterns Path of Exile 2 1.0',
      channel: 'WoW Quests',
    },
    relatedSlugs: ['ornate-display', 'ornate-reserves'],
    en: {
      title: 'The Rat Eater PoE 2 Reward — Makeshift Prison & Rafe',
      shortTitle: 'The Rat Eater (Rafe)',
      metaDescription:
        'Complete The Rat Eater quest in PoE 2 Act 5 Makeshift Prison (The Undercroft). Talk to Rafe, follow his stash clues, and claim a Tier 13 Spirit Gem reward.',
      zone: 'Act 5 — The Undercroft (Makeshift Prison)',
      typeLabel: 'Hidden Quest / Clues',
      permanentBuffText: 'No (Tier 13 Spirit Gem Reward)',
      reward: 'Tier 13 Spirit Gem (via hidden stash clue chain)',
      tldr: "Inside Act 5 The Undercroft's Makeshift Prison below the High Templar's Estate, talk to the prisoner Rafe (The Rat Eater) and follow his treasure clues in The Cisterns, Blighted Crypt, and Den of Pleasure for a Tier 13 Spirit Gem.",
      steps: [
        "Enter Act 5 — The Undercroft (the dungeon beneath the Estate of the High Templar) and locate the Makeshift Prison cells.",
        'Speak with Rafe, a prisoner locked away for 20 years surviving on rats ("The Rat Eater").',
        'Note his sequential Act 5 treasure clues pointing to Smuggler\'s Stashes in The Cisterns, Blighted Crypt, and Den of Pleasure.',
        'Follow and loot his hidden stash chain to earn a Tier 13 Spirit Gem.',
      ],
      faqs: [
        {
          q: 'Where is The Rat Eater (Rafe) in PoE 2?',
          a: "Rafe is inside a cell in the Makeshift Prison within Act 5's The Undercroft, underneath the High Templar's Estate.",
        },
        {
          q: 'What reward do you get from Rafe?',
          a: 'Following and completing his hidden stash clue chain rewards a Tier 13 Spirit Gem.',
        },
      ],
      searchKeywords: ['the rat eater', 'rafe', 'undercroft', 'makeshift prison', 'cisterns', 'tier 13 spirit gem', 'act 5'],
    },
    ko: {
      title: 'PoE 2 The Rat Eater (레이프) 위치 & 13티어 정신력 젬 보상 공략',
      shortTitle: 'The Rat Eater (레이프)',
      metaDescription:
        '패스 오브 엑자일 2 5막 지하묘지(The Undercroft) 임시 감옥에 있는 레이프(Rafe) 위치와 숨겨진 보물 단서(Tier 13 Spirit Gem) 공략.',
      zone: '5막 — 지하묘지 (The Undercroft) 내 임시 감옥',
      typeLabel: '숨겨진 퀘스트 / 보물 단서',
      permanentBuffText: '아니오 (13티어 정신력 젬 보상)',
      reward: '13티어 정신력 젬 (Tier 13 Spirit Gem)',
      tldr: '5막 고위 대제사장의 저택 아래 지하묘지(The Undercroft) 임시 감옥에서 죄수 레이프(Rafe)와 대화한 뒤, 그가 주는 하수도/지하 은닉처 단서를 따라가면 13티어 정신력 젬을 얻습니다.',
      steps: [
        '5막 고위 대제사장의 저택 아래쪽 던전인 지하묘지(The Undercroft)로 이동해 임시 감옥(Makeshift Prison) 구역을 찾습니다.',
        '20년간 쥐를 먹으며 버틴 미친 죄수 레이프(Rafe / The Rat Eater)와 대화합니다.',
        '레이프가 순서대로 알려주는 5막 숨겨진 보물 단서(The Cisterns 하수도의 Smuggler\'s Stashes, Blighted Crypt, Den of Pleasure 등)를 확인합니다.',
        '단서 체인을 따라 은닉처를 찾아 완료하면 보상으로 Tier 13 Spirit Gem을 획득합니다.',
      ],
      faqs: [
        {
          q: '레이프(The Rat Eater)는 어디에 있나요?',
          a: '5막 지하묘지(The Undercroft) 내부의 임시 감옥(Makeshift Prison) 감방 안에 있습니다.',
        },
        {
          q: '레이프 단서 퀘스트의 최종 보상은 무엇인가요?',
          a: '단서들을 따라가면 13티어 정신력 젬(Tier 13 Spirit Gem)을 얻을 수 있습니다.',
        },
      ],
      searchKeywords: ['the rat eater', '레이프', 'rafe', '지하묘지', '임시 감옥', 'spirit gem', '5막'],
    },
  },
  {
    slug: 'ornate-display',
    actKey: 'act5',
    actLabelEn: 'Act 5',
    actLabelKo: '5막 (Act 5)',
    category: 'Side Objective',
    permanentBuff: false,
    relatedSlugs: ['hidden-room', 'ornate-reserves', 'the-rat-eater'],
    en: {
      title: 'Ornate Display PoE 2 Bug Fix — Exhibit of Wealth',
      shortTitle: 'Ornate Display',
      metaDescription:
        'Can’t click the Ornate Display glass case in PoE 2 Act 5 Estate of the High Templar? Learn the interaction hitbox workaround and instance reset fix.',
      zone: 'Act 5 — Estate of the High Templar (Exhibit of Wealth)',
      typeLabel: 'Side Objective (Currency)',
      permanentBuffText: 'No (Currency Drop)',
      reward: 'Currency inside the glass display case',
      tldr: 'There is no hidden prerequisite for Ornate Display—you just click to smash the glass for currency. Due to an interaction hitbox bug, stand right against the case and spam-click, complete the Busts objective first, or Ctrl+Click to reset the instance.',
      steps: [
        'Locate the Exhibit of Wealth room inside Act 5 — Estate of the High Templar.',
        'Walk right up against the Ornate Display glass case (zero gap) and click repeatedly at different angles to break the glass.',
        'If it still refuses to trigger, finish the Busts side objective in the same zone first and try clicking the display again.',
        'If completely bugged, leave the zone and Ctrl+Click the entrance to open a fresh instance.',
      ],
      pitfallTitle: 'Known Interaction Bug',
      pitfallNote:
        'Many players think Ornate Display has a secret key or lever. It does not—the hitbox is simply finicky in 1.0. Hugging the case and rapid-clicking or resetting the instance fixes it.',
      faqs: [
        {
          q: 'Do I need a key to open the Ornate Display in PoE 2?',
          a: 'No. There is no hidden key or prerequisite—clicking it is supposed to break the glass and drop currency directly.',
        },
        {
          q: 'Why can I not click Ornate Display in Estate of the High Templar?',
          a: 'It is a known interaction hitbox bug. Stand flush against the glass and click multiple times, finish the Busts objective first, or Ctrl+Click to reset the instance.',
        },
      ],
      searchKeywords: ['ornate display', 'exhibit of wealth', 'estate of the high templar', 'busts', 'bug', 'act 5'],
    },
    ko: {
      title: 'PoE 2 Ornate Display 클릭 불가 버그 해결법 — 5막 부의 전시관',
      shortTitle: 'Ornate Display (클릭 버그)',
      metaDescription:
        '패스 오브 엑자일 2 5막 고위 대제사장의 저택 내 부의 전시관(Exhibit of Wealth) 유리 진열장 Ornate Display가 클릭되지 않을 때 해결 방법.',
      zone: '5막 — 고위 대제사장의 저택 (부의 전시관 / Exhibit of Wealth)',
      typeLabel: '부가 목표 (화폐 상자)',
      permanentBuffText: '아니오 (화폐 드롭)',
      reward: '진열장 내부 화폐(Currency) 드롭',
      tldr: 'Ornate Display는 숨겨진 선행 조건이 없으며 원래 유리를 깨고 화폐를 얻는 오브젝트입니다. 상호작용 판정 버그가 있으므로 진열장에 바짝 붙어 연타하거나, 같은 구역의 흉상(Busts) 목표를 먼저 깬 뒤 시도하고, 안 되면 Ctrl+클릭으로 인스턴스를 초기화하세요.',
      steps: [
        '5막 고위 대제사장의 저택(Estate of the High Templar) 내 부의 전시관(Exhibit of Wealth)을 찾습니다.',
        'Ornate Display 유리 진열장에 캐릭터를 완전히 밀착시킨 상태에서 여러 각도로 빠르게 연타 클릭합니다.',
        '그래도 반응이 없으면 같은 지역에 있는 흉상(Busts) 부가 목표를 먼저 완료한 뒤 다시 클릭해 봅니다.',
        '여전히 먹통이면 구역 밖으로 나가 Ctrl+클릭으로 새 인스턴스를 생성하세요.',
      ],
      pitfallTitle: '1.0 버전 상호작용 판정 버그 안내',
      pitfallNote:
        '열쇠나 숨겨진 레버가 필요한 퍼즐이 아닙니다. 단순히 클릭 판정이 좁은 버그이므로 밀착 연타 또는 인스턴스 리셋으로 해결됩니다.',
      faqs: [
        {
          q: 'Ornate Display를 열려면 열쇠가 필요한가요?',
          a: '아니오. 선행 열쇠나 퀘스트 없이 클릭만으로 유리를 부수고 화폐를 얻는 구조입니다.',
        },
        {
          q: '클릭해도 아무 반응이 없는데 어떻게 하나요?',
          a: '진열장에 바짝 붙어 연속 클릭하거나, 흉상(Busts) 목표를 먼저 완료한 뒤 재시도하고, 그래도 안 되면 Ctrl+클릭으로 맵을 리셋하세요.',
        },
      ],
      searchKeywords: ['ornate display', '부의 전시관', '고위 대제사장의 저택', '흉상', 'busts', '버그', '5막'],
    },
  },
  {
    slug: 'ornate-reserves',
    actKey: 'act5',
    actLabelEn: 'Act 5',
    actLabelKo: '5막 (Act 5)',
    category: 'Side Objective',
    permanentBuff: false,
    relatedSlugs: ['ornate-display', 'the-rat-eater'],
    en: {
      title: 'Forgotten Tithings PoE 2 — Ornate Reserves Fix & Reward',
      shortTitle: 'Forgotten Tithings / Ornate Reserves',
      metaDescription:
        'Complete Forgotten Tithings in PoE 2 Act 5 Procession Hall. Check Ornate Reserves rewards (currency only, no permanent buff) and fix the chest click bug.',
      zone: 'Act 5 — Procession Hall (Forgotten Tithings)',
      typeLabel: 'Side Objective (Currency)',
      permanentBuffText: 'No (Currency Drop)',
      reward: 'Currency loot from the ornate reliquary',
      tldr: 'Ornate Reserves in Procession Hall (Forgotten Tithings) is a direct-click currency reliquary like Ornate Display. If it fails to open, stand flush against it and spam-click or Ctrl+Click to reset the instance.',
      steps: [
        'Enter Act 5 — Procession Hall and locate the Forgotten Tithings side objective.',
        'Approach the Ornate Reserves reliquary chest and interact with it to drop currency.',
        'If the click does not register, position your character directly against the front/side edge and click rapidly.',
        'If still stuck, exit and Ctrl+Click the zone entrance to reset the Procession Hall instance.',
      ],
      faqs: [
        {
          q: 'Is Forgotten Tithings / Ornate Reserves a required quest?',
          a: 'No, it is an optional currency cache in Act 5 Procession Hall with no permanent character buff.',
        },
        {
          q: 'Why does Ornate Reserves not open when clicked?',
          a: 'Like Ornate Display, it occasionally suffers from an interaction hitbox bug. Stand right next to it and spam-click or reset the instance.',
        },
      ],
      searchKeywords: ['ornate reserves', 'forgotten tithings', 'procession hall', 'currency', 'bug', 'act 5'],
    },
    ko: {
      title: 'PoE 2 잊혀진 십일조 & Ornate Reserves 공략 — 5막 행렬의 홀',
      shortTitle: 'Ornate Reserves / 잊혀진 십일조',
      metaDescription:
        '패스 오브 엑자일 2 5막 행렬의 홀(Procession Hall) 잊혀진 십일조(Forgotten Tithings) 및 Ornate Reserves 상자 열기 및 클릭 버그 해결법.',
      zone: '5막 — 행렬의 홀 (Procession Hall / 잊혀진 십일조)',
      typeLabel: '부가 목표 (화폐 상자)',
      permanentBuffText: '아니오 (화폐 드롭)',
      reward: '성물함 내부 화폐(Currency) 드롭',
      tldr: '행렬의 홀 내 잊혀진 십일조(Forgotten Tithings)에 있는 Ornate Reserves는 Ornate Display와 마찬가지로 직접 클릭해 화폐를 얻는 상자입니다. 클릭이 안 되면 바짝 붙어 연타하거나 Ctrl+클릭으로 인스턴스를 리셋하세요.',
      steps: [
        '5막 행렬의 홀(Procession Hall)에서 잊혀진 십일조(Forgotten Tithings) 구역을 찾습니다.',
        '화려한 성물함인 Ornate Reserves에 다가가 클릭하여 화폐를 획득합니다.',
        '클릭이 씹히는 버그가 발생하면 오브젝트에 완전히 밀착해 여러 번 연타합니다.',
        '여전히 열리지 않으면 Ctrl+클릭으로 행렬의 홀 인스턴스를 새로 열어 시도하세요.',
      ],
      faqs: [
        {
          q: '잊혀진 십일조(Ornate Reserves)에 영구 보상이 있나요?',
          a: '아니오. 화폐를 주는 선택형 부가 목표이며 영구 스탯이나 패시브 보상은 없습니다.',
        },
        {
          q: 'Ornate Reserves가 클릭되지 않을 때는 어떻게 하나요?',
          a: 'Ornate Display와 동일한 판정 버그이므로 캐릭터를 바짝 붙여서 연타하거나 인스턴스를 재시작하면 됩니다.',
        },
      ],
      searchKeywords: ['ornate reserves', '잊혀진 십일조', 'forgotten tithings', '행렬의 홀', 'procession hall', '5막'],
    },
  },
];
