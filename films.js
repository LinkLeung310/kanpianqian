export const categories = Object.freeze([
  { id: "fear", label: "惊吓紧张" },
  { id: "injury", label: "打斗伤害" },
  { id: "animals", label: "动物遇险" },
  { id: "loss", label: "离别丧失" },
  { id: "language", label: "粗口" },
  { id: "flashes", label: "闪烁画面" },
]);

// Notes contain only affirmative observations that are supported by an individually linked source.
export const films = [
  {
    "id": "wild-robot",
    "title": "荒野机器人",
    "original": "The Wild Robot",
    "year": 2024,
    "aliases": [],
    "source": "https://www.bbfc.co.uk/release/the-wild-robot-q29sbgvjdglvbjpwwc0xmde5odiy",
    "notes": {
      "fear": "有追逐、火灾和极端天气带来的紧张场面。",
      "injury": "有机器人和动物参与的战斗。",
      "animals": "有动物面临火灾及恶劣天气的情节。",
      "loss": "有告别和担忧亲友安危的情节。",
      "flashes": "来源所列部分版本注明有闪烁画面。"
    }
  },
  {
    "id": "hachiko-china",
    "title": "忠犬八公",
    "original": "Hachiko",
    "year": 2023,
    "aliases": [
      "忠犬八公中国版",
      "忠犬八公中国版2023",
      "忠犬八公2023"
    ],
    "source": "https://www.bbfc.co.uk/release/hachiko-q29sbgvjdglvbjpwwc0xmdeymjay",
    "notes": {
      "animals": "有幼犬受威胁的情节。",
      "loss": "涉及失去亲人的主题。",
      "language": "有轻度不雅用语。"
    }
  },
  {
    "id": "inside-out-2",
    "title": "头脑特工队2",
    "original": "Inside Out 2",
    "year": 2024,
    "aliases": [
      "脑筋急转弯2",
      "玩转脑朋友2"
    ],
    "source": "https://www.bbfc.co.uk/release/inside-out-2-q29sbgvjdglvbjpwwc0xmde3njay",
    "notes": {
      "fear": "有轻微的紧张场面，涉及青春期情绪波动。",
      "injury": "有冰球冲撞和卡通式打闹。",
      "language": "有极轻微的不雅用语。"
    }
  },
  {
    "id": "a-quiet-place",
    "title": "寂静之地",
    "original": "A Quiet Place",
    "year": 2018,
    "aliases": [
      "无声绝境",
      "噤界"
    ],
    "source": "https://www.bbfc.co.uk/release/a-quiet-place-q29sbgvjdglvbjpwwc00odmwndq",
    "notes": {
      "fear": "有持续的威胁和惊悚气氛。",
      "injury": "有暴力场景及短暂的受伤细节。"
    }
  },
  {
    "id": "coco",
    "title": "寻梦环游记",
    "original": "Coco",
    "year": 2017,
    "aliases": [
      "玩转极乐园",
      "可可夜总会"
    ],
    "source": "https://www.bbfc.co.uk/release/coco-q29sbgvjdglvbjpwwc00mzq4ode",
    "notes": {
      "fear": "有短暂的追逐、慌乱和骷髅形象。",
      "injury": "有喜剧化的奇幻打斗。",
      "loss": "故事涉及失去亲人及对家人的纪念。"
    }
  },
  {
    "id": "spider-verse",
    "title": "蜘蛛侠：纵横宇宙",
    "original": "Spider-Man: Across the Spider-Verse",
    "year": 2023,
    "aliases": [
      "蜘蛛侠纵横宇宙",
      "蜘蛛人穿越新宇宙",
      "Across the Spider-Verse"
    ],
    "source": "https://www.bbfc.co.uk/release/spider-man-across-the-spider-verse-q29sbgvjdglvbjpwwc0xmdewmdc5",
    "notes": {
      "fear": "有短暂的威胁场面。",
      "injury": "有轻微打斗及受伤画面。",
      "language": "有轻度粗俗用语。",
      "flashes": "来源所列部分版本注明有闪烁画面。"
    }
  },
  {
    "id": "flow",
    "title": "猫猫的奇幻漂流",
    "original": "Flow",
    "year": 2024,
    "aliases": [
      "漂流",
      "猫猫漂流"
    ],
    "source": "https://www.bbfc.co.uk/release/flow-q29sbgvjdglvbjpwwc0xmdiznzaw",
    "notes": {
      "fear": "有与洪水和水位上涨有关的紧张场面。",
      "animals": "有动物被洪水围困、面临危险的场景。"
    }
  },
  {
    "id": "interstellar",
    "title": "星际穿越",
    "original": "Interstellar",
    "year": 2014,
    "aliases": [
      "星际效应",
      "星际启示录"
    ],
    "source": "https://www.bbfc.co.uk/release/interstellar-q29sbgvjdglvbjpwwc0zode4nzi",
    "notes": {
      "fear": "有紧张的危险情节。",
      "injury": "影片含有肢体冲突。",
      "loss": "涉及失去与离别的主题。",
      "language": "偶有较强烈的用语。"
    }
  },
  {
    "id": "jurassic-park",
    "title": "侏罗纪公园",
    "original": "Jurassic Park",
    "year": 1993,
    "aliases": [
      "侏罗纪公园1"
    ],
    "source": "https://www.bbfc.co.uk/release/jurassic-park-q29sbgvjdglvbjpwwc0yodc1mdu",
    "notes": {
      "fear": "有恐龙追逐和威胁场面。",
      "injury": "有恐龙攻击与互相打斗的画面。"
    }
  },
  {
    "id": "zootopia",
    "title": "疯狂动物城",
    "original": "Zootopia",
    "year": 2016,
    "aliases": [
      "Zootropolis",
      "动物方城市",
      "优兽大都会"
    ],
    "source": "https://www.bbfc.co.uk/release/zootropolis-q29sbgvjdglvbjpwwc00mzi0mdy",
    "notes": {
      "fear": "有追逐与威胁场面。",
      "injury": "有卡通式推搡和抓伤。",
      "language": "有极轻微的不雅用语。"
    }
  },
  {
    "id": "kpop-demon-hunters",
    "title": "KPop 猎魔女团",
    "original": "KPop Demon Hunters",
    "year": 2025,
    "aliases": [
      "KPOP猎魔女团",
      "KPop猎魔女团",
      "猎魔女团",
      "韩流猎魔团"
    ],
    "source": "https://www.bbfc.co.uk/release/kpop-demon-hunters-q29sbgvjdglvbjpwwc0xmdmymtc0",
    "notes": {
      "fear": "有奇幻怪物及吓人的场面。",
      "injury": "有轻度奇幻打斗和受伤细节。",
      "language": "偶有极轻微的不雅用语。"
    }
  },
  {
    "id": "paddington-in-peru",
    "title": "帕丁顿熊3：秘鲁大冒险",
    "original": "Paddington in Peru",
    "year": 2024,
    "aliases": [
      "帕丁顿熊3",
      "帕丁顿熊秘鲁大冒险"
    ],
    "source": "https://www.bbfc.co.uk/release/paddington-in-peru-q29sbgvjdglvbjpwwc0xmdixnjc3",
    "notes": {
      "fear": "有坠落等短暂险情。",
      "injury": "有轻微的喜剧化肢体冲突。"
    }
  },
  {
    "id": "harry-potter-1",
    "title": "哈利·波特与魔法石",
    "original": "Harry Potter and the Philosopher’s Stone",
    "year": 2001,
    "aliases": [
      "哈利波特与魔法石",
      "哈利波特1",
      "Harry Potter and the Sorcerer's Stone"
    ],
    "source": "https://www.bbfc.co.uk/release/harry-potter-and-the-philosophers-stone-q29sbgvjdglvbjpwwc0zmzm2odi",
    "notes": {
      "fear": "有轻度的奇幻惊吓。",
      "injury": "有轻度暴力场面。",
      "language": "有轻度不雅用语。"
    }
  },
  {
    "id": "oppenheimer",
    "title": "奥本海默",
    "original": "Oppenheimer",
    "year": 2023,
    "aliases": [],
    "source": "https://www.bbfc.co.uk/release/oppenheimer-q29sbgvjdglvbjpwwc0xmda2mjm0",
    "notes": {
      "language": "有较强烈的粗俗用语。",
      "flashes": "来源所列版本注明有闪烁画面。"
    }
  },
  {
    "id": "jaws",
    "title": "大白鲨",
    "original": "Jaws",
    "year": 1975,
    "aliases": [],
    "source": "https://www.bbfc.co.uk/release/jaws-q29sbgvjdglvbjpwwc0yodqwmdm",
    "notes": {
      "fear": "有鲨鱼造成的持续威胁。",
      "injury": "有可见的伤口细节。",
      "language": "有轻度不雅用语。"
    }
  },
  {
    "id": "call-of-the-wild",
    "title": "野性的呼唤",
    "original": "The Call of the Wild",
    "year": 2020,
    "aliases": [],
    "source": "https://www.bbfc.co.uk/release/the-call-of-the-wild-q29sbgvjdglvbjpwwc00oty2nji",
    "notes": {
      "fear": "有轻度威胁场景。",
      "injury": "有轻微暴力画面。",
      "animals": "有狗受到威胁及动物之间的冲突。",
      "loss": "有哀伤与失去亲人的情节。"
    }
  }
];
