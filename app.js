/* 冒险岛结营庆典 —— 六周成长复盘工作台 */

/* ========== 六周完整数据 ========== */
const weeks = [
  {
    id: 1, gem: "勇气石", color: "#e53935", glow: "rgba(229,57,53,0.5)",
    gemImage: "./assets/gems/courage-ruby.svg",
    character: "小刺猬团团", emoji: "🦔",
    theme: "正视紧张情绪，拥有主动交友的勇气",
    story: "小刺猬团团站在陌生教室门口，内心紧张忐忑，不敢和别人说话。这是刚进入新环境大部分孩子都会有的感受。猫头鹰奶奶告诉团团：紧张不是胆小，是心里在保护你呢。",
    tool: "勇敢三件套：自我介绍 + 分享喜好 + 友好动作",
    challenges: [
      { day: "第2天", title: "紧张的影子", desc: "互相分享自己感到紧张的场景，学习倾听复述对方感受，明白大家都会紧张，自己并不特殊" },
      { day: "第4天", title: "勇气的配方", desc: "学习勇敢三件套社交公式，模拟陌生环境主动自我介绍、表达交友意愿，练习友好社交开场" },
      { day: "第6天", title: "传递勇气", desc: "换位思考，如果遇到开学哭泣、内心紧张的同学，运用本周学到的勇气方法安慰、主动陪伴他人" }
    ],
    harvest: "认识紧张情绪，熟练使用勇敢三件套主动交友，敢于主动开口认识新朋友。面对陌生环境不再胆怯，紧张时可以自我平复，能够共情情绪低落的同伴，主动安慰身边难过的小伙伴。"
  },
  {
    id: 2, gem: "表达石", color: "#2d8cff", glow: "rgba(45,140,255,0.5)",
    gemImage: "./assets/gems/expression-sapphire.svg",
    character: "小企鹅豆豆", emoji: "🐧",
    theme: "清晰表达内心渴望，学会不尴尬地融入集体游戏",
    story: "小企鹅豆豆看着其他小动物一起玩耍，内心特别渴望加入，却不知道怎么开口，只能独自站在一旁干着急。猫头鹰奶奶教了豆豆一个神奇的方法，一开口大家就欢迎了。",
    tool: "加入三步法：观察对方 → 寻找帮忙的事 → 礼貌开口",
    challenges: [
      { day: "第2天", title: "渴望的心跳", desc: "交流想参与别人游戏却不敢开口的经历，共情彼此渴望又胆怯的心情" },
      { day: "第4天", title: "打开大门的咒语", desc: "学习加入三步法：观察对方在做什么 → 寻找自己能帮忙的小事 → 礼貌开口提供帮助，情景模拟主动加入游戏" },
      { day: "第6天", title: "邀请小达人", desc: "头脑风暴多种融入集体的办法，思考如何帮助不敢加入人群的小伙伴顺利参与游戏" }
    ],
    harvest: "读懂渴望参与集体的心情，掌握加入三步法，不靠等待主动融入游戏。练习清晰完整表达内心想法，学会换位思考，发自内心欣赏并夸赞同伴，社交表达更加自信。"
  },
  {
    id: 3, gem: "友谊石", color: "#f5c542", glow: "rgba(245,197,66,0.5)",
    gemImage: "./assets/gems/friendship-topaz.svg",
    character: "小熊布布", emoji: "🐻",
    theme: "接纳被拒绝后的失落，建立抗挫心态，学会维护友谊",
    story: "小熊布布摆摊卖冰淇淋，没有小动物愿意购买，布布十分失落难过。猫头鹰奶奶开导它：大家只是不想要冰淇淋，并不是不喜欢小熊本身。区分「事情被拒绝」和「自己被否定」。",
    tool: "没关系三步法：深呼吸平复 → 自我安抚话术 → 转移寻找其他乐趣",
    challenges: [
      { day: "第2天", title: "被拒绝的味道", desc: "互相分享被他人拒绝的经历，说出当时难过、失落的心情，互相共情" },
      { day: "第4天", title: "没关系的魔法", desc: "学习没关系三步法，模拟主动加入被拒绝的场景，练习自我疏导：深呼吸 → 自我安抚 → 转移寻找其他乐趣" },
      { day: "第6天", title: "温暖小信使", desc: "思考安慰受挫同伴的方法，互相说出自己难过时希望听到的安慰话语，约定彼此的安抚方式" }
    ],
    harvest: "明白他人拒绝事情不等于否定自己，熟练运用没关系三步法疏导失落情绪。遭遇拒绝不会自卑封闭，既能独立安抚自己的负面情绪，也能找到合适方式安慰受挫的搭档。"
  },
  {
    id: 4, gem: "情绪石", color: "#22b865", glow: "rgba(34,184,101,0.5)",
    gemImage: "./assets/gems/emotion-emerald.svg",
    character: "松鼠蹦蹦、跳跳", emoji: "🐿️",
    theme: "接纳愤怒、委屈等负面情绪，冲突发生后好好沟通和解",
    story: "松鼠蹦蹦和跳跳因为争抢一颗大松果发生争吵，蹦蹦满心愤怒，跳跳委屈得说不出话，两个好朋友只会生闷气闹别扭。猫头鹰奶奶传授了温和表达情绪的沟通魔法。",
    tool: "我信息句式：我感到XX，因为你XX，我希望XX",
    challenges: [
      { day: "第2天", title: "生气的颜色", desc: "分享自己感到生气的场景，清晰说出生气的根源，理解生气是所有人都有的正常情绪" },
      { day: "第4天", title: "神奇的一句话", desc: "学习我信息沟通句式：我感到XX，因为你XX，我希望XX；模拟吵架场景，不用指责、吼叫，客观说出自身感受" },
      { day: "第6天", title: "和好的约定", desc: "一起思考安抚生气同伴的办法，双方定下专属冲突约定，以后闹情绪时该如何沟通" }
    ],
    harvest: "接纳生气、委屈等负面情绪，不通过哭闹发泄情绪。熟练使用我信息句式表达自身感受，发生冲突先平复情绪再沟通，掌握修复友谊的方法，温和化解和同伴之间的矛盾。"
  },
  {
    id: 5, gem: "自信石", color: "#ff8a1f", glow: "rgba(255,138,31,0.5)",
    gemImage: "./assets/gems/confidence-amber.svg",
    character: "长颈鹿高高", emoji: "🦒",
    theme: "化解嫉妒心理，学会欣赏他人、看见自身闪光点",
    story: "长颈鹿高高看到小兔子玲玲表现优秀、收获夸奖，心里酸酸的，产生嫉妒情绪。猫头鹰奶奶告诉它嫉妒是正常感受，并教它把嫉妒转化为欣赏与自我认可。",
    tool: "转化魔法：夸赞对方优点 + 虚心请教 + 发现自己独有长处",
    challenges: [
      { day: "第2天", title: "酸酸的感觉", desc: "分享看到别人更优秀时心里发酸的经历，接纳嫉妒这种真实情绪" },
      { day: "第4天", title: "变酸为甜", desc: "学习转化嫉妒魔法：夸赞对方优点、虚心请教，同时发现自己独有的长处；双人互相挖掘对方身上的闪光点并真诚夸奖" },
      { day: "第6天", title: "厉害发现信", desc: "互相书写「厉害发现信」，逐条列出对方的优点，留存信件建立自我价值认同感" }
    ],
    harvest: "接纳羡慕他人产生的嫉妒情绪，不盲目和别人对比、自我否定。学会真诚赞美同伴的闪光点，同时发掘自身长处，写下属于自己的厉害发现，建立稳定的自我认同感。"
  },
  {
    id: 6, gem: "智慧石", color: "#8646e8", glow: "rgba(134,70,232,0.5)",
    gemImage: "./assets/gems/wisdom-amethyst.svg",
    character: "全员小动物合集", emoji: "🌟",
    theme: "复盘全部成长收获，沉淀完整社交情绪智慧，奔赴小学新阶段",
    story: "六周闯关全部结束，小刺猬、小企鹅、小熊、松鼠、长颈鹿齐聚，在猫头鹰奶奶引导下回顾一路的成长，把六周学到的勇气、表达、交友、情绪管理、欣赏他人的技能整合为社交智慧，准备步入小学新环境。",
    tool: "三句祝福句式：我祝福你XX + 我会记得XX + 我希望我们XX",
    challenges: [
      { day: "第2天", title: "成长回放", desc: "双人完整回顾六周闯关故事、印象最深的搭档互动、自己最有成就感的高光时刻，互相肯定彼此的成长" },
      { day: "第4天", title: "三句心意", desc: "使用三句祝福句式交换心意：我祝福你XX、我会记得XX、我希望我们XX，给搭档送上长久陪伴的祝福" },
      { day: "第6天", title: "冒险岛纪念卡", desc: "制作冒险岛纪念卡，画出小动物、能量石、搭档；录制成长语音，分享自身变化、欣赏搭档的地方、小学后续约定" }
    ],
    harvest: "完整复盘六周学习的情绪调节、社交沟通工具，感恩搭档一路的陪伴。学会表达祝福、珍藏相处时光，拥有独立处理人际矛盾的能力，集齐六颗能量石，做好全面的入学心理准备。"
  }
];

/* ========== 专属奖状映射表（100张PDF） ========== */
const certificateList = [
  { name: "栩扬", partner: "园艺", pdf: "assets/certificates/001_栩扬.pdf", png: "assets/certificates/png/001.png" },
  { name: "南一", partner: "甜心（河北）", pdf: "assets/certificates/002_南一.pdf", png: "assets/certificates/png/002.png" },
  { name: "苗苗", partner: "诗诗", pdf: "assets/certificates/003_苗苗.pdf", png: "assets/certificates/png/003.png" },
  { name: "瑶瑶", partner: "烁烁", pdf: "assets/certificates/004_瑶瑶.pdf", png: "assets/certificates/png/004.png" },
  { name: "泰爵", partner: "璨璨", pdf: "assets/certificates/005_泰爵.pdf", png: "assets/certificates/png/005.png" },
  { name: "当当", partner: "嘉宇", pdf: "assets/certificates/006_当当.pdf", png: "assets/certificates/png/006.png" },
  { name: "牧牧", partner: "宸铭", pdf: "assets/certificates/007_牧牧.pdf", png: "assets/certificates/png/007.png" },
  { name: "冠儒", partner: "小六一", pdf: "assets/certificates/008_冠儒.pdf", png: "assets/certificates/png/008.png" },
  { name: "朋朋", partner: "硕果", pdf: "assets/certificates/009_朋朋.pdf", png: "assets/certificates/png/009.png" },
  { name: "皓皓", partner: "耀耀", pdf: "assets/certificates/010_皓皓.pdf", png: "assets/certificates/png/010.png" },
  { name: "睿睿", partner: "童柏文", pdf: "assets/certificates/011_睿睿.pdf", png: "assets/certificates/png/011.png" },
  { name: "丁一楠", partner: "团团", pdf: "assets/certificates/012_丁一楠.pdf", png: "assets/certificates/png/012.png" },
  { name: "晟晟", partner: "轩轩", pdf: "assets/certificates/013_晟晟.pdf", png: "assets/certificates/png/013.png" },
  { name: "米奇", partner: "云洲", pdf: "assets/certificates/014_米奇.pdf", png: "assets/certificates/png/014.png" },
  { name: "灵儿", partner: "烨烨", pdf: "assets/certificates/015_灵儿.pdf", png: "assets/certificates/png/015.png" },
  { name: "嘉嘉", partner: "睿睿", pdf: "assets/certificates/016_嘉嘉.pdf", png: "assets/certificates/png/016.png" },
  { name: "肉肉", partner: "奥利奥", pdf: "assets/certificates/017_肉肉.pdf", png: "assets/certificates/png/017.png" },
  { name: "糖豆", partner: "子昂", pdf: "assets/certificates/018_糖豆.pdf", png: "assets/certificates/png/018.png" },
  { name: "曾诗瑜", partner: "周玥瑶", pdf: "assets/certificates/019_曾诗瑜.pdf", png: "assets/certificates/png/019.png" },
  { name: "能能", partner: "俏俏", pdf: "assets/certificates/020_能能.pdf", png: "assets/certificates/png/020.png" },
  { name: "姜恩丞", partner: "展展", pdf: "assets/certificates/021_姜恩丞.pdf", png: "assets/certificates/png/021.png" },
  { name: "艾克", partner: "伊伊", pdf: "assets/certificates/022_艾克.pdf", png: "assets/certificates/png/022.png" },
  { name: "悦悦", partner: "甜心（榆林）", pdf: "assets/certificates/023_悦悦.pdf", png: "assets/certificates/png/023.png" },
  { name: "沐沐", partner: "木木", pdf: "assets/certificates/024_沐沐.pdf", png: "assets/certificates/png/024.png" },
  { name: "俊烽", partner: "浩浩", pdf: "assets/certificates/025_俊烽.pdf", png: "assets/certificates/png/025.png" },
  { name: "泓翊", partner: "夏天", pdf: "assets/certificates/026_泓翊.pdf", png: "assets/certificates/png/026.png" },
  { name: "关关", partner: "十三", pdf: "assets/certificates/027_关关.pdf", png: "assets/certificates/png/027.png" },
  { name: "多乐", partner: "浚棋", pdf: "assets/certificates/028_多乐.pdf", png: "assets/certificates/png/028.png" },
  { name: "亦堃", partner: "晨轩", pdf: "assets/certificates/029_亦堃.pdf", png: "assets/certificates/png/029.png" },
  { name: "林志贤", partner: "庄俊锐", pdf: "assets/certificates/030_林志贤.pdf", png: "assets/certificates/png/030.png" },
  { name: "王泽铭", partner: "柠萌", pdf: "assets/certificates/031_王泽铭.pdf", png: "assets/certificates/png/031.png" },
  { name: "煊煊", partner: "海豚", pdf: "assets/certificates/032_煊煊.pdf", png: "assets/certificates/png/032.png" },
  { name: "张章", partner: "庭安", pdf: "assets/certificates/033_张章.pdf", png: "assets/certificates/png/033.png" },
  { name: "恩恩", partner: "沐芝", pdf: "assets/certificates/034_恩恩.pdf", png: "assets/certificates/png/034.png" },
  { name: "柒柒", partner: "彤彤", pdf: "assets/certificates/035_柒柒.pdf", png: "assets/certificates/png/035.png" },
  { name: "祺祺", partner: "含含", pdf: "assets/certificates/036_祺祺.pdf", png: "assets/certificates/png/036.png" },
  { name: "妍妍", partner: "成成", pdf: "assets/certificates/037_妍妍.pdf", png: "assets/certificates/png/037.png" },
  { name: "艺博", partner: "希希", pdf: "assets/certificates/038_艺博.pdf", png: "assets/certificates/png/038.png" },
  { name: "君希", partner: "熙熙", pdf: "assets/certificates/039_君希.pdf", png: "assets/certificates/png/039.png" },
  { name: "糯米", partner: "墨墨", pdf: "assets/certificates/040_糯米.pdf", png: "assets/certificates/png/040.png" },
  { name: "海轩", partner: "斌斌", pdf: "assets/certificates/041_海轩.pdf", png: "assets/certificates/png/041.png" },
  { name: "汐汐", partner: "来来", pdf: "assets/certificates/042_汐汐.pdf", png: "assets/certificates/png/042.png" },
  { name: "玥玥", partner: "蓉宝", pdf: "assets/certificates/043_玥玥.pdf", png: "assets/certificates/png/043.png" },
  { name: "天天", partner: "羽桐", pdf: "assets/certificates/044_天天.pdf", png: "assets/certificates/png/044.png" },
  { name: "思谕", partner: "壮壮（西安）", pdf: "assets/certificates/045_思谕.pdf", png: "assets/certificates/png/045.png" },
  { name: "园艺", partner: "栩扬", pdf: "assets/certificates/046_园艺.pdf", png: "assets/certificates/png/046.png" },
  { name: "甜心（河北）", partner: "南一", pdf: "assets/certificates/047_甜心（河北）.pdf", png: "assets/certificates/png/047.png" },
  { name: "诗诗", partner: "苗苗", pdf: "assets/certificates/048_诗诗.pdf", png: "assets/certificates/png/048.png" },
  { name: "烁烁", partner: "瑶瑶", pdf: "assets/certificates/049_烁烁.pdf", png: "assets/certificates/png/049.png" },
  { name: "璨璨", partner: "泰爵", pdf: "assets/certificates/050_璨璨.pdf", png: "assets/certificates/png/050.png" },
  { name: "嘉宇", partner: "当当", pdf: "assets/certificates/051_嘉宇.pdf", png: "assets/certificates/png/051.png" },
  { name: "宸铭", partner: "牧牧", pdf: "assets/certificates/052_宸铭.pdf", png: "assets/certificates/png/052.png" },
  { name: "小六一", partner: "冠儒", pdf: "assets/certificates/053_小六一.pdf", png: "assets/certificates/png/053.png" },
  { name: "硕果", partner: "朋朋", pdf: "assets/certificates/054_硕果.pdf", png: "assets/certificates/png/054.png" },
  { name: "耀耀", partner: "皓皓", pdf: "assets/certificates/055_耀耀.pdf", png: "assets/certificates/png/055.png" },
  { name: "童柏文", partner: "睿睿", pdf: "assets/certificates/056_童柏文.pdf", png: "assets/certificates/png/056.png" },
  { name: "团团", partner: "丁一楠", pdf: "assets/certificates/057_团团.pdf", png: "assets/certificates/png/057.png" },
  { name: "轩轩", partner: "晟晟", pdf: "assets/certificates/058_轩轩.pdf", png: "assets/certificates/png/058.png" },
  { name: "云洲", partner: "米奇", pdf: "assets/certificates/059_云洲.pdf", png: "assets/certificates/png/059.png" },
  { name: "烨烨", partner: "灵儿", pdf: "assets/certificates/060_烨烨.pdf", png: "assets/certificates/png/060.png" },
  { name: "睿睿", partner: "嘉嘉", pdf: "assets/certificates/061_睿睿.pdf", png: "assets/certificates/png/061.png" },
  { name: "奥利奥", partner: "肉肉", pdf: "assets/certificates/062_奥利奥.pdf", png: "assets/certificates/png/062.png" },
  { name: "子昂", partner: "糖豆", pdf: "assets/certificates/063_子昂.pdf", png: "assets/certificates/png/063.png" },
  { name: "周玥瑶", partner: "曾诗瑜", pdf: "assets/certificates/064_周玥瑶.pdf", png: "assets/certificates/png/064.png" },
  { name: "俏俏", partner: "能能", pdf: "assets/certificates/065_俏俏.pdf", png: "assets/certificates/png/065.png" },
  { name: "展展", partner: "姜恩丞", pdf: "assets/certificates/066_展展.pdf", png: "assets/certificates/png/066.png" },
  { name: "伊伊", partner: "艾克", pdf: "assets/certificates/067_伊伊.pdf", png: "assets/certificates/png/067.png" },
  { name: "甜心（榆林）", partner: "悦悦", pdf: "assets/certificates/068_甜心（榆林）.pdf", png: "assets/certificates/png/068.png" },
  { name: "木木", partner: "沐沐", pdf: "assets/certificates/069_木木.pdf", png: "assets/certificates/png/069.png" },
  { name: "浩浩", partner: "俊烽", pdf: "assets/certificates/070_浩浩.pdf", png: "assets/certificates/png/070.png" },
  { name: "夏天", partner: "泓翊", pdf: "assets/certificates/071_夏天.pdf", png: "assets/certificates/png/071.png" },
  { name: "十三", partner: "关关", pdf: "assets/certificates/072_十三.pdf", png: "assets/certificates/png/072.png" },
  { name: "浚棋", partner: "多乐", pdf: "assets/certificates/073_浚棋.pdf", png: "assets/certificates/png/073.png" },
  { name: "晨轩", partner: "亦堃", pdf: "assets/certificates/074_晨轩.pdf", png: "assets/certificates/png/074.png" },
  { name: "庄俊锐", partner: "林志贤", pdf: "assets/certificates/075_庄俊锐.pdf", png: "assets/certificates/png/075.png" },
  { name: "柠萌", partner: "王泽铭", pdf: "assets/certificates/076_柠萌.pdf", png: "assets/certificates/png/076.png" },
  { name: "海豚", partner: "煊煊", pdf: "assets/certificates/077_海豚.pdf", png: "assets/certificates/png/077.png" },
  { name: "庭安", partner: "张章", pdf: "assets/certificates/078_庭安.pdf", png: "assets/certificates/png/078.png" },
  { name: "沐芝", partner: "恩恩", pdf: "assets/certificates/079_沐芝.pdf", png: "assets/certificates/png/079.png" },
  { name: "彤彤", partner: "柒柒", pdf: "assets/certificates/080_彤彤.pdf", png: "assets/certificates/png/080.png" },
  { name: "含含", partner: "祺祺", pdf: "assets/certificates/081_含含.pdf", png: "assets/certificates/png/081.png" },
  { name: "成成", partner: "妍妍", pdf: "assets/certificates/082_成成.pdf", png: "assets/certificates/png/082.png" },
  { name: "希希", partner: "艺博", pdf: "assets/certificates/083_希希.pdf", png: "assets/certificates/png/083.png" },
  { name: "熙熙", partner: "君希", pdf: "assets/certificates/084_熙熙.pdf", png: "assets/certificates/png/084.png" },
  { name: "墨墨", partner: "糯米", pdf: "assets/certificates/085_墨墨.pdf", png: "assets/certificates/png/085.png" },
  { name: "斌斌", partner: "海轩", pdf: "assets/certificates/086_斌斌.pdf", png: "assets/certificates/png/086.png" },
  { name: "来来", partner: "汐汐", pdf: "assets/certificates/087_来来.pdf", png: "assets/certificates/png/087.png" },
  { name: "蓉宝", partner: "玥玥", pdf: "assets/certificates/088_蓉宝.pdf", png: "assets/certificates/png/088.png" },
  { name: "羽桐", partner: "天天", pdf: "assets/certificates/089_羽桐.pdf", png: "assets/certificates/png/089.png" },
  { name: "壮壮（西安）", partner: "思谕", pdf: "assets/certificates/090_壮壮（西安）.pdf", png: "assets/certificates/png/090.png" },
  { name: "小咘", partner: "壮壮（上海）", pdf: "assets/certificates/091_小咘.pdf", png: "assets/certificates/png/091.png" },
  { name: "糖果", partner: "乔西", pdf: "assets/certificates/092_糖果.pdf", png: "assets/certificates/png/092.png" },
  { name: "果宝", partner: "熙雯", pdf: "assets/certificates/093_果宝.pdf", png: "assets/certificates/png/093.png" },
  { name: "小哆", partner: "希雯", pdf: "assets/certificates/094_小哆.pdf", png: "assets/certificates/png/094.png" },
  { name: "壮壮（上海）", partner: "小咘", pdf: "assets/certificates/095_壮壮（上海）.pdf", png: "assets/certificates/png/095.png" },
  { name: "乔西", partner: "糖果", pdf: "assets/certificates/096_乔西.pdf", png: "assets/certificates/png/096.png" },
  { name: "熙雯", partner: "果宝", pdf: "assets/certificates/097_熙雯.pdf", png: "assets/certificates/png/097.png" },
  { name: "希雯", partner: "小哆", pdf: "assets/certificates/098_希雯.pdf", png: "assets/certificates/png/098.png" },
  { name: "璟儿", partner: "", pdf: "assets/certificates/099_璟儿.pdf", png: "assets/certificates/png/099.png" },
  { name: "溪溪", partner: "", pdf: "assets/certificates/100_溪溪.pdf", png: "assets/certificates/png/100.png" },
];

/* ========== 状态管理 ========== */
const STORAGE_KEY = "ceremony_stones_v2";
let litStones = new Set();
let certName = "";
let currentViewingWeek = null;

/* ========== 工具函数 ========== */
const $ = (sel) => document.querySelector(sel);

function saveProgress() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify([...litStones])); } catch(e) {}
}

function loadProgress() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) litStones = new Set(JSON.parse(saved));
  } catch(e) {}
}

/* ========== 渲染能量石 ========== */
function renderStones() {
  const container = $("#stonePath");
  container.innerHTML = weeks.map(w => {
    const isLit = litStones.has(w.id);
    return `
      <div class="stone ${isLit ? "lit" : ""}" data-week="${w.id}"
           style="--stone-color:${w.color};--stone-glow:${w.glow}">
        <div class="stone-inner">
          <img src="${w.gemImage}" alt="${w.gem}" class="stone-gem" />
          <div class="stone-check">✓</div>
        </div>
        <span class="stone-label">第${w.id}周</span>
        <span class="stone-name">${w.gem}</span>
      </div>`;
  }).join("");

  container.querySelectorAll(".stone").forEach(stone => {
    stone.addEventListener("click", () => {
      const weekId = parseInt(stone.dataset.week);
      currentViewingWeek = weekId;
      showStoneDetail(weekId);
    });
  });
}

/* ========== 点亮能量石（看完故事后调用） ========== */
function lightStone(weekId) {
  if (!litStones.has(weekId)) {
    litStones.add(weekId);
    saveProgress();
    updateStoneVisual(weekId);
    updateProgress();
    playSFX("./assets/audio/gem-glow.mp3");
    if (litStones.size === 6) {
      setTimeout(() => showCelebration(), 600);
    }
  }
}

function updateStoneVisual(weekId) {
  const stone = document.querySelector(`.stone[data-week="${weekId}"]`);
  if (stone) stone.classList.add("lit");
  const lockGem = document.querySelector(`.lock-gem-item[data-week="${weekId}"]`);
  if (lockGem) {
    const w = weeks.find(x => x.id === weekId);
    lockGem.classList.add("lit");
    lockGem.style.setProperty("--gem-c", w.color);
  }
}

/* ========== 更新进度 ========== */
function updateProgress() {
  $("#litCount").textContent = litStones.size;
  $("#progressFill").style.width = (litStones.size / 6 * 100) + "%";
}

/* ========== 渲染锁定区宝石指示器（已废弃，保留兼容） ========== */
function renderLockGems() {
  const container = $("#lockGems");
  if (!container) return;
  container.innerHTML = weeks.map(w => {
    const isLit = litStones.has(w.id);
    return `<div class="lock-gem-item ${isLit ? "lit" : ""}" data-week="${w.id}"
                 style="--gem-c:${w.color}"></div>`;
  }).join("");
}

/* ========== 故事弹窗 ========== */
function showStoneDetail(weekId) {
  const w = weeks.find(x => x.id === weekId);
  if (!w) return;

  const challengeHTML = w.challenges.map(c => `
    <div class="mc-challenge-item">
      <div class="ci-day">${c.day} · ${c.title}</div>
      <div class="ci-desc">${c.desc}</div>
    </div>`).join("");

  $("#modalContent").innerHTML = `
    <div class="mc-header">
      <div class="mc-gem-circle" style="background:${w.color}20">
        <img src="${w.gemImage}" alt="${w.gem}" />
      </div>
      <div class="mc-week">第${w.id}周</div>
      <div class="mc-gem-name" style="color:${w.color}">${w.gem}</div>
      <div class="mc-character"><span class="emoji">${w.emoji}</span> ${w.character}</div>
    </div>

    <div class="mc-section">
      <strong>📖 故事背景</strong>
      <p>${w.story}</p>
    </div>

    <div class="mc-section gold">
      <strong>🎯 本周主题</strong>
      <p>${w.theme}</p>
    </div>

    <div class="mc-section blue">
      <strong>🛠️ 沟通工具</strong>
      <p>${w.tool}</p>
    </div>

    <div class="mc-challenges">
      <strong style="display:block;font-size:13px;color:var(--forest-dark);margin-bottom:10px;">🤝 搭档闯关任务</strong>
      ${challengeHTML}
    </div>

    <div class="mc-harvest">
      <strong>🌟 成长收获</strong>
      <p>${w.harvest}</p>
    </div>

    <div style="text-align:center;margin-top:16px;padding:14px;border-radius:12px;background:var(--mint);font-size:13px;color:var(--forest-dark);">
      ${litStones.has(w.id)
        ? "✓ 这颗能量石已点亮"
        : "📖 关闭本页后，这颗能量石将自动点亮"}
      ${litStones.size < 6
        ? `<br/>已点亮 ${litStones.size}/6 颗，还需 ${6 - litStones.size} 颗解锁奖状`
        : ""}
    </div>
  `;

  $("#modalOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
  /* 弹窗打开时隐藏音乐按钮，避免挡住右上角关闭按钮 */
  const mt = $("#musicToggle");
  if (mt) mt.style.display = "none";
}

function closeModal() {
  $("#modalOverlay").classList.remove("active");
  document.body.style.overflow = "";
  /* 弹窗关闭时恢复音乐按钮 */
  const mt = $("#musicToggle");
  if (mt) mt.style.display = "";
  /* 关闭弹窗时，点亮当前查看的宝石（看完即点亮） */
  if (currentViewingWeek !== null) {
    lightStone(currentViewingWeek);
    currentViewingWeek = null;
  }
}

/* ========== 通关庆祝弹窗 ========== */
function showCelebration() {
  $("#celebrationOverlay").classList.add("active");
  document.body.style.overflow = "hidden";
  /* 弹窗打开时隐藏音乐按钮 */
  const mt = $("#musicToggle");
  if (mt) mt.style.display = "none";
  playSFX("./assets/audio/win.mp3");
  launchConfetti();
}

function closeCelebration() {
  $("#celebrationOverlay").classList.remove("active");
  document.body.style.overflow = "";
  /* 弹窗关闭时恢复音乐按钮 */
  const mt = $("#musicToggle");
  if (mt) mt.style.display = "";
  /* 解锁奖状区 */
  $("#certificateSection").style.display = "block";
  $("#certificateSection").classList.add("cert-unlocked");
  setTimeout(() => {
    $("#certificateSection").scrollIntoView({ behavior: "smooth", block: "start" });
  }, 300);
}

/* ========== 五彩纸屑 ========== */
function launchConfetti() {
  const colors = ["#e53935","#2d8cff","#f5c542","#22b865","#ff8a1f","#8646e8","#f7b733","#ff7197"];
  for (let i = 0; i < 60; i++) {
    const piece = document.createElement("div");
    piece.className = "confetti-piece";
    piece.style.left = Math.random() * 100 + "%";
    piece.style.background = colors[Math.floor(Math.random() * colors.length)];
    piece.style.width = (6 + Math.random() * 8) + "px";
    piece.style.height = (6 + Math.random() * 8) + "px";
    piece.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    piece.style.animationDuration = (2 + Math.random() * 2) + "s";
    piece.style.animationDelay = Math.random() * 0.5 + "s";
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 4500);
  }
}

/* ========== 查找奖状/搭档 ========== */
function findCertificate(name) {
  const trimmed = name.trim();
  if (!trimmed) return [];
  /* 精确匹配优先 */
  const exact = certificateList.filter(c => c.name === trimmed);
  if (exact.length) return exact;
  /* 模糊匹配：包含关系 */
  const fuzzy = certificateList.filter(c =>
    c.name.includes(trimmed) || trimmed.includes(c.name)
  );
  return fuzzy;
}

function searchPartner() {
  const name = $("#partnerSearch").value.trim();
  const result = $("#partnerResult");
  if (!name) {
    result.style.display = "block";
    result.innerHTML = '<p style="color:var(--muted);font-size:14px;">请输入名字</p>';
    return;
  }
  const matches = findCertificate(name);
  result.style.display = "block";
  if (matches.length === 0) {
    result.innerHTML = `<p style="color:var(--muted);font-size:14px;">未找到「${name}」，请检查名字是否正确</p>`;
  } else if (matches.length === 1) {
    const m = matches[0];
    if (m.partner) {
      result.innerHTML = `
        <div class="pr-character">🤝</div>
        <div class="pr-name">${m.name}</div>
        <div class="pr-arrow">⬇</div>
        <div class="pr-partner">闯关搭档：<strong>${m.partner}</strong></div>`;
    } else {
      result.innerHTML = `
        <div class="pr-character">🌟</div>
        <div class="pr-name">${m.name}</div>
        <div class="pr-partner">单独闯关的小勇士！</div>`;
    }
  } else {
    /* 多个同名结果 */
    result.innerHTML = `
      <div class="pr-character">🔍</div>
      <p style="font-size:14px;margin-bottom:10px;">找到 ${matches.length} 位「${name}」，请确认搭档：</p>
      ${matches.map(m => `
        <div style="padding:10px;margin:6px 0;border-radius:10px;background:var(--mint);font-size:14px;">
          <strong>${m.name}</strong>${m.partner ? ` · 搭档：${m.partner}` : ' · 无搭档'}
        </div>`).join("")}
    `;
  }
}

/* ========== 奖状匹配与展示（PDF专属奖状） ========== */
let currentCert = null;

function handleGenerateCert() {
  const name = $("#certName").value.trim();
  if (!name) {
    /* 输入为空时，输入框震动提示 */
    const input = $("#certName");
    input.style.animation = "none";
    input.offsetHeight;
    input.style.animation = "inputShake 0.4s ease";
    input.focus();
    return;
  }
  const matches = findCertificate(name);
  const hint = $("#partnerHint");

  if (matches.length === 0) {
    /* 未找到：红色醒目提示 + 模糊建议 */
    $("#certPreviewWrap").style.display = "none";
    hint.style.display = "block";
    hint.className = "cert-partner-hint hint-error";

    /* 寻找相似名字建议 */
    const suggestions = certificateList
      .filter(c => {
        const n = c.name;
        return n.charAt(0) === name.charAt(0) ||
               n.includes(name.charAt(0)) ||
               name.includes(n.charAt(0));
      })
      .map(c => c.name)
      .slice(0, 3);
    const uniqueSuggestions = [...new Set(suggestions)];

    hint.innerHTML = `❌ 未找到「${name}」的专属奖状，请检查名字是否正确` +
      (uniqueSuggestions.length ? `<br/>💡 您是否要找：<strong>${uniqueSuggestions.join("、")}</strong>` : "");

    /* 滚动到提示位置 */
    setTimeout(() => {
      hint.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 100);
    return;
  }

  /* 成功匹配 */
  currentCert = matches[0];
  certName = currentCert.name;

  /* 显示PNG预览图（点击可看大图，方便长按保存） */
  $("#certPreview").innerHTML = `<img src="${currentCert.png}" alt="${certName}的结营奖状" title="点击查看大图" />`;
  $("#certPreview").onclick = () => window.open(currentCert.png, "_blank");
  $("#certPreviewWrap").style.display = "block";

  /* 搭档提示 */
  hint.className = "cert-partner-hint";
  if (matches.length > 1) {
    hint.style.display = "block";
    hint.innerHTML = `🔍 找到 ${matches.length} 位「${name}」，已显示第一张（搭档：${currentCert.partner || "无"}）。如需切换，请输入完整名字`;
  } else if (currentCert.partner) {
    hint.style.display = "block";
    hint.innerHTML = `🤝 闯关搭档：<strong>${currentCert.partner}</strong>`;
  } else {
    hint.style.display = "block";
    hint.innerHTML = `🌟 单独闯关的小勇士！`;
  }

  setTimeout(() => {
    $("#certPreviewWrap").scrollIntoView({ behavior: "smooth", block: "center" });
  }, 200);
}

async function downloadPNG() {
  if (!currentCert) return;
  const btn = $("#downloadPNG");
  const original = btn.textContent;
  btn.textContent = "⏳ 正在准备图片...";
  try {
    const resp = await fetch(currentCert.png);
    if (!resp.ok) throw new Error("fetch failed");
    const blob = await resp.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${certName}-冒险岛结营证书.png`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    btn.textContent = "✅ 已开始下载";
  } catch (e) {
    /* iOS 老版本兜底：新窗口打开原图，提示长按保存 */
    window.open(currentCert.png, "_blank");
    btn.textContent = "📸 长按图片可保存";
  }
  setTimeout(() => { btn.textContent = original; }, 2600);
}

async function downloadPDF() {
  if (!currentCert) return;
  const btn = $("#downloadPDF");
  const original = btn.textContent;
  btn.textContent = "⏳ 正在准备PDF...";
  try {
    const resp = await fetch(currentCert.pdf);
    if (!resp.ok) throw new Error("fetch failed");
    const blob = await resp.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${certName}-冒险岛结营证书.pdf`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 5000);
    btn.textContent = "✅ 已开始下载";
  } catch (e) {
    window.open(currentCert.pdf, "_blank");
    btn.textContent = "📄 已在新窗口打开";
  }
  setTimeout(() => { btn.textContent = original; }, 2600);
}

/* ========== 背景音乐与音效 ========== */
const audioCtx = window.AudioContext || window.webkitAudioContext;
let audioPlayer = audioCtx ? new audioCtx() : null;
let bgmBuffer = null;
let bgmSource = null;
let bgmGain = null;
let bgmPlaying = false;
let audioUnlocked = false;
let bgmReady = false;   // BGM 是否已解码完成
let bgmLoading = false; // 正在加载中

const MUSIC_PREF = "island_music_on_v1";

function preloadAudio() {
  if (!audioPlayer) return;
  bgmLoading = true;
  fetch("./assets/audio/bgm.mp3")
    .then(r => r.arrayBuffer())
    .then(buf => audioPlayer.decodeAudioData(buf))
    .then(d => {
      bgmBuffer = d;
      bgmReady = true;
      bgmLoading = false;
      /* 若用户已想开音乐但当时没加载完，加载完自动开始播放 */
      if (audioUnlocked && wantBGM && audioPlayer.state === "running") {
        playBGM();
      }
    })
    .catch(() => { bgmLoading = false; });
}

/* 用户是否希望播放BGM（可能因未加载完而暂未真正播放） */
let wantBGM = true;

function playBGM() {
  if (!audioPlayer || !bgmBuffer || bgmPlaying) return;
  bgmSource = audioPlayer.createBufferSource();
  bgmSource.buffer = bgmBuffer;
  bgmSource.loop = true;
  bgmGain = audioPlayer.createGain();
  bgmGain.gain.value = 0.5;
  bgmSource.connect(bgmGain).connect(audioPlayer.destination);
  bgmSource.start();
  bgmPlaying = true;
}

function stopBGM() {
  if (bgmSource) { try { bgmSource.stop(); } catch(e) {} bgmSource = null; }
  bgmPlaying = false;
}

function setMusicOn(on) {
  wantBGM = on;
  try { localStorage.setItem(MUSIC_PREF, on ? "1" : "0"); } catch(e) {}
  const btn = $("#musicToggle");
  if (on) {
    if (bgmLoading) {
      /* 还在加载：显示加载状态，加载完会自动播放 */
      btn.textContent = "⏳";
      btn.classList.remove("muted");
      btn.classList.add("playing");
    } else {
      playBGM();
      btn.classList.remove("muted"); btn.classList.add("playing"); btn.textContent = "🎵";
    }
  } else {
    stopBGM(); btn.classList.add("muted"); btn.classList.remove("playing"); btn.textContent = "🔇";
  }
}

function toggleMusic() {
  if (!audioPlayer) return;
  if (audioPlayer.state === "suspended") audioPlayer.resume().catch(()=>{});
  const on = !bgmPlaying;
  setMusicOn(on);
}

/* 播放一次性音效 */
function playSFX(file) {
  if (!audioPlayer || audioPlayer.state === "suspended") return;
  fetch(file)
    .then(r => r.arrayBuffer())
    .then(buf => audioPlayer.decodeAudioData(buf))
    .then(b => {
      const src = audioPlayer.createBufferSource();
      src.buffer = b;
      const g = audioPlayer.createGain();
      g.gain.value = 0.8;
      src.connect(g).connect(audioPlayer.destination);
      src.start();
    })
    .catch(() => {});
}

function unlockAudio() {
  if (!audioPlayer || audioUnlocked) return;
  if (audioPlayer.state === "suspended") audioPlayer.resume().catch(()=>{});
  audioUnlocked = true;
  let wantOn = true;
  try { wantOn = localStorage.getItem(MUSIC_PREF) !== "0"; } catch(e) {}
  if (wantOn) setMusicOn(true);
}

/* ========== 初始化 ========== */
function init() {
  loadProgress();
  renderStones();
  updateProgress();

  /* 音频初始化 */
  preloadAudio();
  let savedMusic = true;
  try { savedMusic = localStorage.getItem(MUSIC_PREF) !== "0"; } catch(e) {}
  const btn = $("#musicToggle");
  if (!savedMusic) { btn.classList.add("muted"); btn.textContent = "🔇"; }
  btn.addEventListener("click", toggleMusic);
  document.addEventListener("click", unlockAudio, { once: true });
  document.addEventListener("touchstart", unlockAudio, { once: true });
  document.addEventListener("scroll", unlockAudio, { once: true });

  /* 如果已全部点亮，显示奖状区 */
  if (litStones.size === 6) {
    $("#certificateSection").style.display = "block";
  }

  /* 事件绑定 */
  $("#modalClose").addEventListener("click", closeModal);
  $("#modalOverlay").addEventListener("click", (e) => {
    if (e.target === $("#modalOverlay")) closeModal();
  });
  $("#celebrationBtn").addEventListener("click", closeCelebration);
  $("#generateCert").addEventListener("click", handleGenerateCert);
  $("#downloadPNG").addEventListener("click", downloadPNG);
  $("#downloadPDF").addEventListener("click", downloadPDF);
  $("#searchPartner").addEventListener("click", searchPartner);
  $("#partnerSearch").addEventListener("keypress", (e) => {
    if (e.key === "Enter") searchPartner();
  });
  $("#certName").addEventListener("keypress", (e) => {
    if (e.key === "Enter") handleGenerateCert();
  });

  /* Service Worker 更新检测 */
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.addEventListener("controllerchange", () => {
      window.location.reload();
    });
  }
}

/* 注册 Service Worker */
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}

document.addEventListener("DOMContentLoaded", init);
