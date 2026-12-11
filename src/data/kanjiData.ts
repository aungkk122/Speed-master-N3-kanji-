// Auto-generated complete Speed Master JLPT N3 Kanji dataset (405 Kanji, 1,310 Vocabulary items)
export interface KanjiVocab {
  word: string;
  cleanWord: string;
  reading: string;
  cleanReading: string;
  romaji: string;
  meaning: string;
}

export interface KanjiSentence {
  jp: string;
  furigana: string;
  mm: string;
}

export interface KanjiItem {
  id: number;
  kanji: string;
  strokes: number;
  onyomi: string;
  kunyomi: string;
  english: string;
  romaji: string;
  category: string;
  categoryJp: string;
  categoryMm: string;
  vocab: KanjiVocab[];
  sentences: [KanjiSentence, KanjiSentence];
}

export interface KanjiCategoryMeta {
  id: string;
  name: string;
  nameJp: string;
  nameMm: string;
  range: string;
}

export const KANJI_CATEGORIES: KanjiCategoryMeta[] = [
  {
    "id": "ALL",
    "name": "All 405 Kanji",
    "nameJp": "全405漢字",
    "nameMm": "ခန်းဂျီးအားလုံး (၄၀၅ လုံး)",
    "range": "1–405"
  },
  {
    "id": "Transportation & Travel",
    "name": "Transportation & Travel",
    "nameJp": "交通・旅行・宿泊",
    "nameMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "range": "1–35"
  },
  {
    "id": "Railways, Tickets & Finance",
    "name": "Railways, Tickets & Finance",
    "nameJp": "鉄道・切符・会計",
    "nameMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "range": "36–70"
  },
  {
    "id": "Traffic, Roads & Daily Life",
    "name": "Traffic, Roads & Daily Life",
    "nameJp": "道路・交通・日常",
    "nameMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "range": "71–105"
  },
  {
    "id": "Delivery, Housing & Appliances",
    "name": "Delivery, Housing & Appliances",
    "nameJp": "宅配・住居・家電",
    "nameMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "range": "106–139"
  },
  {
    "id": "Education, Study & Information",
    "name": "Education, Study & Information",
    "nameJp": "教育・学習・情報",
    "nameMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "range": "140–175"
  },
  {
    "id": "Sports, Health & Medical Care",
    "name": "Sports, Health & Medical Care",
    "nameJp": "スポーツ・健康・医療",
    "nameMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "range": "176–214"
  },
  {
    "id": "Emotions, Relations & Qualities",
    "name": "Emotions, Relations & Qualities",
    "nameJp": "感情・人間関係・性質",
    "nameMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "range": "215–251"
  },
  {
    "id": "Actions, Movement & Weather",
    "name": "Actions, Movement & Weather",
    "nameJp": "動作・移動・気象",
    "nameMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "range": "252–270"
  },
  {
    "id": "Nature, Environment & Geography",
    "name": "Nature, Environment & Geography",
    "nameJp": "自然・環境・地理",
    "nameMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "range": "271–310"
  },
  {
    "id": "Culture, Society & Arts",
    "name": "Culture, Society & Arts",
    "nameJp": "暮らし・文化・芸術",
    "nameMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "range": "311–351"
  },
  {
    "id": "Work, Business & Economy",
    "name": "Work, Business & Economy",
    "nameJp": "仕事・経済・貿易",
    "nameMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "range": "352–380"
  },
  {
    "id": "Politics, Proportions & Family",
    "name": "Politics, Proportions & Family",
    "nameJp": "政治・割合・家族",
    "nameMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "range": "381–405"
  }
];

export const kanjiData: KanjiItem[] = [
  {
    "id": 1,
    "kanji": "飛",
    "strokes": 9,
    "onyomi": "ヒ",
    "kunyomi": "と-ぶ",
    "english": "fly, flight, aviation",
    "romaji": "hi tobu hikoujou hikouki",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "飛ぶ",
        "cleanWord": "飛ぶ",
        "reading": "とぶ",
        "cleanReading": "とぶ",
        "romaji": "tobu",
        "meaning": "ပျံသန်းသည်"
      },
      {
        "word": "飛行場",
        "cleanWord": "飛行場",
        "reading": "ひこうじょう",
        "cleanReading": "ひこうじょう",
        "romaji": "hikoujou",
        "meaning": "လေယာဉ်ကွင်း"
      },
      {
        "word": "飛行機",
        "cleanWord": "飛行機",
        "reading": "ひこうき",
        "cleanReading": "ひこうき",
        "romaji": "hikouki",
        "meaning": "လေယာဉ်ပျံ"
      }
    ],
    "sentences": [
      {
        "jp": "白い鳥が青い空を高く飛ぶのを見ました。",
        "furigana": "しろい とり が あおい そら を たかく とぶ の を みました。",
        "mm": "အဖြူရောင်ငှက်တစ်ကောင်သည် အပြာရောင်ကောင်းကင်ပေါ်တွင် အမြင့်ကြီးပျံသန်းနေသည်ကို မြင်ခဲ့ရသည်။"
      },
      {
        "jp": "新しい飛行場が町の近くにできました。",
        "furigana": "あたらしい ひこうじょう が まち の ちかく に できました。",
        "mm": "မြို့အနီးတွင် လေယာဉ်ကွင်းအသစ်တစ်ခု တည်ဆောက်ပြီးစီးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 2,
    "kanji": "機",
    "strokes": 16,
    "onyomi": "キ",
    "kunyomi": "—",
    "english": "machine, aircraft, opportunity",
    "romaji": "ki kikai sentakuki kopi-ki",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "機械",
        "cleanWord": "機械",
        "reading": "きかい",
        "cleanReading": "きかい",
        "romaji": "kikai",
        "meaning": "စက်"
      },
      {
        "word": "洗濯機",
        "cleanWord": "洗濯機",
        "reading": "せんたくき",
        "cleanReading": "せんたくき",
        "romaji": "sentakuki",
        "meaning": "အဝတ်လျှော်စက်"
      },
      {
        "word": "コピー機",
        "cleanWord": "コピー機",
        "reading": "コピーき",
        "cleanReading": "コピーき",
        "romaji": "kopi-ki",
        "meaning": "မိတ္တူကူးစက်"
      },
      {
        "word": "機会",
        "cleanWord": "機会",
        "reading": "きかい",
        "cleanReading": "きかい",
        "romaji": "kikai",
        "meaning": "အခွင့်အရေး"
      }
    ],
    "sentences": [
      {
        "jp": "工場の新しい機械はとても静かに動きます。",
        "furigana": "こうじょう の あたらしい きかい は とても しずか に うごきます。",
        "mm": "စက်ရုံရှိ စက်အသစ်သည် အလွန်တိတ်ဆိတ်စွာ လည်ပတ်အလုပ်လုပ်သည်။"
      },
      {
        "jp": "毎週末に洗濯機でシーツを洗っています。",
        "furigana": "まいしゅうまつ に せんたくき で しーつ を あらっています。",
        "mm": "အပတ်စဉ် စနေတနင်္ဂနွေတိုင်း အဝတ်လျှော်စက်ဖြင့် အိပ်ရာခင်းများကို လျှော်လေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 3,
    "kanji": "空",
    "strokes": 8,
    "onyomi": "クウ",
    "kunyomi": "そら ・ あ-く ・ あ-ける",
    "english": "sky, air, empty, airport",
    "romaji": "kuu sora aku akeru kuukou kuuki",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "(~が)空く",
        "cleanWord": "空く",
        "reading": "あく",
        "cleanReading": "あく",
        "romaji": "aku",
        "meaning": "~လစ်လပ်သည်"
      },
      {
        "word": "(~を)空ける",
        "cleanWord": "空ける",
        "reading": "あける",
        "cleanReading": "あける",
        "romaji": "akeru",
        "meaning": "~လစ်လပ်အောင်လုပ်သည်"
      },
      {
        "word": "空港",
        "cleanWord": "空港",
        "reading": "くうこう",
        "cleanReading": "くうこう",
        "romaji": "kuukou",
        "meaning": "လေဆိပ်"
      },
      {
        "word": "空気",
        "cleanWord": "空気",
        "reading": "くうき",
        "cleanReading": "くうき",
        "romaji": "kuuki",
        "meaning": "လေ"
      },
      {
        "word": "空",
        "cleanWord": "空",
        "reading": "そら",
        "cleanReading": "そら",
        "romaji": "sora",
        "meaning": "ကောင်းကင်"
      }
    ],
    "sentences": [
      {
        "jp": "平日の午後は電車が空くので、座りやすいです。",
        "furigana": "へいじつ の ごご は でんしゃ が すく ので、すわりやすい です。",
        "mm": "ကြားရက် မွန်းလွဲပိုင်းတွင် ရထားချောင်သောကြောင့် ထိုင်ခုံရလွယ်ကူသည်။"
      },
      {
        "jp": "会議のために午後の予定を空けることにしました。",
        "furigana": "かいぎ の ため に ごご の よてい を あける こと に しました。",
        "mm": "အစည်းအဝေးအတွက် မွန်းလွဲပိုင်း အချိန်ဇယားကို အားထားရန် ဆုံးဖြတ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 4,
    "kanji": "港",
    "strokes": 12,
    "onyomi": "コウ",
    "kunyomi": "みなと",
    "english": "harbor, port",
    "romaji": "kou minato minatomachi yokohamakou",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "港",
        "cleanWord": "港",
        "reading": "みなと",
        "cleanReading": "みなと",
        "romaji": "minato",
        "meaning": "ဆိပ်ကမ်း"
      },
      {
        "word": "港町",
        "cleanWord": "港町",
        "reading": "みなとまち",
        "cleanReading": "みなとまち",
        "romaji": "minatomachi",
        "meaning": "ဆိပ်ကမ်းမြို့"
      },
      {
        "word": "横浜港",
        "cleanWord": "横浜港",
        "reading": "よこはまこう",
        "cleanReading": "よこはまこう",
        "romaji": "yokohamakou",
        "meaning": "YOKOHAMA ဆိပ်ကမ်း"
      }
    ],
    "sentences": [
      {
        "jp": "休みの日に港へ行って大きな船を見ました。",
        "furigana": "やすみ の ひ に みなと へ いって おおきな ふね を みました。",
        "mm": "အားလပ်ရက်တွင် ဆိပ်ကမ်းသို့သွား၍ သင်္ဘောကြီးများကို ကြည့်ရှုခဲ့သည်။"
      },
      {
        "jp": "ここは新鮮な魚がおいしい有名な港町です。",
        "furigana": "ここ は しんせん な さかな が おいしい ゆうめい な みなとまち です。",
        "mm": "ဤနေရာသည် လတ်ဆတ်သောငါးများ အရသာရှိသည့် နာမည်ကြီးဆိပ်ကမ်းမြို့ ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 5,
    "kanji": "預",
    "strokes": 13,
    "onyomi": "ヨ",
    "kunyomi": "あず-ける ・ あず-かる",
    "english": "deposit, entrust, leave in care",
    "romaji": "yo azukeru azukaru yokin",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "預ける",
        "cleanWord": "預ける",
        "reading": "あずける",
        "cleanReading": "あずける",
        "romaji": "azukeru",
        "meaning": "အပ်နှံသည်၊ တာဝန်လွှဲပေးသည်၊ အမှီသတ်ပြုသည်"
      },
      {
        "word": "預かる",
        "cleanWord": "預かる",
        "reading": "あずかる",
        "cleanReading": "あずかる",
        "romaji": "azukaru",
        "meaning": "ထိန်းသိမ်းသည်၊ တာဝန်လွှဲအပ်ခြင်းခံရသည်။"
      },
      {
        "word": "預金",
        "cleanWord": "預金",
        "reading": "よきん",
        "cleanReading": "よきん",
        "romaji": "yokin",
        "meaning": "စုငွေ၊ အပ်ငွေ"
      }
    ],
    "sentences": [
      {
        "jp": "ホテルのフロントに大きい荷物を預けることができます。",
        "furigana": "ほてる の ふろんと に おおきい にもつ を あずける こと が できます。",
        "mm": "ဟိုတယ်ကောင်တာတွင် ကြီးမားသော ခရီးဆောင်အိတ်များကို အပ်နှံထားနိုင်ပါသည်။"
      },
      {
        "jp": "旅行の間、友達の犬を家で預かることになりました。",
        "furigana": "りょこう の あいだ、ともだち の いぬ を いえ で あずかる こと に なりました。",
        "mm": "ခရီးသွားနေစဉ်အတွင်း သူငယ်ချင်း၏ခွေးကို အိမ်တွင် ခေတ္တထိန်းသိမ်းပေးရန် ဖြစ်လာသည်။"
      }
    ]
  },
  {
    "id": 6,
    "kanji": "込",
    "strokes": 5,
    "onyomi": "—",
    "kunyomi": "こ-む",
    "english": "crowded, include, apply",
    "romaji": "komu komutomo書ku mochikomu moushikomu moushikomisho",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "込む",
        "cleanWord": "込む",
        "reading": "こむ (混む)とも書く",
        "cleanReading": "こむとも書く",
        "romaji": "komutomo書ku",
        "meaning": "ပြည့်ကျပ်သည်"
      },
      {
        "word": "持ち込む",
        "cleanWord": "持ち込む",
        "reading": "もちこむ",
        "cleanReading": "もちこむ",
        "romaji": "mochikomu",
        "meaning": "ယူလာသည်၊ သယ်လာသည်"
      },
      {
        "word": "申し込む",
        "cleanWord": "申し込む",
        "reading": "もうしこむ",
        "cleanReading": "もうしこむ",
        "romaji": "moushikomu",
        "meaning": "လျှောက်လွှာတင်သည်"
      },
      {
        "word": "申込書",
        "cleanWord": "申込書",
        "reading": "もうしこみしょ",
        "cleanReading": "もうしこみしょ",
        "romaji": "moushikomisho",
        "meaning": "ဖောင်၊ လျှောက်လွှာ"
      }
    ],
    "sentences": [
      {
        "jp": "朝の通勤時間は駅がとても込むので、少し早く出ます。",
        "furigana": "あさ の つうきん じかん は えき が とても こむ ので、すこし はやく でます。",
        "mm": "မနက်ပိုင်း အလုပ်သွားချိန်တွင် ဘူတာရုံအလွန်ကျပ်သောကြောင့် အနည်းငယ်စောထွက်သည်။"
      },
      {
        "jp": "美術館の中に飲み物を持ち込むことはできません。",
        "furigana": "びじゅつかん の なか に のみもの を もちこむ こと は できません。",
        "mm": "အနုပညာပြတိုက်အတွင်းသို့ သောက်စရာများ ယူဆောင်ဝင်ရောက်ခွင့် မပြုပါ။"
      }
    ]
  },
  {
    "id": 7,
    "kanji": "荷",
    "strokes": 10,
    "onyomi": "—",
    "kunyomi": "に",
    "english": "luggage, baggage, cargo, load",
    "romaji": "ni nimotsu",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "荷物",
        "cleanWord": "荷物",
        "reading": "にもつ",
        "cleanReading": "にもつ",
        "romaji": "nimotsu",
        "meaning": "ပစ္စည်း"
      }
    ],
    "sentences": [
      {
        "jp": "実家から大きな荷物が届いたので、すぐ開けました。",
        "furigana": "じっか から おおきな にもつ が とどいた ので、すぐ あけました。",
        "mm": "မိဘအိမ်မှ ပါဆယ်ထုပ်ကြီးတစ်ထုပ် ရောက်လာသောကြောင့် ချက်ချင်းဖွင့်ကြည့်လိုက်သည်။"
      },
      {
        "jp": "旅行の荷物はなるべく少なくして出かけます。",
        "furigana": "りょこう の にもつ は なるべく すくなく して でかけます。",
        "mm": "ခရီးဆောင်ပစ္စည်းများကို တတ်နိုင်သမျှ နည်းအောင်ထုပ်ပိုး၍ ခရီးထွက်သည်။"
      }
    ]
  },
  {
    "id": 8,
    "kanji": "検",
    "strokes": 12,
    "onyomi": "ケン",
    "kunyomi": "—",
    "english": "inspect, examine, search",
    "romaji": "ken kensa kensaku",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "検査",
        "cleanWord": "検査",
        "reading": "けんさ",
        "cleanReading": "けんさ",
        "romaji": "kensa",
        "meaning": "စစ်ဆေးစမ်းသပ်မှု"
      },
      {
        "word": "検索",
        "cleanWord": "検索",
        "reading": "けんさく",
        "cleanReading": "けんさく",
        "romaji": "kensaku",
        "meaning": "အချက်အလက်ရှာဖွေခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "空港で手荷物の検査を受けてから搭乗口へ進みます。",
        "furigana": "くうこう で てにもつ の けんさ を うけて から とうじょうぐち へ すすみます。",
        "mm": "လေဆိပ်တွင် လက်ဆွဲအိတ်စစ်ဆေးမှု ခံယူပြီးနောက် လေယာဉ်တက်ပေါက်သို့ သွားရသည်။"
      },
      {
        "jp": "分からない漢字があったら、スマホですぐ検索します。",
        "furigana": "わからない かんじ が あったら、すまほ で すぐ けんさく します。",
        "mm": "မသိသောခန်းဂျီးတွေ့ပါက စမတ်ဖုန်းဖြင့် ချက်ချင်းရှာဖွေသည်။"
      }
    ]
  },
  {
    "id": 9,
    "kanji": "査",
    "strokes": 9,
    "onyomi": "サ",
    "kunyomi": "—",
    "english": "investigate, inspection, survey",
    "romaji": "sa chousa",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "調査",
        "cleanWord": "調査",
        "reading": "ちょうさ",
        "cleanReading": "ちょうさ",
        "romaji": "chousa",
        "meaning": "စုံစမ်းစစ်ဆေးမှု"
      }
    ],
    "sentences": [
      {
        "jp": "大学で学生の生活についてアンケート調査を行いました。",
        "furigana": "だいがく で がくせい の せいかつ について あんけーと ちょうさ を おこないました。",
        "mm": "တက္ကသိုလ်တွင် ကျောင်းသားများ၏ နေထိုင်မှုဘဝအကြောင်း စစ်တမ်းကောက်ယူ စုံစမ်းမှုပြုလုပ်ခဲ့သည်။"
      },
      {
        "jp": "事故の詳しい原因を調査するのに一週間かかりました。",
        "furigana": "じこ の くわしい げんいん を ちょうさ する のに いっしゅうかん かかりました。",
        "mm": "မတော်တဆမှု၏ အသေးစိတ်အကြောင်းရင်းကို စုံစမ်းစစ်ဆေးရန် တစ်ပတ်ကြာမြင့်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 10,
    "kanji": "満",
    "strokes": 12,
    "onyomi": "マン",
    "kunyomi": "—",
    "english": "full, satisfied,満席",
    "romaji": "man manseki manin manshitsu manzoku fuman",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "満席",
        "cleanWord": "満席",
        "reading": "まんせき",
        "cleanReading": "まんせき",
        "romaji": "manseki",
        "meaning": "နေရာပြည့်ခြင်း၊ လူပြည့်ခြင်း"
      },
      {
        "word": "満員",
        "cleanWord": "満員",
        "reading": "まんいん",
        "cleanReading": "まんいん",
        "romaji": "manin",
        "meaning": "လူပြည့်နေခြင်း"
      },
      {
        "word": "満室",
        "cleanWord": "満室",
        "reading": "まんしつ",
        "cleanReading": "まんしつ",
        "romaji": "manshitsu",
        "meaning": "အခန်းပြည့်နေခြင်း"
      },
      {
        "word": "満足",
        "cleanWord": "満足",
        "reading": "まんぞく",
        "cleanReading": "まんぞく",
        "romaji": "manzoku",
        "meaning": "အားရကျေနပ်ခြင်း"
      },
      {
        "word": "不満",
        "cleanWord": "不満",
        "reading": "ふまん",
        "cleanReading": "ふまん",
        "romaji": "fuman",
        "meaning": "မကျေနပ်ခြင်း၊ တင်းတိမ်ရောင့်ရဲမှုမရှိခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "人気のレストランなので、週末はいつも満席です。",
        "furigana": "にんき の れすとらん なので、しゅうまつ は いつも まんせき です。",
        "mm": "လူကြိုက်များသော စားသောက်ဆိုင်ဖြစ်သောကြောင့် စနေတနင်္ဂနွေတွင် အမြဲထိုင်ခုံပြည့်နေတတ်သည်။"
      },
      {
        "jp": "雨の日の朝は満員電車に乗るのが本当に大変です。",
        "furigana": "あめ の ひ の あさ は まんいん でんしゃ に のる の が ほんとう に たいへん です。",
        "mm": "မိုးရွာသောနေ့ မနက်ခင်းတွင် လူအပြည့်ကျပ်နေသော ရထားစီးရသည်မှာ တကယ်ပင်ပန်းသည်။"
      }
    ]
  },
  {
    "id": 11,
    "kanji": "席",
    "strokes": 10,
    "onyomi": "セキ",
    "kunyomi": "—",
    "english": "seat, attendance, absence",
    "romaji": "seki shusseki kesseki",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "席",
        "cleanWord": "席",
        "reading": "せき",
        "cleanReading": "せき",
        "romaji": "seki",
        "meaning": "ထိုင်ခုံ"
      },
      {
        "word": "出席",
        "cleanWord": "出席",
        "reading": "しゅっせき",
        "cleanReading": "しゅっせき",
        "romaji": "shusseki",
        "meaning": "တက်ရောက်ခြင်း"
      },
      {
        "word": "欠席",
        "cleanWord": "欠席",
        "reading": "けっせき",
        "cleanReading": "けっせき",
        "romaji": "kesseki",
        "meaning": "တက်ရောက်ခြင်းပျက်ကွက်မှု"
      }
    ],
    "sentences": [
      {
        "jp": "お年寄りに電車の席をゆずってあげました。",
        "furigana": "おとしより に でんしゃ の せき を ゆずって あげました。",
        "mm": "သက်ကြီးရွယ်အိုတစ်ဦးအား ရထားထိုင်ခုံ ဖယ်ပေးလိုက်သည်။"
      },
      {
        "jp": "来週のミーティングには社員全員が出席する予定です。",
        "furigana": "らいしゅう の みーてぃんぐ には しゃいん ぜんいん が しゅっせき する よてい です。",
        "mm": "လာမည့်အပတ် အစည်းအဝေးသို့ ဝန်ထမ်းအားလုံး တက်ရောက်ရန် စီစဉ်ထားသည်။"
      }
    ]
  },
  {
    "id": 12,
    "kanji": "番",
    "strokes": 12,
    "onyomi": "バン",
    "kunyomi": "—",
    "english": "number, turn, best, police box",
    "romaji": "ban ichiban ichibanme kouban",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "一番",
        "cleanWord": "一番",
        "reading": "いちばん",
        "cleanReading": "いちばん",
        "romaji": "ichiban",
        "meaning": "နံပါတ်တစ်"
      },
      {
        "word": "一番目",
        "cleanWord": "一番目",
        "reading": "いちばんめ",
        "cleanReading": "いちばんめ",
        "romaji": "ichibanme",
        "meaning": "ပထမမြောက်၊"
      },
      {
        "word": "交番",
        "cleanWord": "交番",
        "reading": "こうばん",
        "cleanReading": "こうばん",
        "romaji": "kouban",
        "meaning": "ရဲကင်း၊ ရဲစခန်း"
      }
    ],
    "sentences": [
      {
        "jp": "日本の季節の中で、桜が咲く春が一番好きです。",
        "furigana": "にほん の きせつ の なか で、さくら が さく はる が いちばん すき です。",
        "mm": "ဂျပန်နိုင်ငံ၏ ရာသီဥတုများထဲတွင် ချယ်ရီပန်းပွင့်သော နွေဦးရာသီကို အကြိုက်ဆုံးဖြစ်သည်။"
      },
      {
        "jp": "一番目の問題はとても簡単でしたが、後半は難しかったです。",
        "furigana": "いちばんめ の もんだい は とても かんたん でしたが、こうはん は むずかしかった です。",
        "mm": "ပထမဆုံးမေးခွန်းမှာ အလွန်လွယ်ကူသော်လည်း နောက်ပိုင်းမေးခွန်းများမှာ ခက်ခဲခဲ့သည်။"
      }
    ]
  },
  {
    "id": 13,
    "kanji": "号",
    "strokes": 5,
    "onyomi": "ゴウ",
    "kunyomi": "—",
    "english": "number, train car, signal, sign",
    "romaji": "gou bangou sangousha shingou kigou",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "番号",
        "cleanWord": "番号",
        "reading": "ばんごう",
        "cleanReading": "ばんごう",
        "romaji": "bangou",
        "meaning": "နံပါတ်"
      },
      {
        "word": "3号車",
        "cleanWord": "3号車",
        "reading": "さんごうしゃ",
        "cleanReading": "さんごうしゃ",
        "romaji": "sangousha",
        "meaning": "အတွဲ၃ (ရထား) ၊ ရထားရဲ့၃တွဲမြောက်"
      },
      {
        "word": "信号",
        "cleanWord": "信号",
        "reading": "しんごう",
        "cleanReading": "しんごう",
        "romaji": "shingou",
        "meaning": "မီးပွိုင့်"
      },
      {
        "word": "記号",
        "cleanWord": "記号",
        "reading": "きごう",
        "cleanReading": "きごう",
        "romaji": "kigou",
        "meaning": "သင်္ကေတ"
      }
    ],
    "sentences": [
      {
        "jp": "申込書に住所と電話番号を正しく書いてください。",
        "furigana": "もうしこみしょ に じゅうしょ と でんわ ばんごう を ただしく かいて ください。",
        "mm": "လျှောက်လွှာတွင် လိပ်စာနှင့် ဖုန်းနံပါတ်ကို မှန်ကန်စွာ ရေးဖြည့်ပေးပါ။"
      },
      {
        "jp": "私の指定席は新幹線の3号車にあります。",
        "furigana": "わたし の していせき は しんかんせん の さんごうしゃ に あります。",
        "mm": "ကျွန်တော့်၏ ကြိုတင်မှာထားသော ထိုင်ခုံမှာ ရှင်ကန်ဆန် အတွဲနံပါတ် ၃ တွင် ရှိသည်။"
      }
    ]
  },
  {
    "id": 14,
    "kanji": "路",
    "strokes": 13,
    "onyomi": "ロ",
    "kunyomi": "—",
    "english": "road, path, aisle, railway track",
    "romaji": "ro tsuuro douro senro",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "通路",
        "cleanWord": "通路",
        "reading": "つうろ",
        "cleanReading": "つうろ",
        "romaji": "tsuuro",
        "meaning": "လူသွားလမ်း၊ လျှောက်လမ်း"
      },
      {
        "word": "道路",
        "cleanWord": "道路",
        "reading": "どうろ",
        "cleanReading": "どうろ",
        "romaji": "douro",
        "meaning": "လမ်း၊ ကားလမ်း"
      },
      {
        "word": "線路",
        "cleanWord": "線路",
        "reading": "せんろ",
        "cleanReading": "せんろ",
        "romaji": "senro",
        "meaning": "မီးရထားလမ်း"
      }
    ],
    "sentences": [
      {
        "jp": "飛行機の通路に荷物を置かないでください。",
        "furigana": "ひこうき の つうろ に にもつ を おかないで ください。",
        "mm": "လေယာဉ်၏ လျှောက်လမ်းပေါ်တွင် အိတ်များမထားပါနှင့်။"
      },
      {
        "jp": "工事のため、この道路は夜の間通行止めになります。",
        "furigana": "こうじ の ため、この どうろ は よる の あいだ つうこうどめ に なります。",
        "mm": "လမ်းပြင်ဆင်မှုကြောင့် ဤလမ်းမကြီးကို ညပိုင်းတွင် ဖြတ်သန်းသွားလာခွင့် ပိတ်ထားမည်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 15,
    "kanji": "側",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "がわ",
    "english": "side, right side, aisle side",
    "romaji": "gawa migigawa sotogawa tsuurogawa",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "右側",
        "cleanWord": "右側",
        "reading": "みぎがわ",
        "cleanReading": "みぎがわ",
        "romaji": "migigawa",
        "meaning": "ညာဘက်"
      },
      {
        "word": "外側",
        "cleanWord": "外側",
        "reading": "そとがわ",
        "cleanReading": "そとがわ",
        "romaji": "sotogawa",
        "meaning": "အပြင်ဘက်"
      },
      {
        "word": "通路側",
        "cleanWord": "通路側",
        "reading": "つうろがわ",
        "cleanReading": "つうろがわ",
        "romaji": "tsuurogawa",
        "meaning": "လူသွားလမ်းဘက်ခြမ်း၊ လျှောက်လမ်းဘက်"
      }
    ],
    "sentences": [
      {
        "jp": "エレベーターを降りて右側が会議室です。",
        "furigana": "えれべーたー を おりて みぎがわ が かいぎしつ です。",
        "mm": "ဓာတ်လှေကားမှဆင်းပြီး ညာဘက်ခြမ်းတွင် အစည်းအဝေးခန်း ရှိပါသည်။"
      },
      {
        "jp": "窓の外側が汚れているので、週末にそうじします。",
        "furigana": "まど の そとがわ が よごれて いる ので、しゅうまつ に そうじ します。",
        "mm": "ပြတင်းပေါက် အပြင်ဘက်ခြမ်း ညစ်ပတ်နေသောကြောင့် စနေတနင်္ဂနွေတွင် သန့်ရှင်းရေးလုပ်မည်။"
      }
    ]
  },
  {
    "id": 16,
    "kanji": "座",
    "strokes": 10,
    "onyomi": "ザ",
    "kunyomi": "すわ-る",
    "english": "sit, seat, bank account",
    "romaji": "za suwaru zaseki kouza",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "座る",
        "cleanWord": "座る",
        "reading": "すわる",
        "cleanReading": "すわる",
        "romaji": "suwaru",
        "meaning": "ထိုင်သည်"
      },
      {
        "word": "座席",
        "cleanWord": "座席",
        "reading": "ざせき",
        "cleanReading": "ざせき",
        "romaji": "zaseki",
        "meaning": "ထိုင်ခုံ"
      },
      {
        "word": "口座",
        "cleanWord": "口座",
        "reading": "こうざ",
        "cleanReading": "こうざ",
        "romaji": "kouza",
        "meaning": "ဘဏ်အကောင့်"
      }
    ],
    "sentences": [
      {
        "jp": "どうぞこちらのいすに座るようにお願いします。",
        "furigana": "どうぞ こちら の いす に すわる よう に おねがい します。",
        "mm": "ကျေးဇူးပြု၍ ဤထိုင်ခုံတွင် ထိုင်တော်မူပါ။"
      },
      {
        "jp": "映画館の後ろの座席のほうが見やすいと思います。",
        "furigana": "えいがかん の うしろ の ざせき の ほう が みやすい と おもいます。",
        "mm": "ရုပ်ရှင်ရုံ၏ အနောက်ဘက်ထိုင်ခုံများက ပို၍ကြည့်ရအဆင်ပြေမည်ဟု ထင်ပါသည်။"
      }
    ]
  },
  {
    "id": 17,
    "kanji": "窓",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "まど",
    "english": "window, counter, teller",
    "romaji": "mado madogawa madoguchi madogarasu",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "窓",
        "cleanWord": "窓",
        "reading": "まど",
        "cleanReading": "まど",
        "romaji": "mado",
        "meaning": "ပြတင်းပေါက်"
      },
      {
        "word": "窓側",
        "cleanWord": "窓側",
        "reading": "まどがわ",
        "cleanReading": "まどがわ",
        "romaji": "madogawa",
        "meaning": "ပြတင်းပေါက်ဘက်"
      },
      {
        "word": "窓口",
        "cleanWord": "窓口",
        "reading": "まどぐち",
        "cleanReading": "まどぐち",
        "romaji": "madoguchi",
        "meaning": "ဆက်သွယ်မေးမြန်းစုံစမ်းနိုင်သောကောင်တာနေရာ"
      },
      {
        "word": "窓ガラス",
        "cleanWord": "窓ガラス",
        "reading": "まどガラス",
        "cleanReading": "まどガラス",
        "romaji": "madogarasu",
        "meaning": "ပြတင်းပေါက်မှန်"
      }
    ],
    "sentences": [
      {
        "jp": "朝起きたら、まず部屋の窓を開けて空気を入れ替えます。",
        "furigana": "あさ おきたら、まず へや の まど を あけて くうき を いれかえます。",
        "mm": "မနက်အိပ်ရာနိုးသည်နှင့် အခန်းပြတင်းပေါက်ကို အရင်ဖွင့်၍ လေဝင်လေထွက်ကောင်းအောင် လုပ်သည်။"
      },
      {
        "jp": "富士山が見えるように窓側の席を予約しました。",
        "furigana": "ふじさん が みえる よう に まどがわ の せき を よやく しました。",
        "mm": "ဖူဂျီတောင်ကို မြင်ရစေရန် ပြတင်းပေါက်ဘေးထိုင်ခုံကို ကြိုတင်မှာယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 18,
    "kanji": "押",
    "strokes": 8,
    "onyomi": "—",
    "kunyomi": "お-す ・ お-さえる",
    "english": "push, press, hold down, closet",
    "romaji": "osu osaeru oshiire",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "押す",
        "cleanWord": "押す",
        "reading": "おす",
        "cleanReading": "おす",
        "romaji": "osu",
        "meaning": "တွန်းသည်၊ ဖိနှိပ်သည်"
      },
      {
        "word": "押し入れ",
        "cleanWord": "押し入れ",
        "reading": "おしいれ",
        "cleanReading": "おしいれ",
        "romaji": "oshiire",
        "meaning": "နံရံကပ်ဗီဒို"
      },
      {
        "word": "押さえる",
        "cleanWord": "押さえる",
        "reading": "おさえる",
        "cleanReading": "おさえる",
        "romaji": "osaeru",
        "meaning": "ဖိနှိပ်သည်၊ ထိန်းချုပ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "バスを降りたいときは、このボタンを押す必要があります。",
        "furigana": "ばす を おりたい とき は、この ぼたん を おす ひつよう が あります。",
        "mm": "ဘတ်စ်ကားပေါ်မှ ဆင်းလိုသည့်အခါ ဤခလုတ်ကို နှိပ်ရန်လိုအပ်ပါသည်။"
      },
      {
        "jp": "冬用の布団を押し入れの奥にしまいました。",
        "furigana": "ふゆよう の ふとん を おしいれ の おく に しまいました。",
        "mm": "ဆောင်းရာသီသုံး ဂွမ်းစောင်များကို ဂျပန်နံရံကပ်ဗီရို အတွင်းပိုင်းတွင် သိမ်းဆည်းလိုက်သည်။"
      }
    ]
  },
  {
    "id": 19,
    "kanji": "面",
    "strokes": 9,
    "onyomi": "メン",
    "kunyomi": "—",
    "english": "surface, screen, scene, mask",
    "romaji": "men gamen bamen",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "面",
        "cleanWord": "面",
        "reading": "めん",
        "cleanReading": "めん",
        "romaji": "men",
        "meaning": "မျက်နှာဖုံး"
      },
      {
        "word": "画面",
        "cleanWord": "画面",
        "reading": "がめん",
        "cleanReading": "がめん",
        "romaji": "gamen",
        "meaning": "မျက်နှာပြင်၊ ဖန်သားပြင်"
      },
      {
        "word": "場面",
        "cleanWord": "場面",
        "reading": "ばめん",
        "cleanReading": "ばめん",
        "romaji": "bamen",
        "meaning": "ပြကွက်၊ ပြကွက်"
      }
    ],
    "sentences": [
      {
        "jp": "サイコロには一から六までの面があります。",
        "furigana": "さいころ には いち から ろく まで の めん が あります。",
        "mm": "အန်စာတုံးတစ်တုံးတွင် ၁ မှ ၆ အထိ မျက်နှာပြင်များ ရှိသည်။"
      },
      {
        "jp": "パソコンの画面を長く見続けると目が疲れます。",
        "furigana": "ぱそこん の がめん を ながく みつづける と め が つかれます。",
        "mm": "ကွန်ပျူတာစခရင်ကို အချိန်ကြာမြင့်စွာ ဆက်တိုက်ကြည့်နေပါက မျက်စိညောင်းတတ်သည်။"
      }
    ]
  },
  {
    "id": 20,
    "kanji": "戻",
    "strokes": 7,
    "onyomi": "—",
    "kunyomi": "もど-る ・ もど-す",
    "english": "return, put back, turn back",
    "romaji": "modoru modosu",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "(~が)戻る",
        "cleanWord": "戻る",
        "reading": "(~が)もどる",
        "cleanReading": "もどる",
        "romaji": "modoru",
        "meaning": "ပြန်လှည့်လာသည်"
      },
      {
        "word": "(~を)戻す",
        "cleanWord": "戻す",
        "reading": "(~を)もどす",
        "cleanReading": "もどす",
        "romaji": "modosu",
        "meaning": "ပကတိအကောင်းအတိုင်းဖြစ်အောင်လုပ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "昼休みが終わる前に急いで事務所へ戻るつもりです。",
        "furigana": "ひるやすみ が おわる まえ に いそいで じむしょ へ もどる つもり です。",
        "mm": "နေ့လယ်စာစားချိန် မကုန်မီ ရုံးခန်းသို့ အမြန်ပြန်လာရန် စီစဉ်ထားသည်။"
      },
      {
        "jp": "読み終わった本は元の棚に戻すようにしています。",
        "furigana": "よみおわった ほん は もと の たな に もどす よう に して います。",
        "mm": "ဖတ်ပြီးသားစာအုပ်များကို မူလစာအုပ်စင်နေရာတွင် ပြန်ထားလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 21,
    "kanji": "組",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "く-む ・ くみ ・ ~ぐみ",
    "english": "group, team, program, assemble",
    "romaji": "kumu kumi gumi bangumi kumitateru",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "番組",
        "cleanWord": "番組",
        "reading": "ばんぐみ",
        "cleanReading": "ばんぐみ",
        "romaji": "bangumi",
        "meaning": "တီဗွီအစီအစဉ်"
      },
      {
        "word": "~組",
        "cleanWord": "組",
        "reading": "~くみ",
        "cleanReading": "くみ",
        "romaji": "kumi",
        "meaning": "အဖွဲ့"
      },
      {
        "word": "組む",
        "cleanWord": "組む",
        "reading": "くむ",
        "cleanReading": "くむ",
        "romaji": "kumu",
        "meaning": "ဖွဲ့စည်း၊ ဖွဲ့စည်းသည်၊ တွဲဖက်သည်"
      },
      {
        "word": "組み立てる",
        "cleanWord": "組み立てる",
        "reading": "くみたてる",
        "cleanReading": "くみたてる",
        "romaji": "kumitateru",
        "meaning": "ဆောက်လုပ်သည်၊ တပ်ဆင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "日曜日の夜は家族みんなで料理の番組を見ます。",
        "furigana": "にちようび の よる は かぞく みんな で りょうり の ばんぐみ を みます。",
        "mm": "တနင်္ဂနွေနေ့ ညပိုင်းတွင် မိသားစုအားလုံး ဟင်းချက်တီဗီအစီအစဉ်ကို အတူကြည့်ကြသည်။"
      },
      {
        "jp": "運動会ではクラスごとに二つの組に分かれて競争しました。",
        "furigana": "うんどうかい では くらす ごと に ふたつ の くみ に わかれて きょうそう しました。",
        "mm": "အားကစားပွဲတော်တွင် အတန်းအလိုက် အဖွဲ့နှစ်ဖွဲ့ခွဲ၍ ယှဉ်ပြိုင်ခဲ့ကြသည်။"
      }
    ]
  },
  {
    "id": 22,
    "kanji": "確",
    "strokes": 14,
    "onyomi": "カク",
    "kunyomi": "たし-かめる ・ たし-か",
    "english": "certain, confirm, accurate",
    "romaji": "kaku tashikameru tashika seikaku",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "確かめる",
        "cleanWord": "確かめる",
        "reading": "たしかめる",
        "cleanReading": "たしかめる",
        "romaji": "tashikameru",
        "meaning": "မှန်မမှန်စစ်ဆေးသည်၊ သေချာအောင်ပြုလုပ်သည်"
      },
      {
        "word": "確か",
        "cleanWord": "確か",
        "reading": "たしか",
        "cleanReading": "たしか",
        "romaji": "tashika",
        "meaning": "ဖြစ်နိုင်ဖွယ်ရာ၊ မှတ်မိသလောက်"
      },
      {
        "word": "確か(な)",
        "cleanWord": "確か",
        "reading": "たしか(な)",
        "cleanReading": "たしか",
        "romaji": "tashika",
        "meaning": "သေချာသော"
      },
      {
        "word": "正確(な)",
        "cleanWord": "正確",
        "reading": "せいかく(な)",
        "cleanReading": "せいかく",
        "romaji": "seikaku",
        "meaning": "တိကျမှန်ကန်သော"
      }
    ],
    "sentences": [
      {
        "jp": "出かける前にカギを閉めたかどうか確かめる癖があります。",
        "furigana": "でかける まえ に かぎ を しめた か どうか たしかめる くせ が あります。",
        "mm": "အပြင်မထွက်မီ သော့ခတ်ပြီးမပြီး သေချာပြန်စစ်ဆေးတတ်သည့် အကျင့်ရှိသည်။"
      },
      {
        "jp": "明日の集合時間は確か午前九時だったと思います。",
        "furigana": "あした の しゅうごう じかん は たしか ごぜん くじ だった と おもいます。",
        "mm": "မနက်ဖြန်စုရပ်အချိန်မှာ ကျိန်းသေ မနက် ၉ နာရီဖြစ်မည်ဟု ထင်ပါသည်။"
      }
    ]
  },
  {
    "id": 23,
    "kanji": "認",
    "strokes": 14,
    "onyomi": "ニン",
    "kunyomi": "—",
    "english": "recognize, confirm, acknowledge",
    "romaji": "nin kakunin",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "確認(する)",
        "cleanWord": "確認",
        "reading": "かくにん(する)",
        "cleanReading": "かくにん",
        "romaji": "kakunin",
        "meaning": "အသိအမှတ်ပြုသည်၊ သေချာအောင်စစ်ဆေးသည်"
      }
    ],
    "sentences": [
      {
        "jp": "メールを送る前に、間違いがないかもう一度確認しました。",
        "furigana": "めーる を おくる まえ に、まちがい が ない か もういちど かくにん しました。",
        "mm": "အီးမေးလ်မပို့မီ အမှားအယွင်းရှိမရှိ နောက်တစ်ကြိမ် ထပ်မံအတည်ပြုစစ်ဆေးခဲ့သည်။"
      },
      {
        "jp": "受付で本人確認のためにパスポートを見せてください。",
        "furigana": "うけつけ で ほんにん かくにん の ため に ぱすぽーと を みせて ください。",
        "mm": "ဧည့်ကြိုကောင်တာတွင် ကာယကံရှင်အတည်ပြုရန်အတွက် နိုင်ငံကူးလက်မှတ်ကို ပြသပေးပါ။"
      }
    ]
  },
  {
    "id": 24,
    "kanji": "直",
    "strokes": 8,
    "onyomi": "チョク",
    "kunyomi": "なお-す ・ なお-る",
    "english": "fix, repair, direct, straight",
    "romaji": "choku naosu naoru chokugo chokusen chokuzen chokusetsu",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "(が)直る",
        "cleanWord": "直る",
        "reading": "(が)なおる",
        "cleanReading": "なおる",
        "romaji": "naoru",
        "meaning": "ကောင်းလာသည် (ပစ္စည်းပျက်ရာမှ)"
      },
      {
        "word": "(を)直す",
        "cleanWord": "直す",
        "reading": "(を)なおす",
        "cleanReading": "なおす",
        "romaji": "naosu",
        "meaning": "ပြုပြင်သည်"
      },
      {
        "word": "直後",
        "cleanWord": "直後",
        "reading": "ちょくご",
        "cleanReading": "ちょくご",
        "romaji": "chokugo",
        "meaning": "ပြီးပြီးနောက်၊ ပြီးပြီးခြင်း"
      },
      {
        "word": "直線",
        "cleanWord": "直線",
        "reading": "ちょくせん",
        "cleanReading": "ちょくせん",
        "romaji": "chokusen",
        "meaning": "မျဉ်းဖြောင့်"
      },
      {
        "word": "直前",
        "cleanWord": "直前",
        "reading": "ちょくぜん",
        "cleanReading": "ちょくぜん",
        "romaji": "chokuzen",
        "meaning": "မဖြစ်ခင်၊ ဖြစ်ခါနီး၊ -ဆဲဆဲ"
      },
      {
        "word": "直接",
        "cleanWord": "直接",
        "reading": "ちょくせつ",
        "cleanReading": "ちょくせつ",
        "romaji": "chokusetsu",
        "meaning": "တိုက်ရိုက်"
      }
    ],
    "sentences": [
      {
        "jp": "壊れていたエアコンがやっと直る見込みが立ちました。",
        "furigana": "こわれて いた えあこん が やっと なおる みこみ が たちました。",
        "mm": "ပျက်နေသော အဲယားကွန်းသည် နောက်ဆုံးတွင် ပြန်ကောင်းလာမည့် အလားအလာရှိလာပြီ။"
      },
      {
        "jp": "レポートの誤字を見つけたので、すぐに直すことにしました。",
        "furigana": "れぽーと の ごじ を みつけた ので、すぐ に なおす こと に しました。",
        "mm": "အစီရင်ခံစာထဲတွင် စာလုံးပေါင်းအမှားတွေ့သဖြင့် ချက်ချင်းပြင်ဆင်ရန် ဆုံးဖြတ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 25,
    "kanji": "遊",
    "strokes": 12,
    "onyomi": "ユウ",
    "kunyomi": "あそ-ぶ",
    "english": "play, amusement park",
    "romaji": "yuu asobu yuuenchi",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "遊ぶ",
        "cleanWord": "遊ぶ",
        "reading": "あそぶ",
        "cleanReading": "あそぶ",
        "romaji": "asobu",
        "meaning": "ကစားသည်"
      },
      {
        "word": "遊園地",
        "cleanWord": "遊園地",
        "reading": "ゆうえんち",
        "cleanReading": "ゆうえんち",
        "romaji": "yuuenchi",
        "meaning": "ကစားကွင်း"
      }
    ],
    "sentences": [
      {
        "jp": "天気のいい日曜日は公園で子どもたちと遊ぶのが楽しみです。",
        "furigana": "てんき の いい にちようび は こうえん で こどもたち と あそぶ の が たのしみ です。",
        "mm": "ရာသီဥတုသာယာသော တနင်္ဂနွေနေ့တွင် ပန်းခြံ၌ ကလေးများနှင့် ဆော့ကစားရသည်မှာ ပျော်စရာကောင်းသည်။"
      },
      {
        "jp": "夏休みに友達と新しくできた遊園地へ行きました。",
        "furigana": "なつやすみ に ともだち と あたらしく できた ゆうえんち へ いきました。",
        "mm": "နွေရာသီကျောင်းပိတ်ရက်တွင် သူငယ်ချင်းများနှင့် အသစ်ဖွင့်သော ကစားကွင်းသို့ သွားခဲ့သည်။"
      }
    ]
  },
  {
    "id": 26,
    "kanji": "現",
    "strokes": 11,
    "onyomi": "ゲン",
    "kunyomi": "あらわ-れる",
    "english": "appear, present, modern, cash, express",
    "romaji": "gen arawareru gendai genkin hyougen",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "現れる",
        "cleanWord": "現れる",
        "reading": "あらわれる",
        "cleanReading": "あらわれる",
        "romaji": "arawareru",
        "meaning": "ဖြစ်ပေါ်လာသည်၊ ပေါ်ထွက်လာသည်"
      },
      {
        "word": "現代",
        "cleanWord": "現代",
        "reading": "げんだい",
        "cleanReading": "げんだい",
        "romaji": "gendai",
        "meaning": "မျက်မှောက်ခေတ်၊ ဒုတိယကမ္ဘာစစ်ပြီးနောက်ခေတ်"
      },
      {
        "word": "現金",
        "cleanWord": "現金",
        "reading": "げんきん",
        "cleanReading": "げんきん",
        "romaji": "genkin",
        "meaning": "လက်ငင်းငွေ"
      },
      {
        "word": "表現",
        "cleanWord": "表現",
        "reading": "ひょうげん",
        "cleanReading": "ひょうげん",
        "romaji": "hyougen",
        "meaning": "သရုပ်ဖော်ပြခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "雨が止むと、山の向こうにきれいな虹が現れることがあります。",
        "furigana": "あめ が やむ と、やま の むこう に きれい な にじ が あらわれる こと が あります。",
        "mm": "မိုးတိတ်သွားသည့်အခါ တောင်တန်းတစ်ဖက်တွင် လှပသောသက်တံ ပေါ်လာတတ်သည်။"
      },
      {
        "jp": "現代の生活ではスマートフォンが欠かせなくなりました。",
        "furigana": "げんだい の せいかつ では すまーとふぉん が かかせなく なりました。",
        "mm": "ခေတ်သစ်နေထိုင်မှုဘဝတွင် စမတ်ဖုန်းသည် မရှိမဖြစ်အရာတစ်ခု ဖြစ်လာခဲ့ပြီ။"
      }
    ]
  },
  {
    "id": 27,
    "kanji": "在",
    "strokes": 6,
    "onyomi": "ザイ",
    "kunyomi": "—",
    "english": "exist, present, absent",
    "romaji": "zai genzai fuzai",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "現在",
        "cleanWord": "現在",
        "reading": "げんざい",
        "cleanReading": "げんざい",
        "romaji": "genzai",
        "meaning": "လက်ရှိ၊ ယခုအချိန်အခါ၊"
      },
      {
        "word": "不在",
        "cleanWord": "不在",
        "reading": "ふざい",
        "cleanReading": "ふざい",
        "romaji": "fuzai",
        "meaning": "မရှိခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "現在、この図書館には十万冊以上の本があります。",
        "furigana": "げんざい、この としょかん には じゅうまんさつ いじょう の ほん が あります。",
        "mm": "လက်ရှိအချိန်တွင် ဤစာကြည့်တိုက်၌ စာအုပ်ပေါင်း တစ်သိန်းကျော် ရှိပါသည်။"
      },
      {
        "jp": "せっかく訪ねましたが、部長は会議で不在でした。",
        "furigana": "せっかく たずねました が、ぶちょう は かいぎ で ふざい でした。",
        "mm": "တကူးတက လာတွေ့သော်လည်း ဌာနမှူးမှာ အစည်းအဝေးရှိ၍ မရှိခဲ့ပါ။"
      }
    ]
  },
  {
    "id": 28,
    "kanji": "雑",
    "strokes": 14,
    "onyomi": "ザツ ・ ザッ",
    "kunyomi": "—",
    "english": "miscellaneous, magazine, noise, complex",
    "romaji": "zatsu za zasshi zatsuon fukuzatsu",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "雑誌",
        "cleanWord": "雑誌",
        "reading": "ざっし",
        "cleanReading": "ざっし",
        "romaji": "zasshi",
        "meaning": "မဂ္ဂဇင်း"
      },
      {
        "word": "雑音",
        "cleanWord": "雑音",
        "reading": "ざつおん",
        "cleanReading": "ざつおん",
        "romaji": "zatsuon",
        "meaning": "ဆူညံသံ၊ မလိုအပ်သောပြင်ပအသံများ"
      },
      {
        "word": "複雑(な)",
        "cleanWord": "複雑",
        "reading": "ふくざつ(な)",
        "cleanReading": "ふくざつ",
        "romaji": "fukuzatsu",
        "meaning": "ရှုပ်ထွေးသော"
      }
    ],
    "sentences": [
      {
        "jp": "美容院で待ち時間にファッション雑誌を読みました。",
        "furigana": "びよういん で まちじかん に ふぁっしょん ざっし を よみました。",
        "mm": "အလှပြင်ဆိုင်တွင် စောင့်ဆိုင်းနေစဉ် ဖက်ရှင်မဂ္ဂဇင်းတစ်အုပ် ဖတ်ခဲ့သည်။"
      },
      {
        "jp": "周囲の雑音が大きくて、電話の声がよく聞こえませんでした。",
        "furigana": "しゅうい の ざつおん が おおきくて、でんわ の こえ が よく きこえません でした。",
        "mm": "ပတ်ဝန်းကျင်မှ ဆူညံသံများကျယ်လွန်းသဖြင့် ဖုန်းထဲမှအသံကို ကောင်းစွာမကြားခဲ့ရပါ။"
      }
    ]
  },
  {
    "id": 29,
    "kanji": "眠",
    "strokes": 10,
    "onyomi": "—",
    "kunyomi": "ねむ-る ・ ねむ-い",
    "english": "sleep, sleepy",
    "romaji": "nemuru nemui",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "眠る",
        "cleanWord": "眠る",
        "reading": "ねむる",
        "cleanReading": "ねむる",
        "romaji": "nemuru",
        "meaning": "အိပ်ပျော်သည်"
      },
      {
        "word": "眠い",
        "cleanWord": "眠い",
        "reading": "ねむい",
        "cleanReading": "ねむい",
        "romaji": "nemui",
        "meaning": "အိပ်ငိုက်သော"
      }
    ],
    "sentences": [
      {
        "jp": "温かいミルクを飲むと、夜ぐっすり眠ることができます。",
        "furigana": "あたたかい みるく を のむ と、よる ぐっすり ねむる こと が できます。",
        "mm": "နွားနို့နွေးနွေးသောက်ပါက ညဘက် နှစ်နှစ်ခြိုက်ခြိုက် အိပ်ပျော်နိုင်သည်။"
      },
      {
        "jp": "昨夜は遅くまで勉強したので、今日はとても眠いです。",
        "furigana": "さくや は おそく まで べんきょう した ので、きょう は とても ねむい です。",
        "mm": "မနေ့ညက ညနက်သည်အထိ စာကျက်ခဲ့သောကြောင့် ယနေ့ အလွန်အိပ်ငိုက်နေသည်။"
      }
    ]
  },
  {
    "id": 30,
    "kanji": "寝",
    "strokes": 13,
    "onyomi": "シン",
    "kunyomi": "ね-る ・ ね-かす",
    "english": "sleep, lie down, bedroom, oversleep",
    "romaji": "shin neru nekasu hirune shinshitsu nebou",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "寝る",
        "cleanWord": "寝る",
        "reading": "ねる",
        "cleanReading": "ねる",
        "romaji": "neru",
        "meaning": "အိပ်သည်"
      },
      {
        "word": "昼寝",
        "cleanWord": "昼寝",
        "reading": "ひるね",
        "cleanReading": "ひるね",
        "romaji": "hirune",
        "meaning": "နေ့လည်အိပ်ခြင်း"
      },
      {
        "word": "寝室",
        "cleanWord": "寝室",
        "reading": "しんしつ",
        "cleanReading": "しんしつ",
        "romaji": "shinshitsu",
        "meaning": "အိပ်ခန်း"
      },
      {
        "word": "寝かす",
        "cleanWord": "寝かす",
        "reading": "ねかす",
        "cleanReading": "ねかす",
        "romaji": "nekasu",
        "meaning": "အိပ်စေသည်၊ လှဲသည်"
      },
      {
        "word": "寝坊",
        "cleanWord": "寝坊",
        "reading": "ねぼう",
        "cleanReading": "ねぼう",
        "romaji": "nebou",
        "meaning": "အိပ်ရာထနောက်ကျခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "健康のために、毎日十二時前に寝るようにしています。",
        "furigana": "けんこう の ため に、まいにち じゅうにじ まえ に ねる よう に して います。",
        "mm": "ကျန်းမာရေးအတွက် နေ့စဉ် ည ၁၂ နာရီမတိုင်မီ အိပ်ရာဝင်ရန် ကြိုးစားလေ့ရှိသည်။"
      },
      {
        "jp": "日曜日の午後に少し昼寝をすると体が楽になります。",
        "furigana": "にちようび の ごご に すこし ひるね を する と からだ が らく に なります。",
        "mm": "တနင်္ဂနွေနေ့ မွန်းလွဲပိုင်းတွင် ခဏတစ်ဖြုတ် နေ့လယ်တစ်ရေးအိပ်လိုက်ပါက ကိုယ်လက်ပေါ့ပါးသွားသည်။"
      }
    ]
  },
  {
    "id": 31,
    "kanji": "読",
    "strokes": 14,
    "onyomi": "ドク",
    "kunyomi": "よ-む ・ よ-み",
    "english": "read, reading, onyomi, kunyomi",
    "romaji": "doku yomu yomi dokusho onyomi kunyomi",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "読書",
        "cleanWord": "読書",
        "reading": "どくしょ",
        "cleanReading": "どくしょ",
        "romaji": "dokusho",
        "meaning": "စာဖတ်ခြင်း"
      },
      {
        "word": "音読み",
        "cleanWord": "音読み",
        "reading": "おんよみ",
        "cleanReading": "おんよみ",
        "romaji": "onyomi",
        "meaning": "ONYOMI တရုတ်ခန်းဂျီးကိုအခြေခံထားသောအသံထွက်"
      },
      {
        "word": "訓読み",
        "cleanWord": "訓読み",
        "reading": "くんよみ",
        "cleanReading": "くんよみ",
        "romaji": "kunyomi",
        "meaning": "KUNYOMI ဂျပန်ခန်းဂျီးအသံထွက်"
      }
    ],
    "sentences": [
      {
        "jp": "静かなカフェでコーヒーを飲みながら読書するのが趣味です。",
        "furigana": "しずか な かふぇ で こーひー を のみながら どくしょ する の が しゅみ です。",
        "mm": "တိတ်ဆိတ်သော ကော်ဖီဆိုင်တွင် ကော်ဖီသောက်ရင်း စာဖတ်ခြင်းသည် ကျွန်တော့်ဝါသနာဖြစ်သည်။"
      },
      {
        "jp": "漢字は音読みと訓読みをセットで覚えると便利です。",
        "furigana": "かんじ は おんよみ と くんよみ を せっと で おぼえる と べんり です。",
        "mm": "ခန်းဂျီးကို တရုတ်သံထွက် (Onyomi) နှင့် ဂျပန်သံထွက် (Kunyomi) တွဲ၍မှတ်ထားပါက အသုံးဝင်သည်။"
      }
    ]
  },
  {
    "id": 32,
    "kanji": "冊",
    "strokes": 5,
    "onyomi": "サツ",
    "kunyomi": "—",
    "english": "counter for books, volume",
    "romaji": "satsu",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "~冊",
        "cleanWord": "冊",
        "reading": "~さつ",
        "cleanReading": "さつ",
        "romaji": "satsu",
        "meaning": "အုပ်ရေ (စာအုပ်အရေအတွက်)"
      }
    ],
    "sentences": [
      {
        "jp": "図書館では一人十冊まで本を借りることができます。",
        "furigana": "としょかん では ひとり じっさつ まで ほん を かりる こと が できます。",
        "mm": "စာကြည့်တိုက်တွင် လူတစ်ဦးလျှင် စာအုပ် ၁၀ အုပ်အထိ ငှားရမ်းနိုင်ပါသည်။"
      },
      {
        "jp": "日本語の小説を一冊読み終えて自信がつきました。",
        "furigana": "にほんご の しょうせつ を いっさつ よみおえて じしん が つきました。",
        "mm": "ဂျပန်ဝတ္ထုစာအုပ်တစ်အုပ် အပြီးဖတ်နိုင်ခဲ့သဖြင့် ကိုယ့်ကိုယ်ကိုယ် ယုံကြည်မှုတိုးလာသည်။"
      }
    ]
  },
  {
    "id": 33,
    "kanji": "覚",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "さ-める ・ さ-ます ・ -ざ-まし ・ おぼ-える",
    "english": "wake up, remember, memorize, alarm",
    "romaji": "sameru samasu zamashi oboeru megasameru meosamasu mezamashidokei",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "目が覚める",
        "cleanWord": "目が覚める",
        "reading": "めがさめる",
        "cleanReading": "めがさめる",
        "romaji": "megasameru",
        "meaning": "မျက်လုံးပွင့်သည်၊ နိုးသည်"
      },
      {
        "word": "目を覚ます",
        "cleanWord": "目を覚ます",
        "reading": "めをさます",
        "cleanReading": "めをさます",
        "romaji": "meosamasu",
        "meaning": "မျက်လုံးကိုဖွင့်သည်၊ နိုးစေသည်"
      },
      {
        "word": "覚える",
        "cleanWord": "覚える",
        "reading": "おぼえる",
        "cleanReading": "おぼえる",
        "romaji": "oboeru",
        "meaning": "မှတ်မိသည်၊ မှတ်သားသည်၊ ခံစားသည်"
      },
      {
        "word": "目覚まし時計",
        "cleanWord": "目覚まし時計",
        "reading": "めざましどけい",
        "cleanReading": "めざましどけい",
        "romaji": "mezamashidokei",
        "meaning": "နှိုးစက်"
      }
    ],
    "sentences": [
      {
        "jp": "目覚まし時計が鳴る前に自然と目が覚めることが多いです。",
        "furigana": "めざまし どけい が なる まえ に しぜん と め が さめる こと が おおい です。",
        "mm": "နှိုးစက်မမြည်မီ သဘာဝအတိုင်း အိပ်ရာနိုးလာတတ်သည်က များသည်။"
      },
      {
        "jp": "冷たい水で顔を洗って、すっきり目を覚ますことにしました。",
        "furigana": "つめたい みず で かお を あらって、すっきり め を さます こと に しました。",
        "mm": "ရေအေးဖြင့် မျက်နှာသစ်ပြီး လန်းဆန်းအောင် မျက်စိဖွင့်နိုးကြားစေလိုက်သည်။"
      }
    ]
  },
  {
    "id": 34,
    "kanji": "代",
    "strokes": 5,
    "onyomi": "ダイ",
    "kunyomi": "か-わる",
    "english": "substitute, era, fee, representative",
    "romaji": "dai kawaru kawarini jidai daikin daihyou dairi denkidai",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "代わる",
        "cleanWord": "代わる",
        "reading": "かわる",
        "cleanReading": "かわる",
        "romaji": "kawaru",
        "meaning": "အစားထိုးသည်"
      },
      {
        "word": "代わりに",
        "cleanWord": "代わりに",
        "reading": "かわりに",
        "cleanReading": "かわりに",
        "romaji": "kawarini",
        "meaning": "အစား (ကိုယ်စား)"
      },
      {
        "word": "時代",
        "cleanWord": "時代",
        "reading": "じだい",
        "cleanReading": "じだい",
        "romaji": "jidai",
        "meaning": "ခေတ်"
      },
      {
        "word": "代金",
        "cleanWord": "代金",
        "reading": "だいきん",
        "cleanReading": "だいきん",
        "romaji": "daikin",
        "meaning": "အခကြေးငွေ"
      },
      {
        "word": "代表",
        "cleanWord": "代表",
        "reading": "だいひょう",
        "cleanReading": "だいひょう",
        "romaji": "daihyou",
        "meaning": "ကိုယ်စားပြုသူ၊ ခေါင်းဆောင်သူ"
      },
      {
        "word": "代理",
        "cleanWord": "代理",
        "reading": "だいり",
        "cleanReading": "だいり",
        "romaji": "dairi",
        "meaning": "ကိုယ်စားအစား"
      },
      {
        "word": "電気代",
        "cleanWord": "電気代",
        "reading": "でんきだい",
        "cleanReading": "でんきだい",
        "romaji": "denkidai",
        "meaning": "လျှပ်စစ်ခ၊ မီတာခ"
      }
    ],
    "sentences": [
      {
        "jp": "病気で休んだ同僚の代わりに、私が店番を代わることにしました。",
        "furigana": "びょうき で やすんだ どうりょう の かわり に、わたし が みせばん を かわる こと に しました。",
        "mm": "နေမကောင်း၍ ခွင့်ယူသော လုပ်ဖော်ကိုင်ဖက်ကိုယ်စား ကျွန်တော်က ဆိုင်စောင့်တာဝန် လွှဲပြောင်းယူလိုက်သည်။"
      },
      {
        "jp": "部長が出張なので、課長が代わりに会議へ出ます。",
        "furigana": "ぶちょう が しゅっちょう なので、かちょう が かわり に かいぎ へ でます。",
        "mm": "ဌာနမှူး ခရီးထွက်နေသောကြောင့် ဌာနခွဲမှူးက ကိုယ်စားအစည်းအဝေး တက်ရောက်မည်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 35,
    "kanji": "係",
    "strokes": 9,
    "onyomi": "ケイ",
    "kunyomi": "かかり",
    "english": "person in charge, relation, connection",
    "romaji": "kei kakari kakariin kankei",
    "category": "Transportation & Travel",
    "categoryJp": "交通・旅行・宿泊",
    "categoryMm": "သယ်ယူပို့ဆောင်ရေးနှင့် ခရီးသွားလာရေး",
    "vocab": [
      {
        "word": "係り",
        "cleanWord": "係り",
        "reading": "かかり",
        "cleanReading": "かかり",
        "romaji": "kakari",
        "meaning": "တာဝန်ရှိသူ၊ တာဝန်ခံ"
      },
      {
        "word": "係員",
        "cleanWord": "係員",
        "reading": "かかりいん",
        "cleanReading": "かかりいん",
        "romaji": "kakariin",
        "meaning": "တာဝန်ခံ"
      },
      {
        "word": "関係",
        "cleanWord": "関係",
        "reading": "かんけい",
        "cleanReading": "かんけい",
        "romaji": "kankei",
        "meaning": "ဆက်စပ်မှု၊ ပတ်သက်မှု"
      }
    ],
    "sentences": [
      {
        "jp": "今月のそうじの係りは山田さんと私です。",
        "furigana": "こんげつ の そうじ の かかり は やまださん と わたし です。",
        "mm": "ယခုလ၏ သန့်ရှင်းရေးတာဝန်ခံများမှာ ယာမဒါစံနှင့် ကျွန်တော်ဖြစ်သည်။"
      },
      {
        "jp": "切符をなくしたので、駅の係員に相談しました。",
        "furigana": "きっぷ を なくした ので、えき の かかりいん に そうだん しました。",
        "mm": "ရထားလက်မှတ် ပျောက်သွားသောကြောင့် ဘူတာရုံဝန်ထမ်းထံ တိုင်ပင်အကူအညီတောင်းခဲ့သည်။"
      }
    ]
  },
  {
    "id": 36,
    "kanji": "目",
    "strokes": 5,
    "onyomi": "モク",
    "kunyomi": "め",
    "english": "eye, purpose, goal, item",
    "romaji": "moku me mokuteki",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "目",
        "cleanWord": "目",
        "reading": "め",
        "cleanReading": "め",
        "romaji": "me",
        "meaning": "မျက်လုံး"
      },
      {
        "word": "目的",
        "cleanWord": "目的",
        "reading": "もくてき",
        "cleanReading": "もくてき",
        "romaji": "mokuteki",
        "meaning": "ရည်ရွယ်ချက်"
      }
    ],
    "sentences": [
      {
        "jp": "強い風が吹いて、目にゴミが入ってしまいました。",
        "furigana": "つよい かぜ が ふいて、め に ごみ が はいって しまいました。",
        "mm": "လေပြင်းတိုက်ခတ်သဖြင့် မျက်လုံးထဲသို့ ဖုန်မှုန့်ဝင်သွားခဲ့သည်။"
      },
      {
        "jp": "日本へ来た一番の目的は日本語と文化を学ぶことです。",
        "furigana": "にほん へ きた いちばん の もくてき は にほんご と ぶんか を まなぶ こと です。",
        "mm": "ဂျပန်သို့လာရောက်ရခြင်း၏ အဓိကရည်ရွယ်ချက်မှာ ဂျပန်ဘာသာနှင့် ယဉ်ကျေးမှုကို လေ့လာရန်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 37,
    "kanji": "的",
    "strokes": 8,
    "onyomi": "テキ",
    "kunyomi": "—",
    "english": "target, -like, -ic, global",
    "romaji": "teki sekaiteki",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "世界的(な)",
        "cleanWord": "世界的",
        "reading": "せかいてき",
        "cleanReading": "せかいてき",
        "romaji": "sekaiteki",
        "meaning": "ကမ္ဘာနှင့်ဆိုင်သော၊ ကမ္ဘာအနှံ့ဖြစ်သော"
      },
      {
        "word": "~的(な)",
        "cleanWord": "的",
        "reading": "~てき(な)",
        "cleanReading": "てき",
        "romaji": "teki",
        "meaning": "~ဆိုင်သော"
      }
    ],
    "sentences": [
      {
        "jp": "日本のアニメは世界的に人気があります。",
        "furigana": "にほん の あにめ は せかいてき に にんき が あります。",
        "mm": "ဂျပန်အန်နီမေးရှင်းကာတွန်းများသည် တစ်ကမ္ဘာလုံးအတိုင်းအတာဖြင့် လူကြိုက်များသည်။"
      },
      {
        "jp": "伝統的なお祭りを見るために京都へ行きました。",
        "furigana": "でんとうてき な おまつり を みる ため に きょうと へ いきました。",
        "mm": "ရိုးရာပွဲတော်ကို ကြည့်ရှုရန် ကျိုတိုမြို့သို့ သွားရောက်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 38,
    "kanji": "観",
    "strokes": 18,
    "onyomi": "カン",
    "kunyomi": "—",
    "english": "sightseeing, tourist, view",
    "romaji": "kan kankou kankoukyaku",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "観光",
        "cleanWord": "観光",
        "reading": "かんこう",
        "cleanReading": "かんこう",
        "romaji": "kankou",
        "meaning": "ခရီးသွားခြင်း၊ ကမ္ဘာလှည့်ခရီး"
      },
      {
        "word": "観光客",
        "cleanWord": "観光客",
        "reading": "かんこうきゃく",
        "cleanReading": "かんこうきゃく",
        "romaji": "kankoukyaku",
        "meaning": "ခရီးသွားဧည့်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "週末に友達と京都を観光する予定です。",
        "furigana": "しゅうまつ に ともだち と きょうと を かんこう する よてい です。",
        "mm": "စနေတနင်္ဂနွေတွင် သူငယ်ချင်းများနှင့် ကျိုတိုမြို့သို့ အပျော်ခရီးလှည့်လည်ရန် စီစဉ်ထားသည်။"
      },
      {
        "jp": "桜の季節には外国からの観光客がとても増えます。",
        "furigana": "さくら の きせつ には がいこく から の かんこうきゃく が とても ふえます。",
        "mm": "ချယ်ရီပန်းပွင့်ချိန်တွင် နိုင်ငံခြားမှ ကမ္ဘာလှည့်ခရီးသည်များ အလွန်များပြားလာသည်။"
      }
    ]
  },
  {
    "id": 39,
    "kanji": "修",
    "strokes": 10,
    "onyomi": "シュウ",
    "kunyomi": "—",
    "english": "training, repair, study",
    "romaji": "shuu kenshuu shuuri",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "研修",
        "cleanWord": "研修",
        "reading": "けんしゅう",
        "cleanReading": "けんしゅう",
        "romaji": "kenshuu",
        "meaning": "လက်တွေ့လေ့လာခြင်း၊ ပညာပေးသင်တန်း"
      },
      {
        "word": "修理",
        "cleanWord": "修理",
        "reading": "しゅうり",
        "cleanReading": "しゅうり",
        "romaji": "shuuri",
        "meaning": "ပြုပြင်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "新入社員は入社してから一か月間、研修を受けます。",
        "furigana": "しんにゅう しゃいん は にゅうしゃ して から いっかげつかん、けんしゅう を うけます。",
        "mm": "ဝန်ထမ်းအသစ်များသည် ကုမ္ပဏီဝင်ပြီးနောက် တစ်လကြာ လုပ်ငန်းခွင်သင်တန်း တက်ရောက်ရသည်။"
      },
      {
        "jp": "自転車のブレーキが壊れたので、店で修理してもらいました。",
        "furigana": "じてんしゃ の ぶれーき が こわれた ので、みせ で しゅうり して もらいました。",
        "mm": "စက်ဘီးဘရိတ်ပျက်သွားသဖြင့် ဆိုင်တွင် ပြုပြင်ခိုင်းခဲ့သည်။"
      }
    ]
  },
  {
    "id": 40,
    "kanji": "留",
    "strokes": 10,
    "onyomi": "リュウ ・ ル",
    "kunyomi": "と-まる ・ と-める",
    "english": "study abroad, absence, stay",
    "romaji": "ryuu ru tomaru tomeru ryuugaku rusu rusuban",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "留学(する)",
        "cleanWord": "留学",
        "reading": "りゅうがく(する)",
        "cleanReading": "りゅうがく",
        "romaji": "ryuugaku",
        "meaning": "နိုင်ငံခြားပညာတော်သင်သွားသည်"
      },
      {
        "word": "留守",
        "cleanWord": "留守",
        "reading": "るす",
        "cleanReading": "るす",
        "romaji": "rusu",
        "meaning": "အိမ်မှာမရှိခြင်း"
      },
      {
        "word": "留守番",
        "cleanWord": "留守番",
        "reading": "るすばん",
        "cleanReading": "るすばん",
        "romaji": "rusuban",
        "meaning": "အိမ်စောင့်"
      }
    ],
    "sentences": [
      {
        "jp": "姉は大学を卒業してから東京へ留学しています。",
        "furigana": "あね は だいがく を そつぎょう して から とうきょう へ りゅうがく して います。",
        "mm": "အစ်မသည် တက္ကသိုလ်ဘွဲ့ရပြီးနောက် တိုကျိုမြို့တွင် ပညာတော်သင် သွားရောက်သင်ယူနေသည်။"
      },
      {
        "jp": "昼間は留守にしているので、荷物は夜に届けてほしいです。",
        "furigana": "ひるま は るす に して いる ので、にもつ は よる に とどけて ほしい です。",
        "mm": "နေ့ခင်းပိုင်း အိမ်တွင်လူမရှိသောကြောင့် ပါဆယ်ကို ညဘက်ပို့ပေးစေလိုပါသည်။"
      }
    ]
  },
  {
    "id": 41,
    "kanji": "泊",
    "strokes": 8,
    "onyomi": "ハク ・ -パク",
    "kunyomi": "と-まる ・ と-める",
    "english": "stay overnight, lodge, hotel stay",
    "romaji": "haku paku tomaru tomeru ippakufutsuka nihakumikka shukuhaku",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "(~が)泊まる",
        "cleanWord": "泊まる",
        "reading": "(~が)とまる",
        "cleanReading": "とまる",
        "romaji": "tomaru",
        "meaning": "တည်းခိုသည်"
      },
      {
        "word": "(~を)泊める",
        "cleanWord": "泊める",
        "reading": "(~を)とめる",
        "cleanReading": "とめる",
        "romaji": "tomeru",
        "meaning": "တည်းစေသည်"
      },
      {
        "word": "1泊2日",
        "cleanWord": "1泊2日",
        "reading": "いっぱくふつか",
        "cleanReading": "いっぱくふつか",
        "romaji": "ippakufutsuka",
        "meaning": "၁ညအိပ်၂ရက်"
      },
      {
        "word": "2泊3日",
        "cleanWord": "2泊3日",
        "reading": "にはくみっか",
        "cleanReading": "にはくみっか",
        "romaji": "nihakumikka",
        "meaning": "၂ညအိပ်၃ရက်"
      },
      {
        "word": "宿泊",
        "cleanWord": "宿泊",
        "reading": "しゅくはく",
        "cleanReading": "しゅくはく",
        "romaji": "shukuhaku",
        "meaning": "တည်းခိုခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "今回の旅行では温泉のある旅館に泊まることにしました。",
        "furigana": "こんかい の りょこう では おんせん の ある りょかん に とまる こと に しました。",
        "mm": "ယခုတစ်ခေါက်ခရီးစဉ်တွင် ရေပူစမ်းပါရှိသော ဂျပန်ရိုးရာတည်းခိုခန်း၌ တည်းခိုရန် ဆုံးဖြတ်ခဲ့သည်။"
      },
      {
        "jp": "終電を逃した友達を今夜は家に泊めることにしました。",
        "furigana": "しゅうでん を のがした ともだち を こんや は いえ に とめる こと に しました。",
        "mm": "နောက်ဆုံးရထားလွတ်သွားသော သူငယ်ချင်းကို ယနေ့ည အိမ်တွင် တည်းခိုခွင့်ပေးလိုက်သည်။"
      }
    ]
  },
  {
    "id": 42,
    "kanji": "片",
    "strokes": 4,
    "onyomi": "—",
    "kunyomi": "かた",
    "english": "one side, one hand, tidy up",
    "romaji": "kata katahou katate katazukeru",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "片方",
        "cleanWord": "片方",
        "reading": "かたほう",
        "cleanReading": "かたほう",
        "romaji": "katahou",
        "meaning": "တဖက်ခြမ်း"
      },
      {
        "word": "片手",
        "cleanWord": "片手",
        "reading": "かたて",
        "cleanReading": "かたて",
        "romaji": "katate",
        "meaning": "လက်တစ်ဖက်"
      },
      {
        "word": "片付ける",
        "cleanWord": "片付ける",
        "reading": "かたづける",
        "cleanReading": "かたづける",
        "romaji": "katazukeru",
        "meaning": "သိမ်းဆည်းသည်၊ ရှင်းလင်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "靴下を洗ったら、片方だけ見つからなくなってしまいました。",
        "furigana": "くつした を あらったら、かたほう だけ みつからなく なって しまいました。",
        "mm": "ခြေအိတ်လျှော်ပြီးနောက် တစ်ဖက်တည်း ပျောက်သွား၍ ရှာမတွေ့တော့ပါ။"
      },
      {
        "jp": "重い荷物だったので、片手では持ち上げられませんでした。",
        "furigana": "おもい にもつ だった ので、かたて では もちあげられません でした。",
        "mm": "လေးလံသောအထုပ်ဖြစ်သောကြောင့် လက်တစ်ဖက်တည်းဖြင့် မ မနိုင်ခဲ့ပါ။"
      }
    ]
  },
  {
    "id": 43,
    "kanji": "両",
    "strokes": 6,
    "onyomi": "リョウ",
    "kunyomi": "—",
    "english": "both, both sides, parents, exchange",
    "romaji": "ryou ryouhou ryougawa ryoute ryoushin",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "両方",
        "cleanWord": "両方",
        "reading": "りょうほう",
        "cleanReading": "りょうほう",
        "romaji": "ryouhou",
        "meaning": "နှစ်ခုစလုံး"
      },
      {
        "word": "両側",
        "cleanWord": "両側",
        "reading": "りょうがわ",
        "cleanReading": "りょうがわ",
        "romaji": "ryougawa",
        "meaning": "နှစ်ဘက်စလုံး"
      },
      {
        "word": "両手",
        "cleanWord": "両手",
        "reading": "りょうて",
        "cleanReading": "りょうて",
        "romaji": "ryoute",
        "meaning": "လက်နှစ်ဘက်"
      },
      {
        "word": "両親",
        "cleanWord": "両親",
        "reading": "りょうしん",
        "cleanReading": "りょうしん",
        "romaji": "ryoushin",
        "meaning": "မိဘနှစ်ပါး"
      }
    ],
    "sentences": [
      {
        "jp": "コーヒーと紅茶、両方とも好きなので迷います。",
        "furigana": "こーひー と こうちゃ、りょうほう とも すき なので まよいます。",
        "mm": "ကော်ဖီနှင့် လက်ဖက်ရည် နှစ်မျိုးလုံးကြိုက်သောကြောင့် ရွေးရခက်နေသည်။"
      },
      {
        "jp": "この通りの両側にはきれいな桜の木が並んでいます。",
        "furigana": "この とおり の りょうがわ には きれい な さくら の き が ならんで います。",
        "mm": "ဤလမ်း၏ နှစ်ဖက်စလုံးတွင် လှပသော ချယ်ရီပင်များ တန်းစီပေါက်နေသည်။"
      }
    ]
  },
  {
    "id": 44,
    "kanji": "替",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "か-える ・ -がえる ・ -がえ",
    "english": "change clothes, exchange money, replace",
    "romaji": "kaeru gaeru gae kigaeru ryougae",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "着替える",
        "cleanWord": "着替える",
        "reading": "きがえる",
        "cleanReading": "きがえる",
        "romaji": "kigaeru",
        "meaning": "အဝတ်လဲသည်"
      },
      {
        "word": "両替(する)",
        "cleanWord": "両替",
        "reading": "りょうがえ(する)",
        "cleanReading": "りょうがえ",
        "romaji": "ryougae",
        "meaning": "ငွေလဲလှယ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "雨にぬれたので、家に着いたらすぐ服を着替えるつもりです。",
        "furigana": "あめ に ぬれた ので、いえ に ついたら すぐ ふく を きがえる つもり です。",
        "mm": "မိုးရေစိုသွားသောကြောင့် အိမ်ရောက်သည်နှင့် ချက်ချင်းအဝတ်အစားလဲရန် စီစဉ်ထားသည်။"
      },
      {
        "jp": "空港の銀行で日本円をドルに両替しました。",
        "furigana": "くうこう の ぎんこう で にほんえん を どる に りょうがえ しました。",
        "mm": "လေဆိပ်ဘဏ်တွင် ဂျပန်ယန်းငွေကို ဒေါ်လာဖြင့် ငွေလဲလှယ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 45,
    "kanji": "過",
    "strokes": 12,
    "onyomi": "カ",
    "kunyomi": "す-ぎる ・ す-ごす",
    "english": "pass, exceed, spend time, past",
    "romaji": "ka sugiru sugosu jisugi tsuuka kako",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "過ぎる",
        "cleanWord": "過ぎる",
        "reading": "すぎる",
        "cleanReading": "すぎる",
        "romaji": "sugiru",
        "meaning": "ကျော်လွန်သည်"
      },
      {
        "word": "~時過ぎ",
        "cleanWord": "時過ぎ",
        "reading": "~じすぎ",
        "cleanReading": "じすぎ",
        "romaji": "jisugi",
        "meaning": "~နာရီကျော်"
      },
      {
        "word": "過ごす",
        "cleanWord": "過ごす",
        "reading": "すごす",
        "cleanReading": "すごす",
        "romaji": "sugosu",
        "meaning": "အချိန်ကုန်စေသည်"
      },
      {
        "word": "通過(する)",
        "cleanWord": "通過",
        "reading": "つうか(する)",
        "cleanReading": "つうか",
        "romaji": "tsuuka",
        "meaning": "ဖြတ်ကျော်သည်"
      },
      {
        "word": "過去",
        "cleanWord": "過去",
        "reading": "かこ",
        "cleanReading": "かこ",
        "romaji": "kako",
        "meaning": "အတိတ်"
      }
    ],
    "sentences": [
      {
        "jp": "楽しい時間はあっという間に過ぎるものですね。",
        "furigana": "たのしい じかん は あっというま に すぎる もの です ね。",
        "mm": "ပျော်စရာကောင်းသော အချိန်များသည် မျက်စိတစ်မှိတ်အတွင်း ကုန်လွန်သွားတတ်သည်နော်။"
      },
      {
        "jp": "毎朝七時過ぎに家を出て学校へ向かいます。",
        "furigana": "まいあさ しちじ すぎ に いえ を でて がっこう へ むかいます。",
        "mm": "မနက်တိုင်း ၇ နာရီကျော်တွင် အိမ်မှထွက်၍ ကျောင်းသို့သွားသည်။"
      }
    ]
  },
  {
    "id": 46,
    "kanji": "快",
    "strokes": 7,
    "onyomi": "カイ",
    "kunyomi": "こころよ-い",
    "english": "pleasant, comfortable, rapid train",
    "romaji": "kai kokoroyoi kaisoku kaiteki",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "快い",
        "cleanWord": "快い",
        "reading": "こころよい",
        "cleanReading": "こころよい",
        "romaji": "kokoroyoi",
        "meaning": "စိတ်ကြည်နူးသော"
      },
      {
        "word": "快速",
        "cleanWord": "快速",
        "reading": "かいそく",
        "cleanReading": "かいそく",
        "romaji": "kaisoku",
        "meaning": "အမြန် (rapid)"
      },
      {
        "word": "快適(な)",
        "cleanWord": "快適",
        "reading": "かいてき(な)",
        "cleanReading": "かいてき",
        "romaji": "kaiteki",
        "meaning": "သာယာသော၊ သက်တောင့်သက်သာဖြစ်သော"
      }
    ],
    "sentences": [
      {
        "jp": "秋の朝は涼しくて快い風が吹いています。",
        "furigana": "あき の あさ は すずしくて こころよい かぜ が ふいて います。",
        "mm": "ဆောင်းဦးရာသီ မနက်ခင်းသည် အေးမြပြီး စိတ်ကြည်နူးဖွယ် လေပြေညင်းတိုက်ခတ်နေသည်။"
      },
      {
        "jp": "快速電車に乗れば、東京駅まで二十分で着きます。",
        "furigana": "かいそく でんしゃ に のれば、とうきょうえき まで にじゅっぷん で つきます。",
        "mm": "အမြန်ရထားစီးပါက တိုကျိုဘူတာအထိ မိနစ် ၂၀ ဖြင့် ရောက်ရှိသည်။"
      }
    ]
  },
  {
    "id": 47,
    "kanji": "速",
    "strokes": 10,
    "onyomi": "ソク",
    "kunyomi": "はや-い",
    "english": "fast, speed, highway, expressway",
    "romaji": "soku hayai sokudo kousokudouro",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "速い",
        "cleanWord": "速い",
        "reading": "はやい",
        "cleanReading": "はやい",
        "romaji": "hayai",
        "meaning": "မြန်သော"
      },
      {
        "word": "速度",
        "cleanWord": "速度",
        "reading": "そくど",
        "cleanReading": "そくど",
        "romaji": "sokudo",
        "meaning": "အမြန်နှုန်း"
      },
      {
        "word": "高速道路",
        "cleanWord": "高速道路",
        "reading": "こうそくどうろ",
        "cleanReading": "こうそくどうろ",
        "romaji": "kousokudouro",
        "meaning": "အမြန်ကားလမ်းမ"
      }
    ],
    "sentences": [
      {
        "jp": "新幹線のスピードは本当に速いですね。",
        "furigana": "しんかんせん の すぴーど は ほんとう に はやい です ね。",
        "mm": "ရှင်ကန်ဆန် ကျည်ဆန်ရထား၏ အမြန်နှုန်းသည် တကယ်ပင်မြန်ဆန်လှသည်။"
      },
      {
        "jp": "雨の日は危険なので、車の速度を落として運転します。",
        "furigana": "あめ の ひ は きけん なので、くるま の そくど を おとして うんてん します。",
        "mm": "မိုးရွာသောနေ့တွင် အန္တရာယ်များသောကြောင့် ကားအမြန်နှုန်းကို လျှော့၍ မောင်းနှင်သည်။"
      }
    ]
  },
  {
    "id": 48,
    "kanji": "次",
    "strokes": 6,
    "onyomi": "ジ",
    "kunyomi": "つぎ",
    "english": "next, next time, table of contents",
    "romaji": "ji tsugi jikai mokuji",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "次",
        "cleanWord": "次",
        "reading": "つぎ",
        "cleanReading": "つぎ",
        "romaji": "tsugi",
        "meaning": "နောက်"
      },
      {
        "word": "次回",
        "cleanWord": "次回",
        "reading": "じかい",
        "cleanReading": "じかい",
        "romaji": "jikai",
        "meaning": "နောက်တစ်ခါ"
      },
      {
        "word": "目次",
        "cleanWord": "目次",
        "reading": "もくじ",
        "cleanReading": "もくじ",
        "romaji": "mokuji",
        "meaning": "မာတိကာ"
      }
    ],
    "sentences": [
      {
        "jp": "次の駅で降りて、地下鉄に乗り換えてください。",
        "furigana": "つぎ の えき で おりて、ちかてつ に のりかえて ください。",
        "mm": "နောက်တစ်ဘူတာတွင် ဆင်းပြီး မြေအောက်ရထားသို့ ပြောင်းစီးပေးပါ။"
      },
      {
        "jp": "次回のテストでは必ず九十点以上を取りたいです。",
        "furigana": "じかい の てすと では かならず きゅうじゅってん いじょう を とりたい です。",
        "mm": "နောက်တစ်ကြိမ်စာမေးပွဲတွင် အမှတ် ၉၀ နှင့်အထက် သေချာပေါက်ရရှိလိုပါသည်။"
      }
    ]
  },
  {
    "id": 49,
    "kanji": "線",
    "strokes": 15,
    "onyomi": "セン",
    "kunyomi": "—",
    "english": "line, railway platform, track",
    "romaji": "sen rokubansen senro chokusen",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "6番線",
        "cleanWord": "6番線",
        "reading": "ろくばんせん",
        "cleanReading": "ろくばんせん",
        "romaji": "rokubansen",
        "meaning": "ရထားစင်္ကြံပလက်ဖောင်းနံပတ်၆"
      },
      {
        "word": "線路",
        "cleanWord": "線路",
        "reading": "せんろ",
        "cleanReading": "せんろ",
        "romaji": "senro",
        "meaning": "မီးရထားလမ်း"
      },
      {
        "word": "直線",
        "cleanWord": "直線",
        "reading": "ちょくせん",
        "cleanReading": "ちょくせん",
        "romaji": "chokusen",
        "meaning": "မျဉ်းဖြောင့်"
      }
    ],
    "sentences": [
      {
        "jp": "横浜行きの電車は6番線から出発します。",
        "furigana": "よこはま ゆき の でんしゃ は ろくばんせん から しゅっぱつ します。",
        "mm": "ယိုကိုဟားမားသွားမည့် ရထားသည် လမ်းကြောင်းနံပါတ် ၆ မှ ထွက်ခွာပါမည်။"
      },
      {
        "jp": "踏切を渡るときは、線路の左右をよく確認してください。",
        "furigana": "ふみきり を わたる とき は、せんろ の さゆう を よく かくにん して ください。",
        "mm": "ရထားသံလမ်းကူးကို ဖြတ်ကူးသည့်အခါ ရထားလမ်း ဘယ်ညာကို သေချာစစ်ဆေးပါ။"
      }
    ]
  },
  {
    "id": 50,
    "kanji": "発",
    "strokes": 9,
    "onyomi": "ハツ ・ ハッ ・ -パツ",
    "kunyomi": "—",
    "english": "departure, discover, announce, sale",
    "romaji": "hatsu ha patsu jihatsu toukyouhatsu hakken shuppatsu hatsubai happyou",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "~時発",
        "cleanWord": "時発",
        "reading": "~じはつ",
        "cleanReading": "じはつ",
        "romaji": "jihatsu",
        "meaning": "~နာရီမှာထွက်မယ့် (ကား၊ရထား၊လေယာဉ်..)"
      },
      {
        "word": "東京発",
        "cleanWord": "東京発",
        "reading": "とうきょうはつ",
        "cleanReading": "とうきょうはつ",
        "romaji": "toukyouhatsu",
        "meaning": "တိုကျိုမှစထွက်ခွာခြင်း"
      },
      {
        "word": "発見",
        "cleanWord": "発見",
        "reading": "はっけん",
        "cleanReading": "はっけん",
        "romaji": "hakken",
        "meaning": "စတင်တွေ့ရှိခြင်း၊ ရှာတွေ့ခြင်း"
      },
      {
        "word": "出発",
        "cleanWord": "出発",
        "reading": "しゅっぱつ",
        "cleanReading": "しゅっぱつ",
        "romaji": "shuppatsu",
        "meaning": "စတင်ထွက်ခွာခြင်း"
      },
      {
        "word": "発売",
        "cleanWord": "発売",
        "reading": "はつばい",
        "cleanReading": "はつばい",
        "romaji": "hatsubai",
        "meaning": "စတင်ရောင်းချခြင်း"
      },
      {
        "word": "発表",
        "cleanWord": "発表",
        "reading": "はっぴょう",
        "cleanReading": "はっぴょう",
        "romaji": "happyou",
        "meaning": "ထုတ်ပြန်ကြေငြာခြင်း၊ စာတမ်းဖတ်ကြားခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "明日は朝八時発のバスで箱根へ行きます。",
        "furigana": "あした は あさ はちじ はつ の ばす で はこね へ いきます。",
        "mm": "မနက်ဖြန် မနက် ၈ နာရီထွက်မည့် ဘတ်စ်ကားဖြင့် ဟာကိုနဲသို့ သွားပါမည်။"
      },
      {
        "jp": "東京発の飛行機が少し遅れて到着しました。",
        "furigana": "とうきょう はつ の ひこうき が すこし おくれて とうちゃく しました。",
        "mm": "တိုကျိုမှ ထွက်ခွာလာသော လေယာဉ်သည် အနည်းငယ်နောက်ကျပြီး ဆိုက်ရောက်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 51,
    "kanji": "普",
    "strokes": 12,
    "onyomi": "フ",
    "kunyomi": "—",
    "english": "normal, ordinary, usually, local train",
    "romaji": "fu futsuu fudan",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "普通",
        "cleanWord": "普通",
        "reading": "ふつう",
        "cleanReading": "ふつう",
        "romaji": "futsuu",
        "meaning": "ရိုးရိုး၊ သာမန်"
      },
      {
        "word": "普段",
        "cleanWord": "普段",
        "reading": "ふだん",
        "cleanReading": "ふだん",
        "romaji": "fudan",
        "meaning": "ခါတိုင်း"
      }
    ],
    "sentences": [
      {
        "jp": "今日は普通の電車しか来ないので、少し時間がかかります。",
        "furigana": "きょう は ふつう の でんしゃ しか こない ので、すこし じかん が かかります。",
        "mm": "ယနေ့ သာမန်ရထားသာ လာသောကြောင့် အချိန်အနည်းငယ် ပိုကြာပါမည်။"
      },
      {
        "jp": "普段は自炊をしていますが、忙しい日は弁当を買います。",
        "furigana": "ふだん は じすい を して いますが、いそがしい ひ は べんとう を かいます。",
        "mm": "ပုံမှန်အားဖြင့် ကိုယ်တိုင်ချက်စားသော်လည်း အလုပ်များသောနေ့တွင် ထမင်းဘူးဝယ်စားသည်။"
      }
    ]
  },
  {
    "id": 52,
    "kanji": "各",
    "strokes": 6,
    "onyomi": "カク ・ カッ",
    "kunyomi": "—",
    "english": "each, every station, each country",
    "romaji": "kaku ka kakueki kakuji kakkoku kakukurasu",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "各駅",
        "cleanWord": "各駅",
        "reading": "かくえき",
        "cleanReading": "かくえき",
        "romaji": "kakueki",
        "meaning": "ဘူတာတိုင်း"
      },
      {
        "word": "各自",
        "cleanWord": "各自",
        "reading": "かくじ",
        "cleanReading": "かくじ",
        "romaji": "kakuji",
        "meaning": "ကိုယ်စီကိုယ်ငှ"
      },
      {
        "word": "各国",
        "cleanWord": "各国",
        "reading": "かっこく",
        "cleanReading": "かっこく",
        "romaji": "kakkoku",
        "meaning": "နိုင်ငံအသီးသီး"
      },
      {
        "word": "各クラス",
        "cleanWord": "各クラス",
        "reading": "かくクラス",
        "cleanReading": "かくクラス",
        "romaji": "kakukurasu",
        "meaning": "အတန်းတိုင်း"
      }
    ],
    "sentences": [
      {
        "jp": "この電車は各駅に止まるので、小さい駅でも降りられます。",
        "furigana": "この でんしゃ は かくえき に とまる ので、ちいさい えき でも おりられます。",
        "mm": "ဤရထားသည် ဘူတာတိုင်းတွင် ရပ်ပေးသောကြောင့် ဘူတာငယ်များတွင်လည်း ဆင်းနိုင်သည်။"
      },
      {
        "jp": "明日の持ち物は各自で忘れずに準備してください。",
        "furigana": "あした の もちもの は かくじ で わすれず に じゅんび して ください。",
        "mm": "မနက်ဖြန်ယူလာရမည့် ပစ္စည်းများကို မိမိဘာသာ မမေ့မလျော့ ပြင်ဆင်ထားပေးပါ။"
      }
    ]
  },
  {
    "id": 53,
    "kanji": "鉄",
    "strokes": 13,
    "onyomi": "テツ",
    "kunyomi": "—",
    "english": "iron, railway, subway",
    "romaji": "tetsu tetsudou chikatetsu",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "鉄",
        "cleanWord": "鉄",
        "reading": "てつ",
        "cleanReading": "てつ",
        "romaji": "tetsu",
        "meaning": "သံ"
      },
      {
        "word": "鉄道",
        "cleanWord": "鉄道",
        "reading": "てつどう",
        "cleanReading": "てつどう",
        "romaji": "tetsudou",
        "meaning": "သံလမ်း"
      },
      {
        "word": "地下鉄",
        "cleanWord": "地下鉄",
        "reading": "ちかてつ",
        "cleanReading": "ちかてつ",
        "romaji": "chikatetsu",
        "meaning": "မြေအောက်ရထားလမ်း"
      }
    ],
    "sentences": [
      {
        "jp": "この橋は丈夫な鉄で作られています。",
        "furigana": "この はし は じょうぶ な てつ で つくられて います。",
        "mm": "ဤတံတားကို ခိုင်ခံ့သော သံဖြင့် တည်ဆောက်ထားပါသည်။"
      },
      {
        "jp": "日本の鉄道は時間どおりに来ることで世界的に有名です。",
        "furigana": "にほん の てつどう は じかん どおり に くる こと で せかいてき に ゆうめい です。",
        "mm": "ဂျပန်နိုင်ငံ၏ မီးရထားလမ်းစနစ်သည် အချိန်တိကျမှုဖြင့် ကမ္ဘာကျော်သည်။"
      }
    ]
  },
  {
    "id": 54,
    "kanji": "換",
    "strokes": 12,
    "onyomi": "カン",
    "kunyomi": "か-える",
    "english": "transfer trains, exchange, replace",
    "romaji": "kan kaeru norikaeru norikae koukan",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "乗り換える",
        "cleanWord": "乗り換える",
        "reading": "のりかえる",
        "cleanReading": "のりかえる",
        "romaji": "norikaeru",
        "meaning": "ပြောင်းစီးသည်"
      },
      {
        "word": "乗り換え",
        "cleanWord": "乗り換え",
        "reading": "のりかえ",
        "cleanReading": "のりかえ",
        "romaji": "norikae",
        "meaning": "ပြောင်းစီးခြင်း"
      },
      {
        "word": "交換(する)",
        "cleanWord": "交換",
        "reading": "こうかん(する)",
        "cleanReading": "こうかん",
        "romaji": "koukan",
        "meaning": "လဲလှယ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "新宿駅で山手線に乗り換える必要があります。",
        "furigana": "しんじゅくえき で やまのてせん に のりかえる ひつよう が あります。",
        "mm": "ရှင်ဂျုကုဘူတာတွင် ယာမနိုတဲလိုင်းသို့ ရထားပြောင်းစီးရန် လိုအပ်ပါသည်။"
      },
      {
        "jp": "大きな駅は乗り換えの通路が複雑で迷いやすいです。",
        "furigana": "おおきな えき は のりかえ の つうろ が ふくざつ で まよいやすい です。",
        "mm": "ဘူတာကြီးများသည် ရထားပြောင်းစီးရန် လမ်းကြောင်းရှုပ်ထွေးသဖြင့် လမ်းပျောက်လွယ်သည်။"
      }
    ]
  },
  {
    "id": 55,
    "kanji": "券",
    "strokes": 8,
    "onyomi": "ケン",
    "kunyomi": "—",
    "english": "ticket, voucher, vending machine",
    "romaji": "ken joushaken tokkyuuken shoutaiken kenbaiki nyuujouken",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "乗車券",
        "cleanWord": "乗車券",
        "reading": "じょうしゃけん",
        "cleanReading": "じょうしゃけん",
        "romaji": "joushaken",
        "meaning": "ယာဉ်စီးလက်မှတ်"
      },
      {
        "word": "特急券",
        "cleanWord": "特急券",
        "reading": "とっきゅうけん",
        "cleanReading": "とっきゅうけん",
        "romaji": "tokkyuuken",
        "meaning": "အထူးအမြန် (ရထား၊ဘတ်စ်ကား) လက်မှတ်"
      },
      {
        "word": "招待券",
        "cleanWord": "招待券",
        "reading": "しょうたいけん",
        "cleanReading": "しょうたいけん",
        "romaji": "shoutaiken",
        "meaning": "ဖိတ်ကြားလွှာလက်မှတ်၊ မေတ္တာလက်မှတ်"
      },
      {
        "word": "券売機",
        "cleanWord": "券売機",
        "reading": "けんばいき",
        "cleanReading": "けんばいき",
        "romaji": "kenbaiki",
        "meaning": "လက်မှတ်ရောင်းစက်"
      },
      {
        "word": "入場券",
        "cleanWord": "入場券",
        "reading": "にゅうじょうけん",
        "cleanReading": "にゅうじょうけん",
        "romaji": "nyuujouken",
        "meaning": "ဝင်ခွင့်လက်မှတ်"
      }
    ],
    "sentences": [
      {
        "jp": "自動販売機で大阪までの乗車券を買いました。",
        "furigana": "じどう はんばいき で おおさか まで の じょうしゃけん を かいました。",
        "mm": "အလိုအလျောက်စက်မှ အိုဆာကာအထိ ရထားစီးလက်မှတ် ဝယ်ယူခဲ့သည်။"
      },
      {
        "jp": "新幹線に乗るには乗車券のほかに特急券も必要です。",
        "furigana": "しんかんせん に のる には じょうしゃけん の ほか に とっきゅうけん も ひつよう です。",
        "mm": "ရှင်ကန်ဆန်ရထားစီးရန် ပုံမှန်လက်မှတ်အပြင် အထူးအမြန်လက်မှတ်လည်း လိုအပ်ပါသည်။"
      }
    ]
  },
  {
    "id": 56,
    "kanji": "指",
    "strokes": 9,
    "onyomi": "シ",
    "kunyomi": "ゆび",
    "english": "finger, ring, designate, point",
    "romaji": "shi yubi yubiwa shitei",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "指",
        "cleanWord": "指",
        "reading": "ゆび",
        "cleanReading": "ゆび",
        "romaji": "yubi",
        "meaning": "လက်ချောင်း"
      },
      {
        "word": "指輪",
        "cleanWord": "指輪",
        "reading": "ゆびわ",
        "cleanReading": "ゆびわ",
        "romaji": "yubiwa",
        "meaning": "လက်စွပ်"
      },
      {
        "word": "指定(する)",
        "cleanWord": "指定",
        "reading": "してい(する)",
        "cleanReading": "してい",
        "romaji": "shitei",
        "meaning": "ညွှန်ပြသည်၊ သတ်မှတ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "料理をしていて、うっかり包丁で指を切ってしまいました。",
        "furigana": "りょうり を して いて、うっかり ほうちょう で ゆび を きって しまいました。",
        "mm": "ဟင်းချက်နေစဉ် မတော်တဆ ဓားဖြင့် လက်ချောင်းကို ရှမိသွားသည်။"
      },
      {
        "jp": "結婚記念日にきれいな銀の指輪をもらいました。",
        "furigana": "けっこん きねんび に きれい な ぎん の ゆびわ を もらいました。",
        "mm": "မင်္ဂလာနှစ်ပတ်လည်နေ့တွင် လှပသော ငွေလက်စွပ်တစ်ကွင်း လက်ဆောင်ရခဲ့သည်။"
      }
    ]
  },
  {
    "id": 57,
    "kanji": "定",
    "strokes": 4,
    "onyomi": "テイ ・ ジョウ",
    "kunyomi": "さだ-まる",
    "english": "fix, set meal, capacity, regular holiday, ruler",
    "romaji": "tei jou sadamaru teishoku teiin teikyuubi teinen teika jougi",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "定まる",
        "cleanWord": "定まる",
        "reading": "さだまる",
        "cleanReading": "さだまる",
        "romaji": "sadamaru",
        "meaning": "ပြဌာန်းသည်"
      },
      {
        "word": "定食",
        "cleanWord": "定食",
        "reading": "ていしょく",
        "cleanReading": "ていしょく",
        "romaji": "teishoku",
        "meaning": "သတ်မှတ်ထားသောထမင်းနှင့်ဟင်း (set menu)"
      },
      {
        "word": "定員",
        "cleanWord": "定員",
        "reading": "ていいん",
        "cleanReading": "ていいん",
        "romaji": "teiin",
        "meaning": "သတ်မှတ်ဦးရေ"
      },
      {
        "word": "定休日",
        "cleanWord": "定休日",
        "reading": "ていきゅうび",
        "cleanReading": "ていきゅうび",
        "romaji": "teikyuubi",
        "meaning": "ပုံမှန်ပိတ်ရက်၊ သတ်မှတ်ပိတ်ရက်"
      },
      {
        "word": "定年",
        "cleanWord": "定年",
        "reading": "ていねん",
        "cleanReading": "ていねん",
        "romaji": "teinen",
        "meaning": "ပင်စင်ယူရန်အသက်အရွယ်"
      },
      {
        "word": "定価",
        "cleanWord": "定価",
        "reading": "ていか",
        "cleanReading": "ていか",
        "romaji": "teika",
        "meaning": "ပုံသေဈေးနှုန်း"
      },
      {
        "word": "定規",
        "cleanWord": "定規",
        "reading": "じょうぎ",
        "cleanReading": "じょうぎ",
        "romaji": "jougi",
        "meaning": "ပေတံ"
      }
    ],
    "sentences": [
      {
        "jp": "話し合いの結果、来月の旅行の日程がやっと定まる見込みです。",
        "furigana": "はなしあい の けっか、らいげつ の りょこう の にってい が やっと さだまる みこみ です。",
        "mm": "ဆွေးနွေးမှုရလဒ်အရ လာမည့်လ ခရီးစဉ်ရက်စွဲသည် နောက်ဆုံးတွင် အတည်တကျဖြစ်လာတော့မည်။"
      },
      {
        "jp": "駅の近くの食堂で焼き魚の定食を食べました。",
        "furigana": "えき の ちかく の しょくどう で やきざかな の ていしょく を たべました。",
        "mm": "ဘူတာအနီးရှိ ထမင်းဆိုင်တွင် ငါးကင်ထမင်းဟင်းအစုံပွဲ စားသုံးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 58,
    "kanji": "完",
    "strokes": 7,
    "onyomi": "カン",
    "kunyomi": "—",
    "english": "complete, sold out, perfection",
    "romaji": "kan kanbai kansei kanzen",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "完売",
        "cleanWord": "完売",
        "reading": "かんばい",
        "cleanReading": "かんばい",
        "romaji": "kanbai",
        "meaning": "ရောင်းကုန်ခြင်း"
      },
      {
        "word": "完成(する)",
        "cleanWord": "完成",
        "reading": "かんせい(する)",
        "cleanReading": "かんせい",
        "romaji": "kansei",
        "meaning": "ပြီးမြောက်သည်"
      },
      {
        "word": "完全(な)",
        "cleanWord": "完全",
        "reading": "かんぜん(な)",
        "cleanReading": "かんぜん",
        "romaji": "kanzen",
        "meaning": "ပြည့်စုံသော၊ ချို့တဲ့ခြင်းမရှိသော"
      }
    ],
    "sentences": [
      {
        "jp": "人気のコンサートチケットは発売から五分で完売しました。",
        "furigana": "にんき の こんさーと ちけっと は はつばい から ごふん で かんばい しました。",
        "mm": "လူကြိုက်များသော ဖျော်ဖြေပွဲလက်မှတ်များသည် ရောင်းချပြီး ၅ မိနစ်အတွင်း အကုန်ရောင်းကုန်သွားသည်။"
      },
      {
        "jp": "三か月かけて準備したレポートがついに完成しました。",
        "furigana": "さんかげつ かけて じゅんび した れぽーと が ついに かんせい しました。",
        "mm": "သုံးလကြာ ပြင်ဆင်ခဲ့သော အစီရင်ခံစာသည် နောက်ဆုံးတွင် ပြီးစီးအောင်မြင်သွားပြီ။"
      }
    ]
  },
  {
    "id": 59,
    "kanji": "由",
    "strokes": 5,
    "onyomi": "ユウ",
    "kunyomi": "—",
    "english": "freedom, reason, unreserved seat",
    "romaji": "yuu jiyuu jiyuuseki riyuu",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "自由",
        "cleanWord": "自由",
        "reading": "じゆう",
        "cleanReading": "じゆう",
        "romaji": "jiyuu",
        "meaning": "လွတ်လပ်ခြင်း"
      },
      {
        "word": "自由席",
        "cleanWord": "自由席",
        "reading": "じゆうせき",
        "cleanReading": "じゆうせき",
        "romaji": "jiyuuseki",
        "meaning": "ခုံနံပါတ်တပ်မထားသော၊ ကြိုက်သည့်နေရာတွင်ထိုင်နိုင်သောခုံ"
      },
      {
        "word": "理由",
        "cleanWord": "理由",
        "reading": "りゆう",
        "cleanReading": "りゆう",
        "romaji": "riyuu",
        "meaning": "အကြောင်းပြချက်"
      }
    ],
    "sentences": [
      {
        "jp": "大学生になってから、自分の自由な時間が増えました。",
        "furigana": "だいがくせい に なって から、じぶん の じゆう な じかん が ふえました。",
        "mm": "တက္ကသိုလ်ကျောင်းသား ဖြစ်လာပြီးနောက် မိမိ၏ လွတ်လပ်သောအချိန်များ ပိုများလာသည်။"
      },
      {
        "jp": "指定席が満席だったので、自由席に並んで乗りました。",
        "furigana": "していせき が まんせき だった ので、じゆうせき に ならんで のりました。",
        "mm": "သတ်မှတ်ထိုင်ခုံများ ပြည့်သွားသောကြောင့် လွတ်လပ်ထိုင်ခုံတန်းတွင် တန်းစီ၍ ရထားစီးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 60,
    "kanji": "復",
    "strokes": 12,
    "onyomi": "フク",
    "kunyomi": "—",
    "english": "review, round trip, restore",
    "romaji": "fuku fukushuu oufuku",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "復習(する)",
        "cleanWord": "復習",
        "reading": "ふくしゅう(する)",
        "cleanReading": "ふくしゅう",
        "romaji": "fukushuu",
        "meaning": "ပြန်လှန်လေ့ကျင့်သည်"
      },
      {
        "word": "往復(する)",
        "cleanWord": "往復",
        "reading": "おうふく",
        "cleanReading": "おうふく",
        "romaji": "oufuku",
        "meaning": "အသွားအပြန်"
      }
    ],
    "sentences": [
      {
        "jp": "授業で習った漢字は、その日のうちに復習するようにしています。",
        "furigana": "じゅぎょう で ならった かんじ は、その ひ の うち に ふくしゅう する よう に して います。",
        "mm": "အတန်းထဲတွင် သင်ကြားခဲ့သော ခန်းဂျီးများကို ထိုနေ့အတွင်း ပြန်လည်လေ့ကျင့်လေ့ရှိသည်။"
      },
      {
        "jp": "東京と名古屋の往復切符をまとめて買いました。",
        "furigana": "とうきょう と なごや の おうふく きっぷ を まとめて かいました。",
        "mm": "တိုကျိုနှင့် နာဂိုယာ အသွားအပြန်လက်မှတ်ကို တစ်ခါတည်း ဝယ်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 61,
    "kanji": "予",
    "strokes": 4,
    "onyomi": "ヨ",
    "kunyomi": "—",
    "english": "schedule, plan, weather forecast, budget",
    "romaji": "yo yotei tenkiyohou yosan yoshuu",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "予定(する)",
        "cleanWord": "予定",
        "reading": "よてい(する)",
        "cleanReading": "よてい",
        "romaji": "yotei",
        "meaning": "ကြိုတင်စီမံချက်၊ အစီအစဉ်"
      },
      {
        "word": "天気予報",
        "cleanWord": "天気予報",
        "reading": "てんきよほう",
        "cleanReading": "てんきよほう",
        "romaji": "tenkiyohou",
        "meaning": "မိုးလေဝသခန့်မှန်းချက်"
      },
      {
        "word": "予算",
        "cleanWord": "予算",
        "reading": "よさん",
        "cleanReading": "よさん",
        "romaji": "yosan",
        "meaning": "ဘတ်ဂျက်ငွေ"
      },
      {
        "word": "予習(する)",
        "cleanWord": "予習",
        "reading": "よしゅう(する)",
        "cleanReading": "よしゅう",
        "romaji": "yoshuu",
        "meaning": "ကြိုတင်လေ့ကျင့်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "今週末は友達と映画を見に行く予定があります。",
        "furigana": "こんしゅうまつ は ともだち と えいが を み に いく よてい が あります。",
        "mm": "ယခုအပတ် စနေတနင်္ဂနွေတွင် သူငယ်ချင်းနှင့် ရုပ်ရှင်သွားကြည့်ရန် အစီအစဉ်ရှိသည်။"
      },
      {
        "jp": "天気予報によると、明日の午後から雨が降るそうです。",
        "furigana": "てんき よほう に よる と、あした の ごご から あめ が ふる そう です。",
        "mm": "မိုးလေဝသခန့်မှန်းချက်အရ မနက်ဖြန် မွန်းလွဲပိုင်းမှစ၍ မိုးရွာမည်ဟု သိရသည်။"
      }
    ]
  },
  {
    "id": 62,
    "kanji": "習",
    "strokes": 11,
    "onyomi": "シュウ",
    "kunyomi": "なら-う",
    "english": "learn, study, practice",
    "romaji": "shuu narau gakushuu",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "学習(する)",
        "cleanWord": "学習",
        "reading": "がくしゅう(する)",
        "cleanReading": "がくしゅう",
        "romaji": "gakushuu",
        "meaning": "စာသင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "アプリを使うと、通勤中にも効率よく漢字の学習ができます。",
        "furigana": "あぷり を つかう と、つうきんちゅう にも こうりつ よく かんじ の がくしゅう が できます。",
        "mm": "အက်ပ်ကို အသုံးပြုပါက အလုပ်အသွားအပြန်လမ်းတွင်ပင် ခန်းဂျီးကို ထိရောက်စွာ လေ့လာနိုင်သည်။"
      },
      {
        "jp": "毎日三十分の学習を一年続ければ、大きな力になります。",
        "furigana": "まいにち さんじゅっぷん の がくしゅう を いちねん つづければ、おおきな ちから に なります。",
        "mm": "နေ့စဉ် မိနစ် ၃၀ စာလေ့လာမှုကို တစ်နှစ်ဆက်တိုက်လုပ်ပါက ကြီးမားသောစွမ်းအား ဖြစ်လာမည်။"
      }
    ]
  },
  {
    "id": 63,
    "kanji": "足",
    "strokes": 7,
    "onyomi": "ソク ・ ゾク",
    "kunyomi": "あし ・ た-りる ・ た-す",
    "english": "foot, leg, suffice, add, lack, pair of shoes",
    "romaji": "soku zoku ashi tariru tasu teashi tashizan fusoku issoku manzoku",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "手足",
        "cleanWord": "手足",
        "reading": "てあし",
        "cleanReading": "てあし",
        "romaji": "teashi",
        "meaning": "ခြေလက်အင်္ဂါ၊ ခြေထောက်နဲ့လက်"
      },
      {
        "word": "足りる",
        "cleanWord": "足りる",
        "reading": "たりる",
        "cleanReading": "たりる",
        "romaji": "tariru",
        "meaning": "လုံလောက်သည်"
      },
      {
        "word": "足す",
        "cleanWord": "足す",
        "reading": "たす",
        "cleanReading": "たす",
        "romaji": "tasu",
        "meaning": "ပေါင်းသည်"
      },
      {
        "word": "足し算(する)",
        "cleanWord": "足し算",
        "reading": "たしざん(する)",
        "cleanReading": "たしざん",
        "romaji": "tashizan",
        "meaning": "အပေါင်း၊ ပေါင်းသည်"
      },
      {
        "word": "不足",
        "cleanWord": "不足",
        "reading": "ふそく",
        "cleanReading": "ふそく",
        "romaji": "fusoku",
        "meaning": "မလုံလောက်ခြင်း"
      },
      {
        "word": "1足",
        "cleanWord": "1足",
        "reading": "いっそく",
        "cleanReading": "いっそく",
        "romaji": "issoku",
        "meaning": "တစ်စုံ၊ တစ်ရံ (ဖိနပ်)"
      },
      {
        "word": "満足",
        "cleanWord": "満足",
        "reading": "まんぞく",
        "cleanReading": "まんぞく",
        "romaji": "manzoku",
        "meaning": "အားရကျေနပ်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "寒い冬は手足が冷たくなりやすいので、手袋を使います。",
        "furigana": "さむい ふゆ は てあし が つめたく なりやすい ので、てぶくろ を つかいます。",
        "mm": "အေးမြသောဆောင်းရာသီတွင် ခြေလက်များ အေးစက်လွယ်သောကြောင့် လက်အိတ်ဝတ်ဆင်သည်။"
      },
      {
        "jp": "あと少しでお金が足りるので、今月もアルバイトを頑張ります。",
        "furigana": "あと すこし で おかね が たりる ので、こんげつ も あるばいと を がんばります。",
        "mm": "ငွေအနည်းငယ်သာ လိုတော့သောကြောင့် ယခုလလည်း အချိန်ပိုင်းအလုပ်ကို ကြိုးစားလုပ်မည်။"
      }
    ]
  },
  {
    "id": 64,
    "kanji": "支",
    "strokes": 4,
    "onyomi": "シ",
    "kunyomi": "—",
    "english": "pay, payment, expenditure, branch office",
    "romaji": "shi shiharai shishutsu shiten",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "支払い",
        "cleanWord": "支払い",
        "reading": "しはらい",
        "cleanReading": "しはらい",
        "romaji": "shiharai",
        "meaning": "ပေးချေသည်"
      },
      {
        "word": "支出",
        "cleanWord": "支出",
        "reading": "ししゅつ",
        "cleanReading": "ししゅつ",
        "romaji": "shishutsu",
        "meaning": "ထွက်ငွေ"
      },
      {
        "word": "支店",
        "cleanWord": "支店",
        "reading": "してん",
        "cleanReading": "してん",
        "romaji": "shiten",
        "meaning": "ဆိုင်ခွဲ၊ ဘဏ်ခွဲ"
      }
    ],
    "sentences": [
      {
        "jp": "このお店では現金だけでなくカードでの支払いもできます。",
        "furigana": "この おみせ では げんきん だけ で なく かーど で の しはらい も できます。",
        "mm": "ဤဆိုင်တွင် ငွေသားဖြင့်သာမက ကတ်ဖြင့်လည်း ငွေပေးချေနိုင်ပါသည်။"
      },
      {
        "jp": "今月は旅行に行ったので、普段より支出が多くなりました。",
        "furigana": "こんげつ は りょこう に いった ので、ふだん より ししゅつ が おおく なりました。",
        "mm": "ယခုလ ခရီးသွားခဲ့သောကြောင့် ပုံမှန်ထက် အသုံးစရိတ် ပိုများသွားခဲ့သည်။"
      }
    ]
  },
  {
    "id": 65,
    "kanji": "払",
    "strokes": 5,
    "onyomi": "—",
    "kunyomi": "はら-う",
    "english": "pay, clear away",
    "romaji": "harau shiharau",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "払う",
        "cleanWord": "払う",
        "reading": "はらう",
        "cleanReading": "はらう",
        "romaji": "harau",
        "meaning": "ပေးဆောင်သည်"
      },
      {
        "word": "支払う",
        "cleanWord": "支払う",
        "reading": "しはらう",
        "cleanReading": "しはらう",
        "romaji": "shiharau",
        "meaning": "ငွေပေးဆောင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "家賃は毎月二十五日までに銀行から払うことになっています。",
        "furigana": "やちん は まいつき にじゅうごにち まで に ぎんこう から はらう こと に なって います。",
        "mm": "အိမ်ငှားခကို လစဉ် ၂၅ ရက်နေ့မတိုင်မီ ဘဏ်မှတစ်ဆင့် ပေးချေရန် သတ်မှတ်ထားသည်။"
      },
      {
        "jp": "電気代はコンビニのレジで簡単に支払うことができます。",
        "furigana": "でんきだい は こんびに の れじ で かんたん に しはらう こと が できます。",
        "mm": "မီတာခကို ကွန်ဗီနီယန့်စတိုး ငွေရှင်းကောင်တာတွင် လွယ်ကူစွာ ပေးချေနိုင်သည်။"
      }
    ]
  },
  {
    "id": 66,
    "kanji": "引",
    "strokes": 4,
    "onyomi": "—",
    "kunyomi": "ひ-く ・ び-き",
    "english": "pull, subtract, discount",
    "romaji": "hiku biki hikizan waribiki",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "引く",
        "cleanWord": "引く",
        "reading": "ひく",
        "cleanReading": "ひく",
        "romaji": "hiku",
        "meaning": "ဆွဲသည်၊ နှုတ်သည်"
      },
      {
        "word": "引き算(する)",
        "cleanWord": "引き算",
        "reading": "ひきざん(する)",
        "cleanReading": "ひきざん",
        "romaji": "hikizan",
        "meaning": "အနှုတ်၊ နှုတ်သည်"
      },
      {
        "word": "割引き(する)",
        "cleanWord": "割引き",
        "reading": "わりびき(する)",
        "cleanReading": "わりびき",
        "romaji": "waribiki",
        "meaning": "ဈေးလျှော့သည်"
      }
    ],
    "sentences": [
      {
        "jp": "ドアに「引く」と書いてあるので、手前に開けてください。",
        "furigana": "どあ に 「ひく」 と かいて ある ので、てまえ に あけて ください。",
        "mm": "တံခါးတွင် \"ဆွဲပါ\" ဟု ရေးထားသောကြောင့် ကိုယ့်ဘက်သို့ ဆွဲဖွင့်ပေးပါ။"
      },
      {
        "jp": "妹は小学校で足し算と引き算を習い始めました。",
        "furigana": "いもうと は しょうがっこう で たしざん と ひきざん を ならい はじめました。",
        "mm": "ညီမလေးသည် မူလတန်းကျောင်းတွင် အပေါင်းနှင့် အနုတ်သင်္ချာကို စတင်သင်ယူနေပြီ။"
      }
    ]
  },
  {
    "id": 67,
    "kanji": "算",
    "strokes": 14,
    "onyomi": "サン",
    "kunyomi": "—",
    "english": "calculate, arithmetic, budget",
    "romaji": "san keisan yosan",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "計算(する)",
        "cleanWord": "計算",
        "reading": "けいさん(する)",
        "cleanReading": "けいさん",
        "romaji": "keisan",
        "meaning": "တွက်ချက်သည်"
      },
      {
        "word": "予算",
        "cleanWord": "予算",
        "reading": "よさん",
        "cleanReading": "よさん",
        "romaji": "yosan",
        "meaning": "ဘက်ဂျက်ငွေ"
      }
    ],
    "sentences": [
      {
        "jp": "レジの機械を使わずに、頭の中で素早く計算しました。",
        "furigana": "れじ の きかい を つかわず に、あたま の なか で すばやく けいさん しました。",
        "mm": "ဂဏန်းပေါင်းစက် မသုံးဘဲ စိတ်ထဲတွင် လျင်မြန်စွာ တွက်ချက်လိုက်သည်။"
      },
      {
        "jp": "パーティーの予算は一人三千円以内で考えています。",
        "furigana": "ぱーてぃー の よさん は ひとり さんぜんえん いない で かんがえて います。",
        "mm": "ပါတီပွဲ၏ ဘတ်ဂျက်ကို တစ်ဦးလျှင် ယန်း ၃၀၀၀ အတွင်း စဉ်းစားထားပါသည်။"
      }
    ]
  },
  {
    "id": 68,
    "kanji": "費",
    "strokes": 12,
    "onyomi": "ヒ",
    "kunyomi": "—",
    "english": "expense, cost, fee, tuition",
    "romaji": "hi hiyou kaihi gakuhi shokuhi koutsuuhi",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "費用",
        "cleanWord": "費用",
        "reading": "ひよう",
        "cleanReading": "ひよう",
        "romaji": "hiyou",
        "meaning": "ကုန်ကျစရိတ်"
      },
      {
        "word": "会費",
        "cleanWord": "会費",
        "reading": "かいひ",
        "cleanReading": "かいひ",
        "romaji": "kaihi",
        "meaning": "အဖွဲ့ဝင်ကြေး၊ အသင်းဝင်ကြေး"
      },
      {
        "word": "学費",
        "cleanWord": "学費",
        "reading": "がくひ",
        "cleanReading": "がくひ",
        "romaji": "gakuhi",
        "meaning": "ကျောင်းလခ"
      },
      {
        "word": "食費",
        "cleanWord": "食費",
        "reading": "しょくひ",
        "cleanReading": "しょくひ",
        "romaji": "shokuhi",
        "meaning": "စားစရိတ်"
      },
      {
        "word": "交通費",
        "cleanWord": "交通費",
        "reading": "こうつうひ",
        "cleanReading": "こうつうひ",
        "romaji": "koutsuuhi",
        "meaning": "လမ်းစရိတ်"
      }
    ],
    "sentences": [
      {
        "jp": "留学にかかる費用を貯めるために、毎日節約しています。",
        "furigana": "りゅうがく に かかる ひよう を ためる ため に、まいにち せつやく して います。",
        "mm": "ပညာတော်သင်သွားရန် ကုန်ကျစရိတ်စုဆောင်းနိုင်ဖို့ နေ့စဉ်ခြွေတာသုံးစွဲနေသည်။"
      },
      {
        "jp": "今月のサークルの会費を会計係に渡しました。",
        "furigana": "こんげつ の さーくる の かいひ を かいけいがかり に わたしました。",
        "mm": "ယခုလ ကလပ်အသင်းကြေးကို ဘဏ္ဍာရေးတာဝန်ခံထံ ပေးအပ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 69,
    "kanji": "追",
    "strokes": 9,
    "onyomi": "ツイ",
    "kunyomi": "お-う",
    "english": "chase, overtake, catch up, add",
    "romaji": "tsui ou oikakeru oikosu oitsuku tsuika",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "追う",
        "cleanWord": "追う",
        "reading": "おう",
        "cleanReading": "おう",
        "romaji": "ou",
        "meaning": "ပြေးလိုက်သည်"
      },
      {
        "word": "追いかける",
        "cleanWord": "追いかける",
        "reading": "おいかける",
        "cleanReading": "おいかける",
        "romaji": "oikakeru",
        "meaning": "အနောက်မှပြေးလိုက်သည်"
      },
      {
        "word": "追い越す",
        "cleanWord": "追い越す",
        "reading": "おいこす",
        "cleanReading": "おいこす",
        "romaji": "oikosu",
        "meaning": "ဖြတ်ကျော်တက်သည်"
      },
      {
        "word": "追いつく",
        "cleanWord": "追いつく",
        "reading": "おいつく",
        "cleanReading": "おいつく",
        "romaji": "oitsuku",
        "meaning": "လိုက်မီသည်"
      },
      {
        "word": "追加(する)",
        "cleanWord": "追加",
        "reading": "ついか(する)",
        "cleanReading": "ついか",
        "romaji": "tsuika",
        "meaning": "ထပ်ဖြည့်သည်၊ ထပ်ပေါင်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "将来の夢を追うために、上京して専門学校へ通っています。",
        "furigana": "しょうらい の ゆめ を おう ため に、じょうきょう して せんもん がっこう へ かよって います。",
        "mm": "အနာဂတ်အိပ်မက်ကို လိုက်လံအကောင်အထည်ဖော်ရန် တိုကျိုသို့တက်၍ အသက်မွေးဝမ်းကျောင်းကျောင်း တက်နေသည်။"
      },
      {
        "jp": "忘れ物に気づいて、急いで友達を追いかけることにしました。",
        "furigana": "わすれもの に きづいて、いそいで ともだち を おいかける こと に しました。",
        "mm": "ကျန်ခဲ့သောပစ္စည်းကို သတိရသွားသဖြင့် သူငယ်ချင်းနောက်သို့ အမြန်ပြေးလိုက်သွားသည်။"
      }
    ]
  },
  {
    "id": 70,
    "kanji": "越",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "こ-える ・ こ-す",
    "english": "cross over, exceed, move house",
    "romaji": "koeru kosu hikkosu hikkoshi",
    "category": "Railways, Tickets & Finance",
    "categoryJp": "鉄道・切符・会計",
    "categoryMm": "ရထားလမ်း၊ လက်မှတ်နှင့် ငွေကြေး",
    "vocab": [
      {
        "word": "越える",
        "cleanWord": "越える",
        "reading": "こえる",
        "cleanReading": "こえる",
        "romaji": "koeru",
        "meaning": "ကျော်လွန်သည်၊ ကျော်ဖြတ်သည်"
      },
      {
        "word": "引っ越す",
        "cleanWord": "引っ越す",
        "reading": "ひっこす",
        "cleanReading": "ひっこす",
        "romaji": "hikkosu",
        "meaning": "အိမ်ပြောင်းသည်"
      },
      {
        "word": "引っ越し",
        "cleanWord": "引っ越し",
        "reading": "ひっこし",
        "cleanReading": "ひっこし",
        "romaji": "hikkoshi",
        "meaning": "အိမ်ပြောင်းခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "今年の夏は気温が三十五度を越える日が続いています。",
        "furigana": "ことし の なつ は きおん が さんじゅうごど を こえる ひ が つづいて います。",
        "mm": "ယခုနှစ်နွေရာသီတွင် အပူချိန် ၃၅ ဒီဂရီကျော်လွန်သောနေ့များ ဆက်တိုက်ဖြစ်နေသည်။"
      },
      {
        "jp": "来月、会社の近くのアパートへ引っ越す予定です。",
        "furigana": "らいげつ、かいしゃ の ちかく の あぱーと へ ひっこす よてい です。",
        "mm": "လာမည့်လတွင် ကုမ္ပဏီအနီးရှိ တိုက်ခန်းသို့ အိမ်ပြောင်းရန် စီစဉ်ထားသည်။"
      }
    ]
  },
  {
    "id": 71,
    "kanji": "停",
    "strokes": 11,
    "onyomi": "テイ",
    "kunyomi": "と-まる ・ と-める",
    "english": "stop, halt, bus stop",
    "romaji": "tei tomaru tomeru teishi kakuekiteisha basutei teiryuujo",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "~(が)停まる",
        "cleanWord": "停まる",
        "reading": "~(が)とまる",
        "cleanReading": "とまる",
        "romaji": "tomaru",
        "meaning": "ရပ်သည်"
      },
      {
        "word": "~(を)停める",
        "cleanWord": "停める",
        "reading": "~(ကို)とめる",
        "cleanReading": "とめる",
        "romaji": "tomeru",
        "meaning": "ရပ်တန့်စေသည်"
      },
      {
        "word": "停止(する)",
        "cleanWord": "停止",
        "reading": "ていし(する)",
        "cleanReading": "ていし",
        "romaji": "teishi",
        "meaning": "ရပ်တန့်သည်"
      },
      {
        "word": "各駅停車",
        "cleanWord": "各駅停車",
        "reading": "かくえきていしゃ",
        "cleanReading": "かくえきていしゃ",
        "romaji": "kakuekiteisha",
        "meaning": "ဘူတာတိုင်းရပ်တန့်ခြင်း"
      },
      {
        "word": "バス停",
        "cleanWord": "バス停",
        "reading": "バスてい",
        "cleanReading": "バスてい",
        "romaji": "basutei",
        "meaning": "ဘတ်စ်ကားမှတ်တိုင်"
      },
      {
        "word": "停留所",
        "cleanWord": "停留所",
        "reading": "ていりゅうじょ",
        "cleanReading": "ていりゅうじょ",
        "romaji": "teiryuujo",
        "meaning": "ဘတ်စကားမှတ်တိုင်"
      }
    ],
    "sentences": [
      {
        "jp": "事故の影響で電車が十分ほど停まることがあります。",
        "furigana": "じこ の えいきょう で でんしゃ が じゅっぷん ほど とまる こと が あります。",
        "mm": "မတော်တဆမှုအကျိုးဆက်ကြောင့် ရထားသည် ၁၀ မိနစ်ခန့် ရပ်တန့်သွားတတ်သည်။"
      },
      {
        "jp": "お店の前の駐車場に車を停めることができます。",
        "furigana": "おみせ の まえ の ちゅうしゃじょう に くるま を とめる こと が できます。",
        "mm": "ဆိုင်ရှေ့ရှိ ကားပါကင်တွင် ကားရပ်နားထားနိုင်ပါသည်။"
      }
    ]
  },
  {
    "id": 72,
    "kanji": "故",
    "strokes": 9,
    "onyomi": "コ",
    "kunyomi": "—",
    "english": "accident, incident, breakdown",
    "romaji": "ko jiko koutsuujiko",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "事故",
        "cleanWord": "事故",
        "reading": "じこ",
        "cleanReading": "じこ",
        "romaji": "jiko",
        "meaning": "ယာဉ်တိုက်မှု၊ မတော်တဆမှု"
      },
      {
        "word": "交通事故",
        "cleanWord": "交通事故",
        "reading": "こうつうじこ",
        "cleanReading": "こうつうじこ",
        "romaji": "koutsuujiko",
        "meaning": "ယာဉ်တိုက်မှု"
      }
    ],
    "sentences": [
      {
        "jp": "雪道は滑りやすいので、事故に気をつけて歩いてください。",
        "furigana": "ゆきみち は すべりやすい ので、じこ に き を つけて あるいて ください。",
        "mm": "နှင်းဖုံးနေသောလမ်းသည် ချော်လဲလွယ်သောကြောင့် မတော်တဆမှုမဖြစ်အောင် သတိထားလျှောက်ပါ။"
      },
      {
        "jp": "交差点で交通事故があり、道路が大変渋滞していました。",
        "furigana": "こうさてん で こうつう じこ が あり、どうろ が たいへん じゅうたい して いました。",
        "mm": "လမ်းဆုံတွင် ယာဉ်မတော်တဆမှုဖြစ်ပွား၍ လမ်းများအလွန်ပိတ်ဆို့နေခဲ့သည်။"
      }
    ]
  },
  {
    "id": 73,
    "kanji": "困",
    "strokes": 7,
    "onyomi": "コン",
    "kunyomi": "こま-る",
    "english": "trouble, difficulty, distressed",
    "romaji": "kon komaru konnan",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "困る",
        "cleanWord": "困る",
        "reading": "こまる",
        "cleanReading": "こまる",
        "romaji": "komaru",
        "meaning": "ဒုက္ခရောက်သည်"
      },
      {
        "word": "困難(な)",
        "cleanWord": "困難",
        "reading": "こんなん(な)",
        "cleanReading": "こんなん",
        "romaji": "konnan",
        "meaning": "အခက်အခဲရှိသော"
      }
    ],
    "sentences": [
      {
        "jp": "スマホの電池が切れてしまい、道が分からず困ることがあります。",
        "furigana": "すまほ の でんち が きれて しまい、みち が わからず こまる こと が あります。",
        "mm": "စမတ်ဖုန်းဘက်ထရီကုန်သွားပြီး လမ်းမသိ၍ အခက်တွေ့ရတတ်သည်။"
      },
      {
        "jp": "どんな困難があっても、諦めずに挑戦し続けたいです。",
        "furigana": "どんな こんなん が あっても、あきらめず に ちょうせん し つづけたい です。",
        "mm": "မည်သည့်အခက်အခဲများ ရှိနေပါစေ လက်မလျှော့ဘဲ ဆက်လက်ကြိုးစားစိန်ခေါ်သွားချင်သည်။"
      }
    ]
  },
  {
    "id": 74,
    "kanji": "約",
    "strokes": 9,
    "onyomi": "ヤク",
    "kunyomi": "—",
    "english": "promise, reservation, approximately",
    "romaji": "yaku yoyaku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "予約",
        "cleanWord": "予約",
        "reading": "よやく",
        "cleanReading": "よやく",
        "romaji": "yoyaku",
        "meaning": "ကြိုတင်မှာကြားခြင်း၊ ဘိုကင်တင်ထားခြင်း"
      },
      {
        "word": "約",
        "cleanWord": "約",
        "reading": "やく",
        "cleanReading": "やく",
        "romaji": "yaku",
        "meaning": "ခန့်မှန်းခြေ"
      }
    ],
    "sentences": [
      {
        "jp": "人気の温泉ホテルは一か月前から予約しておきました。",
        "furigana": "にんき の おんせん ほてる は いっかげつ まえ から よやく して おきました。",
        "mm": "လူကြိုက်များသော ရေပူစမ်းဟိုတယ်ကို တစ်လကြိုတင်၍ ဘွတ်ကင်လုပ်ထားခဲ့သည်။"
      },
      {
        "jp": "家から学校まで自転車で約十五分かかります。",
        "furigana": "いえ から がっこう まで じてんしゃ で やく じゅうごふん かかります。",
        "mm": "အိမ်မှကျောင်းအထိ စက်ဘီးဖြင့် ၁၅ မိနစ်ခန့် ကြာမြင့်သည်။"
      }
    ]
  },
  {
    "id": 75,
    "kanji": "束",
    "strokes": 7,
    "onyomi": "ソク",
    "kunyomi": "た-ば",
    "english": "bundle, bouquet, promise, appointment",
    "romaji": "soku taba hanataba yakusoku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "花束",
        "cleanWord": "花束",
        "reading": "はなたば",
        "cleanReading": "はなたば",
        "romaji": "hanataba",
        "meaning": "ပန်းစည်း"
      },
      {
        "word": "約束",
        "cleanWord": "約束",
        "reading": "やくそく",
        "cleanReading": "やくそく",
        "romaji": "yakusoku",
        "meaning": "ကတိ"
      }
    ],
    "sentences": [
      {
        "jp": "母の誕生日にきれいなカーネーションの花束を贈りました。",
        "furigana": "はは の たんじょうび に きれい な かーねーしょん の はなたば を おくりました。",
        "mm": "အမေ့မွေးနေ့တွင် လှပသော ကာနေရှင်းပန်းစည်းတစ်စည်း လက်ဆောင်ပေးခဲ့သည်။"
      },
      {
        "jp": "友達との大切な約束は必ず守るようにしています。",
        "furigana": "ともだち と の たいせつ な やくそく は かならず まもる よう に して います。",
        "mm": "သူငယ်ချင်းနှင့်ထားရှိသော အရေးကြီးသည့်ကတိကို မပျက်မကွက် တည်အောင်ထိန်းသိမ်းလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 76,
    "kanji": "遅",
    "strokes": 12,
    "onyomi": "チ",
    "kunyomi": "おく-れる ・ おそ-い",
    "english": "late, slow, tardiness",
    "romaji": "chi okureru osoi chikoku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "遅れる",
        "cleanWord": "遅れる",
        "reading": "おくれる",
        "cleanReading": "おくれる",
        "romaji": "okureru",
        "meaning": "နောက်ကျသည်"
      },
      {
        "word": "遅い",
        "cleanWord": "遅い",
        "reading": "おそい",
        "cleanReading": "おそい",
        "romaji": "osoi",
        "meaning": "နှေးသော"
      },
      {
        "word": "遅刻",
        "cleanWord": "遅刻",
        "reading": "ちこく",
        "cleanReading": "ちこく",
        "romaji": "chikoku",
        "meaning": "နောက်ကျခြင်း၊ သတ်မှတ်ချိန်မမှီခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "寝坊してしまい、朝の授業に十分遅れるところでした。",
        "furigana": "ねぼう して しまい、あさ の じゅぎょう に じゅっぷん おくれる ところ でした。",
        "mm": "အိပ်ရာထနောက်ကျသွားသဖြင့် မနက်ပိုင်းအတန်းကို ၁၀ မိနစ်နောက်ကျလုနီးပါး ဖြစ်သွားခဲ့သည်။"
      },
      {
        "jp": "残業で帰りが遅い日は、駅前のスーパーで総菜を買います。",
        "furigana": "ざんぎょう で かえり が おそい ひ は、えきまえ の すーぱー で そうざい を かいます。",
        "mm": "အချိန်ပိုအလုပ်ကြောင့် အိမ်ပြန်နောက်ကျသောနေ့တွင် ဘူတာရှေ့စူပါမားကတ်မှ ဟင်းချက်ပြီးသားဝယ်သည်။"
      }
    ]
  },
  {
    "id": 77,
    "kanji": "連",
    "strokes": 10,
    "onyomi": "レン",
    "kunyomi": "つ-れる",
    "english": "take along, bring, consecutive holidays",
    "romaji": "ren tsureru tsureteiku tsuretekuru renkyuu",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "連れていく",
        "cleanWord": "連れていく",
        "reading": "つれていく",
        "cleanReading": "つれていく",
        "romaji": "tsureteiku",
        "meaning": "ခေါ်သွားသည်"
      },
      {
        "word": "連れてくる",
        "cleanWord": "連れてくる",
        "reading": "つれてくる",
        "cleanReading": "つれてくる",
        "romaji": "tsuretekuru",
        "meaning": "ခေါ်လာသည်"
      },
      {
        "word": "連休",
        "cleanWord": "連休",
        "reading": "れんきゅう",
        "cleanReading": "れんきゅう",
        "romaji": "renkyuu",
        "meaning": "ပိတ်ရက်ဆက်နေခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "日曜日に弟を動物園へ連れていく約束をしています。",
        "furigana": "にちようび に おとうと を どうぶつえん へ つれて いく やくそく を して います。",
        "mm": "တနင်္ဂနွေနေ့တွင် ညီလေးကို တိရစ္ဆာန်ရုံသို့ ခေါ်သွားပေးရန် ကတိပေးထားသည်။"
      },
      {
        "jp": "今度のパーティーに新しい友達を連れてくるつもりです。",
        "furigana": "こんど の ぱーてぃー に あたらしい ともだち を つれて くる つもり です。",
        "mm": "နောက်လာမည့်ပါတီပွဲသို့ သူငယ်ချင်းအသစ်ကို ခေါ်လာရန် စီစဉ်ထားသည်။"
      }
    ]
  },
  {
    "id": 78,
    "kanji": "絡",
    "strokes": 13,
    "onyomi": "ラク",
    "kunyomi": "—",
    "english": "contact, get in touch, connection",
    "romaji": "raku renraku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "連絡",
        "cleanWord": "連絡",
        "reading": "れんらく",
        "cleanReading": "れんらく",
        "romaji": "renraku",
        "meaning": "ဆက်သွယ်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "遅れそうなときは、早めに電話かメールで連絡してください。",
        "furigana": "おくれそう な とき は、はやめ に でんわ か めーる で れんらく して ください。",
        "mm": "နောက်ကျမည့်ပုံပေါ်ပါက စောစောစီးစီး ဖုန်း သို့မဟုတ် အီးမေးလ်ဖြင့် ဆက်သွယ်အကြောင်းကြားပေးပါ။"
      },
      {
        "jp": "実家の両親とは毎週日曜日にビデオ通話で連絡を取っています。",
        "furigana": "じっか の りょうしん と は まいしゅう にちようび に びでお つうわ で れんらく を とって います。",
        "mm": "မိဘအိမ်မှ မိဘနှစ်ပါးနှင့် အပတ်စဉ် တနင်္ဂနွေတိုင်း ဗီဒီယိုကောလ်ဖြင့် အဆက်အသွယ်ပြုလုပ်နေသည်။"
      }
    ]
  },
  {
    "id": 79,
    "kanji": "全",
    "strokes": 6,
    "onyomi": "ゼン",
    "kunyomi": "—",
    "english": "all, whole, safe, everyone, not at all",
    "romaji": "zen anzen zenzennai zenin zenbu",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "安全(な)",
        "cleanWord": "安全",
        "reading": "あんぜん(な)",
        "cleanReading": "あんぜん",
        "romaji": "anzen",
        "meaning": "လုံခြုံစိတ်ချသော"
      },
      {
        "word": "全然~ない",
        "cleanWord": "全然ない",
        "reading": "ぜんぜん~ない",
        "cleanReading": "ぜんぜんない",
        "romaji": "zenzennai",
        "meaning": "လုံးဝ မ....ဘူး"
      },
      {
        "word": "全員",
        "cleanWord": "全員",
        "reading": "ぜんいん",
        "cleanReading": "ぜんいん",
        "romaji": "zenin",
        "meaning": "အသင်းဝင်အားလုံး၊ လူအားလုံး"
      },
      {
        "word": "全部",
        "cleanWord": "全部",
        "reading": "ぜんぶ",
        "cleanReading": "ぜんぶ",
        "romaji": "zenbu",
        "meaning": "အားလုံး"
      }
    ],
    "sentences": [
      {
        "jp": "ヘルメットをかぶって、安全に自転車を運転しましょう。",
        "furigana": "へるめっと を かぶって、あんぜん に じてんしゃ を うんてん しましょう。",
        "mm": "ဦးထုပ်ဆောင်းပြီး ဘေးအန္တရာယ်ကင်းရှင်းစွာ စက်ဘီးစီးကြပါစို့။"
      },
      {
        "jp": "日本語を始めたころは漢字が全然ない絵本を読んでいました。",
        "furigana": "にほんご を はじめた ころ は かんじ が ぜんぜん ない えほん を よんで いました。",
        "mm": "ဂျပန်စာစသင်ခါစအချိန်က ခန်းဂျီးလုံးဝမပါသော ရုပ်ပုံစာအုပ်များကို ဖတ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 80,
    "kanji": "交",
    "strokes": 6,
    "onyomi": "コウ",
    "kunyomi": "か-わす",
    "english": "exchange, traffic, intersection, police box",
    "romaji": "kou kawasu kouban kouryuu koutsuu koukan kousaten",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "交わす",
        "cleanWord": "交わす",
        "reading": "かわす",
        "cleanReading": "かわす",
        "romaji": "kawasu",
        "meaning": "လဲလှယ်သည်။"
      },
      {
        "word": "交番",
        "cleanWord": "交番",
        "reading": "こうばん",
        "cleanReading": "こうばん",
        "romaji": "kouban",
        "meaning": "ရဲကင်း၊ ရဲစခန်း"
      },
      {
        "word": "交流(する)",
        "cleanWord": "交流",
        "reading": "こうりゅう(する)",
        "cleanReading": "こうりゅう",
        "romaji": "kouryuu",
        "meaning": "ဖလှယ်သည်"
      },
      {
        "word": "交通",
        "cleanWord": "交通",
        "reading": "こうつう",
        "cleanReading": "こうつう",
        "romaji": "koutsuu",
        "meaning": "လမ်းပန်းဆက်သွယ်ရေး"
      },
      {
        "word": "交換(する)",
        "cleanWord": "交換",
        "reading": "こうかん(する)",
        "cleanReading": "こうかん",
        "romaji": "koukan",
        "meaning": "လဲလှယ်သည်"
      },
      {
        "word": "交差点",
        "cleanWord": "交差点",
        "reading": "こうさてん",
        "cleanReading": "こうさてん",
        "romaji": "kousaten",
        "meaning": "လမ်းဆုံ"
      }
    ],
    "sentences": [
      {
        "jp": "近所の人と毎日明るいあいさつを交わすようにしています。",
        "furigana": "きんじょ の ひと と まいにち あかるい あいさつ を かわす よう に して います。",
        "mm": "အိမ်နီးချင်းများနှင့် နေ့စဉ် ရွှင်လန်းတက်ကြွစွာ နှုတ်ဆက်စကား ဖလှယ်လေ့ရှိသည်။"
      },
      {
        "jp": "道に迷ったので、駅前の交番で警察官に尋ねました。",
        "furigana": "みち に まよった ので、えきまえ の こうばん で けいさつかん に たずねました。",
        "mm": "လမ်းပျောက်သွားသောကြောင့် ဘူတာရှေ့ရှိ ရဲကင်းတွင် ရဲအရာရှိအား မေးမြန်းခဲ့သည်။"
      }
    ]
  },
  {
    "id": 81,
    "kanji": "差",
    "strokes": 10,
    "onyomi": "サ",
    "kunyomi": "—",
    "english": "difference, time difference, give",
    "romaji": "sa jisa sashiageru",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "時差",
        "cleanWord": "時差",
        "reading": "じさ",
        "cleanReading": "じさ",
        "romaji": "jisa",
        "meaning": "ဒေသအလိုက်စံတော်ချိန်ကွာခြားခြင်း"
      },
      {
        "word": "差し上げる",
        "cleanWord": "差し上げる",
        "reading": "さしあげる",
        "cleanReading": "さしあげる",
        "romaji": "sashiageru",
        "meaning": "ပေးကမ်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "日本とミャンマーの間には二時間半の時差があります。",
        "furigana": "にほん と みゃんまー の あいだ には にじかんはん の じさ が あります。",
        "mm": "ဂျပန်နိုင်ငံနှင့် မြန်မာနိုင်ငံကြားတွင် အချိန်ကွာခြားချက် ၂ နာရီခွဲ ရှိပါသည်။"
      },
      {
        "jp": "お世話になった先生に地元のお土産を差し上げるつもりです。",
        "furigana": "おせわ に なった せんせい に じもと の おみやげ を さしあげる つもり です。",
        "mm": "ကျေးဇူးတင်ထိုက်သော ဆရာ့အား မွေးရပ်မြေလက်ဆောင် ပေးအပ်ရန် စီစဉ်ထားသည်။"
      }
    ]
  },
  {
    "id": 82,
    "kanji": "点",
    "strokes": 9,
    "onyomi": "テン",
    "kunyomi": "—",
    "english": "point, score, terminal, dotted line, fault",
    "romaji": "ten shuuten kyuujutten chuuiten tensen ketten",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "終点",
        "cleanWord": "終点",
        "reading": "しゅうてん",
        "cleanReading": "しゅうてん",
        "romaji": "shuuten",
        "meaning": "ဂိတ်ဆုံး"
      },
      {
        "word": "90点",
        "cleanWord": "90点",
        "reading": "きゅうじゅってん",
        "cleanReading": "きゅうじゅってん",
        "romaji": "kyuujutten",
        "meaning": "အမှတ်၉၀"
      },
      {
        "word": "注意点",
        "cleanWord": "注意点",
        "reading": "ちゅういてん",
        "cleanReading": "ちゅういてん",
        "romaji": "chuuiten",
        "meaning": "သတိထားရမည့်အချက်"
      },
      {
        "word": "点線",
        "cleanWord": "点線",
        "reading": "てんせん",
        "cleanReading": "てんせん",
        "romaji": "tensen",
        "meaning": "အစက်ချမျဉ်း"
      },
      {
        "word": "欠点",
        "cleanWord": "欠点",
        "reading": "けってん",
        "cleanReading": "けってん",
        "romaji": "ketten",
        "meaning": "အားနည်းချက်၊ ချို့ယွင်းချက်"
      }
    ],
    "sentences": [
      {
        "jp": "このバスは東京駅が終点ですので、寝過ごさないでください。",
        "furigana": "この ばす は とうきょうえき が しゅうてん です ので、ねすごさないで ください。",
        "mm": "ဤဘတ်စ်ကားသည် တိုကျိုဘူတာ၌ ဂိတ်ဆုံးဖြစ်သောကြောင့် အိပ်ပျော်ပြီး မကျော်သွားအောင် သတိထားပါ။"
      },
      {
        "jp": "毎日復習したおかげで、漢字テストで90点を取れました。",
        "furigana": "まいにち ふくしゅう した おかげ で、かんじ てすと で きゅうじゅってん を とれました。",
        "mm": "နေ့စဉ်ပြန်လည်လေ့ကျင့်ခဲ့သည့် ကျေးဇူးကြောင့် ခန်းဂျီးစာမေးပွဲတွင် အမှတ် ၉၀ ရရှိခဲ့သည်။"
      }
    ]
  },
  {
    "id": 83,
    "kanji": "信",
    "strokes": 9,
    "onyomi": "シン",
    "kunyomi": "—",
    "english": "believe, trust, signal, confidence, reply",
    "romaji": "shin shingou shinjiru shinyou jishin henshin soushin",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "信号",
        "cleanWord": "信号",
        "reading": "しんごう",
        "cleanReading": "しんごう",
        "romaji": "shingou",
        "meaning": "မီးပွိုင့်"
      },
      {
        "word": "信じる",
        "cleanWord": "信じる",
        "reading": "しんじる",
        "cleanReading": "しんじる",
        "romaji": "shinjiru",
        "meaning": "ယုံကြည်သည်"
      },
      {
        "word": "信用",
        "cleanWord": "信用",
        "reading": "しんよう",
        "cleanReading": "しんよう",
        "romaji": "shinyou",
        "meaning": "ယုံကြည်မှု"
      },
      {
        "word": "自信",
        "cleanWord": "自信",
        "reading": "じしん",
        "cleanReading": "じしん",
        "romaji": "jishin",
        "meaning": "ကိုယ့်ကိုယ်ကိုယ်ယုံကြည်မှု"
      },
      {
        "word": "返信",
        "cleanWord": "返信",
        "reading": "へんしん",
        "cleanReading": "へんしん",
        "romaji": "henshin",
        "meaning": "ပြန်စာ"
      },
      {
        "word": "送信",
        "cleanWord": "送信",
        "reading": "そうしん",
        "cleanReading": "そうしん",
        "romaji": "soushin",
        "meaning": "ကြေးနန်းပို့ခြင်း၊ မေးလ်ပို့ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "前の信号が青に変わってから、ゆっくり渡ってください。",
        "furigana": "まえ の しんごう が あお に かわって から、ゆっくり わたって ください。",
        "mm": "ရှေ့ရှိမီးပွိုင့် မီးစိမ်းပြောင်းပြီးမှ ဖြည်းဖြည်းချင်း ဖြတ်ကူးပေးပါ။"
      },
      {
        "jp": "どんなときも自分の努力を信じる気持ちが大切です。",
        "furigana": "どんな とき も じぶん の どりょく を しんじる きもち が たいせつ です。",
        "mm": "မည်သည့်အချိန်တွင်မဆို မိမိ၏ကြိုးစားအားထုတ်မှုကို ယုံကြည်သည့်စိတ်သည် အရေးကြီးသည်။"
      }
    ]
  },
  {
    "id": 84,
    "kanji": "横",
    "strokes": 15,
    "onyomi": "オウ",
    "kunyomi": "よこ",
    "english": "side, horizontal, cross, crosswalk",
    "romaji": "ou yoko oudan oudanhodou",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "横",
        "cleanWord": "横",
        "reading": "よこ",
        "cleanReading": "よこ",
        "romaji": "yoko",
        "meaning": "ဘေး၊ အနံ၊ အလျားလိုက်"
      },
      {
        "word": "横断(する)",
        "cleanWord": "横断",
        "reading": "おうだん(する)",
        "cleanReading": "おうだん",
        "romaji": "oudan",
        "meaning": "ဖြတ်ကူးသည်"
      },
      {
        "word": "横断歩道",
        "cleanWord": "横断歩道",
        "reading": "おうだんほどう",
        "cleanReading": "おうだんほどう",
        "romaji": "oudanhodou",
        "meaning": "လူကူးမျဉ်းကျား"
      }
    ],
    "sentences": [
      {
        "jp": "駅のすぐ横に新しくきれいなカフェがオープンしました。",
        "furigana": "えき の すぐ よこ に あたらしく きれい な かふぇ が おーぷん しました。",
        "mm": "ဘူတာရုံ၏ ဘေးကပ်လျက်တွင် အသစ်စက်စက် လှပသောကော်ဖီဆိုင်တစ်ဆိုင် ဖွင့်လှစ်လိုက်သည်။"
      },
      {
        "jp": "横断歩道のないところで道路を横断するのは危険です。",
        "furigana": "おうだん ほどう の ない ところ で どうろ を おうだん する の は きけん です。",
        "mm": "လူကူးမျဉ်းကျားမရှိသောနေရာမှ လမ်းမကို ဖြတ်ကူးခြင်းသည် အန္တရာယ်များသည်။"
      }
    ]
  },
  {
    "id": 85,
    "kanji": "断",
    "strokes": 11,
    "onyomi": "ダン",
    "kunyomi": "ことわ-る",
    "english": "refuse, decline, judge, decision",
    "romaji": "dan kotowaru handan",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "断る",
        "cleanWord": "断る",
        "reading": "ことわる",
        "cleanReading": "ことわる",
        "romaji": "kotowaru",
        "meaning": "ငြင်းဆန်သည်"
      },
      {
        "word": "判断(する)",
        "cleanWord": "判断",
        "reading": "はんだん(する)",
        "cleanReading": "はんだん",
        "romaji": "handan",
        "meaning": "တွေးတောဆုံးဖြတ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "急な用事ができたので、残念ですが食事の誘いを断ることにしました。",
        "furigana": "きゅう な ようじ が できた ので、ざんねん です が しょくじ の さそい を ことわる こと に しました。",
        "mm": "အရေးပေါ်ကိစ္စပေါ်လာသဖြင့် ဝမ်းနည်းသော်လည်း ထမင်းစားဖိတ်ခေါ်မှုကို ငြင်းပယ်ရန် ဆုံးဖြတ်လိုက်သည်။"
      },
      {
        "jp": "落ち着いて状況を確かめてから、冷静に判断しましょう。",
        "furigana": "おちついて じょうきょう を たしかめて から、れいせい に はんだん しましょう。",
        "mm": "စိတ်အေးအေးထား၍ အခြေအနေကိုစစ်ဆေးပြီးမှ တည်ငြိမ်စွာ ဆုံးဖြတ်ကြပါစို့။"
      }
    ]
  },
  {
    "id": 86,
    "kanji": "橋",
    "strokes": 16,
    "onyomi": "キョウ",
    "kunyomi": "はし",
    "english": "bridge, pedestrian overpass",
    "romaji": "kyou hashi hodoukyou",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "橋",
        "cleanWord": "橋",
        "reading": "はし",
        "cleanReading": "はし",
        "romaji": "hashi",
        "meaning": "တံတား"
      },
      {
        "word": "歩道橋",
        "cleanWord": "歩道橋",
        "reading": "ほどうきょう",
        "cleanReading": "ほどうきょう",
        "romaji": "hodoukyou",
        "meaning": "လူကူးတံတား"
      }
    ],
    "sentences": [
      {
        "jp": "大きな川の上にかかっている橋から夕日を見ました。",
        "furigana": "おおきな かわ の うえ に かかって いる はし から ゆうひ を みました。",
        "mm": "မြစ်ကြီးပေါ်တွင် ဖြတ်ကူးတည်ဆောက်ထားသော တံတားပေါ်မှ နေဝင်ချိန်ကို ကြည့်ရှုခဲ့သည်။"
      },
      {
        "jp": "交通量が多い大通りでは、歩道橋を使って安全に渡ります。",
        "furigana": "こうつうりょう が おおい おおどおり では、ほどうきょう を つかって あんぜん に わたります。",
        "mm": "ယာဉ်အသွားအလာများသော လမ်းမကြီးတွင် လူကူးခုံးကျော်တံတားကို အသုံးပြု၍ ဘေးကင်းစွာ ဖြတ်ကူးသည်။"
      }
    ]
  },
  {
    "id": 87,
    "kanji": "渡",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "わた-る ・ わた-す",
    "english": "cross a road/bridge, hand over",
    "romaji": "wataru watasu michiowataru",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "道を渡る",
        "cleanWord": "道を渡る",
        "reading": "みちをわたる",
        "cleanReading": "みちをわたる",
        "romaji": "michiowataru",
        "meaning": "လမ်းဖြတ်ကူးသည်"
      },
      {
        "word": "渡す",
        "cleanWord": "渡す",
        "reading": "わたす",
        "cleanReading": "わたす",
        "romaji": "watasu",
        "meaning": "ပေးကမ်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "右と左をよく見てから、道を渡るようにしましょう。",
        "furigana": "みぎ と ひだり を よく みて から、みち を わたる よう に しましょう。",
        "mm": "ညာဘက်နှင့် ဘယ်ဘက်ကို သေချာကြည့်ရှုပြီးမှ လမ်းဖြတ်ကူးကြပါစို့။"
      },
      {
        "jp": "受付で申込書を係の人に渡すのを忘れないでください。",
        "furigana": "うけつけ で もうしこみしょ を かかり の ひと に わたす の を わすれないで ください。",
        "mm": "ဧည့်ကြိုကောင်တာတွင် လျှောက်လွှာကို တာဝန်ခံထံ ပေးအပ်ရန် မမေ့ပါနှင့်။"
      }
    ]
  },
  {
    "id": 88,
    "kanji": "危",
    "strokes": 6,
    "onyomi": "キ",
    "kunyomi": "あ-ぶない",
    "english": "dangerous, risk, hazard",
    "romaji": "ki abunai kikenna",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "危ない",
        "cleanWord": "危ない",
        "reading": "あぶない",
        "cleanReading": "あぶない",
        "romaji": "abunai",
        "meaning": "အန္တရာယ်ရှိသော"
      },
      {
        "word": "危険な",
        "cleanWord": "危険な",
        "reading": "きけんな",
        "cleanReading": "きけんな",
        "romaji": "kikenna",
        "meaning": "အန္တရာယ်ရှိသော"
      }
    ],
    "sentences": [
      {
        "jp": "夜は暗い道が多いので、一人で歩くのは危ないです。",
        "furigana": "よる は くらい みち が おおい ので、ひとり で あるく の は あぶない です。",
        "mm": "ညဘက်တွင် မှောင်မိုက်သောလမ်းများ များပြားသဖြင့် တစ်ယောက်တည်း လမ်းလျှောက်ခြင်းမှာ အန္တရာယ်ရှိသည်။"
      },
      {
        "jp": "台風の日は川に近づくのが大変危険な行為です。",
        "furigana": "たいふう の ひ は かわ に ちかづく の が たいへん きけん な こうい です。",
        "mm": "တိုင်ဖွန်းမုန်တိုင်းတိုက်ခတ်သောနေ့တွင် မြစ်ကမ်းအနီးသို့ ကပ်ခြင်းသည် အလွန်အန္တရာယ်များသော လုပ်ရပ်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 89,
    "kanji": "険",
    "strokes": 11,
    "onyomi": "ケン",
    "kunyomi": "—",
    "english": "danger, steep, health insurance card",
    "romaji": "ken hokenshou",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "保険証",
        "cleanWord": "保険証",
        "reading": "ほけんしょう",
        "cleanReading": "ほけんしょう",
        "romaji": "hokenshou",
        "meaning": "အာမခံကဒ်ပြား"
      }
    ],
    "sentences": [
      {
        "jp": "初めて病院へ行くときは、保険証を必ず持って行ってください。",
        "furigana": "はじめて びょういん へ いく とき は、ほけんしょう を かならず もって いって ください。",
        "mm": "ဆေးရုံသို့ ပထမဆုံးအကြိမ်သွားသည့်အခါ ကျန်းမာရေးအာမခံကတ်ကို မပျက်မကွက် ယူဆောင်သွားပါ။"
      },
      {
        "jp": "財布の中に保険証が入っているか出かける前に確認しました。",
        "furigana": "さいふ の なか に ほけんしょう が はいって いる か でかける まえ に かくにん しました。",
        "mm": "အပြင်မထွက်မီ ပိုက်ဆံအိတ်ထဲတွင် အာမခံကတ်ပါမပါ စစ်ဆေးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 90,
    "kanji": "活",
    "strokes": 9,
    "onyomi": "カツ",
    "kunyomi": "—",
    "english": "daily life, activity, lively, utilize",
    "romaji": "katsu seikatsu katsudou kakki katsuyou katsuyaku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "生活",
        "cleanWord": "生活",
        "reading": "せいかつ",
        "cleanReading": "せいかつ",
        "romaji": "seikatsu",
        "meaning": "နေထိုင်မှု၊ ဘဝ၊ စားဝတ်နေရေး"
      },
      {
        "word": "活動",
        "cleanWord": "活動",
        "reading": "かつどう",
        "cleanReading": "かつどう",
        "romaji": "katsudou",
        "meaning": "လှုပ်ရှားမှု"
      },
      {
        "word": "活気",
        "cleanWord": "活気",
        "reading": "かっき",
        "cleanReading": "かっき",
        "romaji": "kakki",
        "meaning": "သက်ဝင်လှုပ်ရှားမှု၊ သွက်လက်ဖျတ်လတ်ခြင်း"
      },
      {
        "word": "活用",
        "cleanWord": "活用",
        "reading": "かつよう",
        "cleanReading": "かつよう",
        "romaji": "katsuyou",
        "meaning": "အသုံးချခြင်း"
      },
      {
        "word": "活躍",
        "cleanWord": "活躍",
        "reading": "かつやく",
        "cleanReading": "かつやく",
        "romaji": "katsuyaku",
        "meaning": "အစွမ်းပြခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "日本に来て半年がたち、ようやく毎日の生活に慣れてきました。",
        "furigana": "にほん に きて はんとし が たち、ようやく まいにち の せいかつ に なれて きました。",
        "mm": "ဂျပန်သို့ရောက်ရှိပြီး ခြောက်လကြာပြီးနောက် နေ့စဉ်နေထိုင်မှုဘဝနှင့် အသားကျလာပြီ။"
      },
      {
        "jp": "大学では地域のゴミ拾いをするボランティア活動に参加しています。",
        "furigana": "だいがく では ちいき の ごみひろい を する ぼらんてぃあ かつどう に さんか して います。",
        "mm": "တက္ကသိုလ်တွင် ရပ်ကွက်အမှိုက်ကောက်သည့် ပရဟိတလှုပ်ရှားမှု၌ ပါဝင်ဆောင်ရွက်နေသည်။"
      }
    ]
  },
  {
    "id": 91,
    "kanji": "角",
    "strokes": 7,
    "onyomi": "カク",
    "kunyomi": "かど",
    "english": "corner, angle, square, triangle",
    "romaji": "kaku kado kakudo shikakui sankaku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "角",
        "cleanWord": "角",
        "reading": "かど",
        "cleanReading": "かど",
        "romaji": "kado",
        "meaning": "ထောင့်"
      },
      {
        "word": "角度",
        "cleanWord": "角度",
        "reading": "かくど",
        "cleanReading": "かくど",
        "romaji": "kakudo",
        "meaning": "ထောင့်ဒီဂရီ၊ ရှုထောင့်"
      },
      {
        "word": "四角い",
        "cleanWord": "四角い",
        "reading": "しかくい",
        "cleanReading": "しかくい",
        "romaji": "shikakui",
        "meaning": "လေးထောင့်ကျသော"
      },
      {
        "word": "三角",
        "cleanWord": "三角",
        "reading": "さんかく",
        "cleanReading": "さんかく",
        "romaji": "sankaku",
        "meaning": "သုံးထောင့်ပုံ၊ တြိဂံ"
      }
    ],
    "sentences": [
      {
        "jp": "郵便局はこの道をまっすぐ行って、二つ目の角にあります。",
        "furigana": "ゆうびんきょく は この みち を まっすぐ いって、ふたつめ の かど に あります。",
        "mm": "စာတိုက်သည် ဤလမ်းအတိုင်း တည့်တည့်သွား၍ ဒုတိယလမ်းထောင့်တွင် တည်ရှိပါသည်။"
      },
      {
        "jp": "見やすいようにパソコンの画面の角度を調整しました。",
        "furigana": "みやすい よう に ぱそこん の がめん の かくど を ちょうせい しました。",
        "mm": "ကြည့်ရအဆင်ပြေစေရန် ကွန်ပျူတာစခရင်၏ ထောင့်အနေအထားကို ချိန်ညှိလိုက်သည်။"
      }
    ]
  },
  {
    "id": 92,
    "kanji": "曲",
    "strokes": 6,
    "onyomi": "キョク",
    "kunyomi": "ま-がる ・ ま-げる",
    "english": "turn, bend, curve, song, compose music",
    "romaji": "kyoku magaru mageru kadoomagaru kyokusen sakkyoku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "(~が)曲がる",
        "cleanWord": "曲がる",
        "reading": "(~が)まがる",
        "cleanReading": "まがる",
        "romaji": "magaru",
        "meaning": "ကောက်သည်၊ ကွေးသည်"
      },
      {
        "word": "角を曲がる",
        "cleanWord": "角を曲がる",
        "reading": "かどをまがる",
        "cleanReading": "かどをまがる",
        "romaji": "kadoomagaru",
        "meaning": "ထောင့်ကိုကွေ့သည်"
      },
      {
        "word": "(~を)曲げる",
        "cleanWord": "曲げる",
        "reading": "(~を)まげる",
        "cleanReading": "まげる",
        "romaji": "mageru",
        "meaning": "ကွေးအောင်လုပ်သည်"
      },
      {
        "word": "曲線",
        "cleanWord": "曲線",
        "reading": "きょくせん",
        "cleanReading": "きょくせん",
        "romaji": "kyokusen",
        "meaning": "မျဉ်းကွေး"
      },
      {
        "word": "曲",
        "cleanWord": "曲",
        "reading": "きょく",
        "cleanReading": "きょく",
        "romaji": "kyoku",
        "meaning": "တေးသွား"
      },
      {
        "word": "作曲(する)",
        "cleanWord": "作曲",
        "reading": "さっきょく(する)",
        "cleanReading": "さっきょく",
        "romaji": "sakkyoku",
        "meaning": "သီချင်းရေးစပ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "コンビニの前を左へ曲がると、すぐ駅が見えてきます。",
        "furigana": "こんびに の まえ を ひだり へ まがる と、すぐ えき が みえて きます。",
        "mm": "ကွန်ဗီနီယန့်စတိုးရှေ့မှ ဘယ်ဘက်သို့ကွေ့လိုက်ပါက ဘူတာရုံကို ချက်ချင်းမြင်ရမည်။"
      },
      {
        "jp": "次の角を曲がるまで、そのまままっすぐ歩いてください。",
        "furigana": "つぎ の かど を まがる まで、そのまま まっすぐ あるいて ください。",
        "mm": "နောက်လမ်းထောင့်သို့ မကွေ့မီအထိ ထိုအတိုင်း တည့်တည့်လမ်းလျှောက်သွားပါ။"
      }
    ]
  },
  {
    "id": 93,
    "kanji": "非",
    "strokes": 8,
    "onyomi": "ヒ",
    "kunyomi": "—",
    "english": "emergency exit, non-, extremely",
    "romaji": "hi hijouguchi hikagakuteki hiteki hijouni",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "非常口",
        "cleanWord": "非常口",
        "reading": "ひじょうぐち",
        "cleanReading": "ひじょうぐち",
        "romaji": "hijouguchi",
        "meaning": "အရေးပေါ်ထွက်ပေါက်"
      },
      {
        "word": "非科学的(な)",
        "cleanWord": "非科学的",
        "reading": "ひかがくてき(な)",
        "cleanReading": "ひかがくてき",
        "romaji": "hikagakuteki",
        "meaning": "သိပ္ပံနည်းကျမဟုတ်သော"
      },
      {
        "word": "非~的(な)",
        "cleanWord": "非的",
        "reading": "ひ~てき(な)",
        "cleanReading": "ひてき",
        "romaji": "hiteki",
        "meaning": "မ....ဆိုင်သော"
      },
      {
        "word": "非常に",
        "cleanWord": "非常に",
        "reading": "ひじょうに",
        "cleanReading": "ひじょうに",
        "romaji": "hijouni",
        "meaning": "အလွန်အမင်း၊ အင်မတန်"
      }
    ],
    "sentences": [
      {
        "jp": "ホテルにチェックインしたら、まず非常口の位置を確かめます。",
        "furigana": "ほてる に ちぇっくいん したら、まず ひじょうぐち の いち を たしかめます。",
        "mm": "ဟိုတယ်သို့ စာရင်းသွင်းဝင်ရောက်ပြီးသည်နှင့် အရေးပေါ်ထွက်ပေါက်တည်နေရာကို အရင်စစ်ဆေးသည်။"
      },
      {
        "jp": "根拠のないうわさは非科学的だと思うので信じません。",
        "furigana": "こんきょ の ない うわさ は ひかがくてき だ と おもう ので しんじません。",
        "mm": "အခြေအမြစ်မရှိသော ကောလာဟလများသည် သိပ္ပံနည်းမကျဟုထင်သောကြောင့် မယုံကြည်ပါ။"
      }
    ]
  },
  {
    "id": 94,
    "kanji": "常",
    "strokes": 11,
    "onyomi": "ジョウ",
    "kunyomi": "—",
    "english": "normal, everyday, common sense, emergency",
    "romaji": "jou nichijou nichijouteki seijouna joushiki",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "日常",
        "cleanWord": "日常",
        "reading": "にちじょう",
        "cleanReading": "にちじょう",
        "romaji": "nichijou",
        "meaning": "နေ့စဉ်ဘဝ"
      },
      {
        "word": "日常的(な)",
        "cleanWord": "日常的",
        "reading": "にちじょうてき(な)",
        "cleanReading": "にちじょうてき",
        "romaji": "nichijouteki",
        "meaning": "နေ့စဉ်ဘဝနှင့်ဆိုင်သော"
      },
      {
        "word": "正常(な)",
        "cleanWord": "正常",
        "reading": "せいじょうな",
        "cleanReading": "せいじょうな",
        "romaji": "seijouna",
        "meaning": "ပုံမှန်ဖြစ်သော"
      },
      {
        "word": "常識",
        "cleanWord": "常識",
        "reading": "じょうしき",
        "cleanReading": "じょうしき",
        "romaji": "joushiki",
        "meaning": "သာမန်အသိပညာ"
      }
    ],
    "sentences": [
      {
        "jp": "日本人の友達と話すと、日常の自然な表現が覚えられます。",
        "furigana": "にほんじん の ともだち と はなす と、にちじょう の しぜん な ひょうげん が おぼえられます。",
        "mm": "ဂျပန်သူငယ်ချင်းများနှင့် စကားပြောပါက နေ့စဉ်သုံး သဘာဝကျသော အသုံးအနှုန်းများကို မှတ်မိနိုင်သည်။"
      },
      {
        "jp": "スマートフォンでニュースを読むのが日常的な習慣になっています。",
        "furigana": "すまーとふぉん で にゅーす を よむ の が にちじょうてき な しゅうかん に なって います。",
        "mm": "စမတ်ဖုန်းဖြင့် သတင်းဖတ်ခြင်းသည် နေ့စဉ်ပုံမှန်အလေ့အကျင့်တစ်ခု ဖြစ်နေပြီ။"
      }
    ]
  },
  {
    "id": 95,
    "kanji": "階",
    "strokes": 12,
    "onyomi": "カイ",
    "kunyomi": "—",
    "english": "floor, stairs, story",
    "romaji": "kai kaidan nikai",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "階段",
        "cleanWord": "階段",
        "reading": "かいだん",
        "cleanReading": "かいだん",
        "romaji": "kaidan",
        "meaning": "လှေကား"
      },
      {
        "word": "2階",
        "cleanWord": "2階",
        "reading": "にかい",
        "cleanReading": "にかい",
        "romaji": "nikai",
        "meaning": "၂ထပ်"
      }
    ],
    "sentences": [
      {
        "jp": "運動不足を解消するため、エレベーターを使わず階段で上がります。",
        "furigana": "うんどう ぶそく を かいしょう する ため、えれべーたー を つかわず かいだん で あがります。",
        "mm": "ကိုယ်လက်လှုပ်ရှားမှုနည်းခြင်းကို ဖြေရှင်းရန် ဓာတ်လှေကားမသုံးဘဲ လှေကားမှတက်သည်။"
      },
      {
        "jp": "日本語の教室はこのビルの2階にあります。",
        "furigana": "にほんご の きょうしつ は この びる の にかい に あります。",
        "mm": "ဂျပန်ဘာသာစာသင်ခန်းသည် ဤအဆောက်အအုံ၏ ဒုတိယထပ်တွင် ရှိပါသည်။"
      }
    ]
  },
  {
    "id": 96,
    "kanji": "段",
    "strokes": 9,
    "onyomi": "ダン",
    "kunyomi": "—",
    "english": "step, price, usually, cardboard",
    "romaji": "dan nedan fudan danbo-ru",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "値段",
        "cleanWord": "値段",
        "reading": "ねだん",
        "cleanReading": "ねだん",
        "romaji": "nedan",
        "meaning": "ဈေးနှုန်း"
      },
      {
        "word": "普段",
        "cleanWord": "普段",
        "reading": "ふだん",
        "cleanReading": "ふだん",
        "romaji": "fudan",
        "meaning": "ခါတိုင်း"
      },
      {
        "word": "段ボール",
        "cleanWord": "段ボール",
        "reading": "だんボール",
        "cleanReading": "だんボール",
        "romaji": "danbo-ru",
        "meaning": "ကတ်ထူပုံး"
      }
    ],
    "sentences": [
      {
        "jp": "今年の野菜は去年より少し値段が高くなっています。",
        "furigana": "ことし の やさい は きょねん より すこし ねだん が たかく なって います。",
        "mm": "ယခုနှစ် ဟင်းသီးဟင်းရွက်ဈေးနှုန်းများသည် မနှစ်ကထက် အနည်းငယ်မြင့်တက်နေသည်။"
      },
      {
        "jp": "普段は七時に起きますが、休みの日は九時まで寝ています。",
        "furigana": "ふだん は しちじ に おきます が、やすみ の ひ は くじ まで ねて います。",
        "mm": "ပုံမှန်အားဖြင့် မနက် ၇ နာရီတွင် အိပ်ရာထသော်လည်း ပိတ်ရက်တွင် ၉ နာရီအထိ အိပ်လေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 97,
    "kanji": "向",
    "strokes": 6,
    "onyomi": "コウ",
    "kunyomi": "む-く ・ む-かう ・ む-こう",
    "english": "face toward, head for, over there, direction",
    "romaji": "kou muku mukau mukou minamimuki houkou",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "南向き",
        "cleanWord": "南向き",
        "reading": "みなみむき",
        "cleanReading": "みなみむき",
        "romaji": "minamimuki",
        "meaning": "တောင်အရပ်သို့မျက်နှာမူသော"
      },
      {
        "word": "(に)向かう",
        "cleanWord": "向かう",
        "reading": "(に)むかう",
        "cleanReading": "むかう",
        "romaji": "mukau",
        "meaning": "ဦးတည်သည်၊"
      },
      {
        "word": "向こう",
        "cleanWord": "向こう",
        "reading": "むこう",
        "cleanReading": "むこう",
        "romaji": "mukou",
        "meaning": "ဟိုဘက်"
      },
      {
        "word": "方向",
        "cleanWord": "方向",
        "reading": "ほうこう",
        "cleanReading": "ほうこう",
        "romaji": "houkou",
        "meaning": "အရပ်မျက်နှာ၊ လားရာ"
      }
    ],
    "sentences": [
      {
        "jp": "今住んでいるアパートは南向きなので、冬でも部屋が暖かいです。",
        "furigana": "いま すんで いる あぱーと は みなみむき なので、ふゆ でも へや が あたたかい です。",
        "mm": "ယခုနေထိုင်နေသော တိုက်ခန်းသည် တောင်ဘက်လှည့်ဖြစ်သောကြောင့် ဆောင်းရာသီတွင်ပင် အခန်းနွေးထွေးသည်။"
      },
      {
        "jp": "電車を降りてから、走って会社へ向かうことにしました。",
        "furigana": "でんしゃ を おりて から、はしって かいしゃ へ むかう こと に しました。",
        "mm": "ရထားပေါ်မှဆင်းပြီးနောက် ကုမ္ပဏီသို့ ပြေးသွားရန် ဆုံးဖြတ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 98,
    "kanji": "実",
    "strokes": 8,
    "onyomi": "ジツ ・ ジッ",
    "kunyomi": "み ・ みの-る",
    "english": "fruit, truth, parents home, experiment, actually",
    "romaji": "jitsu ji mi minoru jikka jikken jissai jitsugen jijitsu jitsuryoku jitsuha",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "実",
        "cleanWord": "実",
        "reading": "み",
        "cleanReading": "み",
        "romaji": "mi",
        "meaning": "အသီး၊ အနှစ်သာရ၊ အောင်မြင်မှု"
      },
      {
        "word": "実る",
        "cleanWord": "実る",
        "reading": "みのる",
        "cleanReading": "みのる",
        "romaji": "minoru",
        "meaning": "အသီးသီးသည်"
      },
      {
        "word": "実家",
        "cleanWord": "実家",
        "reading": "じっか",
        "cleanReading": "じっか",
        "romaji": "jikka",
        "meaning": "မိဘလက်ထက်မှာနေလာသောအိမ်၊ မိဘအိမ်"
      },
      {
        "word": "実験",
        "cleanWord": "実験",
        "reading": "じっけん",
        "cleanReading": "じっけん",
        "romaji": "jikken",
        "meaning": "စမ်းသပ်မှု"
      },
      {
        "word": "実際に",
        "cleanWord": "実際に",
        "reading": "じっさい",
        "cleanReading": "じっさい",
        "romaji": "jissai",
        "meaning": "အမှန်တကယ်၊ လက်တွေ့"
      },
      {
        "word": "実現",
        "cleanWord": "実現",
        "reading": "じつげん",
        "cleanReading": "じつげん",
        "romaji": "jitsugen",
        "meaning": "အကောင်အထည်ပေါ်လာခြင်း"
      },
      {
        "word": "事実",
        "cleanWord": "事実",
        "reading": "じじつ",
        "cleanReading": "じじつ",
        "romaji": "jijitsu",
        "meaning": "အဖြစ်မှန်၊ ဖြစ်ရပ်မှန်"
      },
      {
        "word": "実力",
        "cleanWord": "実力",
        "reading": "じつりょく",
        "cleanReading": "じつりょく",
        "romaji": "jitsuryoku",
        "meaning": "အရည်အချင်း၊ စွမ်းအစွမ်း၊ အရည်အသွေး"
      },
      {
        "word": "実は",
        "cleanWord": "実は",
        "reading": "じつは",
        "cleanReading": "じつは",
        "romaji": "jitsuha",
        "meaning": "တကယ်တော့၊ အမှန်ပြောရရင်"
      }
    ],
    "sentences": [
      {
        "jp": "庭の柿の木に、今年も赤くて甘い実がたくさんなりました。",
        "furigana": "にわ の かき の き に、ことし も あかくて あまい み が たくさん なりました。",
        "mm": "ခြံထဲရှိ တည်သီးပင်တွင် ယခုနှစ်လည်း နီရဲချိုမြိန်သော အသီးများစွာ သီးခဲ့သည်။"
      },
      {
        "jp": "毎日の努力が実るように、テストまで頑張り続けます。",
        "furigana": "まいにち の どりょく が みのる よう に、てすと まで がんばり つづけます。",
        "mm": "နေ့စဉ်ကြိုးစားအားထုတ်မှုများ အသီးအပွင့်ဖြစ်ထွန်းစေရန် စာမေးပွဲအထိ ဆက်လက်ကြိုးစားမည်။"
      }
    ]
  },
  {
    "id": 99,
    "kanji": "失",
    "strokes": 5,
    "onyomi": "シツ ・ シッ",
    "kunyomi": "—",
    "english": "fail, mistake, rude, excuse me",
    "romaji": "shitsu shi shippai shitsurei shitsureishimasu",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "失敗(する)",
        "cleanWord": "失敗",
        "reading": "しっぱい(する)",
        "cleanReading": "しっぱい",
        "romaji": "shippai",
        "meaning": "ဆုံးရှုံးသည်"
      },
      {
        "word": "失礼(な)",
        "cleanWord": "失礼",
        "reading": "しつれい(な)",
        "cleanReading": "しつれい",
        "romaji": "shitsurei",
        "meaning": "ရိုင်းစိုင်းသော"
      },
      {
        "word": "失礼します",
        "cleanWord": "失礼します",
        "reading": "しつれいします",
        "cleanReading": "しつれいします",
        "romaji": "shitsureishimasu",
        "meaning": "ဝင်ခွင့်ပြုပါ၊ ခွင့်ပြုပါ"
      }
    ],
    "sentences": [
      {
        "jp": "初めての料理で少し失敗しましたが、次は上手に作りたいです。",
        "furigana": "はじめて の りょうり で すこし しっぱい しました が、つぎ は じょうず に つくりたい です。",
        "mm": "ပထမဆုံးဟင်းချက်ရာတွင် အနည်းငယ်မှားယွင်းခဲ့သော်လည်း နောက်တစ်ကြိမ်တွင် ကျွမ်းကျင်စွာ ချက်ပြုတ်လိုသည်။"
      },
      {
        "jp": "会議室に入るときは「失礼します」と言ってからドアを開けます。",
        "furigana": "かいぎしつ に はいる とき は 「しつれい します」 と いって から どあ を あけます。",
        "mm": "အစည်းအဝေးခန်းထဲသို့ ဝင်သည့်အခါ \"ခွင့်ပြုပါ\" ဟုပြောပြီးမှ တံခါးဖွင့်ဝင်ရသည်။"
      }
    ]
  },
  {
    "id": 100,
    "kanji": "原",
    "strokes": 10,
    "onyomi": "ゲン",
    "kunyomi": "はら",
    "english": "field, meadow, raw material, atomic power",
    "romaji": "gen hara nohara harappa genryou genshiryoku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "野原",
        "cleanWord": "野原",
        "reading": "のはら",
        "cleanReading": "のはら",
        "romaji": "nohara",
        "meaning": "စိမ်းလန်းသောလွင်ပြင်"
      },
      {
        "word": "原っぱ",
        "cleanWord": "原っぱ",
        "reading": "はらっぱ",
        "cleanReading": "はらっぱ",
        "romaji": "harappa",
        "meaning": "လယ်ကွင်းပြင်"
      },
      {
        "word": "原料",
        "cleanWord": "原料",
        "reading": "げんりょう",
        "cleanReading": "げんりょう",
        "romaji": "genryou",
        "meaning": "ကုန်ကြမ်း"
      },
      {
        "word": "原子力",
        "cleanWord": "原子力",
        "reading": "げんしりょく",
        "cleanReading": "げんしりょく",
        "romaji": "genshiryoku",
        "meaning": "အနုမြူဓါတ်အား"
      }
    ],
    "sentences": [
      {
        "jp": "春の野原には黄色いたんぽぽがたくさん咲いています。",
        "furigana": "はる の のはら には きいろい たんぽぽ が たくさん さいて います。",
        "mm": "နွေဦးရာသီ မြက်ခင်းလွင်ပြင်တွင် အဝါရောင် ဒန်ဒီလီယွန်ပန်းများ အများအပြားပွင့်နေသည်။"
      },
      {
        "jp": "子どもたちが広い原っぱで元気よくサッカーをしていました。",
        "furigana": "こどもたち が ひろい はらっぱ で げんき よく さっかー を して いました。",
        "mm": "ကလေးများသည် ကျယ်ပြန့်သော ကွင်းပြင်ထဲတွင် တက်ကြွစွာ ဘောလုံးကစားနေကြသည်။"
      }
    ]
  },
  {
    "id": 101,
    "kanji": "因",
    "strokes": 6,
    "onyomi": "イン",
    "kunyomi": "—",
    "english": "cause, factor, reason",
    "romaji": "in genin",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "原因",
        "cleanWord": "原因",
        "reading": "げんいん",
        "cleanReading": "げんいん",
        "romaji": "genin",
        "meaning": "အကြောင်းရင်း"
      }
    ],
    "sentences": [
      {
        "jp": "パソコンが動かない原因を店員さんに調べてもらいました。",
        "furigana": "ぱそこん が うごかない げんいん を てんいんさん に しらべて もらいました。",
        "mm": "ကွန်ပျူတာအလုပ်မလုပ်ရသည့် အကြောင်းရင်းကို ဆိုင်ဝန်ထမ်းအား စစ်ဆေးခိုင်းခဲ့သည်။"
      },
      {
        "jp": "頭痛の主な原因は寝不足とストレスだそうです。",
        "furigana": "ずつう の おもな げんいん は ねぶそく と すとれす だ そう です。",
        "mm": "ခေါင်းကိုက်ခြင်း၏ အဓိကအကြောင်းရင်းမှာ အိပ်ရေးပျက်ခြင်းနှင့် စိတ်ဖိစီးမှုကြောင့်ဟု သိရသည်။"
      }
    ]
  },
  {
    "id": 102,
    "kanji": "結",
    "strokes": 12,
    "onyomi": "ケツ ・ ケッ",
    "kunyomi": "むす-ぶ",
    "english": "tie, conclusion, marriage, after all",
    "romaji": "ketsu ke musubu ketsuron kekkon kekkyoku",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "結ぶ",
        "cleanWord": "結ぶ",
        "reading": "むすぶ",
        "cleanReading": "むすぶ",
        "romaji": "musubu",
        "meaning": "ချည်နှောင်သည်"
      },
      {
        "word": "結論",
        "cleanWord": "結論",
        "reading": "けつろん",
        "cleanReading": "けつろん",
        "romaji": "ketsuron",
        "meaning": "နိဂုံး၊"
      },
      {
        "word": "結婚(する)",
        "cleanWord": "結婚",
        "reading": "けっこん(する)",
        "cleanReading": "けっこん",
        "romaji": "kekkon",
        "meaning": "လက်ထပ်သည်"
      },
      {
        "word": "結局",
        "cleanWord": "結局",
        "reading": "けっきょく",
        "cleanReading": "けっきょく",
        "romaji": "kekkyoku",
        "meaning": "နောက်ဆုံးတော့"
      }
    ],
    "sentences": [
      {
        "jp": "走る前に、靴ひもをしっかり結ぶようにしてください。",
        "furigana": "はしる まえ に、くつひも を しっかり むすぶ よう に して ください。",
        "mm": "မပြေးမီ ဖိနပ်ကြိုးကို သေချာတင်းတင်း ချည်နှောင်ထားပေးပါ။"
      },
      {
        "jp": "二時間話し合いましたが、まだ最終的な結論は出ていません。",
        "furigana": "にじかん はなしあいました が、まだ さいしゅうてき な けつろん は でて いません。",
        "mm": "နှစ်နာရီကြာ ဆွေးနွေးခဲ့သော်လည်း နောက်ဆုံးနိဂုံးချုပ်အဖြေ မထွက်သေးပါ။"
      }
    ]
  },
  {
    "id": 103,
    "kanji": "果",
    "strokes": 8,
    "onyomi": "カ",
    "kunyomi": "—",
    "english": "result, fruit, outcome",
    "romaji": "ka kekka kudamono",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "結果",
        "cleanWord": "結果",
        "reading": "けっか",
        "cleanReading": "けっか",
        "romaji": "kekka",
        "meaning": "ရလဒ်"
      },
      {
        "word": "果物",
        "cleanWord": "果物",
        "reading": "くだもの",
        "cleanReading": "くだもの",
        "romaji": "kudamono",
        "meaning": "သစ်သီးဝလံ"
      }
    ],
    "sentences": [
      {
        "jp": "来週の金曜日にJLPTの試験結果が発表されます。",
        "furigana": "らいしゅう の きんようび に じぇーえるぴーてぃー の しけん けっか が はっぴょう されます。",
        "mm": "လာမည့်အပတ် သောကြာနေ့တွင် JLPT စာမေးပွဲရလဒ်များ ထုတ်ပြန်ကြေညာမည်ဖြစ်သည်။"
      },
      {
        "jp": "毎朝バナナやりんごなどの新鮮な果物を食べています。",
        "furigana": "まいあさ ばなな や りんご など の しんせん な くだもの を たべて います。",
        "mm": "မနက်တိုင်း ငှက်ပျောသီးနှင့် ပန်းသီးကဲ့သို့သော လတ်ဆတ်သည့် သစ်သီးများကို စားသုံးလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 104,
    "kanji": "晩",
    "strokes": 12,
    "onyomi": "バン",
    "kunyomi": "—",
    "english": "evening, tonight, every night, dinner",
    "romaji": "ban maiban konban bangohan sakuban",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "毎晩",
        "cleanWord": "毎晩",
        "reading": "まいばん",
        "cleanReading": "まいばん",
        "romaji": "maiban",
        "meaning": "ညတိုင်း"
      },
      {
        "word": "今晩",
        "cleanWord": "今晩",
        "reading": "こんばん",
        "cleanReading": "こんばん",
        "romaji": "konban",
        "meaning": "ဒီနေ့ည"
      },
      {
        "word": "晩ご飯",
        "cleanWord": "晩ご飯",
        "reading": "ばんごはん",
        "cleanReading": "ばんごはん",
        "romaji": "bangohan",
        "meaning": "ညစာထမင်း"
      },
      {
        "word": "昨晩",
        "cleanWord": "昨晩",
        "reading": "さくばん",
        "cleanReading": "さくばん",
        "romaji": "sakuban",
        "meaning": "မနေ့ညက"
      }
    ],
    "sentences": [
      {
        "jp": "健康のために毎晩お風呂に入ってからストレッチをします。",
        "furigana": "けんこう の ため に まいばん おふろ に はいって から すとれっち を します。",
        "mm": "ကျန်းမာရေးအတွက် ညတိုင်းရေချိုးပြီးနောက် အကြောလျှော့လေ့ကျင့်ခန်း လုပ်လေ့ရှိသည်။"
      },
      {
        "jp": "今晩は寒いので、温かい鍋料理を作るつもりです。",
        "furigana": "こんばん は さむい ので、あたたかい なべりょうり を つくる つもり です。",
        "mm": "ယနေ့ည အေးသောကြောင့် ပူပူနွေးနွေး ဟော့ပေါ့ဟင်း ချက်စားရန် စီစဉ်ထားသည်။"
      }
    ]
  },
  {
    "id": 105,
    "kanji": "無",
    "strokes": 12,
    "onyomi": "ム ・ ブ",
    "kunyomi": "な-い",
    "english": "nothing, none, impossible, free of charge, safe",
    "romaji": "mu bu nai muri muryou mukyuu buji",
    "category": "Traffic, Roads & Daily Life",
    "categoryJp": "道路・交通・日常",
    "categoryMm": "လမ်းပန်းဆက်သွယ်ရေးနှင့် နေ့စဉ်ဘဝ",
    "vocab": [
      {
        "word": "無い",
        "cleanWord": "無い",
        "reading": "ない",
        "cleanReading": "ない",
        "romaji": "nai",
        "meaning": "မရှိသော"
      },
      {
        "word": "無理(する)",
        "cleanWord": "無理",
        "reading": "むり(する)",
        "cleanReading": "むり",
        "romaji": "muri",
        "meaning": "မဖြစ်နိုင်တာကိုလုပ်သည်"
      },
      {
        "word": "無理(な)",
        "cleanWord": "無理",
        "reading": "むり(な)",
        "cleanReading": "むり",
        "romaji": "muri",
        "meaning": "မဖြစ်နိုင်သော"
      },
      {
        "word": "無料",
        "cleanWord": "無料",
        "reading": "むりょう",
        "cleanReading": "むりょう",
        "romaji": "muryou",
        "meaning": "အခမဲ့"
      },
      {
        "word": "無休",
        "cleanWord": "無休",
        "reading": "むきゅう",
        "cleanReading": "むきゅう",
        "romaji": "mukyuu",
        "meaning": "နားရက်မရှိခြင်း၊ ပိတ်ရက်မရှိခြင်း"
      },
      {
        "word": "無事(な)",
        "cleanWord": "無事",
        "reading": "ぶじ(な)",
        "cleanReading": "ぶじ",
        "romaji": "buji",
        "meaning": "ဘေးအန္တရာယ်ကင်းသော"
      }
    ],
    "sentences": [
      {
        "jp": "駅前のスーパーは品ぞろえが良くて無いものがありません。",
        "furigana": "えきまえ の すーぱー は しなぞろえ が よくて ない もの が ありません。",
        "mm": "ဘူတာရှေ့စူပါမားကတ်သည် ပစ္စည်းအစုံအလင်ရှိ၍ မရှိသည့်အရာဟူ၍ မရှိသလောက်ပင်။"
      },
      {
        "jp": "風邪をひいているときは、無理をしないでゆっくり休んでください。",
        "furigana": "かぜ を ひいて いる とき は、むり を しないで ゆっくり やすんで ください。",
        "mm": "အအေးမိနေသည့်အချိန်တွင် ကိုယ့်ကိုယ်ကိုယ် အတင်းမခိုင်းဘဲ အေးအေးဆေးဆေး အနားယူပါ။"
      }
    ]
  },
  {
    "id": 106,
    "kanji": "配",
    "strokes": 10,
    "onyomi": "ハイ ・ パイ",
    "kunyomi": "くば-る",
    "english": "distribute, deliver, worry, anxious",
    "romaji": "hai pai kubaru haitatsu haisouryou shinpai",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "配る",
        "cleanWord": "配る",
        "reading": "くばる",
        "cleanReading": "くばる",
        "romaji": "kubaru",
        "meaning": "ဝေငှသည်"
      },
      {
        "word": "配達(する)",
        "cleanWord": "配達",
        "reading": "はいたつ",
        "cleanReading": "はいたつ",
        "romaji": "haitatsu",
        "meaning": "ပို့ဆောင်သည်"
      },
      {
        "word": "配送料",
        "cleanWord": "配送料",
        "reading": "はいそうりょう",
        "cleanReading": "はいそうりょう",
        "romaji": "haisouryou",
        "meaning": "ပို့ခ"
      },
      {
        "word": "心配(する)",
        "cleanWord": "心配",
        "reading": "しんぱい(する)",
        "cleanReading": "しんぱい",
        "romaji": "shinpai",
        "meaning": "စိတ်ပူသည်"
      },
      {
        "word": "心配(な)",
        "cleanWord": "心配",
        "reading": "しんぱい(な)",
        "cleanReading": "しんぱい",
        "romaji": "shinpai",
        "meaning": "စိတ်ပူသော"
      }
    ],
    "sentences": [
      {
        "jp": "会議が始まる前に、出席者全員へ資料を配る仕事があります。",
        "furigana": "かいぎ が はじまる まえ に、しゅっせきしゃ ぜんいん へ しりょう を くばる しごと が あります。",
        "mm": "အစည်းအဝေးမစတင်မီ တက်ရောက်သူအားလုံးထံ စာရွက်စာတမ်းများ ဝေငှရမည့်အလုပ်ရှိသည်။"
      },
      {
        "jp": "雨の日でも時間どおりに荷物を配達してくれて助かりました。",
        "furigana": "あめ の ひ でも じかん どおり に にもつ を はいたつ して くれて たすかりました。",
        "mm": "မိုးရွာသောနေ့တွင်ပင် အချိန်မှန် ပါဆယ်လာပို့ပေးသဖြင့် အများကြီးအဆင်ပြေသွားသည်။"
      }
    ]
  },
  {
    "id": 107,
    "kanji": "達",
    "strokes": 12,
    "onyomi": "タツ ・ ダチ",
    "kunyomi": "—",
    "english": "reach, express mail, improve, friend",
    "romaji": "tatsu dachi sokutatsu joutatsu hattatsu tomodachi",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "速達",
        "cleanWord": "速達",
        "reading": "そくたつ",
        "cleanReading": "そくたつ",
        "romaji": "sokutatsu",
        "meaning": "အမြန်ပို့စာ"
      },
      {
        "word": "上達(する)",
        "cleanWord": "上達",
        "reading": "じょうたつ(する)",
        "cleanReading": "じょうたつ",
        "romaji": "joutatsu",
        "meaning": "တိုးတက်လာခြင်း"
      },
      {
        "word": "発達(する)",
        "cleanWord": "発達",
        "reading": "はったつ(する)",
        "cleanReading": "はったつ",
        "romaji": "hattatsu",
        "meaning": "ဖွံ့ဖြိုးတိုးတက်ခြင်း၊ ထွန်းကားခြင်း"
      },
      {
        "word": "友達",
        "cleanWord": "友達",
        "reading": "ともだち",
        "cleanReading": "ともだち",
        "romaji": "tomodachi",
        "meaning": "သူငယ်ချင်း"
      }
    ],
    "sentences": [
      {
        "jp": "締め切りが近いので、願書を郵便局から速達で送りました。",
        "furigana": "しめきり が ちかい ので、がんしょ を ゆうびんきょく から そくたつ で おくりました。",
        "mm": "နောက်ဆုံးရက်နီးနေပြီဖြစ်သောကြောင့် လျှောက်လွှာကို စာတိုက်မှ အမြန်ချောပို့ဖြင့် ပေးပို့ခဲ့သည်။"
      },
      {
        "jp": "毎日日本語で日記を書いていたら、作文がずいぶん上達しました。",
        "furigana": "まいにち にほんご で にっき を かいて いたら、さくぶん が ずいぶん じょうたつ しました。",
        "mm": "နေ့စဉ် ဂျပန်ဘာသာဖြင့် ဒိုင်ယာရီရေးနေရာ စာစီစာကုံးအရေးအသား သိသိသာသာ တိုးတက်လာခဲ့သည်။"
      }
    ]
  },
  {
    "id": 108,
    "kanji": "宅",
    "strokes": 6,
    "onyomi": "タク",
    "kunyomi": "—",
    "english": "home, house, home delivery, residence",
    "romaji": "taku takuhai jitaku otaku juutaku",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "宅配",
        "cleanWord": "宅配",
        "reading": "たくはい",
        "cleanReading": "たくはい",
        "romaji": "takuhai",
        "meaning": "ပို့ဆောင်ခြင်း"
      },
      {
        "word": "自宅",
        "cleanWord": "自宅",
        "reading": "じたく",
        "cleanReading": "じたく",
        "romaji": "jitaku",
        "meaning": "မိမိအိမ်"
      },
      {
        "word": "お宅",
        "cleanWord": "お宅",
        "reading": "おたく",
        "cleanReading": "おたく",
        "romaji": "otaku",
        "meaning": "အိမ်"
      },
      {
        "word": "住宅",
        "cleanWord": "住宅",
        "reading": "じゅうたく",
        "cleanReading": "じゅうたく",
        "romaji": "juutaku",
        "meaning": "အိမ်ယာ"
      }
    ],
    "sentences": [
      {
        "jp": "ネットで買った本が今朝、宅配便で届きました。",
        "furigana": "ねっと で かった ほん が けさ、たくはいびん で とどきました。",
        "mm": "အွန်လိုင်းမှဝယ်ယူထားသော စာအုပ်သည် ယနေ့မနက် အိမ်အရောက်ပို့စနစ်ဖြင့် ရောက်ရှိလာခဲ့သည်။"
      },
      {
        "jp": "週に二日は自宅でリモートワークをしています。",
        "furigana": "しゅう に ふつか は じたく で りもーとわーく を して います。",
        "mm": "တစ်ပတ်လျှင် နှစ်ရက် နေအိမ်မှ အွန်လိုင်းဖြင့် အလုပ်လုပ်ကိုင်နေပါသည်။"
      }
    ]
  },
  {
    "id": 109,
    "kanji": "楽",
    "strokes": 13,
    "onyomi": "ガク ・ ガッ ・ ラク",
    "kunyomi": "たの-しい",
    "english": "comfortable, easy, fun, music, instrument",
    "romaji": "gaku ga raku tanoshii ongaku gakki",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "楽(な)",
        "cleanWord": "楽",
        "reading": "らく(な)",
        "cleanReading": "らく",
        "romaji": "raku",
        "meaning": "သက်တောင့်သက်သာရှိသော"
      },
      {
        "word": "楽しい",
        "cleanWord": "楽しい",
        "reading": "たのしい",
        "cleanReading": "たのしい",
        "romaji": "tanoshii",
        "meaning": "ပျော်ရွှင်သော"
      },
      {
        "word": "音楽",
        "cleanWord": "音楽",
        "reading": "おんがく",
        "cleanReading": "おんがく",
        "romaji": "ongaku",
        "meaning": "တေးဂီတ"
      },
      {
        "word": "楽器",
        "cleanWord": "楽器",
        "reading": "がっき",
        "cleanReading": "がっき",
        "romaji": "gakki",
        "meaning": "တူရိယာ"
      }
    ],
    "sentences": [
      {
        "jp": "最新の洗濯機を買ってから、毎日の家事がとても楽になりました。",
        "furigana": "さいしん の せんたくき を かって から、まいにち の かじ が とても らく に なりました。",
        "mm": "နောက်ဆုံးပေါ် အဝတ်လျှော်စက်ဝယ်ပြီးနောက် နေ့စဉ်အိမ်မှုကိစ္စများ အလွန်သက်သာလွယ်ကူလာသည်။"
      },
      {
        "jp": "クラスの仲間と一緒に過ごした遠足は本当に楽しかったです。",
        "furigana": "くらす の なかま と いっしょ に すごした えんそく は ほんとう に たのしかった です。",
        "mm": "အတန်းဖော်သူငယ်ချင်းများနှင့် အတူသွားခဲ့သော လေ့လာရေးခရီးစဉ်သည် တကယ်ပျော်စရာကောင်းခဲ့သည်။"
      }
    ]
  },
  {
    "id": 110,
    "kanji": "希",
    "strokes": 7,
    "onyomi": "キ",
    "kunyomi": "—",
    "english": "hope, wish, desire, rare",
    "romaji": "ki kibou",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "希望",
        "cleanWord": "希望",
        "reading": "きぼう",
        "cleanReading": "きぼう",
        "romaji": "kibou",
        "meaning": "မျှော်လင့်ချက်၊ ဆန္ဒ"
      }
    ],
    "sentences": [
      {
        "jp": "面接の希望日時をメールで人事部へ連絡しました。",
        "furigana": "めんせつ の きぼう にちじ を めーる で じんじぶ へ れんらく しました。",
        "mm": "အင်တာဗျူးအတွက် ဆန္ဒရှိသော နေ့ရက်နှင့်အချိန်ကို အီးမေးလ်ဖြင့် လူ့စွမ်းအားအရင်းအမြစ်ဌာနသို့ အကြောင်းကြားခဲ့သည်။"
      },
      {
        "jp": "どんなに大変な状況でも、未来への希望を失わないでください。",
        "furigana": "どんなに たいへん な じょうきょう でも、みらい へ の きぼう を うしなわないで ください。",
        "mm": "မည်မျှပင် ခက်ခဲသောအခြေအနေဖြစ်နေပါစေ အနာဂတ်အတွက် မျှော်လင့်ချက်ကို မစွန့်လွှတ်ပါနှင့်။"
      }
    ]
  },
  {
    "id": 111,
    "kanji": "望",
    "strokes": 11,
    "onyomi": "ボウ",
    "kunyomi": "のぞ-む",
    "english": "wish, hope, desire, disappointment",
    "romaji": "bou nozomu shitsubou",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "望む",
        "cleanWord": "望む",
        "reading": "のぞむ",
        "cleanReading": "のぞむ",
        "romaji": "nozomu",
        "meaning": "မျှော်လင့်သည်"
      },
      {
        "word": "失望(する)",
        "cleanWord": "失望",
        "reading": "しつぼう(する)",
        "cleanReading": "しつぼう",
        "romaji": "shitsubou",
        "meaning": "စိတ်ပျက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "世界中の人々が平和な毎日を望む気持ちは同じです。",
        "furigana": "せかいじゅう の ひとびと が へいわ な まいにち を のぞむ きもち は おなじ です。",
        "mm": "ကမ္ဘာတစ်ဝန်းရှိ လူသားအားလုံး ငြိမ်းချမ်းသောနေ့ရက်များကို လိုလားတောင့်တသည့်စိတ်ချင်း အတူတူပင်။"
      },
      {
        "jp": "期待していた映画があまり面白くなくて、少し失望しました。",
        "furigana": "きたい して いた えいが が あまり おもしろく なくて、すこし しつぼう しました。",
        "mm": "မျှော်လင့်ထားခဲ့သော ရုပ်ရှင်က သိပ်စိတ်ဝင်စားဖို့မကောင်းသဖြင့် အနည်းငယ်စိတ်ပျက်မိသည်။"
      }
    ]
  },
  {
    "id": 112,
    "kanji": "帯",
    "strokes": 10,
    "onyomi": "タイ",
    "kunyomi": "—",
    "english": "zone, time zone, industrial belt",
    "romaji": "tai jikantai kougyouchitai",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "時間帯",
        "cleanWord": "時間帯",
        "reading": "じかんたい",
        "cleanReading": "じかんたい",
        "romaji": "jikantai",
        "meaning": "တူညီသောဒေသစံတော်ချိန်အကန့် (Time Zone)"
      },
      {
        "word": "工業地帯",
        "cleanWord": "工業地帯",
        "reading": "こうぎょうちたい",
        "cleanReading": "こうぎょうちたい",
        "romaji": "kougyouchitai",
        "meaning": "စက်မှုလက်မှုဒေသ၊ စက်မှုဇုံ"
      }
    ],
    "sentences": [
      {
        "jp": "この道路は夕方五時から七時の時間帯が最も込みます。",
        "furigana": "この どうろ は ゆうがた ごじ から しちじ の じかんたい が もっとも こみます。",
        "mm": "ဤလမ်းသည် ညနေ ၅ နာရီမှ ၇ နာရီအတွင်း အချိန်ပိုင်းတွင် အကျပ်ဆုံးဖြစ်သည်။"
      },
      {
        "jp": "海の近くには大きな工場が集まる工業地帯が広がっています。",
        "furigana": "うみ の ちかく には おおきな こうじょう が あつまる こうぎょう ちたい が ひろがって います。",
        "mm": "ပင်လယ်အနီးတွင် စက်ရုံကြီးများစုဝေးတည်ရှိရာ စက်မှုဇုန်ဒေသ ကျယ်ပြန့်စွာရှိနေသည်။"
      }
    ]
  },
  {
    "id": 113,
    "kanji": "届",
    "strokes": 8,
    "onyomi": "—",
    "kunyomi": "とど-く ・ とど-ける",
    "english": "reach, arrive, deliver, report",
    "romaji": "todoku todokeru",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "(~が)届く",
        "cleanWord": "届く",
        "reading": "(~が)とどく",
        "cleanReading": "とどく",
        "romaji": "todoku",
        "meaning": "ရောက်ရှိသည်၊ (ပစ္စည်း၊ စာ၊ အထုတ်အပိုး)"
      },
      {
        "word": "(~を)届ける",
        "cleanWord": "届ける",
        "reading": "(~を)とどける",
        "cleanReading": "とどける",
        "romaji": "todokeru",
        "meaning": "အကြောင်းကြားသည်၊ အိမ်အထိယူသွားသည်"
      }
    ],
    "sentences": [
      {
        "jp": "注文した誕生日プレゼントが当日までに届くといいですね。",
        "furigana": "ちゅうもん した たんじょうび ぷれぜんと が とうじつ まで に とどく と いい です ね。",
        "mm": "မှာယူထားသော မွေးနေ့လက်ဆောင် မွေးနေ့မတိုင်မီ ရောက်ရှိလာပါက ကောင်းမည်နော်။"
      },
      {
        "jp": "お客様のご自宅まで温かいお弁当を届けるサービスを始めました。",
        "furigana": "おきゃくさま の ごじたく まで あたたかい おべんとう を とどける さーびす を はじめました。",
        "mm": "ဖောက်သည်များ၏ နေအိမ်အရောက် ပူနွေးသောထမင်းဘူး ပို့ဆောင်ပေးသည့် ဝန်ဆောင်မှုကို စတင်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 114,
    "kanji": "額",
    "strokes": 18,
    "onyomi": "ガク",
    "kunyomi": "—",
    "english": "amount of money, half price, full amount",
    "romaji": "gaku kingaku hangaku zengaku",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "金額",
        "cleanWord": "金額",
        "reading": "きんがく",
        "cleanReading": "きんがく",
        "romaji": "kingaku",
        "meaning": "ကျသင့်ငွေ၊ ငွေပမာဏ"
      },
      {
        "word": "半額",
        "cleanWord": "半額",
        "reading": "はんがく",
        "cleanReading": "はんがく",
        "romaji": "hangaku",
        "meaning": "တဝက်ဈေး၊ ထက်ဝက်ဈေး"
      },
      {
        "word": "全額",
        "cleanWord": "全額",
        "reading": "ぜんがく",
        "cleanReading": "ぜんがく",
        "romaji": "zengaku",
        "meaning": "ကျသင့်ငွေအားလုံး"
      }
    ],
    "sentences": [
      {
        "jp": "レジでお会計の金額を確認してから支払いました。",
        "furigana": "れじ で おかいけい の きんがく を かくにん して から しはらいました。",
        "mm": "ငွေရှင်းကောင်တာတွင် ကျသင့်ငွေပမာဏကို စစ်ဆေးပြီးမှ ပေးချေခဲ့သည်။"
      },
      {
        "jp": "夜八時を過ぎると、スーパーの弁当が半額になります。",
        "furigana": "よる はちじ を すぎる と、すーぱー の べんとう が はんがく に なります。",
        "mm": "ည ၈ နာရီကျော်သွားပါက စူပါမားကတ်ရှိ ထမင်းဘူးများ ထက်ဝက်ဈေး လျှော့ရောင်းလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 115,
    "kanji": "捨",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "す-てる",
    "english": "throw away, discard, abandon",
    "romaji": "suteru",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "捨てる",
        "cleanWord": "捨てる",
        "reading": "すてる",
        "cleanReading": "すてる",
        "romaji": "suteru",
        "meaning": "လွှင့်ပစ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "燃えるゴミは毎週火曜日と金曜日の朝に捨てる決まりです。",
        "furigana": "もえる ごみ は まいしゅう かようび と きんようび の あさ に すてる きまり です。",
        "mm": "မီးရှို့နိုင်သောအမှိုက်များကို အပတ်စဉ် အင်္ဂါနှင့် သောကြာမနက်ခင်းများတွင် စွန့်ပစ်ရန် စည်းကမ်းရှိသည်။"
      },
      {
        "jp": "使わなくなった古い服を捨てる前に、リサイクルできるか考えます。",
        "furigana": "つかわなく なった ふるい ふく を すてる まえ に、りさいくる できる か かんがえます。",
        "mm": "မဝတ်တော့သော အဝတ်ဟောင်းများကို မလွှင့်ပစ်မီ ပြန်လည်အသုံးပြုနိုင်မလား စဉ်းစားသည်။"
      }
    ]
  },
  {
    "id": 116,
    "kanji": "器",
    "strokes": 15,
    "onyomi": "キ",
    "kunyomi": "—",
    "english": "container, vessel, tableware, instrument",
    "romaji": "ki youki shokki gakki",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "容器",
        "cleanWord": "容器",
        "reading": "ようき",
        "cleanReading": "ようき",
        "romaji": "youki",
        "meaning": "ထည့်စရာဘူး၊ ခွက်"
      },
      {
        "word": "食器",
        "cleanWord": "食器",
        "reading": "しょっき",
        "cleanReading": "しょっき",
        "romaji": "shokki",
        "meaning": "ထမင်းစားသည့်ပန်းကန်ခွက်"
      },
      {
        "word": "楽器",
        "cleanWord": "楽器",
        "reading": "がっき",
        "cleanReading": "がっき",
        "romaji": "gakki",
        "meaning": "တူရိယာ"
      }
    ],
    "sentences": [
      {
        "jp": "残ったカレーはプラスチックの容器に入れて冷蔵庫で保存します。",
        "furigana": "のこった かれー は ぷらすちっく の ようき に いれて れいぞうこ で ほぞん します。",
        "mm": "ကျန်နေသောဟင်းကို ပလတ်စတစ်ဘူးထဲထည့်၍ ရေခဲသေတ္တာထဲတွင် သိမ်းဆည်းထားသည်။"
      },
      {
        "jp": "食事が終わったら、すぐに食器を洗って片づけます。",
        "furigana": "しょくじ が おわったら、すぐ に しょっき を あらって かたづけます。",
        "mm": "ထမင်းစားပြီးသည်နှင့် ချက်ချင်းပန်းကန်ခွက်ယောက်များကို ဆေးကြောသိမ်းဆည်းသည်။"
      }
    ]
  },
  {
    "id": 117,
    "kanji": "部",
    "strokes": 11,
    "onyomi": "ブ ・ ヘ",
    "kunyomi": "—",
    "english": "part, section, department, club, room",
    "romaji": "bu he zenbu ichibu bubun gakubu buchou heya",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "全部",
        "cleanWord": "全部",
        "reading": "ぜんぶ",
        "cleanReading": "ぜんぶ",
        "romaji": "zenbu",
        "meaning": "အားလုံး"
      },
      {
        "word": "一部",
        "cleanWord": "一部",
        "reading": "いちぶ",
        "cleanReading": "いちぶ",
        "romaji": "ichibu",
        "meaning": "တစိတ်တပိုင်း"
      },
      {
        "word": "部分",
        "cleanWord": "部分",
        "reading": "ぶぶん",
        "cleanReading": "ぶぶん",
        "romaji": "bubun",
        "meaning": "အစိတ်အပိုင်း"
      },
      {
        "word": "学部",
        "cleanWord": "学部",
        "reading": "がくぶ",
        "cleanReading": "がくぶ",
        "romaji": "gakubu",
        "meaning": "ဘာသာရပ်ဌာန"
      },
      {
        "word": "部長",
        "cleanWord": "部長",
        "reading": "ぶちょう",
        "cleanReading": "ぶちょう",
        "romaji": "buchou",
        "meaning": "ဌာနမှူး"
      },
      {
        "word": "*部屋",
        "cleanWord": "部屋",
        "reading": "へや",
        "cleanReading": "へや",
        "romaji": "heya",
        "meaning": "အခန်း"
      }
    ],
    "sentences": [
      {
        "jp": "出された料理がおいしくて、全部残さず食べました。",
        "furigana": "だされた りょうり が おいしくて、ぜんぶ のこさず たべました。",
        "mm": "တည်ခင်းပေးသောဟင်းလျာများ အရသာရှိလွန်းသဖြင့် အားလုံးမကျန်အောင် စားပစ်လိုက်သည်။"
      },
      {
        "jp": "大雨の影響で、一部の電車が運転を見合わせています。",
        "furigana": "おおあめ の えいきょう で、いちぶ の でんしゃ が うんてん を みあわせて います。",
        "mm": "မိုးသည်းထန်စွာရွာသွန်းမှုကြောင့် ရထားတချို့ ပြေးဆွဲမှုခေတ္တရပ်ဆိုင်းထားသည်။"
      }
    ]
  },
  {
    "id": 118,
    "kanji": "燃",
    "strokes": 16,
    "onyomi": "ネン",
    "kunyomi": "も-える ・ も-やす",
    "english": "burn, blaze, fuel, combustible",
    "romaji": "nen moeru moyasu nenryou",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "(~が)燃える",
        "cleanWord": "燃える",
        "reading": "もえる",
        "cleanReading": "もえる",
        "romaji": "moeru",
        "meaning": "လောင်ကျွမ်းသည်"
      },
      {
        "word": "(~を)燃やす",
        "cleanWord": "燃やす",
        "reading": "もやす",
        "cleanReading": "もやす",
        "romaji": "moyasu",
        "meaning": "လောင်ကျွမ်းစေသည်"
      },
      {
        "word": "燃料",
        "cleanWord": "燃料",
        "reading": "ねんりょう",
        "cleanReading": "ねんりょう",
        "romaji": "nenryou",
        "meaning": "လောင်စာ"
      }
    ],
    "sentences": [
      {
        "jp": "日本では燃えるゴミと燃えないゴミをきちんと分けて出します。",
        "furigana": "にほん では もえる ごみ と もえない ごみ を きちんと わけて だします。",
        "mm": "ဂျပန်နိုင်ငံတွင် မီးလောင်နိုင်သောအမှိုက်နှင့် မီးမလောင်နိုင်သောအမှိုက်ကို စနစ်တကျခွဲခြားစွန့်ပစ်ရသည်။"
      },
      {
        "jp": "キャンプ場で集めた落ち葉を安全に燃やす準備をしました。",
        "furigana": "きゃんぷじょう で あつめた おちば を あんぜん に もやす じゅんび を しました。",
        "mm": "စခန်းချနေရာတွင် စုဆောင်းထားသော သစ်ရွက်ခြောက်များကို ဘေးကင်းစွာ မီးရှို့ရန် ပြင်ဆင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 119,
    "kanji": "違",
    "strokes": 13,
    "onyomi": "—",
    "kunyomi": "ちが-う",
    "english": "differ, wrong, make a mistake",
    "romaji": "chigau machigau machigaeru",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "(~と)違う",
        "cleanWord": "違う",
        "reading": "(~と)ちがう",
        "cleanReading": "ちがう",
        "romaji": "chigau",
        "meaning": "~နှင့်မတူခြားနားသည်၊ ကွဲပြားခြားနားသည်"
      },
      {
        "word": "間違う",
        "cleanWord": "間違う",
        "reading": "まちがう",
        "cleanReading": "まちがう",
        "romaji": "machigau",
        "meaning": "မှားယွင်းသည်"
      },
      {
        "word": "間違える",
        "cleanWord": "間違える",
        "reading": "まちがえる",
        "cleanReading": "まちがえる",
        "romaji": "machigaeru",
        "meaning": "မှားယွင်းသည်၊ မှားနေသည်"
      }
    ],
    "sentences": [
      {
        "jp": "国によって食事のマナーや生活習慣が大きく違うのが面白いです。",
        "furigana": "くに に よって しょくじ の まなー や せいかつ しゅうかん が おおきく ちがう の が おもしろい です。",
        "mm": "နိုင်ငံအလိုက် ထမင်းစားယဉ်ကျေးမှုနှင့် နေထိုင်မှုဓလေ့များ များစွာကွဲပြားခြားနားသည်မှာ စိတ်ဝင်စားဖွယ်ကောင်းသည်။"
      },
      {
        "jp": "似たような漢字は書き方を間違うことがあるので気をつけます。",
        "furigana": "にた よう な かんじ は かきかた を まちがう こと が ある ので き を つけます。",
        "mm": "ပုံစံဆင်တူသော ခန်းဂျီးများသည် ရေးပုံမှားတတ်သောကြောင့် ဂရုစိုက်သည်။"
      }
    ]
  },
  {
    "id": 120,
    "kanji": "袋",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "ふくろ ・ ぶくろ",
    "english": "bag, sack, paper bag, plastic bag",
    "romaji": "fukuro bukuro kamibukuro bini-rubukuro",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "袋",
        "cleanWord": "袋",
        "reading": "ふくろ",
        "cleanReading": "ふくろ",
        "romaji": "fukuro",
        "meaning": "အိတ်"
      },
      {
        "word": "紙袋",
        "cleanWord": "紙袋",
        "reading": "かみぶくろ",
        "cleanReading": "かみぶくろ",
        "romaji": "kamibukuro",
        "meaning": "စက္ကူအိတ်"
      },
      {
        "word": "ビニール袋",
        "cleanWord": "ビニール袋",
        "reading": "ビニールぶくろ",
        "cleanReading": "ビニールぶくろ",
        "romaji": "bini-rubukuro",
        "meaning": "ပလပ်စတစ်အိတ်"
      }
    ],
    "sentences": [
      {
        "jp": "スーパーで買い物するときは、自分のエコ袋を持って行きます。",
        "furigana": "すーぱー で かいもの する とき は、じぶん の えこ ぶくろ を もって いきます。",
        "mm": "စူပါမားကတ်တွင် ဈေးဝယ်သည့်အခါ ကိုယ်ပိုင်ဈေးဝယ်အိတ် ယူဆောင်သွားလေ့ရှိသည်။"
      },
      {
        "jp": "お土産のお菓子をきれいな紙袋に入れて渡しました。",
        "furigana": "おみやげ の おかし を きれい な かみぶくろ に いれて わたしました。",
        "mm": "လက်ဆောင်မုန့်များကို လှပသော စက္ကူအိတ်ထဲထည့်၍ ပေးအပ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 121,
    "kanji": "箱",
    "strokes": 15,
    "onyomi": "—",
    "kunyomi": "はこ ・ -ばこ",
    "english": "box, case, trash can, cardboard box",
    "romaji": "hako bako danbo-rubako gomibako",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "箱",
        "cleanWord": "箱",
        "reading": "はこ",
        "cleanReading": "はこ",
        "romaji": "hako",
        "meaning": "ဘူး၊ သေတ္တာ"
      },
      {
        "word": "段ボール箱",
        "cleanWord": "段ボール箱",
        "reading": "だんボールばこ",
        "cleanReading": "だんボールばこ",
        "romaji": "danbo-rubako",
        "meaning": "ကတ်ထူစက္ကူပုံး"
      },
      {
        "word": "ごみ箱",
        "cleanWord": "ごみ箱",
        "reading": "ごみばこ",
        "cleanReading": "ごみばこ",
        "romaji": "gomibako",
        "meaning": "အမှိုက်ပုံး"
      }
    ],
    "sentences": [
      {
        "jp": "引っ越しの荷物を大きい箱に詰めてテープで止めました。",
        "furigana": "ひっこし の にもつ を おおきい はこ に つめて てーぷ で とめました。",
        "mm": "အိမ်ပြောင်းမည့်ပစ္စည်းများကို သေတ္တာကြီးထဲထည့်ပြီး တိပ်ဖြင့်ပိတ်လိုက်သည်။"
      },
      {
        "jp": "スーパーで空いた段ボール箱を三つもらってきました。",
        "furigana": "すーぱー で あいた だんぼーる ばこ を みっつ もらって きました。",
        "mm": "စူပါမားကတ်မှ လွတ်နေသော စက္ကူကတ်ထူပုံး ၃ ပုံး တောင်းယူလာခဲ့သည်။"
      }
    ]
  },
  {
    "id": 122,
    "kanji": "量",
    "strokes": 12,
    "onyomi": "リョウ",
    "kunyomi": "はか-る",
    "english": "quantity, measure, weight, volume",
    "romaji": "ryou hakaru suuryou onryou",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "量る",
        "cleanWord": "量る",
        "reading": "はかる",
        "cleanReading": "はかる",
        "romaji": "hakaru",
        "meaning": "တိုင်းတာသည်"
      },
      {
        "word": "数量",
        "cleanWord": "数量",
        "reading": "すうりょう",
        "cleanReading": "すうりょう",
        "romaji": "suuryou",
        "meaning": "အရေအတွက်၊ ပမာဏ"
      },
      {
        "word": "音量",
        "cleanWord": "音量",
        "reading": "おんりょう",
        "cleanReading": "おんりょう",
        "romaji": "onryou",
        "meaning": "အသံပမာဏ"
      }
    ],
    "sentences": [
      {
        "jp": "お菓子を作るときは、砂糖の重さを正確に量ることが大切です。",
        "furigana": "おかし を つくる とき は、さとう の おもさ を せいかく に はかる こと が たいせつ です。",
        "mm": "မုန့်ဖုတ်သည့်အခါ သကြားအလေးချိန်ကို တိကျစွာချိန်တွယ်ခြင်းသည် အရေးကြီးသည်။"
      },
      {
        "jp": "注文書に商品の種類と数量を記入して提出しました。",
        "furigana": "ちゅうもんしょ に しょうひん の しゅるい と すうりょう を きにゅう して ていしゅつ しました。",
        "mm": "အမှာစာတွင် ကုန်ပစ္စည်းအမျိုးအစားနှင့် အရေအတွက်ကို ရေးဖြည့်၍ တင်သွင်းခဲ့သည်။"
      }
    ]
  },
  {
    "id": 123,
    "kanji": "再",
    "strokes": 6,
    "onyomi": "サイ ・ サ",
    "kunyomi": "—",
    "english": "again, reuse, reunion, year after next",
    "romaji": "sai sa sairiyou saikai sarainen saraishuu",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "再利用(する)",
        "cleanWord": "再利用",
        "reading": "さいりよう(する)",
        "cleanReading": "さいりよう",
        "romaji": "sairiyou",
        "meaning": "ပြန်အသုံးပြုသည်"
      },
      {
        "word": "再会(する)",
        "cleanWord": "再会",
        "reading": "さいかい(する)",
        "cleanReading": "さいかい",
        "romaji": "saikai",
        "meaning": "ပြန်လည်စတင်သည်"
      },
      {
        "word": "再来年",
        "cleanWord": "再来年",
        "reading": "さらいねん",
        "cleanReading": "さらいねん",
        "romaji": "sarainen",
        "meaning": "လာမယ့်နှစ်ပြီးနောက်နှစ်"
      },
      {
        "word": "再来週",
        "cleanWord": "再来週",
        "reading": "さらいしゅう",
        "cleanReading": "さらいしゅう",
        "romaji": "saraishuu",
        "meaning": "လာမယ့်အပတ်ပြီးနောက်တစ်ပတ်"
      }
    ],
    "sentences": [
      {
        "jp": "空きペットボトルを洗って資源ゴミとして再利用します。",
        "furigana": "あき ぺっと ぼとる を あらって しげん ごみ として さいりよう します。",
        "mm": "ရေသန့်ဘူးခွံများကို ဆေးကြော၍ ပြန်လည်အသုံးချနိုင်သော အမှိုက်အဖြစ် အသုံးပြုသည်။"
      },
      {
        "jp": "高校時代の親友と五年ぶりに東京で再会して喜びました。",
        "furigana": "こうこう じだい の しんゆう と ごねんぶり に とうきょう で さいかい して よろこびました。",
        "mm": "အထက်တန်းကျောင်းတုန်းက အခင်ဆုံးသူငယ်ချင်းနှင့် ငါးနှစ်အကြာတွင် တိုကျို၌ ပြန်လည်ဆုံတွေ့၍ ဝမ်းသာခဲ့သည်။"
      }
    ]
  },
  {
    "id": 124,
    "kanji": "郵",
    "strokes": 11,
    "onyomi": "ユウ",
    "kunyomi": "—",
    "english": "mail, postal service, send by post",
    "romaji": "yuu yuubin yuusou",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "郵便",
        "cleanWord": "郵便",
        "reading": "ゆうびん",
        "cleanReading": "ゆうびん",
        "romaji": "yuubin",
        "meaning": "စာတိုက်လုပ်ငန်း"
      },
      {
        "word": "郵送(する)",
        "cleanWord": "郵送",
        "reading": "ゆうそう(する)",
        "cleanReading": "ゆうそう",
        "romaji": "yuusou",
        "meaning": "စာပို့သည်"
      }
    ],
    "sentences": [
      {
        "jp": "母から誕生日カードが国際郵便で届きました。",
        "furigana": "はは から たんじょうび かーど が こくさい ゆうびん で とどきました。",
        "mm": "အမေ့ထံမှ မွေးနေ့ကတ်သည် နိုင်ငံတကာစာတိုက်မှတစ်ဆင့် ရောက်ရှိလာခဲ့သည်။"
      },
      {
        "jp": "書類は窓口に持参するか、郵送で提出してください。",
        "furigana": "しょるい は まどぐち に じさん する か、ゆうそう で ていしゅつ して ください。",
        "mm": "စာရွက်စာတမ်းများကို ကောင်တာသို့ ကိုယ်တိုင်လာပေးခြင်း သို့မဟုတ် စာတိုက်မှပေးပို့ခြင်း ပြုလုပ်ပေးပါ။"
      }
    ]
  },
  {
    "id": 125,
    "kanji": "案",
    "strokes": 10,
    "onyomi": "アン",
    "kunyomi": "—",
    "english": "guide, plan, proposal, idea",
    "romaji": "an annai keikakuan teian",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "案内(する)",
        "cleanWord": "案内",
        "reading": "あんない(する)",
        "cleanReading": "あんない",
        "romaji": "annai",
        "meaning": "လမ်းညွှန်သည်၊ လမ်းပြသည်"
      },
      {
        "word": "案",
        "cleanWord": "案",
        "reading": "あん",
        "cleanReading": "あん",
        "romaji": "an",
        "meaning": "အကြံဉာဏ်"
      },
      {
        "word": "計画案",
        "cleanWord": "計画案",
        "reading": "けいかくあん",
        "cleanReading": "けいかくあん",
        "romaji": "keikakuan",
        "meaning": "စီမံကိန်းအကြံပြုခြင်း"
      },
      {
        "word": "提案(する)",
        "cleanWord": "提案",
        "reading": "ていあん(する)",
        "cleanReading": "ていあん",
        "romaji": "teian",
        "meaning": "အဆိုတင်သွင်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "日本へ遊びに来た家族を浅草と鎌倉へ案内しました。",
        "furigana": "にほん へ あそび に きた かぞく を あさくさ と かまくら へ あんない しました。",
        "mm": "ဂျပန်သို့ အလည်လာသော မိသားစုကို အာဆာကုဆနှင့် ကာမာကုရသို့ လိုက်လံပို့ဆောင်ပြသခဲ့သည်။"
      },
      {
        "jp": "次回のイベントについて、みんなから良い案がたくさん出ました。",
        "furigana": "じかい の いべんと について、みんな から よい あん が たくさん でました。",
        "mm": "နောက်တစ်ကြိမ်ပွဲအတွက် အားလုံးထံမှ ကောင်းမွန်သော အကြံဉာဏ်များစွာ ထွက်ပေါ်လာခဲ့သည်။"
      }
    ]
  },
  {
    "id": 126,
    "kanji": "内",
    "strokes": 4,
    "onyomi": "ナイ",
    "kunyomi": "うち",
    "english": "inside, interior, content, within, domestic",
    "romaji": "nai uchi uchigawa naiyou naibu mikkainai kokunai shanai",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "内側",
        "cleanWord": "内側",
        "reading": "うちがわ",
        "cleanReading": "うちがわ",
        "romaji": "uchigawa",
        "meaning": "အတွင်းဘက်"
      },
      {
        "word": "内容",
        "cleanWord": "内容",
        "reading": "ないよう",
        "cleanReading": "ないよう",
        "romaji": "naiyou",
        "meaning": "အကြောင်းအရာ"
      },
      {
        "word": "内部",
        "cleanWord": "内部",
        "reading": "ないぶ",
        "cleanReading": "ないぶ",
        "romaji": "naibu",
        "meaning": "အတွင်းပိုင်း"
      },
      {
        "word": "3日以内",
        "cleanWord": "3日以内",
        "reading": "みっかいない",
        "cleanReading": "みっかいない",
        "romaji": "mikkainai",
        "meaning": "၃ရက်အတွင်း"
      },
      {
        "word": "国内",
        "cleanWord": "国内",
        "reading": "こくない",
        "cleanReading": "こくない",
        "romaji": "kokunai",
        "meaning": "ပြည်တွင်း"
      },
      {
        "word": "車内",
        "cleanWord": "車内",
        "reading": "しゃない",
        "cleanReading": "しゃない",
        "romaji": "shanai",
        "meaning": "ကားအတွင်း၊ ရထားအတွင်း"
      },
      {
        "word": "社内",
        "cleanWord": "社内",
        "reading": "しゃない",
        "cleanReading": "しゃない",
        "romaji": "shanai",
        "meaning": "ကုမ္ပဏီအတွင်း"
      }
    ],
    "sentences": [
      {
        "jp": "コートの内側にあるポケットに定期券を入れています。",
        "furigana": "こーと の うちがわ に ある ぽけっと に ていきけん を いれて います。",
        "mm": "ကုတ်အင်္ကျီ၏ အတွင်းဘက်အိတ်ကပ်ထဲတွင် ရထားလပေးလက်မှတ်ကို ထည့်ထားသည်။"
      },
      {
        "jp": "テストの前に、授業で習った内容をもう一度見直しました。",
        "furigana": "てすと の まえ に、じゅぎょう で ならった ないよう を もういちど みなおしました。",
        "mm": "စာမေးပွဲမတိုင်မီ အတန်းထဲတွင် သင်ကြားခဲ့သော အကြောင်းအရာများကို ထပ်မံပြန်ကြည့်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 127,
    "kanji": "役",
    "strokes": 7,
    "onyomi": "ヤク",
    "kunyomi": "—",
    "english": "city hall, role, board member, useful",
    "romaji": "yaku shiyakusho yakuwari yakuin yakunitatsu",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "市役所",
        "cleanWord": "市役所",
        "reading": "しやくしょ",
        "cleanReading": "しやくしょ",
        "romaji": "shiyakusho",
        "meaning": "မြို့နယ်ရုံး"
      },
      {
        "word": "役割",
        "cleanWord": "役割",
        "reading": "やくわり",
        "cleanReading": "やくわり",
        "romaji": "yakuwari",
        "meaning": "လုပ်ငန်းတာဝန်"
      },
      {
        "word": "役員",
        "cleanWord": "役員",
        "reading": "やくいん",
        "cleanReading": "やくいん",
        "romaji": "yakuin",
        "meaning": "အလုပ်အမှုဆောင်အဖွဲ့ဝင်"
      },
      {
        "word": "役に立つ",
        "cleanWord": "役に立つ",
        "reading": "やくにたつ",
        "cleanReading": "やくにたつ",
        "romaji": "yakunitatsu",
        "meaning": "အသုံးဝင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "引っ越したら、二週間以内に市役所へ住所変更の届出をします。",
        "furigana": "ひっこしたら、にしゅうかん いない に しやくしょ へ じゅうしょ へんこう の とどけで を します。",
        "mm": "အိမ်ပြောင်းပြီးပါက နှစ်ပတ်အတွင်း မြို့နယ်ရုံးသို့ လိပ်စာပြောင်းလဲကြောင်း အကြောင်းကြားရသည်။"
      },
      {
        "jp": "チームの中で自分の役割をしっかり果たしたいと思います。",
        "furigana": "ちーむ の なか で じぶん の やくわり を しっかり はたしたい と おもいます。",
        "mm": "အဖွဲ့အတွင်း မိမိ၏တာဝန်ဝတ္တရားကို ကျေပွန်စွာ ထမ်းဆောင်လိုပါသည်။"
      }
    ]
  },
  {
    "id": 128,
    "kanji": "局",
    "strokes": 7,
    "onyomi": "キョク",
    "kunyomi": "—",
    "english": "post office, pharmacy, broadcasting station",
    "romaji": "kyoku yuubinkyoku yakkyoku terebikyoku kekkyoku",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "郵便局",
        "cleanWord": "郵便局",
        "reading": "ゆうびんきょく",
        "cleanReading": "ゆうびんきょく",
        "romaji": "yuubinkyoku",
        "meaning": "စာတိုက်"
      },
      {
        "word": "薬局",
        "cleanWord": "薬局",
        "reading": "やっきょく",
        "cleanReading": "やっきょく",
        "romaji": "yakkyoku",
        "meaning": "ဆေးဆိုင်"
      },
      {
        "word": "テレビ局",
        "cleanWord": "テレビ局",
        "reading": "テレビきょく",
        "cleanReading": "テレビきょく",
        "romaji": "terebikyoku",
        "meaning": "တီဗွီအသံလွှင့်ဌာန"
      },
      {
        "word": "結局",
        "cleanWord": "結局",
        "reading": "けっきょく",
        "cleanReading": "けっきょく",
        "romaji": "kekkyoku",
        "meaning": "နောက်ဆုံးတော့"
      }
    ],
    "sentences": [
      {
        "jp": "昼休みに駅の近くにある郵便局で切手を買いました。",
        "furigana": "ひるやすみ に えき の ちかく に ある ゆうびんきょく で きって を かいました。",
        "mm": "နေ့လယ်စာစားချိန်တွင် ဘူတာအနီးရှိ စာတိုက်မှ တံဆိပ်ခေါင်း ဝယ်ယူခဲ့သည်။"
      },
      {
        "jp": "病院のあと、隣の薬局で処方された風邪薬をもらいました。",
        "furigana": "びょういん の あと、となり の やっきょく で しょほう された かぜぐすり を もらいました。",
        "mm": "ဆေးရုံပြပြီးနောက် ဘေးကပ်လျက်ရှိ ဆေးဆိုင်တွင် ဆရာဝန်ညွှန်ကြားသော အအေးမိပျောက်ဆေး ထုတ်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 129,
    "kanji": "公",
    "strokes": 4,
    "onyomi": "コウ",
    "kunyomi": "—",
    "english": "public, park, fair, civil servant",
    "romaji": "kou kouen kouritsu kouheina koumuin",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "公園",
        "cleanWord": "公園",
        "reading": "こうえん",
        "cleanReading": "こうえん",
        "romaji": "kouen",
        "meaning": "ပန်းခြံ"
      },
      {
        "word": "公立",
        "cleanWord": "公立",
        "reading": "こうりつ",
        "cleanReading": "こうりつ",
        "romaji": "kouritsu",
        "meaning": "ခရိုင်အစိုးရရှိသောကိုယ်ပိုင်အုပ်ချုပ်ရေးအဖွဲ့မှတည်ထောင်သော"
      },
      {
        "word": "公平な",
        "cleanWord": "公平な",
        "reading": "こうへいな",
        "cleanReading": "こうへいな",
        "romaji": "kouheina",
        "meaning": "တရားမျှတသော"
      },
      {
        "word": "公務員",
        "cleanWord": "公務員",
        "reading": "こうむいん",
        "cleanReading": "こうむいん",
        "romaji": "koumuin",
        "meaning": "အစိုးရဝန်ထမ်း"
      }
    ],
    "sentences": [
      {
        "jp": "毎朝、近所の公園を三十分ほどジョギングしています。",
        "furigana": "まいあさ、きんじょ の こうえん を さんじゅっぷん ほど じょぎんぐ して います。",
        "mm": "မနက်တိုင်း အိမ်အနီးရှိ ပန်းခြံထဲတွင် မိနစ် ၃၀ ခန့် ပြေးလေ့ကျင့်ခန်းလုပ်သည်။"
      },
      {
        "jp": "弟は来年から地元の公立高校に通うことになりました。",
        "furigana": "おとうと は らいねん から じもと の こうりつ こうこう に かよう こと に なりました。",
        "mm": "ညီလေးသည် လာမည့်နှစ်မှစ၍ ဒေသခံအစိုးရအထက်တန်းကျောင်းတွင် တက်ရောက်ရမည်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 130,
    "kanji": "共",
    "strokes": 6,
    "onyomi": "キョウ",
    "kunyomi": "—",
    "english": "public, common, shared point",
    "romaji": "kyou koukyou kyoutsuu kyoutsuuten",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "公共",
        "cleanWord": "公共",
        "reading": "こうきょう",
        "cleanReading": "こうきょう",
        "romaji": "koukyou",
        "meaning": "အများသုံး၊ အများနှင့်ဆိုင်သော"
      },
      {
        "word": "共通(する)",
        "cleanWord": "共通",
        "reading": "きょうつう(する)",
        "cleanReading": "きょうつう",
        "romaji": "kyoutsuu",
        "meaning": "တူညီသည်"
      },
      {
        "word": "共通点",
        "cleanWord": "共通点",
        "reading": "きょうつうてん",
        "cleanReading": "きょうつうてん",
        "romaji": "kyoutsuuten",
        "meaning": "တူညီသောအချက်"
      }
    ],
    "sentences": [
      {
        "jp": "図書館や公園などの公共施設はきれいに使いましょう。",
        "furigana": "としょかん や こうえん など の こうきょう しせつ は きれい に つかいましょう。",
        "mm": "စာကြည့်တိုက်နှင့် ပန်းခြံကဲ့သို့သော အများပြည်သူဆိုင်ရာ နေရာများကို သန့်ရှင်းစွာ အသုံးပြုကြပါစို့။"
      },
      {
        "jp": "彼女とは音楽や旅行など共通の趣味がたくさんあります。",
        "furigana": "かのじょ と は おんがく や りょこう など きょうつう の しゅみ が たくさん あります。",
        "mm": "သူမနှင့် ကျွန်တော်ကြားတွင် ဂီတနှင့် ခရီးသွားခြင်းကဲ့သို့သော တူညီသည့်ဝါသနာများစွာ ရှိသည်။"
      }
    ]
  },
  {
    "id": 131,
    "kanji": "務",
    "strokes": 11,
    "onyomi": "ム",
    "kunyomi": "—",
    "english": "office work, duty, office",
    "romaji": "mu jimu jimushitsu jimusho",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "事務",
        "cleanWord": "事務",
        "reading": "じむ",
        "cleanReading": "じむ",
        "romaji": "jimu",
        "meaning": "ရုံးလုပ်ငန်း"
      },
      {
        "word": "事務室",
        "cleanWord": "事務室",
        "reading": "じむしつ",
        "cleanReading": "じむしつ",
        "romaji": "jimushitsu",
        "meaning": "ရုံးခန်း (ရုံးအခန်း)"
      },
      {
        "word": "事務所",
        "cleanWord": "事務所",
        "reading": "じむしょ",
        "cleanReading": "じむしょ",
        "romaji": "jimusho",
        "meaning": "ရုံးခန်း (ရုံးလုပ်ငန်းနေရာ)"
      }
    ],
    "sentences": [
      {
        "jp": "姉は貿易会社で経理や一般事務の仕事をしています。",
        "furigana": "あね は ぼうえき がいしゃ で けいり や いっぱん じむ の しごと を して います。",
        "mm": "အစ်မသည် ကုန်သွယ်ရေးကုမ္ပဏီတွင် စာရင်းကိုင်နှင့် အထွေထွေရုံးလုပ်ငန်း လုပ်ကိုင်နေသည်။"
      },
      {
        "jp": "学生証を再発行したいときは、学校の事務室へ行ってください。",
        "furigana": "がくせいしょう を さいはっこう したい とき は、がっこう の じむしつ へ いって ください。",
        "mm": "ကျောင်းသားကတ် အသစ်ပြန်ထုတ်လိုပါက ကျောင်းရုံးခန်းသို့ သွားရောက်ပါ။"
      }
    ]
  },
  {
    "id": 132,
    "kanji": "冷",
    "strokes": 7,
    "onyomi": "レイ",
    "kunyomi": "ひ-える ・ ひ-やす ・ さ-める ・ つめ-たい",
    "english": "cold, chill, cool down, air conditioner",
    "romaji": "rei hieru hiyasu sameru tsumetai samasu reibou",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "冷たい",
        "cleanWord": "冷たい",
        "reading": "つめたい",
        "cleanReading": "つめたい",
        "romaji": "tsumetai",
        "meaning": "အေးသော"
      },
      {
        "word": "(~が)冷える",
        "cleanWord": "冷える",
        "reading": "(~が)ひえる",
        "cleanReading": "ひえる",
        "romaji": "hieru",
        "meaning": "~ကအေးစက်သည်"
      },
      {
        "word": "(~を)冷やす",
        "cleanWord": "冷やす",
        "reading": "(~を)ひやす",
        "cleanReading": "ひやす",
        "romaji": "hiyasu",
        "meaning": "~ကိုအအေးခံသည်"
      },
      {
        "word": "(~が)冷める",
        "cleanWord": "冷める",
        "reading": "(~が)さめる",
        "cleanReading": "さめる",
        "romaji": "sameru",
        "meaning": "~ကအေးသွားသည်"
      },
      {
        "word": "(~を)冷ます",
        "cleanWord": "冷ます",
        "reading": "(~を)さます",
        "cleanReading": "さます",
        "romaji": "samasu",
        "meaning": "~ကိုအေးစေသည်"
      },
      {
        "word": "冷房",
        "cleanWord": "冷房",
        "reading": "れいぼう",
        "cleanReading": "れいぼう",
        "romaji": "reibou",
        "meaning": "လေအေးပေးခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "暑い夏の日には冷たい麦茶が一番おいしく感じます。",
        "furigana": "あつい なつ の ひ には つめたい むぎちゃ が いちばん おいしく かんじます。",
        "mm": "ပူပြင်းသောနွေရာသီနေ့တွင် အေးမြသော မုယောစပါးလက်ဖက်ရည်သည် အရသာအရှိဆုံးဟု ခံစားရသည်။"
      },
      {
        "jp": "夜になると急に冷えるので、上着を一枚持って出かけます。",
        "furigana": "よる に なる と きゅう に ひえる ので、うわぎ を いちまい もって でかけます。",
        "mm": "ညရောက်လျှင် ရုတ်တရက်အေးလာတတ်သောကြောင့် အပေါ်ဝတ်အင်္ကျီတစ်ထည် ယူသွားသည်။"
      }
    ]
  },
  {
    "id": 133,
    "kanji": "蔵",
    "strokes": 15,
    "onyomi": "ゾウ",
    "kunyomi": "—",
    "english": "refrigerator, storehouse",
    "romaji": "zou reizouko",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "冷蔵庫",
        "cleanWord": "冷蔵庫",
        "reading": "れいぞうこ",
        "cleanReading": "れいぞうこ",
        "romaji": "reizouko",
        "meaning": "ရေခဲသေတ္တာ"
      }
    ],
    "sentences": [
      {
        "jp": "スーパーで買ってきた牛乳と卵をすぐ冷蔵庫に入れました。",
        "furigana": "すーぱー で かって きた ぎゅうにゅう と たまご を すぐ れいぞうこ に いれました。",
        "mm": "စူပါမားကတ်မှ ဝယ်လာသော နွားနို့နှင့် ကြက်ဥကို ချက်ချင်းရေခဲသေတ္တာထဲ ထည့်လိုက်သည်။"
      },
      {
        "jp": "冷蔵庫の中を整理してから、今週の買い物リストを作ります。",
        "furigana": "れいぞうこ の なか を せいり して から、こんしゅう の かいもの りすと を つくります。",
        "mm": "ရေခဲသေတ္တာအတွင်းကို ရှင်းလင်းစီစစ်ပြီးမှ ယခုအပတ် ဈေးဝယ်စာရင်းကို ရေးဆွဲသည်။"
      }
    ]
  },
  {
    "id": 134,
    "kanji": "庫",
    "strokes": 10,
    "onyomi": "コ",
    "kunyomi": "—",
    "english": "warehouse, safe, garage, refrigerator",
    "romaji": "ko kinko shako souko",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "金庫",
        "cleanWord": "金庫",
        "reading": "きんこ",
        "cleanReading": "きんこ",
        "romaji": "kinko",
        "meaning": "မီးခံသေတ္တာ"
      },
      {
        "word": "車庫",
        "cleanWord": "車庫",
        "reading": "しゃこ",
        "cleanReading": "しゃこ",
        "romaji": "shako",
        "meaning": "ကားဂိုဒေါင်"
      },
      {
        "word": "倉庫",
        "cleanWord": "倉庫",
        "reading": "そうこ",
        "cleanReading": "そうこ",
        "romaji": "souko",
        "meaning": "ဂိုဒေါင် ၊ ကုန်လှောင်ရုံ"
      }
    ],
    "sentences": [
      {
        "jp": "大切な書類やパスポートは金庫に入れて安全に保管しています。",
        "furigana": "たいせつ な しょるい や ぱすぽーと は きんこ に いれて あんぜん に ほかん して います。",
        "mm": "အရေးကြီးသောစာရွက်စာတမ်းများနှင့် နိုင်ငံကူးလက်မှတ်ကို မီးခံသေတ္တာထဲထည့်၍ လုံခြုံစွာ သိမ်းဆည်းထားသည်။"
      },
      {
        "jp": "新しい家には車が二台入る広い車庫がついています。",
        "furigana": "あたらしい いえ には くるま が にだい はいる ひろい しゃこ が ついて います。",
        "mm": "အိမ်အသစ်တွင် ကားနှစ်စီးဆံ့သော ကျယ်ဝန်းသည့် ကားဂိုဒေါင် ပါရှိသည်။"
      }
    ]
  },
  {
    "id": 135,
    "kanji": "型",
    "strokes": 9,
    "onyomi": "—",
    "kunyomi": "かた ・ -がた",
    "english": "model, type, large size, new model",
    "romaji": "kata gata oogata shingata",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "大型",
        "cleanWord": "大型",
        "reading": "おおがた",
        "cleanReading": "おおがた",
        "romaji": "oogata",
        "meaning": "အကြီးစား"
      },
      {
        "word": "新型",
        "cleanWord": "新型",
        "reading": "しんがた",
        "cleanReading": "しんがた",
        "romaji": "shingata",
        "meaning": "ပုံစံအသစ် (New Style)"
      }
    ],
    "sentences": [
      {
        "jp": "駅前に大型のショッピングモールができて便利になりました。",
        "furigana": "えきまえ に おおがた の しょっぴんぐ もーる が できて べんり に なりました。",
        "mm": "ဘူတာရှေ့တွင် အကြီးစား ဈေးဝယ်စင်တာကြီး ဆောက်လုပ်ပြီးစီး၍ အလွန်အဆင်ပြေလာသည်။"
      },
      {
        "jp": "来月発売される新型スマートフォンを予約しました。",
        "furigana": "らいげつ はつばい される しんがた すまーとふぉん を よやく しました。",
        "mm": "လာမည့်လ ဖြန့်ချိမည့် မော်ဒယ်အသစ် စမတ်ဖုန်းကို ကြိုတင်မှာယူထားသည်။"
      }
    ]
  },
  {
    "id": 136,
    "kanji": "房",
    "strokes": 8,
    "onyomi": "ボウ",
    "kunyomi": "—",
    "english": "heating, air conditioning, stationery",
    "romaji": "bou danbou bunbougu",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "暖房",
        "cleanWord": "暖房",
        "reading": "だんぼう",
        "cleanReading": "だんぼう",
        "romaji": "danbou",
        "meaning": "လေပူပေးစက်"
      },
      {
        "word": "文房具",
        "cleanWord": "文房具",
        "reading": "ぶんぼうぐ",
        "cleanReading": "ぶんぼうぐ",
        "romaji": "bunbougu",
        "meaning": "စာရေးကိရိယာ"
      }
    ],
    "sentences": [
      {
        "jp": "今日は雪が降って寒いので、朝から暖房をつけています。",
        "furigana": "きょう は ゆき が ふって さむい ので、あさ から だんぼう を つけて います。",
        "mm": "ယနေ့ နှင်းကျပြီး အေးသောကြောင့် မနက်ကတည်းက အပူပေးစက် ဖွင့်ထားသည်။"
      },
      {
        "jp": "新学期の前にノートやペンなどの文房具を買いそろえました。",
        "furigana": "しんがっき の まえ に のーと や ぺん など の ぶんぼうぐ を かいそろえました。",
        "mm": "စာသင်နှစ်သစ်မစမီ မှတ်စုစာအုပ်နှင့် ဘောပင်စသည့် စာရေးကိရိယာများကို စုံလင်အောင် ဝယ်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 137,
    "kanji": "暖",
    "strokes": 13,
    "onyomi": "ダン",
    "kunyomi": "あたた-まる ・ あたた-める ・ あたた-かい",
    "english": "warm, warm up, heating",
    "romaji": "dan atatamaru atatameru atatakai danbou",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "(~が)暖まる",
        "cleanWord": "暖まる",
        "reading": "(~が)あたたまる",
        "cleanReading": "あたたまる",
        "romaji": "atatamaru",
        "meaning": "~ကနွေးလာသည် (အခန်း)"
      },
      {
        "word": "(~を)暖める",
        "cleanWord": "暖める",
        "reading": "(~を)あたためる",
        "cleanReading": "あたためる",
        "romaji": "atatameru",
        "meaning": "~ကိုနွေးသည်၊"
      },
      {
        "word": "暖かい",
        "cleanWord": "暖かい",
        "reading": "あたたかい",
        "cleanReading": "あたたかい",
        "romaji": "atatakai",
        "meaning": "နွေးသော"
      },
      {
        "word": "暖房",
        "cleanWord": "暖房",
        "reading": "だんぼう",
        "cleanReading": "だんぼう",
        "romaji": "danbou",
        "meaning": "လေပူပေးစက်"
      }
    ],
    "sentences": [
      {
        "jp": "ストーブをつけると、十分ほどで部屋全体が暖まるはずです。",
        "furigana": "すとーぶ を つける と、じゅっぷん ほど で へや ぜんたい が あたたまる はず です。",
        "mm": "အပူပေးမီးဖိုဖွင့်လိုက်ပါက ၁၀ မိနစ်ခန့်အတွင်း အခန်းတစ်ခုလုံး နွေးထွေးလာမည်ဖြစ်သည်။"
      },
      {
        "jp": "冷たくなった手を温かいココアのカップで暖めるのが好きです。",
        "furigana": "つめたく なった て を あたたかい ここあ の かっぷ で あたためる の が すき です。",
        "mm": "အေးစက်နေသောလက်များကို ပူနွေးသော ကိုကိုးခွက်ဖြင့် နွေးအောင်ကပ်ထားရသည်ကို နှစ်သက်သည်။"
      }
    ]
  },
  {
    "id": 138,
    "kanji": "凍",
    "strokes": 10,
    "onyomi": "トウ",
    "kunyomi": "こお-る",
    "english": "freeze, frozen food, freezer",
    "romaji": "tou kooru reitouko reitoushokuhin",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "凍る",
        "cleanWord": "凍る",
        "reading": "こおる",
        "cleanReading": "こおる",
        "romaji": "kooru",
        "meaning": "ရေခဲသည်"
      },
      {
        "word": "冷凍庫",
        "cleanWord": "冷凍庫",
        "reading": "れいとうこ",
        "cleanReading": "れいとうこ",
        "romaji": "reitouko",
        "meaning": "ရေခဲခဲစေသောအဆန်း၊ နေရာ / အခန်း"
      },
      {
        "word": "冷凍食品",
        "cleanWord": "冷凍食品",
        "reading": "れいとうしょくひん",
        "cleanReading": "れいとうしょくひん",
        "romaji": "reitoushokuhin",
        "meaning": "ရေခဲရိုက်ထားသောအစာအစားများ"
      }
    ],
    "sentences": [
      {
        "jp": "真冬の朝は道路の水たまりが凍ることがあるので気をつけます。",
        "furigana": "まふゆ の あさ は どうろ の みずたまり が こおる こと が ある ので き を つけます。",
        "mm": "ဆောင်းလယ်မနက်ခင်းတွင် လမ်းပေါ်ရှိရေအိုင်များ ခဲသွားတတ်သောကြောင့် သတိထားရသည်။"
      },
      {
        "jp": "アイスクリームが溶けないうちに、すぐ冷凍庫へ入れました。",
        "furigana": "あいすくりーむ が とけない うち に、すぐ れいとうこ へ いれました。",
        "mm": "ရေခဲမုန့် အရည်မပျော်မီ ချက်ချင်း ရေခဲခန်းထဲ ထည့်သိမ်းလိုက်သည်။"
      }
    ]
  },
  {
    "id": 139,
    "kanji": "温",
    "strokes": 12,
    "onyomi": "オン",
    "kunyomi": "あたた-まる ・ あたた-める ・ あたた-かい",
    "english": "warm, temperature, body heat, hot spring",
    "romaji": "on atatamaru atatameru atatakai ondo taion kion onsen",
    "category": "Delivery, Housing & Appliances",
    "categoryJp": "宅配・住居・家電",
    "categoryMm": "ပို့ဆောင်ရေး၊ အိမ်ရာနှင့် လျှပ်စစ်ပစ္စည်း",
    "vocab": [
      {
        "word": "(~が)温まる",
        "cleanWord": "温まる",
        "reading": "(~が)あたたまる",
        "cleanReading": "あたたまる",
        "romaji": "atatamaru",
        "meaning": "နွေးလာသည် (ဟင်းချို၊ ဟင်း)"
      },
      {
        "word": "(~を)温める",
        "cleanWord": "温める",
        "reading": "(~を)あたためる",
        "cleanReading": "あたためる",
        "romaji": "atatameru",
        "meaning": "နွေးသည်၊ ပူအောင်လုပ်သည်"
      },
      {
        "word": "温かい",
        "cleanWord": "温かい",
        "reading": "あたたかい",
        "cleanReading": "あたたかい",
        "romaji": "atatakai",
        "meaning": "နွေးသော"
      },
      {
        "word": "温度",
        "cleanWord": "温度",
        "reading": "おんど",
        "cleanReading": "おんど",
        "romaji": "ondo",
        "meaning": "အပူချိန်"
      },
      {
        "word": "体温",
        "cleanWord": "体温",
        "reading": "たいおん",
        "cleanReading": "たいおん",
        "romaji": "taion",
        "meaning": "ကိုယ်အပူချိန်"
      },
      {
        "word": "気温",
        "cleanWord": "気温",
        "reading": "きおん",
        "cleanReading": "きおん",
        "romaji": "kion",
        "meaning": "အပူချိန်"
      },
      {
        "word": "温泉",
        "cleanWord": "温泉",
        "reading": "おんせん",
        "cleanReading": "おんせん",
        "romaji": "onsen",
        "meaning": "ရေပူစမ်း"
      }
    ],
    "sentences": [
      {
        "jp": "温泉にゆっくりつかると、体の芯まで温まる感じがします。",
        "furigana": "おんせん に ゆっくり つかる と、からだ の しん まで あたたまる かんじ が します。",
        "mm": "ရေပူစမ်းထဲတွင် အေးအေးဆေးဆေး စိမ်လိုက်ပါက ခန္ဓာကိုယ်အတွင်းပိုင်းအထိ နွေးထွေးသွားသလို ခံစားရသည်။"
      },
      {
        "jp": "買ってきたお弁当を電子レンジで二分温めることにしました。",
        "furigana": "かって きた おべんとう を でんし れんじ で にふん あたためる こと に しました。",
        "mm": "ဝယ်လာသောထမင်းဘူးကို မိုက်ခရိုဝေ့ဖ်မီးဖိုဖြင့် နှစ်မိနစ် နွှေးလိုက်သည်။"
      }
    ]
  },
  {
    "id": 140,
    "kanji": "授",
    "strokes": 11,
    "onyomi": "ジュ",
    "kunyomi": "—",
    "english": "lesson, class, professor, teach",
    "romaji": "ju jugyou kyouju",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "授業",
        "cleanWord": "授業",
        "reading": "じゅぎょう",
        "cleanReading": "じゅぎょう",
        "romaji": "jugyou",
        "meaning": "ကျောင်းစာသင်ခြင်း၊ အတန်းသင်တန်း"
      },
      {
        "word": "教授",
        "cleanWord": "教授",
        "reading": "きょうじゅ",
        "cleanReading": "きょうじゅ",
        "romaji": "kyouju",
        "meaning": "ပါမောက္ခ"
      }
    ],
    "sentences": [
      {
        "jp": "今日の日本語の授業では敬語の使い方を学びました。",
        "furigana": "きょう の にほんご の じゅぎょう では けいご の つかいかた を まなびました。",
        "mm": "ယနေ့ ဂျပန်ဘာသာစာသင်ချိန်တွင် ယဉ်ကျေးမှုအသုံးအနှုန်း (Keigo) သုံးပုံကို သင်ယူခဲ့သည်။"
      },
      {
        "jp": "大学の教授に卒業論文のテーマについて相談しました。",
        "furigana": "だいがく の きょうじゅ に そつぎょう ろんぶん の てーま について そうだん しました。",
        "mm": "တက္ကသိုလ်ပါမောက္ခထံ ဘွဲ့ယူစာတမ်းခေါင်းစဉ်အကြောင်း တိုင်ပင်ဆွေးနွေးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 141,
    "kanji": "級",
    "strokes": 9,
    "onyomi": "キュウ",
    "kunyomi": "—",
    "english": "level, grade, class, advanced, beginner",
    "romaji": "kyuu joukyuu shokyuu sankyuu koukyuu",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "上級",
        "cleanWord": "上級",
        "reading": "じょうきゅう",
        "cleanReading": "じょうきゅう",
        "romaji": "joukyuu",
        "meaning": "အဆင့်မြင့်၊ Advanced"
      },
      {
        "word": "初級",
        "cleanWord": "初級",
        "reading": "しょきゅう",
        "cleanReading": "しょきゅう",
        "romaji": "shokyuu",
        "meaning": "အခြေခံအဆင့်၊ Basic"
      },
      {
        "word": "3級",
        "cleanWord": "3級",
        "reading": "さんきゅう",
        "cleanReading": "さんきゅう",
        "romaji": "sankyuu",
        "meaning": "အဆင့်၃ (level 3)"
      },
      {
        "word": "高級(な)",
        "cleanWord": "高級",
        "reading": "こうきゅう(な)",
        "cleanReading": "こうきゅう",
        "romaji": "koukyuu",
        "meaning": "အထက်တန်းကျသော၊ အဆင့်မြင့်သော"
      }
    ],
    "sentences": [
      {
        "jp": "来年は上級クラスに進めるように毎日漢字を勉強しています。",
        "furigana": "らいねん は じょうきゅう くらす に すすめる よう に まいにち かんじ を べんきょう して います。",
        "mm": "လာမည့်နှစ်တွင် အဆင့်မြင့်တန်းသို့ တက်လှမ်းနိုင်ရန် နေ့စဉ်ခန်းဂျီးလေ့လာနေသည်။"
      },
      {
        "jp": "初級の文法が身についたら、少しずつニュースも読んでみましょう。",
        "furigana": "しょきゅう の ぶんぽう が み に ついたら、すこしずつ にゅーす も よんで みましょう。",
        "mm": "အခြေခံသဒ္ဒါကျွမ်းကျင်သွားပါက သတင်းများကိုလည်း တဖြည်းဖြည်း စတင်ဖတ်ကြည့်ကြပါစို့။"
      }
    ]
  },
  {
    "id": 142,
    "kanji": "単",
    "strokes": 9,
    "onyomi": "タン",
    "kunyomi": "—",
    "english": "word, vocabulary, academic credit, unit",
    "romaji": "tan tango tani",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "単語",
        "cleanWord": "単語",
        "reading": "たんご",
        "cleanReading": "たんご",
        "romaji": "tango",
        "meaning": "စကားလုံး၊ ဝေါဟာရ"
      },
      {
        "word": "単位",
        "cleanWord": "単位",
        "reading": "たんい",
        "cleanReading": "たんい",
        "romaji": "tani",
        "meaning": "ယူနစ်"
      }
    ],
    "sentences": [
      {
        "jp": "通学の電車の中で、毎日二十個ずつ新しい単語を覚えています。",
        "furigana": "つうがく の でんしゃ の なか で、まいにち にじゅっこ ずつ あたらしい たんご を おぼえて います。",
        "mm": "ကျောင်းသွားရထားပေါ်တွင် နေ့စဉ် ဝေါဟာရအသစ် ၂၀ စီ အလွတ်ကျက်မှတ်နေသည်။"
      },
      {
        "jp": "大学を卒業するために必要な単位をすべて取り終えました。",
        "furigana": "だいがく を そつぎょう する ため に ひつよう な たんい を すべて とりおえました。",
        "mm": "တက္ကသိုလ်မှ ဘွဲ့ရရန် လိုအပ်သော ခရက်ဒစ်ယူနစ်အားလုံးကို ရယူပြီးစီးသွားပြီ။"
      }
    ]
  },
  {
    "id": 143,
    "kanji": "法",
    "strokes": 8,
    "onyomi": "ホウ ・ -ポウ",
    "kunyomi": "—",
    "english": "law, grammar, method, way",
    "romaji": "hou pou bunpou houhou hougakubu",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "文法",
        "cleanWord": "文法",
        "reading": "ぶんぽう",
        "cleanReading": "ぶんぽう",
        "romaji": "bunpou",
        "meaning": "သဒ္ဒါ"
      },
      {
        "word": "方法",
        "cleanWord": "方法",
        "reading": "ほうほう",
        "cleanReading": "ほうほう",
        "romaji": "houhou",
        "meaning": "နည်းလမ်း"
      },
      {
        "word": "法学部",
        "cleanWord": "法学部",
        "reading": "ほうがくぶ",
        "cleanReading": "ほうがくぶ",
        "romaji": "hougakubu",
        "meaning": "ဥပဒေဘာသာရပ်ဌာန"
      }
    ],
    "sentences": [
      {
        "jp": "N3の文法は例文と一緒に声に出して練習すると覚えやすいです。",
        "furigana": "えぬさん の ぶんぽう は れいぶん と いっしょ に こえ に だして れんしゅう する と おぼえやすい です。",
        "mm": "N3 သဒ္ဒါကို ဥပမာဝါကျများနှင့်အတူ အသံထွက်လေ့ကျင့်ပါက မှတ်မိလွယ်ကူသည်။"
      },
      {
        "jp": "もっと効率よく漢字を覚える方法がないか調べています。",
        "furigana": "もっと こうりつ よく かんじ を おぼえる ほうほう が ない か しらべて います。",
        "mm": "ခန်းဂျီးကို ပိုမိုထိရောက်စွာ မှတ်မိနိုင်မည့် နည်းလမ်းရှိမရှိ ရှာဖွေနေပါသည်။"
      }
    ]
  },
  {
    "id": 144,
    "kanji": "難",
    "strokes": 18,
    "onyomi": "ナン",
    "kunyomi": "むずか-しい",
    "english": "difficult, hard, hardship",
    "romaji": "nan muzukashii konnan",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "難しい",
        "cleanWord": "難しい",
        "reading": "むずかしい",
        "cleanReading": "むずかしい",
        "romaji": "muzukashii",
        "meaning": "ခက်ခဲသော"
      },
      {
        "word": "困難(な)",
        "cleanWord": "困難",
        "reading": "こんなん(な)",
        "cleanReading": "こんなん",
        "romaji": "konnan",
        "meaning": "အခက်အခဲရှိသော"
      }
    ],
    "sentences": [
      {
        "jp": "専門用語が多い記事は、辞書なしで読むのが難しいです。",
        "furigana": "せんもん ようご が おおい きじ は、じしょ なし で よむ の が むずかしい です。",
        "mm": "ဘာသာရပ်ဆိုင်ရာ ဝေါဟာရများသော ဆောင်းပါးကို အဘိဓာန်မပါဘဲ ဖတ်ရန် ခက်ခဲသည်။"
      },
      {
        "jp": "困難な課題でも仲間と力を合わせれば乗り越えられます。",
        "furigana": "こんなん な かだい でも なかま と ちから を あわせれば のりこえられます。",
        "mm": "ခက်ခဲသောပြဿနာဖြစ်စေကာမူ အဖွဲ့သားများနှင့် အားစိုက်ပူးပေါင်းပါက ကျော်လွှားနိုင်သည်။"
      }
    ]
  },
  {
    "id": 145,
    "kanji": "簡",
    "strokes": 18,
    "onyomi": "カン",
    "kunyomi": "—",
    "english": "simple, easy, brief",
    "romaji": "kan kantan",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "簡単(な)",
        "cleanWord": "簡単",
        "reading": "かんたん(な)",
        "cleanReading": "かんたん",
        "romaji": "kantan",
        "meaning": "လွယ်ကူသော"
      }
    ],
    "sentences": [
      {
        "jp": "電子レンジだけで作れる簡単な朝ごはんのレシピを覚えました。",
        "furigana": "でんし れんじ だけ で つくれる かんたん な あさごはん の れしぴ を おぼえました。",
        "mm": "မိုက်ခရိုဝေ့ဖ်မီးဖိုတစ်ခုတည်းဖြင့် လွယ်ကူစွာလုပ်နိုင်သော မနက်စာချက်နည်းကို မှတ်ထားလိုက်သည်။"
      },
      {
        "jp": "このアプリは操作が簡単なので、初めての人でもすぐ使えます。",
        "furigana": "この あぷり は そうさ が かんたん なので、はじめて の ひと でも すぐ つかえます。",
        "mm": "ဤအက်ပ်သည် အသုံးပြုပုံရိုးရှင်းလွယ်ကူသောကြောင့် ပထမဆုံးသုံးသူပင် ချက်ချင်းသုံးနိုင်သည်။"
      }
    ]
  },
  {
    "id": 146,
    "kanji": "専",
    "strokes": 9,
    "onyomi": "セン",
    "kunyomi": "—",
    "english": "specialty, major, specialist, expert",
    "romaji": "sen senmon senmonka",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "専門",
        "cleanWord": "専門",
        "reading": "せんもん",
        "cleanReading": "せんもん",
        "romaji": "senmon",
        "meaning": "အဓိကဘာသာရပ်"
      },
      {
        "word": "専門家",
        "cleanWord": "専門家",
        "reading": "せんもんか",
        "cleanReading": "せんもんか",
        "romaji": "senmonka",
        "meaning": "အတတ်ပညာရှင်"
      }
    ],
    "sentences": [
      {
        "jp": "私は大学で経済学を専門に勉強しています。",
        "furigana": "わたし は だいがく で けいざいがく を せんもん に べんきょう して います。",
        "mm": "ကျွန်တော်သည် တက္ကသိုလ်တွင် စီးပွားရေးပညာကို အဓိကဘာသာရပ်အဖြစ် လေ့လာနေပါသည်။"
      },
      {
        "jp": "環境問題について専門家の講演を聞きに行きました。",
        "furigana": "かんきょう もんだい について せんもんか の こうえん を きき に いきました。",
        "mm": "သဘာဝပတ်ဝန်းကျင်ပြဿနာနှင့်ပတ်သက်၍ ပညာရှင်၏ ဟောပြောပွဲကို သွားရောက်နားထောင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 147,
    "kanji": "宿",
    "strokes": 11,
    "onyomi": "シュク",
    "kunyomi": "—",
    "english": "homework, lodging, inn",
    "romaji": "shuku shukudai shukuhaku",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "宿題",
        "cleanWord": "宿題",
        "reading": "しゅくだい",
        "cleanReading": "しゅくだい",
        "romaji": "shukudai",
        "meaning": "အိမ်စာ"
      },
      {
        "word": "宿泊(する)",
        "cleanWord": "宿泊",
        "reading": "しゅくはく(する)",
        "cleanReading": "しゅくはく",
        "romaji": "shukuhaku",
        "meaning": "တည်းခိုသည်"
      }
    ],
    "sentences": [
      {
        "jp": "今日の宿題は作文を一ページ書いてくることです。",
        "furigana": "きょう の しゅくだい は さくぶん を いちぺーじ かいて くる こと です。",
        "mm": "ယနေ့အိမ်စာမှာ စာစီစာကုံး တစ်မျက်နှာ ရေးသားလာရန် ဖြစ်သည်။"
      },
      {
        "jp": "出張で大阪のビジネスホテルに二泊宿泊しました。",
        "furigana": "しゅっちょう で おおさか の びじねす ほてる に にはく しゅくはく しました。",
        "mm": "အလုပ်ခရီးစဉ်ဖြင့် အိုဆာကာရှိ ဘစ်ဇနက်ဟိုတယ်တွင် နှစ်ညတည်းခိုခဲ့သည်။"
      }
    ]
  },
  {
    "id": 148,
    "kanji": "受",
    "strokes": 8,
    "onyomi": "ジュ",
    "kunyomi": "う-ける ・ う-かる",
    "english": "receive, take an exam, reception, win a prize",
    "romaji": "ju ukeru ukaru shikenniukeru uketoru uketsuke juken jushin jushou",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "受ける",
        "cleanWord": "受ける",
        "reading": "うける",
        "cleanReading": "うける",
        "romaji": "ukeru",
        "meaning": "လက်ခံယူသည်"
      },
      {
        "word": "試験に受ける",
        "cleanWord": "試験に受ける",
        "reading": "しけんにうける",
        "cleanReading": "しけんにうける",
        "romaji": "shikenniukeru",
        "meaning": "စာမေးပွဲဖြေသည်"
      },
      {
        "word": "受け取る",
        "cleanWord": "受け取る",
        "reading": "うけとる",
        "cleanReading": "うけとる",
        "romaji": "uketoru",
        "meaning": "လက်ခံရရှိသည်၊ နားလည်သဘောပေါက်သည်"
      },
      {
        "word": "受付",
        "cleanWord": "受付",
        "reading": "うけつけ",
        "cleanReading": "うけつけ",
        "romaji": "uketsuke",
        "meaning": "ဧည့်ကြိုကောင်တာ၊ လက်ခံခြင်း"
      },
      {
        "word": "受験",
        "cleanWord": "受験",
        "reading": "じゅけん",
        "cleanReading": "じゅけん",
        "romaji": "juken",
        "meaning": "စာမေးပွဲဖြေခြင်း"
      },
      {
        "word": "受信",
        "cleanWord": "受信",
        "reading": "じゅしん",
        "cleanReading": "じゅしん",
        "romaji": "jushin",
        "meaning": "email, fax ဝင်ခြင်း၊ လက်ခံရှိခြင်း"
      },
      {
        "word": "受賞(する)",
        "cleanWord": "受賞",
        "reading": "じゅしょう(する)",
        "cleanReading": "じゅしょう",
        "romaji": "jushou",
        "meaning": "ဆုရရှိသည်"
      }
    ],
    "sentences": [
      {
        "jp": "来月、JLPTのN3試験を受ける予定なので毎日練習しています。",
        "furigana": "らいげつ、じぇーえるぴーてぃー の えぬさん しけん を うける よてい なので まいにち れんしゅう して います。",
        "mm": "လာမည့်လ JLPT N3 စာမေးပွဲဖြေဆိုရန် စီစဉ်ထားသောကြောင့် နေ့စဉ်လေ့ကျင့်နေသည်။"
      },
      {
        "jp": "大学の入学試験に受けるための準備を着実に進めています。",
        "furigana": "だいがく の にゅうがく しけん に うける ため の じゅんび を ちゃくじつ に すすめています。",
        "mm": "တက္ကသိုလ်ဝင်ခွင့်စာမေးပွဲ ဖြေဆိုရန်အတွက် ပြင်ဆင်မှုများကို တဖြည်းဖြည်းချင်း လုပ်ဆောင်နေသည်။"
      }
    ]
  },
  {
    "id": 149,
    "kanji": "般",
    "strokes": 10,
    "onyomi": "ハン ・ パン",
    "kunyomi": "—",
    "english": "general, ordinary, common",
    "romaji": "han pan ippan ippanteki",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "一般",
        "cleanWord": "一般",
        "reading": "いっぱん",
        "cleanReading": "いっぱん",
        "romaji": "ippan",
        "meaning": "သာမန်"
      },
      {
        "word": "一般的(な)",
        "cleanWord": "一般的",
        "reading": "いっぱんてき(な)",
        "cleanReading": "いっぱんてき",
        "romaji": "ippanteki",
        "meaning": "သာမန်ဖြစ်သော၊ ယေဘုယျအားဖြင့်"
      }
    ],
    "sentences": [
      {
        "jp": "この美術館は今週末だけ一般の人も無料で入場できます。",
        "furigana": "この びじゅつかん は こんしゅうまつ だけ いっぱん の ひと も むりょう で にゅうじょう できます。",
        "mm": "ဤအနုပညာပြတိုက်သို့ ယခုအပတ်စနေတနင်္ဂနွေတွင် သာမန်အများပြည်သူများလည်း အခမဲ့ဝင်ရောက်နိုင်သည်။"
      },
      {
        "jp": "日本では家に入るとき靴を脱ぐのが一般的な習慣です。",
        "furigana": "にほん では いえ に はいる とき くつ を ぬぐ の が いっぱんてき な しゅうかん です。",
        "mm": "ဂျပန်နိုင်ငံတွင် အိမ်ထဲဝင်သည့်အခါ ဖိနပ်ချွတ်ခြင်းသည် ယေဘုယျဓလေ့ထုံးစံ ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 150,
    "kanji": "資",
    "strokes": 13,
    "onyomi": "シ",
    "kunyomi": "—",
    "english": "materials, document, qualification, resource",
    "romaji": "shi shiryou shikaku shigen",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "資料",
        "cleanWord": "資料",
        "reading": "しりょう",
        "cleanReading": "しりょう",
        "romaji": "shiryou",
        "meaning": "စာရွက်စာတမ်း"
      },
      {
        "word": "資格",
        "cleanWord": "資格",
        "reading": "しかく",
        "cleanReading": "しかく",
        "romaji": "shikaku",
        "meaning": "အရည်အချင်း"
      },
      {
        "word": "資源",
        "cleanWord": "資源",
        "reading": "しげん",
        "cleanReading": "しげん",
        "romaji": "shigen",
        "meaning": "သယံဇာတပစ္စည်း"
      }
    ],
    "sentences": [
      {
        "jp": "会議で使う資料を二十部コピーして机に並べました。",
        "furigana": "かいぎ で つかう しりょう を にじゅうぶ こぴー して つくえ に ならべました。",
        "mm": "အစည်းအဝေးတွင် အသုံးပြုမည့် စာရွက်စာတမ်း အစောင် ၂၀ မိတ္တူကူး၍ စားပွဲပေါ်စီထားလိုက်သည်။"
      },
      {
        "jp": "就職活動に有利になるように、簿記の資格を取りました。",
        "furigana": "しゅうしょく かつどう に ゆうり に なる よう に、ぼき の しかく を とりました。",
        "mm": "အလုပ်ရှာဖွေရာတွင် အားသာချက်ဖြစ်စေရန် စာရင်းကိုင်အောင်လက်မှတ် ရယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 151,
    "kanji": "集",
    "strokes": 12,
    "onyomi": "シュウ",
    "kunyomi": "あつ-まる ・ あつ-める",
    "english": "gather, collect, concentrate, photo album",
    "romaji": "shuu atsumaru atsumeru shuugou shuuchuu shuukin shashinshuu shuudan",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "(~が)集まる",
        "cleanWord": "集まる",
        "reading": "(~が)あつまる",
        "cleanReading": "あつまる",
        "romaji": "atsumaru",
        "meaning": "စုသည်၊ စုဝေးရောက်လာသည်၊ စုရုံးသည်"
      },
      {
        "word": "(~を)集める",
        "cleanWord": "集める",
        "reading": "(~を)あつめる",
        "cleanReading": "あつめる",
        "romaji": "atsumeru",
        "meaning": "စုဆောင်းသည်"
      },
      {
        "word": "集合(する)",
        "cleanWord": "集合",
        "reading": "しゅうごう(する)",
        "cleanReading": "しゅうごう",
        "romaji": "shuugou",
        "meaning": "စုဝေးသည်"
      },
      {
        "word": "集中(する)",
        "cleanWord": "集中",
        "reading": "しゅうちゅう(する)",
        "cleanReading": "しゅうちゅう",
        "romaji": "shuuchuu",
        "meaning": "အာရုံစိုက်သည်"
      },
      {
        "word": "集金(する)",
        "cleanWord": "集金",
        "reading": "しゅうきん(する)",
        "cleanReading": "しゅうきん",
        "romaji": "shuukin",
        "meaning": "ငွေကောက်ခံသည်"
      },
      {
        "word": "写真集",
        "cleanWord": "写真集",
        "reading": "しゃしんしゅう",
        "cleanReading": "しゃしんしゅう",
        "romaji": "shashinshuu",
        "meaning": "စုစည်းထားသောဓါတ်ပုံများ၊ ဓါတ်ပုံအယ်လ်ဘမ်"
      },
      {
        "word": "集団",
        "cleanWord": "集団",
        "reading": "しゅうだん",
        "cleanReading": "しゅうだん",
        "romaji": "shuudan",
        "meaning": "လူအုပ်စု"
      }
    ],
    "sentences": [
      {
        "jp": "休みの日に地元の友達が駅前に集まることになっています。",
        "furigana": "やすみ の ひ に じもと の ともだち が えきまえ に あつまる こと に なって います。",
        "mm": "ပိတ်ရက်တွင် မွေးရပ်မြေမှ သူငယ်ချင်းများ ဘူတာရှေ့၌ စုဝေးတွေ့ဆုံရန် စီစဉ်ထားသည်။"
      },
      {
        "jp": "趣味でいろいろな国の切手を集めるのを楽しんでいます。",
        "furigana": "しゅみ で いろいろな くに の きって を あつめる の を たのしんで います。",
        "mm": "ဝါသနာအရ နိုင်ငံအသီးသီးမှ တံဆိပ်ခေါင်းများ စုဆောင်းရခြင်းကို ပျော်မွေ့နေသည်။"
      }
    ]
  },
  {
    "id": 152,
    "kanji": "辞",
    "strokes": 13,
    "onyomi": "ジ",
    "kunyomi": "や-める",
    "english": "dictionary, quit, resign",
    "romaji": "ji yameru jisho jiten",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "辞書",
        "cleanWord": "辞書",
        "reading": "じしょ",
        "cleanReading": "じしょ",
        "romaji": "jisho",
        "meaning": "အဘိဓာန်"
      },
      {
        "word": "辞典",
        "cleanWord": "辞典",
        "reading": "じてん",
        "cleanReading": "じてん",
        "romaji": "jiten",
        "meaning": "အဘိဓာန်"
      },
      {
        "word": "辞める",
        "cleanWord": "辞める",
        "reading": "やめる",
        "cleanReading": "やめる",
        "romaji": "yameru",
        "meaning": "အလုပ်မှထွက်သည်၊ ရပ်စဲသည်၊ ရပ်ဆိုင်းသည်၊ ဖြတ်သည် (ဆေးလိပ်၊ အရက်)"
      }
    ],
    "sentences": [
      {
        "jp": "分からない言葉が出てきたら、まず自分で辞書を引きます。",
        "furigana": "わからない ことば が でて きたら、まず じぶん で じしょ を ひきます。",
        "mm": "မသိသောစကားလုံး ပေါ်လာပါက ကိုယ်တိုင်အဘိဓာန် အရင်လှန်ရှာလေ့ရှိသည်။"
      },
      {
        "jp": "漢字の成り立ちを調べるために漢和辞典を買いました。",
        "furigana": "かんじ の なりたち を しらべる ため に かんわ じてん を かいました。",
        "mm": "ခန်းဂျီး၏ ဖြစ်ပေါ်လာပုံကို လေ့လာရန် ခန်းဂျီးအဘိဓာန်တစ်အုပ် ဝယ်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 153,
    "kanji": "情",
    "strokes": 11,
    "onyomi": "ジョウ",
    "kunyomi": "—",
    "english": "information, circumstances, emotion, complaint",
    "romaji": "jou jouhou jijou kanjou kujou",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "情報",
        "cleanWord": "情報",
        "reading": "じょうほう",
        "cleanReading": "じょうほう",
        "romaji": "jouhou",
        "meaning": "သတင်းအချက်အလက်"
      },
      {
        "word": "事情",
        "cleanWord": "事情",
        "reading": "じじょう",
        "cleanReading": "じじょう",
        "romaji": "jijou",
        "meaning": "အကျိုးအကြောင်း"
      },
      {
        "word": "感情",
        "cleanWord": "感情",
        "reading": "かんじょう",
        "cleanReading": "かんじょう",
        "romaji": "kanjou",
        "meaning": "အာရုံခံစားမှု"
      },
      {
        "word": "苦情",
        "cleanWord": "苦情",
        "reading": "くじょう",
        "cleanReading": "くじょう",
        "romaji": "kujou",
        "meaning": "တိုင်တန်းခြင်း၊ ညည်းညူခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "出発前に天気や交通の最新情報をスマホで確認しました。",
        "furigana": "しゅっぱつ まえ に てんき や こうつう の さいしん じょうほう を すまほ で かくにん しました。",
        "mm": "ခရီးမထွက်မီ မိုးလေဝသနှင့် ယာဉ်အသွားအလာ နောက်ဆုံးရသတင်းအချက်အလက်ကို ဖုန်းဖြင့်စစ်ဆေးခဲ့သည်။"
      },
      {
        "jp": "家庭の事情で、来月から少し働く時間を減らすことにしました。",
        "furigana": "かてい の じじょう で、らいげつ から すこし はたらく じかん を へらす こと に しました。",
        "mm": "မိသားစုအကြောင်းကိစ္စကြောင့် လာမည့်လမှစ၍ အလုပ်ချိန်အနည်းငယ် လျှော့ရန် ဆုံးဖြတ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 154,
    "kanji": "整",
    "strokes": 16,
    "onyomi": "セイ",
    "kunyomi": "—",
    "english": "organize, arrange, adjust",
    "romaji": "sei seiri chousei",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "整理",
        "cleanWord": "整理",
        "reading": "せいり",
        "cleanReading": "せいり",
        "romaji": "seiri",
        "meaning": "သပ်ရပ်အောင်ပြုလုပ်ခြင်း"
      },
      {
        "word": "調整(する)",
        "cleanWord": "調整",
        "reading": "ちょうせい(する)",
        "cleanReading": "ちょうせい",
        "romaji": "chousei",
        "meaning": "ညှိသည် (ရက်ညှိခြင်း)"
      }
    ],
    "sentences": [
      {
        "jp": "週末に本棚と机の引き出しをきれいに整理しました。",
        "furigana": "しゅうまつ に ほんだな と つくえ の ひきだし を きれい に せいり しました。",
        "mm": "စနေတနင်္ဂနွေတွင် စာအုပ်စင်နှင့် စားပွဲအံဆွဲများကို သပ်ရပ်စွာ ရှင်းလင်းစီစစ်ခဲ့သည်။"
      },
      {
        "jp": "メンバー全員が参加できるように、会議の日程を調整しています。",
        "furigana": "めんばー ぜんいん が さんか できる よう に、かいぎ の にってい を ちょうせい して います。",
        "mm": "အဖွဲ့ဝင်အားလုံး တက်ရောက်နိုင်စေရန် အစည်းအဝေးရက်စွဲကို ညှိနှိုင်းနေပါသည်။"
      }
    ]
  },
  {
    "id": 155,
    "kanji": "調",
    "strokes": 15,
    "onyomi": "チョウ",
    "kunyomi": "しら-べる",
    "english": "investigate, check, condition, seasoning, adjust",
    "romaji": "chou shiraberu chousa choushi choumiryou chousetsu",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "調べる",
        "cleanWord": "調べる",
        "reading": "しらべる",
        "cleanReading": "しらべる",
        "romaji": "shiraberu",
        "meaning": "စုံစမ်းစစ်ဆေးသည်၊"
      },
      {
        "word": "調査(する)",
        "cleanWord": "調査",
        "reading": "ちょうさ(する)",
        "cleanReading": "ちょうさ",
        "romaji": "chousa",
        "meaning": "စုံစမ်းစစ်ဆေးမှု"
      },
      {
        "word": "調子",
        "cleanWord": "調子",
        "reading": "ちょうし",
        "cleanReading": "ちょうし",
        "romaji": "choushi",
        "meaning": "အခြေအနေ"
      },
      {
        "word": "調味料",
        "cleanWord": "調味料",
        "reading": "ちょうみりょう",
        "cleanReading": "ちょうみりょう",
        "romaji": "choumiryou",
        "meaning": "ဟင်းခတ်အမွှေးအကြိုင်"
      },
      {
        "word": "調節(する)",
        "cleanWord": "調節",
        "reading": "ちょうせつ(する)",
        "cleanReading": "ちょうせつ",
        "romaji": "chousetsu",
        "meaning": "ညှိသည် (အခန်းအပူချိန်)"
      }
    ],
    "sentences": [
      {
        "jp": "電車の乗り換え方法をアプリで調べるのが毎日の習慣です。",
        "furigana": "でんしゃ の のりかえ ほうほう を あぷり で しらべる の が まいにち の しゅうかん です。",
        "mm": "ရထားပြောင်းစီးရမည့်နည်းလမ်းကို အက်ပ်ဖြင့် စစ်ဆေးရှာဖွေခြင်းသည် နေ့စဉ်အလေ့အကျင့်ဖြစ်သည်။"
      },
      {
        "jp": "市役所が住民の満足度について詳しい調査を実施しました。",
        "furigana": "しやくしょ が じゅうみん の まんぞくど について くわしい ちょうさ を じっし しました。",
        "mm": "မြို့နယ်ရုံးက ဒေသခံပြည်သူများ၏ ကျေနပ်မှုအတိုင်းအတာကို အသေးစိတ်စစ်တမ်းကောက်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 156,
    "kanji": "進",
    "strokes": 11,
    "onyomi": "シン",
    "kunyomi": "すす-む ・ すす-める",
    "english": "advance, proceed, go on to higher school",
    "romaji": "shin susumu susumeru shingaku zenshin",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "(~が)進む",
        "cleanWord": "進む",
        "reading": "(~が)すすむ",
        "cleanReading": "すすむ",
        "romaji": "susumu",
        "meaning": "ရှေ့တိုးသည်"
      },
      {
        "word": "(~を)進める",
        "cleanWord": "進める",
        "reading": "(~を)すすめる",
        "cleanReading": "すすめる",
        "romaji": "susumeru",
        "meaning": "ရှေ့တိုးစေသည်"
      },
      {
        "word": "進学(する)",
        "cleanWord": "進学",
        "reading": "しんがく(する)",
        "cleanReading": "しんがく",
        "romaji": "shingaku",
        "meaning": "ကျောင်းဆက်တက်သည်"
      },
      {
        "word": "前進(する)",
        "cleanWord": "前進",
        "reading": "ぜんしん(する)",
        "cleanReading": "ぜんしん",
        "romaji": "zenshin",
        "meaning": "ရှေ့သို့ချီတက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "渋滞がひどくて、車がなかなか前に進むことができません。",
        "furigana": "じゅうたい が ひどくて、くるま が なかなか まえ に すすむ こと が できません。",
        "mm": "ကားလမ်းပိတ်ဆို့မှု ဆိုးရွားလွန်းသဖြင့် ကားများ ရှေ့သို့တော်တော်နှင့် မတိုးနိုင်ပါ။"
      },
      {
        "jp": "計画どおりに準備を進めるために、毎日やることを書き出します。",
        "furigana": "けいかく どおり に じゅんび を すすめる ため に、まいにち やる こと を かきだします。",
        "mm": "အစီအစဉ်အတိုင်း ပြင်ဆင်မှုရှေ့ဆက်နိုင်ရန် နေ့စဉ်လုပ်ရမည့်အရာများကို ချရေးထားသည်။"
      }
    ]
  },
  {
    "id": 157,
    "kanji": "歩",
    "strokes": 8,
    "onyomi": "ホ ・ ポ",
    "kunyomi": "ある-く",
    "english": "walk, progress, step",
    "romaji": "ho po aruku shinpo",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "歩く",
        "cleanWord": "歩く",
        "reading": "あるく",
        "cleanReading": "あるく",
        "romaji": "aruku",
        "meaning": "လမ်းလျှောက်သည်"
      },
      {
        "word": "進歩(する)",
        "cleanWord": "進歩",
        "reading": "しんぽ(する)",
        "cleanReading": "しんぽ",
        "romaji": "shinpo",
        "meaning": "တိုးတက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "天気のいい日は一駅手前で降りて家まで歩くようにしています。",
        "furigana": "てんき の いい ひ は ひとえき てまえ で おりて いえ まで あるく よう に して います。",
        "mm": "ရာသီဥတုသာယာသောနေ့တွင် တစ်ဘူတာအလို၌ဆင်း၍ အိမ်အထိ လမ်းလျှောက်ပြန်လေ့ရှိသည်။"
      },
      {
        "jp": "医療技術の進歩のおかげで、多くの病気が治るようになりました。",
        "furigana": "いりょう ぎじゅつ の しんぽ の おかげ で、おおく の びょうき が なおる よう に なりました。",
        "mm": "ဆေးပညာနည်းပညာတိုးတက်မှုကျေးဇူးကြောင့် ရောဂါများစွာကို ကုသပျောက်ကင်းနိုင်လာပြီ။"
      }
    ]
  },
  {
    "id": 158,
    "kanji": "歴",
    "strokes": 14,
    "onyomi": "レキ",
    "kunyomi": "—",
    "english": "history, educational background",
    "romaji": "reki rekishi gakureki",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "歴史",
        "cleanWord": "歴史",
        "reading": "れきし",
        "cleanReading": "れきし",
        "romaji": "rekishi",
        "meaning": "သမိုင်း"
      },
      {
        "word": "学歴",
        "cleanWord": "学歴",
        "reading": "がくれき",
        "cleanReading": "がくれき",
        "romaji": "gakureki",
        "meaning": "ပညာရေးသမိုင်း၊ ပညာရေးအတွေ့အကြုံ"
      }
    ],
    "sentences": [
      {
        "jp": "京都を旅すると、日本の古い歴史を身近に感じられます。",
        "furigana": "きょうと を たび する と、にほん の ふるい れきし を みぢか に かんじられます。",
        "mm": "ကျိုတိုမြို့သို့ ခရီးသွားပါက ဂျပန်နိုင်ငံ၏ ရှေးဟောင်းသမိုင်းကို နီးနီးကပ်ကပ် ခံစားရသည်။"
      },
      {
        "jp": "履歴書には学歴と職歴を古い順番に記入します。",
        "furigana": "りれきしょ には がくれき と しょくれき を ふるい じゅんばん に きにゅう します。",
        "mm": "ကိုယ်ရေးရာဇဝင်တွင် ပညာအရည်အချင်းမှတ်တမ်းနှင့် အလုပ်အတွေ့အကြုံကို အဟောင်းမှအသစ်အစဉ်အတိုင်း ရေးဖြည့်ရသည်။"
      }
    ]
  },
  {
    "id": 159,
    "kanji": "種",
    "strokes": 14,
    "onyomi": "シュ",
    "kunyomi": "たね",
    "english": "seed, kind, type, variety",
    "romaji": "shu tane shurui",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "種",
        "cleanWord": "種",
        "reading": "たね",
        "cleanReading": "たね",
        "romaji": "tane",
        "meaning": "မျိုးစေ့"
      },
      {
        "word": "種類",
        "cleanWord": "種類",
        "reading": "しゅるい",
        "cleanReading": "しゅるい",
        "romaji": "shurui",
        "meaning": "အမျိုးအစား"
      }
    ],
    "sentences": [
      {
        "jp": "春に植えたひまわりの種からかわいい芽が出ました。",
        "furigana": "はる に うえた ひまわり の たね から かわいい め が でました。",
        "mm": "နွေဦးတွင် စိုက်ပျိုးခဲ့သော နေကြာမျိုးစေ့မှ ချစ်စရာကောင်းသော အညှောင့်လေးထွက်လာခဲ့သည်။"
      },
      {
        "jp": "このパン屋には五十種類以上の焼き立てパンが並んでいます。",
        "furigana": "この ぱんや には ごじゅっしゅるい いじょう の やきたて ぱん が ならんで います。",
        "mm": "ဤပေါင်မုန့်ဆိုင်တွင် လတ်လတ်ဆတ်ဆတ် ဖုတ်ထားသော ပေါင်မုန့်အမျိုးပေါင်း ၅၀ ကျော် တင်ရောင်းထားသည်။"
      }
    ]
  },
  {
    "id": 160,
    "kanji": "類",
    "strokes": 18,
    "onyomi": "ルイ",
    "kunyomi": "—",
    "english": "type, category, documents, clothing",
    "romaji": "rui shorui irui",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "書類",
        "cleanWord": "書類",
        "reading": "しょるい",
        "cleanReading": "しょるい",
        "romaji": "shorui",
        "meaning": "စာရွက်စာတမ်း"
      },
      {
        "word": "衣類",
        "cleanWord": "衣類",
        "reading": "いるい",
        "cleanReading": "いるい",
        "romaji": "irui",
        "meaning": "အဝတ်အစား"
      }
    ],
    "sentences": [
      {
        "jp": "大切な書類を忘れないように、前の晩にかばんへ入れました。",
        "furigana": "たいせつ な しょるい を わすれない よう に、まえ の ばん に かばん へ いれました。",
        "mm": "အရေးကြီးသော စာရွက်စာတမ်းများ မမေ့ကျန်စေရန် အရင်ညကတည်းက အိတ်ထဲထည့်ထားလိုက်သည်။"
      },
      {
        "jp": "季節の変わり目なので、冬用の衣類をクローゼットから出しました。",
        "furigana": "きせつ の かわりめ なので、ふゆよう の いるい を くろーぜっと から だしました。",
        "mm": "ရာသီအကူးအပြောင်းဖြစ်သောကြောင့် ဆောင်းရာသီသုံး အဝတ်အစားများကို ဗီရိုထဲမှ ထုတ်ယူလိုက်သည်။"
      }
    ]
  },
  {
    "id": 161,
    "kanji": "変",
    "strokes": 9,
    "onyomi": "ヘン",
    "kunyomi": "か-わる ・ か-える",
    "english": "change, strange, unusual, tough",
    "romaji": "hen kawaru kaeru henka taihen",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "(~が)変わる",
        "cleanWord": "変わる",
        "reading": "(~が)かわる",
        "cleanReading": "かわる",
        "romaji": "kawaru",
        "meaning": "ပြောင်းလဲသည်"
      },
      {
        "word": "(~を)変える",
        "cleanWord": "変える",
        "reading": "(~を)かえる",
        "cleanReading": "かえる",
        "romaji": "kaeru",
        "meaning": "ပြောင်းစေသည်"
      },
      {
        "word": "変化(する)",
        "cleanWord": "変化",
        "reading": "へんか(する)",
        "cleanReading": "へんか",
        "romaji": "henka",
        "meaning": "အပြောင်းအလဲ (ပြောင်းလဲသည်)"
      },
      {
        "word": "変(な)",
        "cleanWord": "変",
        "reading": "へん(な)",
        "cleanReading": "へん",
        "romaji": "hen",
        "meaning": "မူမမှန်သော၊ တစ်မျိုးဖြစ်သော"
      },
      {
        "word": "大変(な)",
        "cleanWord": "大変",
        "reading": "たいへん(な)",
        "cleanReading": "たいへん",
        "romaji": "taihen",
        "meaning": "အလွန်ပင်ပန်းသော၊ ဒုက္ခရောက်သော"
      }
    ],
    "sentences": [
      {
        "jp": "秋になると山の木々の色が赤や黄色に変わるのがきれいです。",
        "furigana": "あき に なる と やま の きぎ の いろ が あか や きいろ に かわる の が きれい です。",
        "mm": "ဆောင်းဦးရာသီရောက်လျှင် တောင်ပေါ်ရှိသစ်ပင်များ အနီနှင့်အဝါရောင် ပြောင်းလဲသွားသည်မှာ အလွန်လှပသည်။"
      },
      {
        "jp": "部屋の家具の配置を変えるだけで、気分がずいぶん明るくなります。",
        "furigana": "へや の かぐ の はいち を かえる だけ で、きぶん が ずいぶん あかるく なります。",
        "mm": "အခန်းထဲရှိ ပရိဘောဂနေရာအထားအသို ပြောင်းလဲလိုက်ရုံဖြင့် စိတ်လက်များစွာ လန်းဆန်းသွားသည်။"
      }
    ]
  },
  {
    "id": 162,
    "kanji": "化",
    "strokes": 4,
    "onyomi": "カ ・ ケ",
    "kunyomi": "—",
    "english": "chemistry, culture, makeup, -ification",
    "romaji": "ka ke kagaku bunka keshou kikaika",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "化学",
        "cleanWord": "化学",
        "reading": "かがく",
        "cleanReading": "かがく",
        "romaji": "kagaku",
        "meaning": "ဓာတုဗေဒ"
      },
      {
        "word": "★科学",
        "cleanWord": "科学",
        "reading": "かがく",
        "cleanReading": "かがく",
        "romaji": "kagaku",
        "meaning": "သိပ္ပံ"
      },
      {
        "word": "文化",
        "cleanWord": "文化",
        "reading": "ぶんか",
        "cleanReading": "ぶんか",
        "romaji": "bunka",
        "meaning": "ယဉ်ကျေးမှု"
      },
      {
        "word": "化粧(する)",
        "cleanWord": "化粧",
        "reading": "けしょう(する)",
        "cleanReading": "けしょう",
        "romaji": "keshou",
        "meaning": "အလှပြင်သည်၊ မိတ်ကပ်လိမ်းသည်"
      },
      {
        "word": "機械化(する)",
        "cleanWord": "機械化",
        "reading": "きかいか(する)",
        "cleanReading": "きかいか",
        "romaji": "kikaika",
        "meaning": "စက်ဖြင့်အစားထိုးအသုံးပြုသည်"
      },
      {
        "word": "~化(する)",
        "cleanWord": "化",
        "reading": "~か(する)",
        "cleanReading": "か",
        "romaji": "ka",
        "meaning": "ဖြစ်လာသည်၊ ပြောင်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "高校の授業の中で、実験が多い化学が一番好きでした。",
        "furigana": "こうこう の じゅぎょう の なか で、じっけん が おおい かがく が いちばん すき でした。",
        "mm": "အထက်တန်းကျောင်း ဘာသာရပ်များထဲတွင် လက်တွေ့စမ်းသပ်မှုများသော ဓာတုဗေဒကို အကြိုက်ဆုံးဖြစ်ခဲ့သည်။"
      },
      {
        "jp": "日本の四季は季節ごとの変化がはっきりしていて美しいです。",
        "furigana": "にほん の しき は きせつ ごと の へんか が はっきり して いて うつくしい です。",
        "mm": "ဂျပန်နိုင်ငံ၏ ရာသီလေးမျိုးသည် ရာသီအလိုက်ပြောင်းလဲမှု ထင်ရှားပြီး လှပသည်။"
      }
    ]
  },
  {
    "id": 163,
    "kanji": "解",
    "strokes": 13,
    "onyomi": "カイ",
    "kunyomi": "—",
    "english": "understand, comprehend, solve, solution",
    "romaji": "kai rikai kaiketsu",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "理解(する)",
        "cleanWord": "理解",
        "reading": "りかい(する)",
        "cleanReading": "りかい",
        "romaji": "rikai",
        "meaning": "နားလည်သည်"
      },
      {
        "word": "解決(する)",
        "cleanWord": "解決",
        "reading": "かいけつ(する)",
        "cleanReading": "かいけつ",
        "romaji": "kaiketsu",
        "meaning": "ဖြေရှင်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "図を使って説明してくれたので、仕組みがよく理解できました。",
        "furigana": "ず を つかって せつめい して くれた ので、しくみ が よく りかい できました。",
        "mm": "ပုံဆွဲ၍ ရှင်းပြပေးသဖြင့် ဖွဲ့စည်းလည်ပတ်ပုံကို ကောင်းစွာနားလည်သဘောပေါက်ခဲ့သည်။"
      },
      {
        "jp": "みんなで知恵を出し合って、やっと問題を解決することができました。",
        "furigana": "みんな で ちえ を だしあって、やっと もんだい を かいけつ する こと が できました。",
        "mm": "အားလုံးဉာဏ်ပညာဝိုင်းဝန်းစုပေါင်း၍ နောက်ဆုံးတွင် ပြဿနာကို ဖြေရှင်းနိုင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 164,
    "kanji": "比",
    "strokes": 4,
    "onyomi": "ヒ",
    "kunyomi": "くら-べる",
    "english": "compare, comparison",
    "romaji": "hi kuraberu hikaku",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "比べる",
        "cleanWord": "比べる",
        "reading": "くらべる",
        "cleanReading": "くらべる",
        "romaji": "kuraberu",
        "meaning": "နှိုင်းယှဉ်သည်"
      },
      {
        "word": "比較(する)",
        "cleanWord": "比較",
        "reading": "ひかく(する)",
        "cleanReading": "ひかく",
        "romaji": "hikaku",
        "meaning": "နှိုင်းယှဉ်သည်၊ ယှဉ်ကြည့်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "二つの店の値段と品質を比べるために、両方見に行きました。",
        "furigana": "ふたつ の みせ の ねだん と ひんしつ を くらべる ため に、りょうほう み に いきました。",
        "mm": "ဆိုင်နှစ်ဆိုင်၏ ဈေးနှုန်းနှင့် အရည်အသွေးကို နှိုင်းယှဉ်ရန် နှစ်ဆိုင်လုံး သွားရောက်ကြည့်ရှုခဲ့သည်။"
      },
      {
        "jp": "去年と比較すると、今年の夏は雨の日が少なかったです。",
        "furigana": "きょねん と ひかく する と、ことし の なつ は あめ の ひ が すくなかった です。",
        "mm": "မနှစ်ကနှင့် နှိုင်းယှဉ်ကြည့်ပါက ယခုနှစ်နွေရာသီတွင် မိုးရွာသောရက် ပိုနည်းခဲ့သည်။"
      }
    ]
  },
  {
    "id": 165,
    "kanji": "課",
    "strokes": 15,
    "onyomi": "カ",
    "kunyomi": "—",
    "english": "lesson, section, task, section chief",
    "romaji": "ka kadai daiikka kachou",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "課題",
        "cleanWord": "課題",
        "reading": "かだい",
        "cleanReading": "かだい",
        "romaji": "kadai",
        "meaning": "ဖြေရှင်းရမည့်ကိစ္စ"
      },
      {
        "word": "第1課",
        "cleanWord": "第1課",
        "reading": "だいいっか",
        "cleanReading": "だいいっか",
        "romaji": "daiikka",
        "meaning": "သင်ခန်းစာ ၁"
      },
      {
        "word": "課長",
        "cleanWord": "課長",
        "reading": "かちょう",
        "cleanReading": "かちょう",
        "romaji": "kachou",
        "meaning": "ဌာနမှူး"
      }
    ],
    "sentences": [
      {
        "jp": "来週の授業までに提出しなければならない課題が三つあります。",
        "furigana": "らいしゅう の じゅぎょう まで に ていしゅつ しなければ ならない かだい が みっつ あります。",
        "mm": "လာမည့်အပတ် အတန်းမတိုင်မီ တင်သွင်းရမည့် သင်ခန်းစာတာဝန် ၃ ခု ရှိနေသည်။"
      },
      {
        "jp": "この教科書の第1課から順番に復習していきましょう。",
        "furigana": "この きょうかしょ の だいいっか から じゅんばん に ふくしゅう して いきましょう。",
        "mm": "ဤကျောင်းသုံးစာအုပ်၏ သင်ခန်းစာ ၁ မှစ၍ အစဉ်အတိုင်း ပြန်လည်လေ့ကျင့်ကြပါစို့။"
      }
    ]
  },
  {
    "id": 166,
    "kanji": "形",
    "strokes": 7,
    "onyomi": "ギョウ ・ ケイ",
    "kunyomi": "かたち",
    "english": "shape, form, doll, triangle, rectangle",
    "romaji": "gyou kei katachi ningyou sankakukei shikakukei",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "形",
        "cleanWord": "形",
        "reading": "かたち",
        "cleanReading": "かたち",
        "romaji": "katachi",
        "meaning": "ပုံသဏ္ဌာန်"
      },
      {
        "word": "人形",
        "cleanWord": "人形",
        "reading": "にんぎょう",
        "cleanReading": "にんぎょう",
        "romaji": "ningyou",
        "meaning": "အရုပ်၊ လူရုပ်"
      },
      {
        "word": "三角形",
        "cleanWord": "三角形",
        "reading": "さんかくけい",
        "cleanReading": "さんかくけい",
        "romaji": "sankakukei",
        "meaning": "တြိဂံ ၊ သုံးထောင့်ပုံ"
      },
      {
        "word": "四角形",
        "cleanWord": "四角形",
        "reading": "しかくけい",
        "cleanReading": "しかくけい",
        "romaji": "shikakukei",
        "meaning": "စတုဂံ၊ လေးထောင့်ပုံ"
      }
    ],
    "sentences": [
      {
        "jp": "空に浮かんでいる雲が動物の形に見えて面白かったです。",
        "furigana": "そら に うかんで いる くも が どうぶつ の かたち に みえて おもしろかった です。",
        "mm": "ကောင်းကင်တွင် လွင့်မျောနေသော တိမ်တိုက်များက တိရစ္ဆာန်ပုံသဏ္ဌာန်နှင့်တူနေ၍ စိတ်ဝင်စားဖို့ကောင်းခဲ့သည်။"
      },
      {
        "jp": "妹の誕生日にかわいいうさぎの人形をプレゼントしました。",
        "furigana": "いもうと の たんじょうび に かわいい うさぎ の にんぎょう を ぷれぜんと しました。",
        "mm": "ညီမလေး၏မွေးနေ့တွင် ချစ်စရာကောင်းသော ယုန်ရုပ်လေးတစ်ရုပ် လက်ဆောင်ပေးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 167,
    "kanji": "答",
    "strokes": 12,
    "onyomi": "トウ",
    "kunyomi": "こた-える ・ こた-え",
    "english": "answer, solution, correct answer",
    "romaji": "tou kotaeru kotae kaitou seitou",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "解答(する)",
        "cleanWord": "解答",
        "reading": "かいとう(する)",
        "cleanReading": "かいとう",
        "romaji": "kaitou",
        "meaning": "ဖြေရှင်းသည်၊ ဖြေသည်"
      },
      {
        "word": "正答",
        "cleanWord": "正答",
        "reading": "せいとう",
        "cleanReading": "せいとう",
        "romaji": "seitou",
        "meaning": "အဖြေမှန်"
      }
    ],
    "sentences": [
      {
        "jp": "練習問題を解き終えたら、後ろのページで解答を確認します。",
        "furigana": "れんしゅう もんだい を ときおえたら、うしろ の ぺーじ で かいとう を かくにん します。",
        "mm": "လေ့ကျင့်ခန်းမေးခွန်းများ ဖြေဆိုပြီးပါက နောက်စာမျက်နှာတွင် အဖြေတိုက်စစ်ဆေးသည်။"
      },
      {
        "jp": "模擬試験の正答率が八十パーセントを超えて安心しました。",
        "furigana": "もぎ しけん の せいとうりつ が はちじゅっぱーせんと を こえて あんしん しました。",
        "mm": "အစမ်းစာမေးပွဲတွင် အဖြေမှန်နှုန်း ၈၀ ရာခိုင်နှုန်းကျော်သဖြင့် စိတ်အေးသွားသည်။"
      }
    ]
  },
  {
    "id": 168,
    "kanji": "準",
    "strokes": 13,
    "onyomi": "ジュン",
    "kunyomi": "—",
    "english": "prepare, preparation, semi-",
    "romaji": "jun junbi",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "準備(する)",
        "cleanWord": "準備",
        "reading": "じゅんび",
        "cleanReading": "じゅんび",
        "romaji": "junbi",
        "meaning": "ကြိုတင်ပြင်ဆင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "旅行の前の日に忘れ物がないか確認して準備を終えました。",
        "furigana": "りょこう の まえ の ひ に わすれもの が ない か かくにん して じゅんび を おえました。",
        "mm": "ခရီးမထွက်မီ တစ်ရက်အလိုတွင် မေ့ကျန်ပစ္စည်းရှိမရှိ စစ်ဆေးပြီး ပြင်ဆင်မှုအပြီးသတ်ခဲ့သည်။"
      },
      {
        "jp": "パーティーの準備を友達が手伝ってくれてとても助かりました。",
        "furigana": "ぱーてぃー の じゅんび を ともだち が てつだって くれて とても たすかりました。",
        "mm": "ပါတီပွဲပြင်ဆင်မှုကို သူငယ်ချင်းက ကူညီလုပ်ပေးသဖြင့် အများကြီးအဆင်ပြေခဲ့သည်။"
      }
    ]
  },
  {
    "id": 169,
    "kanji": "備",
    "strokes": 12,
    "onyomi": "ビ",
    "kunyomi": "そな-える",
    "english": "prepare, equip, facilities",
    "romaji": "bi sonaeru setsubi",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "(~に)備える",
        "cleanWord": "備える",
        "reading": "(~に)そなえる",
        "cleanReading": "そなえる",
        "romaji": "sonaeru",
        "meaning": "အသင့်ပြင်ဆင်သည်"
      },
      {
        "word": "設備",
        "cleanWord": "設備",
        "reading": "せつび",
        "cleanReading": "せつび",
        "romaji": "setsubi",
        "meaning": "လိုအပ်သောအထောက်အပံ့၊ ပစ္စည်း၊ ကိရိယာ၊ စက်ပစ္စည်း (facility)"
      }
    ],
    "sentences": [
      {
        "jp": "地震などの災害に備えるために、水と非常食を置いています。",
        "furigana": "じしん など の さいがい に そなえる ため に、みず と ひじょうしょく を おいて います。",
        "mm": "ငလျင်ကဲ့သို့သော သဘာဝဘေးအန္တရာယ်အတွက် ကြိုတင်ပြင်ဆင်ရန် ရေနှင့် အရေးပေါ်စားနပ်ရိက္ခာများ ထားရှိသည်။"
      },
      {
        "jp": "新しく建てられた図書館は最新の設備が整っています。",
        "furigana": "あたらしく たてられた としょかん は さいしん の せつび が ととのって います。",
        "mm": "အသစ်ဆောက်လုပ်ထားသော စာကြည့်တိုက်တွင် နောက်ဆုံးပေါ် ပစ္စည်းကိရိယာအထောက်အပံ့များ ပြည့်စုံစွာရှိသည်။"
      }
    ]
  },
  {
    "id": 170,
    "kanji": "期",
    "strokes": 12,
    "onyomi": "キ",
    "kunyomi": "—",
    "english": "period, term, semester, expect",
    "romaji": "ki kikan tanki gakki jiki kitai",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "期間",
        "cleanWord": "期間",
        "reading": "きかん",
        "cleanReading": "きかん",
        "romaji": "kikan",
        "meaning": "ကာလအပိုင်းအခြား"
      },
      {
        "word": "短期",
        "cleanWord": "短期",
        "reading": "たんき",
        "cleanReading": "たんき",
        "romaji": "tanki",
        "meaning": "တိုတောင်းသောကာလ"
      },
      {
        "word": "学期",
        "cleanWord": "学期",
        "reading": "がっき",
        "cleanReading": "がっき",
        "romaji": "gakki",
        "meaning": "ပညာသင်နှစ်"
      },
      {
        "word": "時期",
        "cleanWord": "時期",
        "reading": "じき",
        "cleanReading": "じき",
        "romaji": "jiki",
        "meaning": "အချိန်ကာလ၊ ကာလအပိုင်းအခြား"
      },
      {
        "word": "期待(する)",
        "cleanWord": "期待",
        "reading": "きたい(する)",
        "cleanReading": "きたい",
        "romaji": "kitai",
        "meaning": "မျှော်လင့်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "この割引セールは今月の末までの期間限定です。",
        "furigana": "この わりびき せーる は こんげつ の すえ まで の きかん げんてい です。",
        "mm": "ဤလျှော့ဈေးအရောင်းပွဲသည် ယခုလကုန်အထိသာ ကာလကန့်သတ်ထားခြင်း ဖြစ်သည်။"
      },
      {
        "jp": "夏休みを利用して一か月の短期留学に参加しました。",
        "furigana": "なつやすみ を りよう して いっかげつ の たんき りゅうがく に さんか しました。",
        "mm": "နွေရာသီကျောင်းပိတ်ရက်ကို အသုံးချ၍ တစ်လကြာ ကာလတိုပညာတော်သင်အစီအစဉ်တွင် ပါဝင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 171,
    "kanji": "限",
    "strokes": 9,
    "onyomi": "ゲン",
    "kunyomi": "かぎ-る",
    "english": "limit, restrict, bound",
    "romaji": "gen kagiru gentei seigen",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "限る",
        "cleanWord": "限る",
        "reading": "かぎる",
        "cleanReading": "かぎる",
        "romaji": "kagiru",
        "meaning": "ကန့်သတ်သည်"
      },
      {
        "word": "限定(する)",
        "cleanWord": "限定",
        "reading": "げんてい(する)",
        "cleanReading": "げんてい",
        "romaji": "gentei",
        "meaning": "(ပမာဏ၊ ဘောင်၊ အရေအတွက်) ကိုကန့်သတ်သည်"
      },
      {
        "word": "制限(する)",
        "cleanWord": "制限",
        "reading": "せいげん(する)",
        "cleanReading": "せいげん",
        "romaji": "seigen",
        "meaning": "အကန့်အသတ်ထားသည်"
      }
    ],
    "sentences": [
      {
        "jp": "このキャンペーンは中学生以下の子どもに限ることになっています。",
        "furigana": "この きゃんぺーん は ちゅうがくせい いか の こども に かぎる こと に なって います。",
        "mm": "ဤအထူးအစီအစဉ်သည် အလယ်တန်းနှင့်အောက် ကလေးများအတွက်သာ ကန့်သတ်သတ်မှတ်ထားသည်။"
      },
      {
        "jp": "秋限定の栗ケーキを食べるためにカフェへ並びました。",
        "furigana": "あき げんてい の くり けーき を たべる ため に かふぇ へ ならびました。",
        "mm": "ဆောင်းဦးရာသီသီးသန့် သစ်အယ်သီးကိတ်မုန့်စားရန် ကော်ဖီဆိုင်ရှေ့တွင် တန်းစီခဲ့သည်။"
      }
    ]
  },
  {
    "id": 172,
    "kanji": "数",
    "strokes": 13,
    "onyomi": "スウ ・ -ズウ",
    "kunyomi": "かぞ-える ・ かず",
    "english": "number, count, math, score, headcount",
    "romaji": "suu zuu kazoeru kazu suuji suugaku suuryou tensuu suukagetsu ninzuu",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "数える",
        "cleanWord": "数える",
        "reading": "かぞえる",
        "cleanReading": "かぞえる",
        "romaji": "kazoeru",
        "meaning": "ရေတွက်သည်"
      },
      {
        "word": "数",
        "cleanWord": "数",
        "reading": "かず",
        "cleanReading": "かず",
        "romaji": "kazu",
        "meaning": "အရေအတွက်"
      },
      {
        "word": "数字",
        "cleanWord": "数字",
        "reading": "すうじ",
        "cleanReading": "すうじ",
        "romaji": "suuji",
        "meaning": "ကိန်းဂဏန်း"
      },
      {
        "word": "数学",
        "cleanWord": "数学",
        "reading": "すうがく",
        "cleanReading": "すうがく",
        "romaji": "suugaku",
        "meaning": "သင်္ချာ"
      },
      {
        "word": "数量",
        "cleanWord": "数量",
        "reading": "すうりょう",
        "cleanReading": "すうりょう",
        "romaji": "suuryou",
        "meaning": "အရေအတွက်၊ ပမာဏ"
      },
      {
        "word": "点数",
        "cleanWord": "点数",
        "reading": "てんすう",
        "cleanReading": "てんすう",
        "romaji": "tensuu",
        "meaning": "အမှတ်"
      },
      {
        "word": "数か月",
        "cleanWord": "数か月",
        "reading": "すうかげつ",
        "cleanReading": "すうかげつ",
        "romaji": "suukagetsu",
        "meaning": "လအနည်းငယ်"
      },
      {
        "word": "人数",
        "cleanWord": "人数",
        "reading": "にんずう",
        "cleanReading": "にんずう",
        "romaji": "ninzuu",
        "meaning": "လူဦးရေအရေအတွက်"
      }
    ],
    "sentences": [
      {
        "jp": "提出する前に、プリントの枚数をもう一度数えることにしました。",
        "furigana": "ていしゅつ する まえ に、ぷりんと の まいすう を もういちど かぞえる こと に しました。",
        "mm": "မတင်သွင်းမီ စာရွက်အရေအတွက်ကို နောက်တစ်ကြိမ် ထပ်မံရေတွက်ရန် ဆုံးဖြတ်လိုက်သည်။"
      },
      {
        "jp": "今年はこのイベントの参加者の数が去年より二割増えました。",
        "furigana": "ことし は この いべんと の さんかしゃ の かず が きょねん より にわり ふえました。",
        "mm": "ယခုနှစ်တွင် ဤပွဲသို့ တက်ရောက်ပါဝင်သူအရေအတွက်သည် မနှစ်ကထက် ၂၀ ရာခိုင်နှုန်း တိုးလာခဲ့သည်။"
      }
    ]
  },
  {
    "id": 173,
    "kanji": "販",
    "strokes": 11,
    "onyomi": "ハン",
    "kunyomi": "—",
    "english": "sell, sales, vending machine",
    "romaji": "han hanbai jidouhanbaiki",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "販売(する)",
        "cleanWord": "販売",
        "reading": "はんばい(する)",
        "cleanReading": "はんばい",
        "romaji": "hanbai",
        "meaning": "ရောင်းချသည်"
      },
      {
        "word": "自動販売機",
        "cleanWord": "自動販売機",
        "reading": "じどうはんばいき",
        "cleanReading": "じどうはんばいき",
        "romaji": "jidouhanbaiki",
        "meaning": "မုန့်၊ အချိုရည်ဘူး၊ သတင်းစာစသည်တို့ကိုအလိုအလျောက်ရောင်းသောစက်"
      }
    ],
    "sentences": [
      {
        "jp": "新しいガイドブックは来週から全国の書店で販売されます。",
        "furigana": "あたらしい がいど ぶっく は らいしゅう から ぜんこく の しょてん で はんばい されます。",
        "mm": "လမ်းညွှန်စာအုပ်အသစ်ကို လာမည့်အပတ်မှစ၍ တစ်နိုင်ငံလုံးရှိ စာအုပ်ဆိုင်များတွင် ရောင်းချမည်ဖြစ်သည်။"
      },
      {
        "jp": "のどが渇いたので、駅前の自動販売機で冷たいお茶を買いました。",
        "furigana": "のど が かわいた ので、えきまえ の じどう はんばいき で つめたい おちゃ を かいました。",
        "mm": "ရေဆာလာသဖြင့် ဘူတာရှေ့ရှိ အလိုအလျောက်ရောင်းစက်မှ လက်ဖက်ရည်အေးတစ်ဘူး ဝယ်သောက်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 174,
    "kanji": "値",
    "strokes": 10,
    "onyomi": "チ",
    "kunyomi": "ね",
    "english": "price, cost, raise price, value, worth",
    "romaji": "chi ne nedan neage nesage kachi",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "値段",
        "cleanWord": "値段",
        "reading": "ねだん",
        "cleanReading": "ねだん",
        "romaji": "nedan",
        "meaning": "ဈေးနှုန်း"
      },
      {
        "word": "値上げ(する)",
        "cleanWord": "値上げ",
        "reading": "ねあげ(する)",
        "cleanReading": "ねあげ",
        "romaji": "neage",
        "meaning": "ဈေးမြှင့်သည်"
      },
      {
        "word": "値下げ(する)",
        "cleanWord": "値下げ",
        "reading": "ねさげ(する)",
        "cleanReading": "ねさげ",
        "romaji": "nesage",
        "meaning": "ဈေးချသည်"
      },
      {
        "word": "価値",
        "cleanWord": "価値",
        "reading": "かち",
        "cleanReading": "かち",
        "romaji": "kachi",
        "meaning": "တန်ဖိုး"
      }
    ],
    "sentences": [
      {
        "jp": "セールのおかげで、欲しかったコートを安い値段で買えました。",
        "furigana": "せーる の おかげ で、ほしかった こーと を やすい ねだん で かえました。",
        "mm": "လျှော့ဈေးပွဲကြောင့် လိုချင်နေသော ကုတ်အင်္ကျီကို ဈေးနှုန်းသက်သာစွာဖြင့် ဝယ်ယူနိုင်ခဲ့သည်။"
      },
      {
        "jp": "原材料が高くなり、来月から一部の食品が値上げされるそうです。",
        "furigana": "げんざいりょう が たかく なり、らいげつ から いちぶ の しょくひん が ねあげ される そう です。",
        "mm": "ကုန်ကြမ်းဈေးမြင့်တက်လာသဖြင့် လာမည့်လမှစ၍ စားသောက်ကုန်တချို့ ဈေးတက်မည်ဟု သိရသည်။"
      }
    ]
  },
  {
    "id": 175,
    "kanji": "容",
    "strokes": 10,
    "onyomi": "ヨウ",
    "kunyomi": "—",
    "english": "content, container, beauty salon, easy",
    "romaji": "you naiyou youki biyou biyouin youi",
    "category": "Education, Study & Information",
    "categoryJp": "教育・学習・情報",
    "categoryMm": "ပညာရေး၊ လေ့လာမှုနှင့် သတင်းအချက်အလက်",
    "vocab": [
      {
        "word": "内容",
        "cleanWord": "内容",
        "reading": "ないよう",
        "cleanReading": "ないよう",
        "romaji": "naiyou",
        "meaning": "အကြောင်းအရာ၊ အနှစ်သာရ"
      },
      {
        "word": "容器",
        "cleanWord": "容器",
        "reading": "ようき",
        "cleanReading": "ようき",
        "romaji": "youki",
        "meaning": "ထည့်စရာဘူး၊ ခွက်"
      },
      {
        "word": "美容",
        "cleanWord": "美容",
        "reading": "びよう",
        "cleanReading": "びよう",
        "romaji": "biyou",
        "meaning": "အလှပြင်ခြင်း"
      },
      {
        "word": "美容院",
        "cleanWord": "美容院",
        "reading": "びよういん",
        "cleanReading": "びよういん",
        "romaji": "biyouin",
        "meaning": "အလှပြင်ဆိုင်"
      },
      {
        "word": "容易(な)",
        "cleanWord": "容易",
        "reading": "ようい(な)",
        "cleanReading": "ようい",
        "romaji": "youi",
        "meaning": "လွယ်ကူသော"
      }
    ],
    "sentences": [
      {
        "jp": "メールの内容をよく読んでから、早めに返事を書きました。",
        "furigana": "めーる の ないよう を よく よんで から、はやめ に へんじ を かきました。",
        "mm": "အီးမေးလ်၏ အကြောင်းအရာကို သေချာဖတ်ရှုပြီးမှ စောစောစီးစီး အကြောင်းပြန်စာရေးခဲ့သည်။"
      },
      {
        "jp": "熱いスープを入れるときは、耐熱性の容器を使ってください。",
        "furigana": "あつい すーぷ を いれる とき は、たいねつせい の ようき を つかって ください。",
        "mm": "ပူပြင်းသော ဟင်းချိုထည့်သည့်အခါ အပူဒဏ်ခံနိုင်သော ခွက်ဘူးကို အသုံးပြုပေးပါ။"
      }
    ]
  },
  {
    "id": 176,
    "kanji": "球",
    "strokes": 11,
    "onyomi": "キュウ",
    "kunyomi": "—",
    "english": "ball, baseball, earth, light bulb",
    "romaji": "kyuu yakyuu chikyuu denkyuu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "野球",
        "cleanWord": "野球",
        "reading": "やきゅう",
        "cleanReading": "やきゅう",
        "romaji": "yakyuu",
        "meaning": "ဘေ့စ်ဘော"
      },
      {
        "word": "地球",
        "cleanWord": "地球",
        "reading": "ちきゅう",
        "cleanReading": "ちきゅう",
        "romaji": "chikyuu",
        "meaning": "ကမ္ဘာမြေကြီး"
      },
      {
        "word": "電球",
        "cleanWord": "電球",
        "reading": "でんきゅう",
        "cleanReading": "でんきゅう",
        "romaji": "denkyuu",
        "meaning": "မီးလုံး"
      }
    ],
    "sentences": [
      {
        "jp": "日曜日の午後、友達と一緒に球場で野球の試合を見ました。",
        "furigana": "にちようび の ごご、ともだち と いっしょ に きゅうじょう で やきゅう の しあい を みました。",
        "mm": "တနင်္ဂနွေနေ့ မွန်းလွဲပိုင်းတွင် သူငယ်ချင်းနှင့်အတူ အားကစားကွင်း၌ ဘေ့စ်ဘောပြိုင်ပွဲ ကြည့်ရှုခဲ့သည်။"
      },
      {
        "jp": "地球の環境を守るために、プラスチックゴミを減らしましょう。",
        "furigana": "ちきゅう の かんきょう を まもる ため に、ぷらすちっく ごみ を へらしましょう。",
        "mm": "ကမ္ဘာမြေကြီး၏ သဘာဝပတ်ဝန်းကျင်ကို ထိန်းသိမ်းရန် ပလတ်စတစ်အမှိုက်များကို လျှော့ချကြပါစို့။"
      }
    ]
  },
  {
    "id": 177,
    "kanji": "練",
    "strokes": 14,
    "onyomi": "レン",
    "kunyomi": "—",
    "english": "practice, training, drill",
    "romaji": "ren renshuu kunren",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "練習(する)",
        "cleanWord": "練習",
        "reading": "れんしゅう(する)",
        "cleanReading": "れんしゅう",
        "romaji": "renshuu",
        "meaning": "လေ့ကျင့်ခန်း (လုပ်သည်)"
      },
      {
        "word": "訓練(する)",
        "cleanWord": "訓練",
        "reading": "くんれん(する)",
        "cleanReading": "くんれん",
        "romaji": "kunren",
        "meaning": "လေ့ကျင့်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "大会に向けて、毎日放課後に二時間ピアノの練習をしています。",
        "furigana": "たいかい に むけて、まいにち ほうかご に にじかん ぴあの の れんしゅう を して います。",
        "mm": "ပြိုင်ပွဲအတွက် ရည်ရွယ်၍ နေ့စဉ်ကျောင်းဆင်းပြီးနောက် နှစ်နာရီကြာ စန္ဒရားလေ့ကျင့်နေသည်။"
      },
      {
        "jp": "学校で年に二回、地震を想定した避難訓練が行われます。",
        "furigana": "がっこう で ねん に にかい、じしん を そうてい した ひなん くんれん が おこなわれます。",
        "mm": "ကျောင်းတွင် တစ်နှစ်လျှင်နှစ်ကြိမ် ငလျင်အတွက် ဘေးလွတ်ရာရွှေ့ပြောင်းရေး လေ့ကျင့်မှု ပြုလုပ်လေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 178,
    "kanji": "疲",
    "strokes": 10,
    "onyomi": "ヒ",
    "kunyomi": "つか-れる",
    "english": "tired, fatigue, exhausted",
    "romaji": "hi tsukareru tsukare hirou",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "疲れる",
        "cleanWord": "疲れる",
        "reading": "つかれる",
        "cleanReading": "つかれる",
        "romaji": "tsukareru",
        "meaning": "ပင်ပန်းသည်၊ မောသည်"
      },
      {
        "word": "疲れ",
        "cleanWord": "疲れ",
        "reading": "つかれ",
        "cleanReading": "つかれ",
        "romaji": "tsukare",
        "meaning": "ပင်ပန်းခြင်း၊ မောပန်းခြင်း"
      },
      {
        "word": "疲労",
        "cleanWord": "疲労",
        "reading": "ひろう",
        "cleanReading": "ひろう",
        "romaji": "hirou",
        "meaning": "မောပန်းခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "一日中立ち仕事をしていると、夕方ごろには足がとても疲れるものです。",
        "furigana": "いちにちじゅう たちしごと を して いる と、ゆうがた ごろ には あし が とても つかれる もの です。",
        "mm": "တစ်နေကုန် မတ်တတ်ရပ်အလုပ်လုပ်နေပါက ညနေပိုင်းရောက်လျှင် ခြေထောက်အလွန်ညောင်းညာတတ်သည်။"
      },
      {
        "jp": "温かいお風呂にゆっくり入ると、一日の疲れがすっと取れます。",
        "furigana": "あたたかい おふろ に ゆっくり はいる と、いちにち の つかれ が すっと とれます。",
        "mm": "ရေနွေးကန်ထဲတွင် အေးအေးဆေးဆေး စိမ်ချိုးလိုက်ပါက တစ်နေ့တာပင်ပန်းနွမ်းနယ်မှုများ ပျောက်ကင်းသွားသည်။"
      }
    ]
  },
  {
    "id": 179,
    "kanji": "運",
    "strokes": 12,
    "onyomi": "ウン",
    "kunyomi": "はこ-ぶ",
    "english": "carry, transport, exercise, drive, luck",
    "romaji": "un hakobu undou unten",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "運ぶ",
        "cleanWord": "運ぶ",
        "reading": "はこぶ",
        "cleanReading": "はこぶ",
        "romaji": "hakobu",
        "meaning": "သယ်ဆောင်သည်"
      },
      {
        "word": "運動(する)",
        "cleanWord": "運動",
        "reading": "うんどう(する)",
        "cleanReading": "うんどう",
        "romaji": "undou",
        "meaning": "အားကစား (လုပ်သည်)"
      },
      {
        "word": "運転(する)",
        "cleanWord": "運転",
        "reading": "うんてん(する)",
        "cleanReading": "うんてん",
        "romaji": "unten",
        "meaning": "ကားမောင်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "重い本棚を二人で協力して二階へ運ぶことにしました。",
        "furigana": "おもい ほんだな を ふたり で きょうりょく して にかい へ はこぶ こと に しました。",
        "mm": "လေးလံသောစာအုပ်စင်ကို နှစ်ယောက်အတူပူးပေါင်း၍ ဒုတိယထပ်သို့ သယ်ဆောင်ရန် ဆုံးဖြတ်ခဲ့သည်။"
      },
      {
        "jp": "健康維持のため、週に三回は軽い運動を続けています。",
        "furigana": "けんこう いじ の ため、しゅう に さんかい は かるい うんどう を つづけて います。",
        "mm": "ကျန်းမာရေးထိန်းသိမ်းရန်အတွက် တစ်ပတ်လျှင် သုံးကြိမ် ပေါ့ပါးသော ကိုယ်လက်လှုပ်ရှားမှု ဆက်တိုက်လုပ်နေသည်။"
      }
    ]
  },
  {
    "id": 180,
    "kanji": "汗",
    "strokes": 6,
    "onyomi": "—",
    "kunyomi": "あせ",
    "english": "sweat, perspiration",
    "romaji": "ase",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "汗",
        "cleanWord": "汗",
        "reading": "あせ",
        "cleanReading": "あせ",
        "romaji": "ase",
        "meaning": "ချွေး"
      }
    ],
    "sentences": [
      {
        "jp": "夏に公園を三十分走ったら、背中までびっしょり汗をかきました。",
        "furigana": "なつ に こうえん を さんじゅっぷん はしったら、せなか まで びっしょり あせ を かきました。",
        "mm": "နွေရာသီတွင် ပန်းခြံထဲ မိနစ် ၃၀ ပြေးလိုက်ရာ ကျောကုန်းအထိ ချွေးများရွှဲနစ်သွားခဲ့သည်။"
      },
      {
        "jp": "運動のあとはタオルで汗をふいて、水分をしっかり補給します。",
        "furigana": "うんどう の あと は たおる で あせ を ふいて、すいぶん を しっかり ほきゅう します。",
        "mm": "အားကစားလုပ်ပြီးနောက် တဘက်ဖြင့်ချွေးသုတ်၍ ရေဓာတ်ပြန်လည်ဖြည့်တင်းသည်။"
      }
    ]
  },
  {
    "id": 181,
    "kanji": "初",
    "strokes": 7,
    "onyomi": "ショ",
    "kunyomi": "はじ-め",
    "english": "first time, beginning, elementary",
    "romaji": "sho hajime hajimete saisho shokyuu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "初めて",
        "cleanWord": "初めて",
        "reading": "はじめて",
        "cleanReading": "はじめて",
        "romaji": "hajimete",
        "meaning": "ပထမဦးဆုံးအကြိမ်"
      },
      {
        "word": "初め",
        "cleanWord": "初め",
        "reading": "はじめ",
        "cleanReading": "はじめ",
        "romaji": "hajime",
        "meaning": "အစ"
      },
      {
        "word": "最初",
        "cleanWord": "最初",
        "reading": "さいしょ",
        "cleanReading": "さいしょ",
        "romaji": "saisho",
        "meaning": "ဦးစွာ၊ ဦးဆုံး"
      },
      {
        "word": "初級",
        "cleanWord": "初級",
        "reading": "しょきゅう",
        "cleanReading": "しょきゅう",
        "romaji": "shokyuu",
        "meaning": "အခြေခံအဆင့်"
      }
    ],
    "sentences": [
      {
        "jp": "去年、北海道へ行って初めて本物の雪を見ました。",
        "furigana": "きょねん、ほっかいどう へ いって はじめて ほんもの の ゆき を みました。",
        "mm": "မနှစ်က ဟော့ကိုင်းဒိုးသို့သွား၍ ပထမဆုံးအကြိမ် နှင်းအစစ်ကို မြင်တွေ့ခဲ့ရသည်။"
      },
      {
        "jp": "初めは難しかった日本語の会話も、今は楽しく話せます。",
        "furigana": "はじめ は むずかしかった にほんご の かいわ も、いま は たのしく はなせます。",
        "mm": "အစပိုင်းတွင် ခက်ခဲခဲ့သော ဂျပန်စကားပြောသည် ယခုအခါ ပျော်ရွှင်စွာ ပြောဆိုနိုင်ပြီ။"
      }
    ]
  },
  {
    "id": 182,
    "kanji": "技",
    "strokes": 7,
    "onyomi": "ギ",
    "kunyomi": "—",
    "english": "skill, technology, engineer",
    "romaji": "gi gijutsu gijutsusha",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "技術",
        "cleanWord": "技術",
        "reading": "ぎじゅつ",
        "cleanReading": "ぎじゅつ",
        "romaji": "gijutsu",
        "meaning": "နည်းပညာ"
      },
      {
        "word": "技術者",
        "cleanWord": "技術者",
        "reading": "ぎじゅつしゃ",
        "cleanReading": "ぎじゅつしゃ",
        "romaji": "gijutsusha",
        "meaning": "နည်းပညာရှင်"
      }
    ],
    "sentences": [
      {
        "jp": "日本の伝統的な木工技術は世界中で高く評価されています。",
        "furigana": "にほん の でんとうてき な もっこう ぎじゅつ は せかいじゅう で たかく ひょうか されて います。",
        "mm": "ဂျပန်နိုင်ငံ၏ ရိုးရာသစ်သားလက်မှုနည်းပညာသည် တစ်ကမ္ဘာလုံးတွင် အဆင့်မြင့်ချီးကျူးခံရသည်။"
      },
      {
        "jp": "兄は自動車メーカーで優秀な技術者として働いています。",
        "furigana": "あに は じどうしゃ めーかー で ゆうしゅう な ぎじゅつしゃ として はたらいて います。",
        "mm": "အစ်ကိုသည် မော်တော်ကားထုတ်လုပ်ရေးကုမ္ပဏီတွင် ထူးချွန်သော နည်းပညာရှင်အဖြစ် အလုပ်လုပ်နေသည်။"
      }
    ]
  },
  {
    "id": 183,
    "kanji": "術",
    "strokes": 11,
    "onyomi": "ジュツ",
    "kunyomi": "—",
    "english": "art, technique, surgery, museum",
    "romaji": "jutsu shujutsu bijutsu bijutsukan geijutsu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "手術",
        "cleanWord": "手術",
        "reading": "しゅじゅつ",
        "cleanReading": "しゅじゅつ",
        "romaji": "shujutsu",
        "meaning": "ခွဲစိတ်ခြင်း"
      },
      {
        "word": "美術",
        "cleanWord": "美術",
        "reading": "びじゅつ",
        "cleanReading": "びじゅつ",
        "romaji": "bijutsu",
        "meaning": "အနုပညာ (ပန်းပု၊ ပန်းချီစသည့်)"
      },
      {
        "word": "美術館",
        "cleanWord": "美術館",
        "reading": "びじゅつかん",
        "cleanReading": "びじゅつかん",
        "romaji": "bijutsukan",
        "meaning": "အနုပညာပြတိုက်၊ ပန်းချီပြတိုက်"
      },
      {
        "word": "芸術",
        "cleanWord": "芸術",
        "reading": "げいじゅつ",
        "cleanReading": "げいじゅつ",
        "romaji": "geijutsu",
        "meaning": "အနုပညာ (စာပေ၊ ဂီတ၊ ပြဇာတ်...)"
      }
    ],
    "sentences": [
      {
        "jp": "祖父の目の手術は無事に終わり、来週退院する予定です。",
        "furigana": "そふ の め の しゅじゅつ は ぶじ に おわり、らいしゅう たいいん する よてい です。",
        "mm": "အဘိုး၏ မျက်စိခွဲစိတ်မှု အောင်မြင်စွာပြီးဆုံးသွားပြီး လာမည့်အပတ် ဆေးရုံဆင်းမည်ဖြစ်သည်။"
      },
      {
        "jp": "休みの日に上野の美術館で日本の古い美術作品を見ました。",
        "furigana": "やすみ の ひ に うえの の びじゅつかん で にほん の ふるい びじゅつ さくひん を みました。",
        "mm": "အားလပ်ရက်တွင် အုအဲနိုအနုပညာပြတိုက်၌ ဂျပန်ရှေးဟောင်းအနုပညာလက်ရာများကို ကြည့်ရှုခဲ့သည်။"
      }
    ]
  },
  {
    "id": 184,
    "kanji": "始",
    "strokes": 8,
    "onyomi": "シ",
    "kunyomi": "はじ-まる ・ はじ-める",
    "english": "begin, start, commencement",
    "romaji": "shi hajimaru hajimeru kaishi",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~が)始まる",
        "cleanWord": "始まる",
        "reading": "(~が)はじまる",
        "cleanReading": "はじまる",
        "romaji": "hajimaru",
        "meaning": "စတင်နေသည်"
      },
      {
        "word": "(~を)始める",
        "cleanWord": "始める",
        "reading": "(~を)はじめる",
        "cleanReading": "はじめる",
        "romaji": "hajimeru",
        "meaning": "စတင်သည်"
      },
      {
        "word": "開始",
        "cleanWord": "開始",
        "reading": "かいし",
        "cleanReading": "かいし",
        "romaji": "kaishi",
        "meaning": "စတင်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "映画は午後七時に始まるので、六時半に駅で会いましょう。",
        "furigana": "えいが は ごご しちじ に はじまる ので、ろくじはん に えき で あいましょう。",
        "mm": "ရုပ်ရှင်က ညနေ ၇ နာရီတွင် စတင်မည်ဖြစ်သောကြောင့် ၆ နာရီခွဲတွင် ဘူတာ၌ ဆုံကြပါစို့။"
      },
      {
        "jp": "今年から健康のために毎朝の散歩を始めることにしました。",
        "furigana": "ことし から けんこう の ため に まいあさ の さんぽ を はじめる こと に しました。",
        "mm": "ယခုနှစ်မှစ၍ ကျန်းမာရေးအတွက် မနက်တိုင်းလမ်းလျှောက်ရန် စတင်ဆုံးဖြတ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 185,
    "kanji": "客",
    "strokes": 9,
    "onyomi": "キャク",
    "kunyomi": "—",
    "english": "guest, customer, passenger, audience",
    "romaji": "kyaku okyakusama joukyaku kankyaku",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "客",
        "cleanWord": "客",
        "reading": "きゃく",
        "cleanReading": "きゃく",
        "romaji": "kyaku",
        "meaning": "ဧည့်သည်"
      },
      {
        "word": "お客様",
        "cleanWord": "お客様",
        "reading": "おきゃくさま",
        "cleanReading": "おきゃくさま",
        "romaji": "okyakusama",
        "meaning": "ဖောက်သည်၊ ဧည့်သည်"
      },
      {
        "word": "乗客",
        "cleanWord": "乗客",
        "reading": "じょうきゃく",
        "cleanReading": "じょうきゃく",
        "romaji": "joukyaku",
        "meaning": "ယာဉ်စီးခရီးသည်"
      },
      {
        "word": "観客",
        "cleanWord": "観客",
        "reading": "かんきゃく",
        "cleanReading": "かんきゃく",
        "romaji": "kankyaku",
        "meaning": "ဧည့်ပရိသတ်"
      }
    ],
    "sentences": [
      {
        "jp": "週末のカフェには若い客がたくさん来てにぎやかです。",
        "furigana": "しゅうまつ の かふぇ には わかい きゃく が たくさん きて にぎやか です。",
        "mm": "စနေတနင်္ဂနွေ ကော်ဖီဆိုင်တွင် လူငယ်ဧည့်သည်များ အများအပြားလာရောက်၍ စည်ကားနေသည်။"
      },
      {
        "jp": "お客様のご要望に合わせて、丁寧にご案内いたします。",
        "furigana": "おきゃくさま の ごようぼう に あわせて、ていねい に ごあんない いたします。",
        "mm": "ဖောက်သည်များ၏ လိုအပ်ချက်နှင့်အညီ ယဉ်ကျေးစွာ လမ်းညွှန်ဝန်ဆောင်မှုပေးပါမည်။"
      }
    ]
  },
  {
    "id": 186,
    "kanji": "合",
    "strokes": 6,
    "onyomi": "ゴウ",
    "kunyomi": "あ-う",
    "english": "match, fit, discuss, pass exam, case",
    "romaji": "gou au shiai hanashiau baai goukaku fugoukaku",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "試合",
        "cleanWord": "試合",
        "reading": "しあい",
        "cleanReading": "しあい",
        "romaji": "shiai",
        "meaning": "ပြိုင်ပွဲ"
      },
      {
        "word": "(~に)合う",
        "cleanWord": "合う",
        "reading": "(~に)あう",
        "cleanReading": "あう",
        "romaji": "au",
        "meaning": "ကိုက်ညီသည်၊ လိုက်ဖက်သည်"
      },
      {
        "word": "話し合う",
        "cleanWord": "話し合う",
        "reading": "はなしあう",
        "cleanReading": "はなしあう",
        "romaji": "hanashiau",
        "meaning": "အပြန်အလှန်စကားပြောသည်"
      },
      {
        "word": "場合",
        "cleanWord": "場合",
        "reading": "ばあい",
        "cleanReading": "ばあい",
        "romaji": "baai",
        "meaning": "အချိန်အခါ၊ ကိစ္စ"
      },
      {
        "word": "合格(する)",
        "cleanWord": "合格",
        "reading": "ごうかく(する)",
        "cleanReading": "ごうかく",
        "romaji": "goukaku",
        "meaning": "စာမေးပွဲအောင်သည်"
      },
      {
        "word": "不合格",
        "cleanWord": "不合格",
        "reading": "ふごうかく",
        "cleanReading": "ふごうかく",
        "romaji": "fugoukaku",
        "meaning": "စာမေးပွဲမအောင်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "昨日のサッカーの試合は最後までどちらが勝つか分かりませんでした。",
        "furigana": "きのう の さっかー の しあい は さいご まで どちら が かつ か わかりません でした。",
        "mm": "မနေ့က ဘောလုံးပြိုင်ပွဲသည် နောက်ဆုံးအချိန်အထိ မည်သည့်အသင်းနိုင်မည်ကို မခန့်မှန်းနိုင်ခဲ့ပါ။"
      },
      {
        "jp": "このジャケットはサイズもちょうど合って、色もよく合うと思います。",
        "furigana": "この じゃけっと は さいず も ちょうど あって、いろ も よく あう と おもいます。",
        "mm": "ဤဂျာကင်အင်္ကျီသည် ဆိုဒ်လည်းကွက်တိကျပြီး အရောင်လည်း လိုက်ဖက်မည်ဟု ထင်ပါသည်။"
      }
    ]
  },
  {
    "id": 187,
    "kanji": "式",
    "strokes": 6,
    "onyomi": "シキ",
    "kunyomi": "—",
    "english": "ceremony, wedding, style, form",
    "romaji": "shiki kaikaishiki nyuugakushiki kekkonshiki keishiki",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "開会式",
        "cleanWord": "開会式",
        "reading": "かいかいしき",
        "cleanReading": "かいかいしき",
        "romaji": "kaikaishiki",
        "meaning": "ဖွင့်ပွဲ"
      },
      {
        "word": "入学式",
        "cleanWord": "入学式",
        "reading": "にゅうがくしき",
        "cleanReading": "にゅうがくしき",
        "romaji": "nyuugakushiki",
        "meaning": "ကျောင်းဝင်ခွင့်အခမ်းအနား"
      },
      {
        "word": "結婚式",
        "cleanWord": "結婚式",
        "reading": "けっこんしき",
        "cleanReading": "けっこんしき",
        "romaji": "kekkonshiki",
        "meaning": "လက်ထပ်ပွဲ၊ မင်္ဂလာဆောင်"
      },
      {
        "word": "形式",
        "cleanWord": "形式",
        "reading": "けいしき",
        "cleanReading": "けいしき",
        "romaji": "keishiki",
        "meaning": "ပုံစံ၊ အပြင်ပိုင်း"
      }
    ],
    "sentences": [
      {
        "jp": "テレビでオリンピックの華やかな開会式を見ました。",
        "furigana": "てれび で おりんぴっく の はなやか な かいかいしき を みました。",
        "mm": "တီဗီမှတစ်ဆင့် အိုလံပစ်အားကစားပွဲတော်၏ ခမ်းနားလှပသော ဖွင့်ပွဲအခမ်းအနားကို ကြည့်ရှုခဲ့သည်။"
      },
      {
        "jp": "四月の入学式には、桜の下で家族と記念写真を撮りました。",
        "furigana": "しがつ の にゅうがくしき には、さくら の した で かぞく と きねん しゃしん を とりました。",
        "mm": "ဧပြီလ ကျောင်းဝင်ခွင့်အခမ်းအနားတွင် ချယ်ရီပင်အောက်၌ မိသားစုနှင့် အမှတ်တရဓာတ်ပုံရိုက်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 188,
    "kanji": "勝",
    "strokes": 12,
    "onyomi": "ショウ",
    "kunyomi": "か-つ ・ かつ",
    "english": "win, victory, championship, selfish",
    "romaji": "shou katsu katte yuushou",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~に)勝つ",
        "cleanWord": "勝つ",
        "reading": "(~に)かつ",
        "cleanReading": "かつ",
        "romaji": "katsu",
        "meaning": "နိုင်သည်"
      },
      {
        "word": "勝手(な)",
        "cleanWord": "勝手",
        "reading": "かって(な)",
        "cleanReading": "かって",
        "romaji": "katte",
        "meaning": "တဖက်သတ်ဆန်သော"
      },
      {
        "word": "優勝(する)",
        "cleanWord": "優勝",
        "reading": "ゆうしょう(する)",
        "cleanReading": "ゆうしょう",
        "romaji": "yuushou",
        "meaning": "ဗိုလ်ဆွဲခြင်း၊ အနိုင်ရခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "強いチームに勝つために、毎日遅くまで練習しています。",
        "furigana": "つよい ちーむ に かつ ため に、まいにち おそく まで れんしゅう して います。",
        "mm": "အားကောင်းသောအသင်းကို အနိုင်ယူရန် နေ့စဉ်ညနက်သည်အထိ လေ့ကျင့်နေသည်။"
      },
      {
        "jp": "人の机の上にあるものを勝手に動かしてはいけません。",
        "furigana": "ひと の つくえ の うえ に ある もの を かって に うごかして は いけません。",
        "mm": "သူတစ်ပါးစားပွဲပေါ်ရှိ ပစ္စည်းများကို မိမိသဘောဖြင့် ခွင့်မတောင်းဘဲ မရွှေ့ရပါ။"
      }
    ]
  },
  {
    "id": 189,
    "kanji": "相",
    "strokes": 9,
    "onyomi": "ソウ ・ ショウ",
    "kunyomi": "あい",
    "english": "partner, opponent, consult, prime minister",
    "romaji": "sou shou ai aite soudan shushou",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "相手",
        "cleanWord": "相手",
        "reading": "あいて",
        "cleanReading": "あいて",
        "romaji": "aite",
        "meaning": "တဖက်လူ၊ တဖက်သား"
      },
      {
        "word": "相談(する)",
        "cleanWord": "相談",
        "reading": "そうだん(する)",
        "cleanReading": "そうだん",
        "romaji": "soudan",
        "meaning": "တိုင်ပင်ဆွေးနွေးသည်"
      },
      {
        "word": "首相",
        "cleanWord": "首相",
        "reading": "しゅしょう",
        "cleanReading": "しゅしょう",
        "romaji": "shushou",
        "meaning": "ဝန်ကြီးချုပ်"
      }
    ],
    "sentences": [
      {
        "jp": "会話をするときは、相手の目を見てゆっくり話すことが大切です。",
        "furigana": "かいわ を する とき は、あいて の め を みて ゆっくり はなす こと が たいせつ です。",
        "mm": "စကားပြောသည့်အခါ တစ်ဖက်လူ၏မျက်လုံးကိုကြည့်၍ ဖြည်းဖြည်းချင်းပြောဆိုခြင်းသည် အရေးကြီးသည်။"
      },
      {
        "jp": "進路について迷っているので、担任の先生に相談しました。",
        "furigana": "しんろ について まよって いる ので、たんにん の せんせい に そうだん しました。",
        "mm": "အနာဂတ်လမ်းကြောင်းအတွက် ဝေခွဲမရဖြစ်နေသဖြင့် အတန်းပိုင်ဆရာထံ တိုင်ပင်ဆွေးနွေးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 190,
    "kanji": "位",
    "strokes": 7,
    "onyomi": "イ",
    "kunyomi": "—",
    "english": "rank, place, position, location",
    "romaji": "i nii ichi",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "2位",
        "cleanWord": "2位",
        "reading": "にい",
        "cleanReading": "にい",
        "romaji": "nii",
        "meaning": "အဆင့် ၂"
      },
      {
        "word": "位置",
        "cleanWord": "位置",
        "reading": "いち",
        "cleanReading": "いち",
        "romaji": "ichi",
        "meaning": "တည်နေရာ"
      }
    ],
    "sentences": [
      {
        "jp": "学校のスピーチ大会で、友達が見事に2位に入りました。",
        "furigana": "がっこう の すぴーち たいかい で、ともだち が みごと に にい に はいりました。",
        "mm": "ကျောင်း၏ စကားပြောပြိုင်ပွဲတွင် သူငယ်ချင်းက ထူးချွန်စွာ အဆင့် ၂ ရရှိခဲ့သည်။"
      },
      {
        "jp": "地図アプリで自分の現在位置を確かめながら歩きました。",
        "furigana": "ちず あぷり で じぶん の げんざい いち を たしかめながら あるきました。",
        "mm": "မြေပုံအက်ပ်ဖြင့် မိမိလက်ရှိတည်နေရာကို စစ်ဆေးရင်း လမ်းလျှောက်သွားခဲ့သည်။"
      }
    ]
  },
  {
    "id": 191,
    "kanji": "対",
    "strokes": 7,
    "onyomi": "タイ",
    "kunyomi": "—",
    "english": "versus, opposite, oppose, absolutely",
    "romaji": "tai ichitaisan hantai zettai",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "1対3",
        "cleanWord": "1対3",
        "reading": "いちたいさん",
        "cleanReading": "いちたいさん",
        "romaji": "ichitaisan",
        "meaning": "၁ အချိုး ၃ (၁:၃)"
      },
      {
        "word": "反対",
        "cleanWord": "反対",
        "reading": "はんたい",
        "cleanReading": "はんたい",
        "romaji": "hantai",
        "meaning": "ဆန့်ကျင်ခြင်း"
      },
      {
        "word": "絶対(に)",
        "cleanWord": "絶対",
        "reading": "ぜったい(に)",
        "cleanReading": "ぜったい",
        "romaji": "zettai",
        "meaning": "လုံးဝ၊ သေချာပေါက်"
      }
    ],
    "sentences": [
      {
        "jp": "昨日の試合は残念ながら1対3で負けてしまいました。",
        "furigana": "きのう の しあい は ざんねん ながら いちたいさん で まけて しまいました。",
        "mm": "မနေ့ကပြိုင်ပွဲတွင် ဝမ်းနည်းစွာဖြင့် ၁ ဂိုး ၃ ဂိုးဖြင့် ရှုံးနိမ့်သွားခဲ့သည်။"
      },
      {
        "jp": "駅の反対側には静かな住宅街が広がっています。",
        "furigana": "えき の はんたいがわ には しずか な じゅうたくがい が ひろがって います。",
        "mm": "ဘူတာရုံ၏ ဆန့်ကျင်ဘက်အခြမ်းတွင် တိတ်ဆိတ်သော လူနေရပ်ကွက် ရှိနေသည်။"
      }
    ]
  },
  {
    "id": 192,
    "kanji": "選",
    "strokes": 15,
    "onyomi": "セン",
    "kunyomi": "えら-ぶ",
    "english": "choose, select, player, athlete, election",
    "romaji": "sen erabu senshu senkyo",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "選ぶ",
        "cleanWord": "選ぶ",
        "reading": "えらぶ",
        "cleanReading": "えらぶ",
        "romaji": "erabu",
        "meaning": "ရွေးချယ်သည်"
      },
      {
        "word": "選手",
        "cleanWord": "選手",
        "reading": "せんしゅ",
        "cleanReading": "せんしゅ",
        "romaji": "senshu",
        "meaning": "လက်ရွေးစင်အားကစားသမား"
      },
      {
        "word": "選挙",
        "cleanWord": "選挙",
        "reading": "せんきょ",
        "cleanReading": "せんきょ",
        "romaji": "senkyo",
        "meaning": "ရွေးကောက်ပွဲ"
      }
    ],
    "sentences": [
      {
        "jp": "メニューの種類が多くて、どれを選ぶか迷ってしまいました。",
        "furigana": "めにゅー の しゅるい が おおくて、どれ を えらぶ か まよって しまいました。",
        "mm": "မီနူးအမျိုးအစားများပြားလွန်းသဖြင့် မည်သည့်အရာကို ရွေးချယ်ရမည်မသိ ဖြစ်သွားခဲ့သည်။"
      },
      {
        "jp": "サッカーの代表選手に選ばれて、家族全員が大喜びしました。",
        "furigana": "さっかー の だいひょう せんしゅ に えらばれて、かぞく ぜんいん が おおよろこび しました。",
        "mm": "ဘောလုံးလက်ရွေးစင်ကစားသမားအဖြစ် ရွေးချယ်ခံရ၍ မိသားစုတစ်ခုလုံး အလွန်ဝမ်းသာခဲ့ကြသည်။"
      }
    ]
  },
  {
    "id": 193,
    "kanji": "負",
    "strokes": 9,
    "onyomi": "フ ・ ブ",
    "kunyomi": "まけ-る",
    "english": "lose, defeat, match, contest",
    "romaji": "fu bu makeru shoubu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~に)負ける",
        "cleanWord": "負ける",
        "reading": "(~に)まける",
        "cleanReading": "まける",
        "romaji": "makeru",
        "meaning": "ရှုံးနိမ့်သည်"
      },
      {
        "word": "勝負",
        "cleanWord": "勝負",
        "reading": "しょうぶ",
        "cleanReading": "しょうぶ",
        "romaji": "shoubu",
        "meaning": "အနိုင်အရှုံးပြိုင်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "試合に負けるのは悔しいですが、次の挑戦への経験になります。",
        "furigana": "しあい に まける の は くやしい です が、つぎ の ちょうせん へ の けいけん に なります。",
        "mm": "ပြိုင်ပွဲတွင် ရှုံးနိမ့်ရသည်မှာ နှမြောစရာကောင်းသော်လည်း နောက်တစ်ကြိမ်စိန်ခေါ်မှုအတွက် အတွေ့အကြုံဖြစ်စေသည်။"
      },
      {
        "jp": "実力が同じくらいなので、最後まで面白い勝負になりました。",
        "furigana": "じつりょく が おなじ くらい なので、さいご まで おもしろい しょうぶ に なりました。",
        "mm": "အရည်အချင်းတူညီသလောက်ရှိသောကြောင့် နောက်ဆုံးအချိန်အထိ စိတ်ဝင်စားဖွယ် အနိုင်အရှုံးပြိုင်ပွဲဖြစ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 194,
    "kanji": "戦",
    "strokes": 13,
    "onyomi": "セン",
    "kunyomi": "たたか-う",
    "english": "fight, battle, war, postwar",
    "romaji": "sen tatakau tatakai amerikasen sensou sengo",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~と)戦う",
        "cleanWord": "戦う",
        "reading": "(~と)たたかう",
        "cleanReading": "たたかう",
        "romaji": "tatakau",
        "meaning": "တိုက်ခိုက်သည်"
      },
      {
        "word": "戦い",
        "cleanWord": "戦い",
        "reading": "たたかい",
        "cleanReading": "たたかい",
        "romaji": "tatakai",
        "meaning": "တိုက်ခိုက်သော၊ စစ်ပွဲဖြစ်သော"
      },
      {
        "word": "アメリカ戦",
        "cleanWord": "アメリカ戦",
        "reading": "アメリカせん",
        "cleanReading": "アメリカせん",
        "romaji": "amerikasen",
        "meaning": "အမေရိကန်စစ်ပွဲ"
      },
      {
        "word": "戦争",
        "cleanWord": "戦争",
        "reading": "せんそう",
        "cleanReading": "せんそう",
        "romaji": "sensou",
        "meaning": "စစ်ပွဲ"
      },
      {
        "word": "戦後",
        "cleanWord": "戦後",
        "reading": "せんご",
        "cleanReading": "せんご",
        "romaji": "sengo",
        "meaning": "စစ်ပြီးသည့်နောက်"
      }
    ],
    "sentences": [
      {
        "jp": "選手たちは優勝を目指して、最後まで全力で戦う姿を見せてくれました。",
        "furigana": "せんしゅたち は ゆうしょう を めざして、さいご まで ぜんりょく で たたかう すがた を みせて くれました。",
        "mm": "ကစားသမားများသည် ချန်ပီယံဆုကိုရည်မှန်း၍ နောက်ဆုံးအချိန်အထိ အစွမ်းကုန်ယှဉ်ပြိုင်တိုက်ပွဲဝင်ခဲ့ကြသည်။"
      },
      {
        "jp": "二時間に及ぶ激しい戦いの末、ようやく勝利をつかみました。",
        "furigana": "にじかん に およぶ はげしい たたかい の すえ、ようやく しょうり を つかみました。",
        "mm": "နှစ်နာရီကြာ ပြင်းထန်သော ယှဉ်ပြိုင်တိုက်ပွဲအပြီးတွင် နောက်ဆုံး၌ အောင်ပွဲဆွတ်ခူးနိုင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 195,
    "kanji": "友",
    "strokes": 4,
    "onyomi": "ユウ",
    "kunyomi": "とも",
    "english": "friend, companion, close friend",
    "romaji": "yuu tomo tomodachi yuujin shinyuu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "友達",
        "cleanWord": "友達",
        "reading": "ともだち",
        "cleanReading": "ともだち",
        "romaji": "tomodachi",
        "meaning": "သူငယ်ချင်း"
      },
      {
        "word": "友人",
        "cleanWord": "友人",
        "reading": "ゆうじん",
        "cleanReading": "ゆうじん",
        "romaji": "yuujin",
        "meaning": "အသိမိတ်ဆွေ၊ သူငယ်ချင်း"
      },
      {
        "word": "親友",
        "cleanWord": "親友",
        "reading": "しんゆう",
        "cleanReading": "しんゆう",
        "romaji": "shinyuu",
        "meaning": "ခင်မင်ရင်းနှီးသူ၊ အပေါင်းအသင်း"
      }
    ],
    "sentences": [
      {
        "jp": "日本語学校でいろいろな国の友達ができて毎日楽しいです。",
        "furigana": "にほんご がっこう で いろいろな くに の ともだち が できて まいにち たのしい です。",
        "mm": "ဂျပန်ဘာသာကျောင်းတွင် နိုင်ငံအသီးသီးမှ သူငယ်ချင်းများရရှိ၍ နေ့စဉ်ပျော်ရွှင်နေသည်။"
      },
      {
        "jp": "大学時代の友人の結婚式に出席するため、大阪へ行きます。",
        "furigana": "だいがく じだい の ゆうじん の けっこんしき に しゅっせき する ため、おおさか へ いきます。",
        "mm": "တက္ကသိုလ်တုန်းက မိတ်ဆွေ၏ မင်္ဂလာဆောင်သို့ တက်ရောက်ရန် အိုဆာကာသို့ သွားပါမည်။"
      }
    ]
  },
  {
    "id": 196,
    "kanji": "救",
    "strokes": 11,
    "onyomi": "キュウ",
    "kunyomi": "すく-う",
    "english": "rescue, save, ambulance",
    "romaji": "kyuu sukuu kyuukyuusha kyuushutsu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "救う",
        "cleanWord": "救う",
        "reading": "すくう",
        "cleanReading": "すくう",
        "romaji": "sukuu",
        "meaning": "ကယ်ဆယ်သည်"
      },
      {
        "word": "救急車",
        "cleanWord": "救急車",
        "reading": "きゅうきゅうしゃ",
        "cleanReading": "きゅうきゅうしゃ",
        "romaji": "kyuukyuusha",
        "meaning": "လူနာတင်ယာဉ်၊ အရေးပေါ်ကား"
      },
      {
        "word": "救出(する)",
        "cleanWord": "救出",
        "reading": "きゅうしゅつ(する)",
        "cleanReading": "きゅうしゅつ",
        "romaji": "kyuushutsu",
        "meaning": "လွတ်မြောက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "困っている人を助けて、大切な命を救う仕事に憧れています。",
        "furigana": "こまって いる ひと を たすけて、たいせつ な いのち を すくう しごと に あこがれて います。",
        "mm": "ဒုက္ခရောက်နေသူများကို ကူညီပြီး အဖိုးတန်အသက်များကို ကယ်ဆယ်သည့်အလုပ်ကို အားကျမိသည်။"
      },
      {
        "jp": "近くで急病人が出たので、すぐに119番へ電話して救急車を呼びました。",
        "furigana": "ちかく で きゅうびょうにん が でた ので、すぐ に ひゃくじゅうきゅうばん へ でんわ して きゅうきゅうしゃ を よびました。",
        "mm": "အနီးအနားတွင် ရုတ်တရက်လူနာပေါ်လာသဖြင့် ၁၁၉ သို့ချက်ချင်းဖုန်းဆက်၍ လူနာတင်ယာဉ်ခေါ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 197,
    "kanji": "呼",
    "strokes": 8,
    "onyomi": "コ",
    "kunyomi": "よ-ぶ",
    "english": "call, invite, breathe, respiration",
    "romaji": "ko yobu kokyuu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "呼ぶ",
        "cleanWord": "呼ぶ",
        "reading": "よぶ",
        "cleanReading": "よぶ",
        "romaji": "yobu",
        "meaning": "ခေါ်သည်"
      },
      {
        "word": "呼吸(する)",
        "cleanWord": "呼吸",
        "reading": "こきゅう(する)",
        "cleanReading": "こきゅう",
        "romaji": "kokyuu",
        "meaning": "အသက်ရှုသည်"
      }
    ],
    "sentences": [
      {
        "jp": "駅で大きな声で友達の名前を呼ぶと、すぐこちらに気づいてくれました。",
        "furigana": "えき で おおきな こえ で ともだち の なまえ を よぶ と、すぐ こちら に きづいて くれました。",
        "mm": "ဘူတာရုံတွင် သူငယ်ချင်းနာမည်ကို အသံကျယ်ကျယ်ခေါ်လိုက်ရာ ချက်ချင်းဤဘက်သို့ သတိထားမိသွားခဲ့သည်။"
      },
      {
        "jp": "緊張したときは、ゆっくり深く呼吸をすると心が落ち着きます。",
        "furigana": "きんちょう した とき は、ゆっくり ふかく こきゅう を する と こころ が おちつきます。",
        "mm": "စိတ်လှုပ်ရှားနေသည့်အခါ ဖြည်းဖြည်းနှင့် နက်နက်ရှိုင်းရှိုင်း အသက်ရှူလိုက်ပါက စိတ်တည်ငြိမ်သွားသည်။"
      }
    ]
  },
  {
    "id": 198,
    "kanji": "保",
    "strokes": 9,
    "onyomi": "ホ",
    "kunyomi": "—",
    "english": "preserve, save, guarantee, insurance",
    "romaji": "ho hozon hoshou hoken",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "保存",
        "cleanWord": "保存",
        "reading": "ほぞん",
        "cleanReading": "ほぞん",
        "romaji": "hozon",
        "meaning": "သိုလှောင်ခြင်း၊ ထိန်းသိမ်းခြင်း"
      },
      {
        "word": "保証(する)",
        "cleanWord": "保証",
        "reading": "ほしょう(する)",
        "cleanReading": "ほしょう",
        "romaji": "hoshou",
        "meaning": "အာမခံသည်"
      },
      {
        "word": "保険",
        "cleanWord": "保険",
        "reading": "ほけん",
        "cleanReading": "ほけん",
        "romaji": "hoken",
        "meaning": "အာမခံ"
      }
    ],
    "sentences": [
      {
        "jp": "パソコンで大切なファイルを作ったら、こまめに保存するようにします。",
        "furigana": "ぱそこん で たいせつ な ふぁいる を つくったら、こまめ に ほぞん する よう に します。",
        "mm": "ကွန်ပျူတာတွင် အရေးကြီးသောဖိုင်ပြုလုပ်ပြီးပါက မကြာခဏ သိမ်းဆည်းထားလေ့ရှိသည်။"
      },
      {
        "jp": "この家電製品には一年間の無料修理保証がついています。",
        "furigana": "この かでん せいひん には いちねんかん の むりょう しゅうり ほしょう が ついて います。",
        "mm": "ဤလျှပ်စစ်ပစ္စည်းတွင် တစ်နှစ်ကြာ အခမဲ့ပြုပြင်ပေးသည့် အာမခံပါရှိသည်။"
      }
    ]
  },
  {
    "id": 199,
    "kanji": "証",
    "strokes": 12,
    "onyomi": "ショウ",
    "kunyomi": "—",
    "english": "proof, certificate, insurance card",
    "romaji": "shou hokenshou shoumeisho",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "保険証",
        "cleanWord": "保険証",
        "reading": "ほけんしょう",
        "cleanReading": "ほけんしょう",
        "romaji": "hokenshou",
        "meaning": "အာမခံကတ်"
      },
      {
        "word": "証明書",
        "cleanWord": "証明書",
        "reading": "しょうめいしょ",
        "cleanReading": "しょうめいしょ",
        "romaji": "shoumeisho",
        "meaning": "အောင်လက်မှတ်၊ အထောက်အထားပြစာရွက်"
      }
    ],
    "sentences": [
      {
        "jp": "病院の受付で保険証を提示してから待合室で待ちました。",
        "furigana": "びょういん の うけつけ で ほけんしょう を ていじ して から まちあいしつ で まちました。",
        "mm": "ဆေးရုံဧည့်ကြိုကောင်တာတွင် ကျန်းမာရေးအာမခံကတ် ပြသပြီးမှ စောင့်ဆိုင်းခန်းတွင် စောင့်နေခဲ့သည်။"
      },
      {
        "jp": "ビザの更新手続きのために、学校で在学証明書を発行してもらいました。",
        "furigana": "びざ の こうしん てつづき の ため に、がっこう で ざいがく しょうめいしょ を はっこう して もらいました。",
        "mm": "ဗီဇာသက်တမ်းတိုးရန်အတွက် ကျောင်းမှ ကျောင်းတက်နေကြောင်း ထောက်ခံစာ ထုတ်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 200,
    "kanji": "消",
    "strokes": 10,
    "onyomi": "ショウ",
    "kunyomi": "き-える ・ け-す",
    "english": "turn off, erase, disappear, cancel, consume",
    "romaji": "shou kieru kesu torikesu shouhi shouhisha",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~が)消える",
        "cleanWord": "消える",
        "reading": "(~が)きえる",
        "cleanReading": "きえる",
        "romaji": "kieru",
        "meaning": "မီးငြိမ်းသည်၊ ပျောက်ကွယ်သည်"
      },
      {
        "word": "(~を)消す",
        "cleanWord": "消す",
        "reading": "(~を)けす",
        "cleanReading": "けす",
        "romaji": "kesu",
        "meaning": "ဖျောက်သည်၊ ဖျက်သည်၊ မီးပိတ်သည်"
      },
      {
        "word": "取り消す",
        "cleanWord": "取り消す",
        "reading": "とりけす",
        "cleanReading": "とりけす",
        "romaji": "torikesu",
        "meaning": "ဖျက်သိမ်းသည်၊ ကန်ဆယ်လုပ်သည်"
      },
      {
        "word": "消費",
        "cleanWord": "消費",
        "reading": "しょうひ",
        "cleanReading": "しょうひ",
        "romaji": "shouhi",
        "meaning": "သုံးစွဲမှု"
      },
      {
        "word": "消費者",
        "cleanWord": "消費者",
        "reading": "しょうひしゃ",
        "cleanReading": "しょうひしゃ",
        "romaji": "shouhisha",
        "meaning": "သုံးစွဲသူ"
      }
    ],
    "sentences": [
      {
        "jp": "夜十一時になると、マンションの廊下の電気が自動で消える仕組みです。",
        "furigana": "よる じゅういちじ に なる と、まんしょん の ろうか の でんき が じどう で きえる しくみ です。",
        "mm": "ည ၁၁ နာရီထိုးသည်နှင့် တိုက်ခန်းစင်္ကြံမီးများ အလိုအလျောက်ပိတ်သွားသည့် စနစ်ဖြစ်သည်။"
      },
      {
        "jp": "部屋を出るときは、エアコンと電気を忘れずに消すようにしています。",
        "furigana": "へや を でる とき は、えあこん と でんき を わすれず に けす よう に して います。",
        "mm": "အခန်းထဲမှထွက်သည့်အခါ အဲယားကွန်းနှင့် မီးများကို မမေ့မလျော့ ပိတ်လေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 201,
    "kanji": "防",
    "strokes": 7,
    "onyomi": "ボウ",
    "kunyomi": "ふせ-ぐ",
    "english": "prevent, defend, fire engine",
    "romaji": "bou fusegu yobou shoubousha",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "防ぐ",
        "cleanWord": "防ぐ",
        "reading": "ふせぐ",
        "cleanReading": "ふせぐ",
        "romaji": "fusegu",
        "meaning": "ကာကွယ်သည်"
      },
      {
        "word": "予防(する)",
        "cleanWord": "予防",
        "reading": "よぼう",
        "cleanReading": "よぼう",
        "romaji": "yobou",
        "meaning": "ကြိုတင်ကာကွယ်မှု"
      },
      {
        "word": "消防車",
        "cleanWord": "消防車",
        "reading": "しょうぼうしゃ",
        "cleanReading": "しょうぼうしゃ",
        "romaji": "shoubousha",
        "meaning": "မီးသတ်ကား"
      }
    ],
    "sentences": [
      {
        "jp": "手洗いとうがいをしっかりして、冬の風邪を防ぐようにしています。",
        "furigana": "てあらい と うがい を しっかり して、ふゆ の かぜ を ふせぐ よう に して います。",
        "mm": "လက်ဆေးခြင်းနှင့် ပလုတ်ကျင်းခြင်းကို သေချာလုပ်၍ ဆောင်းရာသီအအေးမိခြင်းကို ကာကွယ်လေ့ရှိသည်။"
      },
      {
        "jp": "毎年十一月に病院でインフルエンザの予防接種を受けます。",
        "furigana": "まいとし じゅういちがつ に びょういん で いんふるえんざ の よぼう せっしゅ を うけます。",
        "mm": "နှစ်စဉ် နိုဝင်ဘာလတွင် ဆေးရုံ၌ တုပ်ကွေးကာကွယ်ဆေး ထိုးနှံလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 202,
    "kanji": "駐",
    "strokes": 15,
    "onyomi": "チュウ",
    "kunyomi": "—",
    "english": "parking, parking lot",
    "romaji": "chuu chuusha chuushajou",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "駐車",
        "cleanWord": "駐車",
        "reading": "ちゅうしゃ",
        "cleanReading": "ちゅうしゃ",
        "romaji": "chuusha",
        "meaning": "ကားရပ်နားခြင်း"
      },
      {
        "word": "駐車場",
        "cleanWord": "駐車場",
        "reading": "ちゅうしゃじょう",
        "cleanReading": "ちゅうしゃじょう",
        "romaji": "chuushajou",
        "meaning": "ကားရပ်နားနေရာ၊ ကားပါကင်နေရာ"
      }
    ],
    "sentences": [
      {
        "jp": "この狭い道路は駐車禁止なので、近くのコインパーキングを使います。",
        "furigana": "この せまい どうろ は ちゅうしゃ きんし なので、ちかく の こいん ぱーきんぐ を つかいます。",
        "mm": "ဤလမ်းကျဉ်းသည် ကားရပ်နားခွင့်မပြုသောကြောင့် အနီးရှိအခပေးကားပါကင်ကို အသုံးပြုသည်။"
      },
      {
        "jp": "スーパーで二千円以上買うと、駐車場が二時間無料になります。",
        "furigana": "すーぱー で にせんえん いじょう かう と、ちゅうしゃじょう が にじかん むりょう に なります。",
        "mm": "စူပါမားကတ်တွင် ယန်း ၂၀၀၀ နှင့်အထက်ဝယ်ယူပါက ကားပါကင် နှစ်နာရီ အခမဲ့ရရှိသည်။"
      }
    ]
  },
  {
    "id": 203,
    "kanji": "禁",
    "strokes": 13,
    "onyomi": "キン",
    "kunyomi": "—",
    "english": "prohibit, ban, forbidden",
    "romaji": "kin kinshi",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "禁止",
        "cleanWord": "禁止",
        "reading": "きんし",
        "cleanReading": "きんし",
        "romaji": "kinshi",
        "meaning": "တားမြစ်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "美術館の展示室ではフラッシュを使った写真撮影が禁止されています。",
        "furigana": "びじゅつかん の てんじしつ では ふらっしゅ を つかった しゃしん さつえい が きんし されて います。",
        "mm": "အနုပညာပြတိုက် ပြခန်းထဲတွင် ဖလက်ရှ်မီးဖွင့်၍ ဓာတ်ပုံရိုက်ကူးခြင်းကို တားမြစ်ထားသည်။"
      },
      {
        "jp": "駅のホームと電車の中はすべて喫煙禁止になっています。",
        "furigana": "えき の ほーむ と でんしゃ の なか は すべて きつえん きんし に なって います。",
        "mm": "ဘူတာစင်္ကြံနှင့် ရထားအတွင်း နေရာအားလုံးတွင် ဆေးလိပ်သောက်ခွင့် တားမြစ်ထားသည်။"
      }
    ]
  },
  {
    "id": 204,
    "kanji": "欠",
    "strokes": 4,
    "onyomi": "ケツ ・ ケッ",
    "kunyomi": "か-ける",
    "english": "lack, chip, absence, defect",
    "romaji": "ketsu ke kakeru kesseki kekkin ketten",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~が)欠ける",
        "cleanWord": "欠ける",
        "reading": "(~が)かける",
        "cleanReading": "かける",
        "romaji": "kakeru",
        "meaning": "ကျိုးပဲ့သည်"
      },
      {
        "word": "欠席(する)",
        "cleanWord": "欠席",
        "reading": "けっせき(する)",
        "cleanReading": "けっせき",
        "romaji": "kesseki",
        "meaning": "တက်ရောက်ခြင်းပျက်ကွက်မှု"
      },
      {
        "word": "欠勤",
        "cleanWord": "欠勤",
        "reading": "けっきん",
        "cleanReading": "けっきん",
        "romaji": "kekkin",
        "meaning": "အလုပ်ပျက်ခြင်း"
      },
      {
        "word": "欠点",
        "cleanWord": "欠点",
        "reading": "けってん",
        "cleanReading": "けってん",
        "romaji": "ketten",
        "meaning": "ချို့ယွင်းချက်၊ အားနည်းချက်"
      }
    ],
    "sentences": [
      {
        "jp": "落としたお皿の端が少し欠けるだけで済んでよかったです。",
        "furigana": "おとした おさら の はし が すこし かける だけ で すんで よかった です。",
        "mm": "ပြုတ်ကျသွားသော ပန်းကန်၏အနားစွန်း အနည်းငယ်ပဲ့သွားရုံသာ ဖြစ်၍ တော်သေးသည်။"
      },
      {
        "jp": "高熱が出たので、今日の授業は連絡して欠席しました。",
        "furigana": "こうねつ が でた ので、きょう の じゅぎょう は れんらく して けっせき しました。",
        "mm": "အဖျားကြီးနေသောကြောင့် ယနေ့စာသင်ချိန်ကို အကြောင်းကြားပြီး ခွင့်ယူပျက်ကွက်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 205,
    "kanji": "骨",
    "strokes": 10,
    "onyomi": "コツ ・ コッ",
    "kunyomi": "ほね",
    "english": "bone, fracture",
    "romaji": "kotsu ko hone kossetsu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "骨",
        "cleanWord": "骨",
        "reading": "ほね",
        "cleanReading": "ほね",
        "romaji": "hone",
        "meaning": "အရိုး"
      },
      {
        "word": "骨折(する)",
        "cleanWord": "骨折",
        "reading": "こっせつ",
        "cleanReading": "こっせつ",
        "romaji": "kossetsu",
        "meaning": "အရိုးကျိုးခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "焼き魚を食べるときは、小さい骨がのどに刺さらないよう気をつけます。",
        "furigana": "やきざかな を たべる とき は、ちいさい ほね が のど に ささらない よう き を つけます。",
        "mm": "ငါးကင်စားသည့်အခါ ငါးရိုးသေးသေးလေးများ လည်ချောင်းထဲမစူးမိအောင် သတိထားရသည်။"
      },
      {
        "jp": "スキー場で転んでしまい、右腕を骨折して入院しました。",
        "furigana": "すきーじょう で ころんで しまい、みぎうで を こっせつ して にゅういん しました。",
        "mm": "နှင်းလျှောစီးကွင်းတွင် ချော်လဲ၍ ညာဘက်လက်မောင်းအရိုးကျိုးကာ ဆေးရုံတက်ခဲ့ရသည်။"
      }
    ]
  },
  {
    "id": 206,
    "kanji": "折",
    "strokes": 7,
    "onyomi": "セツ",
    "kunyomi": "お-れる ・ お-る",
    "english": "break, fold, origami",
    "romaji": "setsu oreru oru origami",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~が)折れる",
        "cleanWord": "折れる",
        "reading": "(~が)おれる",
        "cleanReading": "おれる",
        "romaji": "oreru",
        "meaning": "ကျိုးသည်"
      },
      {
        "word": "(~を)折る",
        "cleanWord": "折る",
        "reading": "(~を)おる",
        "cleanReading": "おる",
        "romaji": "oru",
        "meaning": "ချိုးသည်"
      },
      {
        "word": "折り紙",
        "cleanWord": "折り紙",
        "reading": "おりがみ",
        "cleanReading": "おりがみ",
        "romaji": "origami",
        "meaning": "စက္ကူခေါက်ခြင်း၊ စက္ကူခေါက်ခြင်းအတတ်"
      }
    ],
    "sentences": [
      {
        "jp": "強い台風が来て、庭の古い木の枝が折れる音が聞こえました。",
        "furigana": "つよい たいふう が きて、にわ の ふるい き の えだ が おれる おと が きこえました。",
        "mm": "တိုင်ဖွန်းမုန်တိုင်းပြင်းထန်စွာတိုက်ခတ်သဖြင့် ခြံထဲမှသစ်ပင်အို၏ အကိုင်းကျိုးသံကို ကြားလိုက်ရသည်။"
      },
      {
        "jp": "日本の伝統的な遊びとして、色紙で鶴を折る練習をしました。",
        "furigana": "にほん の でんとうてき な あそび として、いろがみ で つる を おる れんしゅう を しました。",
        "mm": "ဂျပန်ရိုးရာကစားနည်းအဖြစ် ရောင်စုံစက္ကူဖြင့် ကြိုးကြာငှက်ခေါက်နည်း လေ့ကျင့်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 207,
    "kanji": "治",
    "strokes": 8,
    "onyomi": "ジ",
    "kunyomi": "なお-る ・ なお-す",
    "english": "heal, cure, recover, politics",
    "romaji": "ji naoru naosu seiji",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~が)治る",
        "cleanWord": "治る",
        "reading": "(~が)なおる",
        "cleanReading": "なおる",
        "romaji": "naoru",
        "meaning": "ရောဂါပျောက်ကင်းသည်"
      },
      {
        "word": "(~を)治す",
        "cleanWord": "治す",
        "reading": "(~を)なおす",
        "cleanReading": "なおす",
        "romaji": "naosu",
        "meaning": "ပြုပြင်သည်၊ ဆေးကုသပေးသည်"
      },
      {
        "word": "政治",
        "cleanWord": "政治",
        "reading": "せいじ",
        "cleanReading": "せいじ",
        "romaji": "seiji",
        "meaning": "နိုင်ငံရေး"
      }
    ],
    "sentences": [
      {
        "jp": "薬を飲んでゆっくり寝れば、二、三日で風邪が治ると思います。",
        "furigana": "くすり を のんで ゆっくり ねれば、に、さんにち で かぜ が なおる と おもいます。",
        "mm": "ဆေးသောက်ပြီး အေးအေးဆေးဆေး အိပ်လိုက်ပါက နှစ်ရက်သုံးရက်အတွင်း အအေးမိပျောက်မည်ထင်သည်။"
      },
      {
        "jp": "このお医者さんはどんなけがも丁寧に治すことで評判です。",
        "furigana": "この おいしゃさん は どんな けが も ていねい に なおす こと で ひょうばん です。",
        "mm": "ဤဆရာဝန်သည် မည်သည့်ဒဏ်ရာကိုမဆို ဂရုတစိုက်ကုသပျောက်ကင်းစေခြင်းဖြင့် နာမည်ကောင်းရသည်။"
      }
    ]
  },
  {
    "id": 208,
    "kanji": "付",
    "strokes": 5,
    "onyomi": "—",
    "kunyomi": "つ-く ・ つ-ける",
    "english": "attach, stick, reception desk",
    "romaji": "tsuku tsukeru uketsuke",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "(~が)付く",
        "cleanWord": "付く",
        "reading": "(~が)つく",
        "cleanReading": "つく",
        "romaji": "tsuku",
        "meaning": "စွဲမြဲသည်"
      },
      {
        "word": "(~を)付ける",
        "cleanWord": "付ける",
        "reading": "(~を)つける",
        "cleanReading": "つける",
        "romaji": "tsukeru",
        "meaning": "တပ်ဆင်သည်"
      },
      {
        "word": "受付",
        "cleanWord": "受付",
        "reading": "うけつけ",
        "cleanReading": "うけつけ",
        "romaji": "uketsuke",
        "meaning": "ဧည့်ကြိုကောင်တာ၊ ကောင်တာ"
      }
    ],
    "sentences": [
      {
        "jp": "白いシャツにコーヒーのしみが付くと、なかなか落ちません。",
        "furigana": "しろい しゃつ に こーひー の しみ が つく と、なかなか おちません。",
        "mm": "ရှပ်အင်္ကျီအဖြူပေါ်တွင် ကော်ဖီအစွန်းထင်းသွားပါက တော်တော်နှင့် ဆေးမပြောင်တတ်ပါ။"
      },
      {
        "jp": "新しいノートに名前を付けたシールを貼っておきました。",
        "furigana": "あたらしい のーと に なまえ を つけた しーる を はって おきました。",
        "mm": "မှတ်စုစာအုပ်အသစ်တွင် နာမည်ရေးထားသော စတစ်ကာကပ်ထားလိုက်သည်။"
      }
    ]
  },
  {
    "id": 209,
    "kanji": "申",
    "strokes": 5,
    "onyomi": "—",
    "kunyomi": "もう-す",
    "english": "say (humble), apply, application form",
    "romaji": "mousu moushikomu moushikomisho",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "申す",
        "cleanWord": "申す",
        "reading": "もうす",
        "cleanReading": "もうす",
        "romaji": "mousu",
        "meaning": "ပြောဆိုသည်၊ -လို့ခေါ်သည်"
      },
      {
        "word": "申し込む",
        "cleanWord": "申し込む",
        "reading": "もうしこむ",
        "cleanReading": "もうしこむ",
        "romaji": "moushikomu",
        "meaning": "လျှောက်လွှာတင်သည်"
      },
      {
        "word": "申込書",
        "cleanWord": "申込書",
        "reading": "もうしこみしょ",
        "cleanReading": "もうしこみしょ",
        "romaji": "moushikomisho",
        "meaning": "ဖောင်၊ လျှောက်လွှာ"
      }
    ],
    "sentences": [
      {
        "jp": "初めまして、ヤンゴンから参りましたミンと申す者です。",
        "furigana": "はじめまして、やんごん から まいりました みん と もうす もの です。",
        "mm": "တွေ့ရတာဝမ်းသာပါတယ်၊ ရန်ကုန်မှလာရောက်သော မင်းဟုခေါ်သူ ဖြစ်ပါသည်။"
      },
      {
        "jp": "日本語能力試験はインターネットから簡単に申し込むことができます。",
        "furigana": "にほんご のうりょく しけん は いんたーねっと から かんたん に もうしこむ こと が できます。",
        "mm": "ဂျပန်ဘာသာအရည်အချင်းစစ်စာမေးပွဲကို အင်တာနက်မှတစ်ဆင့် လွယ်ကူစွာ လျှောက်ထားနိုင်သည်။"
      }
    ]
  },
  {
    "id": 210,
    "kanji": "科",
    "strokes": 9,
    "onyomi": "カ",
    "kunyomi": "—",
    "english": "department, science, textbook, subject",
    "romaji": "ka geka naika kamoku kagaku kagakusha kyoukasho",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "外科",
        "cleanWord": "外科",
        "reading": "げか",
        "cleanReading": "げか",
        "romaji": "geka",
        "meaning": "ခွဲစိတ်ကုသမှုပညာ၊ ခွဲစိတ်ကုဌာန"
      },
      {
        "word": "内科",
        "cleanWord": "内科",
        "reading": "ないか",
        "cleanReading": "ないか",
        "romaji": "naika",
        "meaning": "အတွင်းရောဂါ၊ ဆေးဘက်ဆိုင်ရာကုသမှုပညာ"
      },
      {
        "word": "科目",
        "cleanWord": "科目",
        "reading": "かもく",
        "cleanReading": "かもく",
        "romaji": "kamoku",
        "meaning": "ဘာသာရပ်"
      },
      {
        "word": "科学",
        "cleanWord": "科学",
        "reading": "かがく",
        "cleanReading": "かがく",
        "romaji": "kagaku",
        "meaning": "သိပ္ပံပညာ"
      },
      {
        "word": "科学者",
        "cleanWord": "科学者",
        "reading": "かがくしゃ",
        "cleanReading": "かがくしゃ",
        "romaji": "kagakusha",
        "meaning": "သိပ္ပံပညာရှင်"
      },
      {
        "word": "教科書",
        "cleanWord": "教科書",
        "reading": "きょうかしょ",
        "cleanReading": "きょうかしょ",
        "romaji": "kyoukasho",
        "meaning": "ကျောင်းသုံးဖတ်စာအုပ်"
      }
    ],
    "sentences": [
      {
        "jp": "階段で足をくじいたので、午後に整形外科で診てもらいました。",
        "furigana": "かいだん で あし を くじいた ので、ごご に せいけい げか で みて もらいました。",
        "mm": "လှေကားတွင် ခြေထောက်ခေါက်သွားသဖြင့် မွန်းလွဲပိုင်းတွင် အရိုးခွဲစိတ်ဌာန၌ ပြသခဲ့သည်။"
      },
      {
        "jp": "熱とのどの痛みがあったので、近所の内科を受診しました。",
        "furigana": "ねつ と のど の いたみ が あった ので、きんじょ の ないか を じゅしん しました。",
        "mm": "ဖျားပြီး လည်ချောင်းနာနေသောကြောင့် အိမ်အနီးရှိ အထွေထွေရောဂါကုဆေးခန်းသို့ သွားပြခဲ့သည်။"
      }
    ]
  },
  {
    "id": 211,
    "kanji": "鼻",
    "strokes": 14,
    "onyomi": "ビ",
    "kunyomi": "はな",
    "english": "nose, otolaryngology (ENT)",
    "romaji": "bi hana jibika",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "鼻",
        "cleanWord": "鼻",
        "reading": "はな",
        "cleanReading": "はな",
        "romaji": "hana",
        "meaning": "နှာခေါင်း"
      },
      {
        "word": "耳鼻科",
        "cleanWord": "耳鼻科",
        "reading": "じびか",
        "cleanReading": "じびか",
        "romaji": "jibika",
        "meaning": "နား၊ နှာခေါင်း၊ ဆေးကုဌာန"
      }
    ],
    "sentences": [
      {
        "jp": "春になると花粉症のせいで鼻がムズムズしてつらいです。",
        "furigana": "はる に なる と かふんしょう の せい で はな が むずむず して つらい です。",
        "mm": "နွေဦးရာသီရောက်လျှင် ဝတ်မှုန်ဓာတ်မတည့်မှုကြောင့် နှာခေါင်းယားပြီး နေရခက်သည်။"
      },
      {
        "jp": "耳が痛くなったので、明日の朝一で耳鼻科へ行くつもりです。",
        "furigana": "みみ が いたく なった ので、あした の あさいち で じびか へ いく つもり です。",
        "mm": "နားကိုက်လာသဖြင့် မနက်ဖြန်မနက်အစောဆုံး နား၊ နှာခေါင်း၊ လည်ချောင်းဆေးခန်းသို့ သွားမည်။"
      }
    ]
  },
  {
    "id": 212,
    "kanji": "歯",
    "strokes": 12,
    "onyomi": "パ ・ シ",
    "kunyomi": "は",
    "english": "tooth, dentist, cavity, dental clinic",
    "romaji": "pa shi ha haisha mushiba shika",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "歯",
        "cleanWord": "歯",
        "reading": "は",
        "cleanReading": "は",
        "romaji": "ha",
        "meaning": "သွား"
      },
      {
        "word": "歯医者",
        "cleanWord": "歯医者",
        "reading": "はいしゃ",
        "cleanReading": "はいしゃ",
        "romaji": "haisha",
        "meaning": "သွားဆရာဝန်"
      },
      {
        "word": "虫歯",
        "cleanWord": "虫歯",
        "reading": "むしば",
        "cleanReading": "むしば",
        "romaji": "mushiba",
        "meaning": "သွားပိုးစားခြင်း"
      },
      {
        "word": "歯科",
        "cleanWord": "歯科",
        "reading": "しか",
        "cleanReading": "しか",
        "romaji": "shika",
        "meaning": "သွားဆေးခန်း၊ သွားဘက်ဆိုင်ရာဌာန"
      }
    ],
    "sentences": [
      {
        "jp": "毎食後三十分以内に丁寧に歯を磨くようにしています。",
        "furigana": "まいしょくご さんじゅっぷん いない に ていねい に は を みがく よう に して います。",
        "mm": "အစာစားပြီးတိုင်း မိနစ် ၃၀ အတွင်း သွားကို သေချာစွာတိုက်လေ့ရှိသည်။"
      },
      {
        "jp": "半年に一度は虫歯のチェックのために歯医者へ通っています。",
        "furigana": "はんとし に いちど は むしば の ちぇっく の ため に はいしゃ へ かよって います。",
        "mm": "ခြောက်လတစ်ကြိမ် သွားပိုးစားခြင်းရှိမရှိ စစ်ဆေးရန် သွားဆရာဝန်ထံ သွားရောက်ပြသလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 213,
    "kanji": "退",
    "strokes": 9,
    "onyomi": "タイ",
    "kunyomi": "—",
    "english": "leave hospital, leave early, retire",
    "romaji": "tai taiin soutai intai",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "退院",
        "cleanWord": "退院",
        "reading": "たいいん",
        "cleanReading": "たいいん",
        "romaji": "taiin",
        "meaning": "ဆေးရုံဆင်းခြင်း"
      },
      {
        "word": "早退(する)",
        "cleanWord": "早退",
        "reading": "そうたい(する)",
        "cleanReading": "そうたい",
        "romaji": "soutai",
        "meaning": "စောစောပြန်အနားယူသည်"
      },
      {
        "word": "引退(する)",
        "cleanWord": "引退",
        "reading": "いんたい(する)",
        "cleanReading": "いんたい",
        "romaji": "intai",
        "meaning": "အငြိမ်းစားယူသည်"
      }
    ],
    "sentences": [
      {
        "jp": "元気になった祖父が来週の月曜日に退院することになりました。",
        "furigana": "げんき に なった そふ が らいしゅう の げつようび に たいいん する こと に なりました。",
        "mm": "ကျန်းမာရေးပြန်ကောင်းလာသော အဘိုးသည် လာမည့်တနင်္လာနေ့တွင် ဆေးရုံဆင်းမည်ဖြစ်သည်။"
      },
      {
        "jp": "午後から急にお腹が痛くなり、先生に話して早退しました。",
        "furigana": "ごご から きゅう に おなか が いたく なり、せんせい に はなして そうたい しました。",
        "mm": "မွန်းလွဲပိုင်းတွင် ရုတ်တရက်ဗိုက်အောင့်လာသဖြင့် ဆရာ့အားခွင့်တောင်းပြီး စောပြန်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 214,
    "kanji": "優",
    "strokes": 17,
    "onyomi": "ユウ",
    "kunyomi": "やさ-しい",
    "english": "gentle, kind, win championship, priority seat, actress",
    "romaji": "yuu yasashii yuushou yuusenseki joyuu",
    "category": "Sports, Health & Medical Care",
    "categoryJp": "スポーツ・健康・医療",
    "categoryMm": "အားကစား၊ ကျန်းမာရေးနှင့် ဆေးကုသမှု",
    "vocab": [
      {
        "word": "優しい",
        "cleanWord": "優しい",
        "reading": "やさしい",
        "cleanReading": "やさしい",
        "romaji": "yasashii",
        "meaning": "သဘောကောင်းသော"
      },
      {
        "word": "優勝(する)",
        "cleanWord": "優勝",
        "reading": "ゆうしょう(する)",
        "cleanReading": "ゆうしょう",
        "romaji": "yuushou",
        "meaning": "အနိုင်ရသည်၊ ဗိုလ်ဆွဲသည်"
      },
      {
        "word": "優先席",
        "cleanWord": "優先席",
        "reading": "ゆうせんせき",
        "cleanReading": "ゆうせんせき",
        "romaji": "yuusenseki",
        "meaning": "ဦးစားပေးထိုင်ခုံ"
      },
      {
        "word": "女優",
        "cleanWord": "女優",
        "reading": "じょゆう",
        "cleanReading": "じょゆう",
        "romaji": "joyuu",
        "meaning": "မင်းသမီး"
      }
    ],
    "sentences": [
      {
        "jp": "近所のおばあさんはいつも笑顔でとても優しい人です。",
        "furigana": "きんじょ の おばあさん は いつも えがお で とても やさしい ひと です。",
        "mm": "အိမ်နီးချင်းအဘွားသည် အမြဲတမ်းအပြုံးမျက်နှာနှင့် အလွန်ကြင်နာသဘောကောင်းသူဖြစ်သည်။"
      },
      {
        "jp": "私たちの高校のサッカー部が県大会で初めて優勝しました。",
        "furigana": "わたしたち の こうこう の さっかーぶ が けん たいかい で はじめて ゆうしょう しました。",
        "mm": "ကျွန်ုပ်တို့အထက်တန်းကျောင်း ဘောလုံးအသင်းသည် ခရိုင်ပြိုင်ပွဲတွင် ပထမဆုံးအကြိမ် ချန်ပီယံဖြစ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 215,
    "kanji": "司",
    "strokes": 5,
    "onyomi": "シ",
    "kunyomi": "—",
    "english": "MC, host, boss, superior",
    "romaji": "shi shikai joushi",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "司会",
        "cleanWord": "司会",
        "reading": "しかい",
        "cleanReading": "しかい",
        "romaji": "shikai",
        "meaning": "အခမ်းအနားမှူး"
      },
      {
        "word": "上司",
        "cleanWord": "上司",
        "reading": "じょうし",
        "cleanReading": "じょうし",
        "romaji": "joushi",
        "meaning": "အထက်အရာရှိ"
      }
    ],
    "sentences": [
      {
        "jp": "文化祭のステージで司会を任されて、とても緊張しました。",
        "furigana": "ぶんかさい の すてーじ で しかい を まかされて、とても きんちょう しました。",
        "mm": "ယဉ်ကျေးမှုပွဲတော် စင်မြင့်ထက်တွင် အခမ်းအနားမှူးတာဝန်ပေးခံရ၍ အလွန်စိတ်လှုပ်ရှားခဲ့သည်။"
      },
      {
        "jp": "仕事で分からないことがあったら、すぐ上司に報告して相談します。",
        "furigana": "しごと で わからない こと が あったら、すぐ じょうし に ほうこく して そうだん します。",
        "mm": "အလုပ်တွင် မသိသည့်အရာရှိပါက အထက်အရာရှိထံ ချက်ချင်းတင်ပြတိုင်ပင်သည်။"
      }
    ]
  },
  {
    "id": 216,
    "kanji": "皆",
    "strokes": 9,
    "onyomi": "—",
    "kunyomi": "みな ・ みんな",
    "english": "everyone, all, everybody",
    "romaji": "mina minna minasama minasan",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "皆",
        "cleanWord": "皆",
        "reading": "みんな",
        "cleanReading": "みんな",
        "romaji": "minna",
        "meaning": "အားလုံး"
      },
      {
        "word": "皆様",
        "cleanWord": "皆様",
        "reading": "みなさま",
        "cleanReading": "みなさま",
        "romaji": "minasama",
        "meaning": "အားလုံး"
      },
      {
        "word": "皆さん",
        "cleanWord": "皆さん",
        "reading": "みなさん",
        "cleanReading": "みなさん",
        "romaji": "minasan",
        "meaning": "အားလုံး"
      }
    ],
    "sentences": [
      {
        "jp": "久しぶりに家族皆で集まっておいしいすき焼きを食べました。",
        "furigana": "ひさしぶり に かぞく みんな で あつまって おいしい すきやき を たべました。",
        "mm": "မတွေ့တာကြာပြီဖြစ်သော မိသားစုအားလုံးစုဝေး၍ အရသာရှိသော ဆူကီယာကီဟင်း အတူစားခဲ့ကြသည်။"
      },
      {
        "jp": "本日はお忙しい中お越しいただき、皆様に心より感謝いたします。",
        "furigana": "ほんじつ は おいそがしい なか おこし いただき、みなさま に こころ より かんしゃ いたします。",
        "mm": "ယနေ့ အလုပ်များသည့်ကြားမှ ကြွရောက်ပေးကြသော လူကြီးမင်းများအားလုံးကို လှိုက်လှဲစွာကျေးဇူးတင်ပါသည်။"
      }
    ]
  },
  {
    "id": 217,
    "kanji": "紹",
    "strokes": 11,
    "onyomi": "ショウ",
    "kunyomi": "—",
    "english": "introduce, self-introduction",
    "romaji": "shou shoukai jikoshoukai",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "紹介(する)",
        "cleanWord": "紹介",
        "reading": "しょうかい(する)",
        "cleanReading": "しょうかい",
        "romaji": "shoukai",
        "meaning": "မိတ်ဆက်သည်"
      },
      {
        "word": "自己紹介",
        "cleanWord": "自己紹介",
        "reading": "じこしょうかい",
        "cleanReading": "じこしょうかい",
        "romaji": "jikoshoukai",
        "meaning": "မိမိကိုယ်ကိုမိတ်ဆက်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "先輩が私に親切な不動産屋さんを紹介してくれました。",
        "furigana": "せんぱい が わたし に しんせつ な ふどうさんやさん を しょうかい して くれました。",
        "mm": "စီနီယာက ကျွန်တော့်အား သဘောကောင်းသော အိမ်ခြံမြေအကျိုးဆောင်ဆိုင်ကို မိတ်ဆက်ပေးခဲ့သည်။"
      },
      {
        "jp": "新しいクラスの初日に、一人ずつ日本語で自己紹介をしました。",
        "furigana": "あたらしい くらす の しょにち に、ひとり ずつ にほんご で じこ しょうかい を しました。",
        "mm": "အတန်းအသစ်၏ ပထမဆုံးနေ့တွင် တစ်ဦးချင်းစီ ဂျပန်ဘာသာဖြင့် ကိုယ့်ကိုယ်ကိုယ် မိတ်ဆက်ခဲ့ကြသည်။"
      }
    ]
  },
  {
    "id": 218,
    "kanji": "協",
    "strokes": 8,
    "onyomi": "キョウ",
    "kunyomi": "—",
    "english": "cooperate, collaboration",
    "romaji": "kyou kyouryoku",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "協力(する)",
        "cleanWord": "協力",
        "reading": "きょうりょく(する)",
        "cleanReading": "きょうりょく",
        "romaji": "kyouryoku",
        "meaning": "ပူးပေါင်းကူညီသည်"
      }
    ],
    "sentences": [
      {
        "jp": "クラス全員の協力のおかげで、学園祭の模擬店が大成功しました。",
        "furigana": "くらす ぜんいん の きょうりょく の おかげ で、がくえんさい の もぎてん が だいせいこう しました。",
        "mm": "တစ်တန်းလုံး၏ ပူးပေါင်းဆောင်ရွက်မှုကျေးဇူးကြောင့် ကျောင်းပွဲတော်ဆိုင်ခန်း အကြီးအကျယ်အောင်မြင်ခဲ့သည်။"
      },
      {
        "jp": "地域の清掃活動に多くの住民が協力してくれました。",
        "furigana": "ちいき の せいそう かつどう に おおく の じゅうみん が きょうりょく して くれました。",
        "mm": "ရပ်ကွက်သန့်ရှင်းရေးလှုပ်ရှားမှုတွင် ဒေသခံပြည်သူများစွာ ဝိုင်းဝန်းပူးပေါင်းကူညီခဲ့ကြသည်။"
      }
    ]
  },
  {
    "id": 219,
    "kanji": "祝",
    "strokes": 9,
    "onyomi": "シュク",
    "kunyomi": "いわ-う",
    "english": "celebrate, congratulate, national holiday",
    "romaji": "shuku iwau shukujitsu",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "祝う",
        "cleanWord": "祝う",
        "reading": "いわう",
        "cleanReading": "いわう",
        "romaji": "iwau",
        "meaning": "ဂုဏ်ပြုသည်"
      },
      {
        "word": "祝日",
        "cleanWord": "祝日",
        "reading": "しゅくじつ",
        "cleanReading": "しゅくじつ",
        "romaji": "shukujitsu",
        "meaning": "အများပြည်သူဆိုင်ရာပိတ်ရက်၊ နေ့ကြီးရက်ကြီးပိတ်ရက်"
      }
    ],
    "sentences": [
      {
        "jp": "週末に友達の合格を祝うためにレストランを予約しました。",
        "furigana": "しゅうまつ に ともだち の ごうかく を いわう ため に れすとらん を よやく しました。",
        "mm": "စနေတနင်္ဂနွေတွင် သူငယ်ချင်းစာမေးပွဲအောင်မြင်ခြင်းအတွက် ဂုဏ်ပြုရန် စားသောက်ဆိုင် ကြိုတင်မှာထားသည်။"
      },
      {
        "jp": "来週の月曜日は祝日なので、三連休になります。",
        "furigana": "らいしゅう の げつようび は しゅくじつ なので、さんれんきゅう に なります。",
        "mm": "လာမည့်တနင်္လာနေ့သည် အများပြည်သူရုံးပိတ်ရက်ဖြစ်သောကြောင့် ၃ ရက်ဆက်တိုက် ပိတ်ရက်ရမည်။"
      }
    ]
  },
  {
    "id": 220,
    "kanji": "記",
    "strokes": 10,
    "onyomi": "キ",
    "kunyomi": "—",
    "english": "article, reporter, fill in, diary, memorize",
    "romaji": "ki kiji kisha kinyuu kigou nikki anki",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "記事",
        "cleanWord": "記事",
        "reading": "きじ",
        "cleanReading": "きじ",
        "romaji": "kiji",
        "meaning": "သတင်းဆောင်းပါး"
      },
      {
        "word": "記者",
        "cleanWord": "記者",
        "reading": "きしゃ",
        "cleanReading": "きしゃ",
        "romaji": "kisha",
        "meaning": "သတင်းထောက်"
      },
      {
        "word": "記入(する)",
        "cleanWord": "記入",
        "reading": "きにゅう(する)",
        "cleanReading": "きにゅう",
        "romaji": "kinyuu",
        "meaning": "ရေးသွင်းသည်"
      },
      {
        "word": "記号",
        "cleanWord": "記号",
        "reading": "きごう",
        "cleanReading": "きごう",
        "romaji": "kigou",
        "meaning": "သင်္ကေတ"
      },
      {
        "word": "日記",
        "cleanWord": "日記",
        "reading": "にっき",
        "cleanReading": "にっき",
        "romaji": "nikki",
        "meaning": "နေ့စဉ်မှတ်တမ်း၊ ဒိုင်ယာရီ"
      },
      {
        "word": "暗記(する)",
        "cleanWord": "暗記",
        "reading": "あんき(する)",
        "cleanReading": "あんき",
        "romaji": "anki",
        "meaning": "အလွတ်ကျက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "今朝の新聞に日本の新しい電車についての記事が載っていました。",
        "furigana": "けさ の しんぶん に にほん の あたらしい でんしゃ について の きじ が のって いました。",
        "mm": "ယနေ့မနက် သတင်းစာတွင် ဂျပန်နိုင်ငံ၏ ရထားအသစ်အကြောင်း ဆောင်းပါးတစ်ပုဒ် ပါရှိခဲ့သည်။"
      },
      {
        "jp": "新聞社の記者が地元の有名なパン屋さんを取材していました。",
        "furigana": "しんぶんしゃ の きしゃ が じもと の ゆうめい な ぱんやさん を しゅざい して いました。",
        "mm": "သတင်းစာတိုက်မှ သတင်းထောက်က ဒေသခံနာမည်ကြီး ပေါင်မုန့်ဆိုင်ကို အင်တာဗျူးမေးမြန်းနေခဲ့သည်။"
      }
    ]
  },
  {
    "id": 221,
    "kanji": "録",
    "strokes": 16,
    "onyomi": "ロク",
    "kunyomi": "—",
    "english": "record, audio recording, video recording",
    "romaji": "roku kiroku rokuon rokuga shinkiroku",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "記録(する)",
        "cleanWord": "記録",
        "reading": "きろく(する)",
        "cleanReading": "きろく",
        "romaji": "kiroku",
        "meaning": "မှတ်တမ်းတင်သည်၊ စံချိန်တင်သည်"
      },
      {
        "word": "録音(する)",
        "cleanWord": "録音",
        "reading": "ろくおん(する)",
        "cleanReading": "ろくおん",
        "romaji": "rokuon",
        "meaning": "အသံသွင်းသည်"
      },
      {
        "word": "録画(する)",
        "cleanWord": "録画",
        "reading": "ろくが(する)",
        "cleanReading": "ろくが",
        "romaji": "rokuga",
        "meaning": "ရုပ်သံကူးယူသည်"
      },
      {
        "word": "新記録",
        "cleanWord": "新記録",
        "reading": "しんきろく",
        "cleanReading": "しんきろく",
        "romaji": "shinkiroku",
        "meaning": "စံချိန်သစ်"
      }
    ],
    "sentences": [
      {
        "jp": "毎日の勉強時間をアプリに記録すると、やる気が続きます。",
        "furigana": "まいにち の べんきょう じかん を あぷり に きろく する と、やるき が つづきます。",
        "mm": "နေ့စဉ်စာကျက်ချိန်ကို အက်ပ်ထဲတွင် မှတ်တမ်းတင်ထားပါက စိတ်ဓာတ်တက်ကြွမှု ဆက်လက်ရှိနေသည်။"
      },
      {
        "jp": "発音を確認するために、自分の日本語をスマホで録音して聞きました。",
        "furigana": "はつおん を かくにん する ため に、じぶん の にほんご を すまほ で ろくおん して ききました。",
        "mm": "အသံထွက်စစ်ဆေးရန်အတွက် မိမိ၏ဂျပန်စကားပြောကို ဖုန်းဖြင့်အသံသွင်း၍ ပြန်နားထောင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 222,
    "kanji": "団",
    "strokes": 6,
    "onyomi": "ダン",
    "kunyomi": "—",
    "english": "group, organization, housing complex",
    "romaji": "dan dantai danchi shuudan",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "団体",
        "cleanWord": "団体",
        "reading": "だんたい",
        "cleanReading": "だんたい",
        "romaji": "dantai",
        "meaning": "အသင်းအဖွဲ့၊ အဖွဲ့အစည်း"
      },
      {
        "word": "団地",
        "cleanWord": "団地",
        "reading": "だんち",
        "cleanReading": "だんち",
        "romaji": "danchi",
        "meaning": "စုပေါင်းအိမ်ရာ"
      },
      {
        "word": "集団",
        "cleanWord": "集団",
        "reading": "しゅうだん",
        "cleanReading": "しゅうだん",
        "romaji": "shuudan",
        "meaning": "လူအုပ်စု"
      }
    ],
    "sentences": [
      {
        "jp": "二十人以上の団体で利用すると、美術館の入場料が安くなります。",
        "furigana": "にじゅうにん いじょう の だんたい で りよう する と、びじゅつかん の にゅうじょうりょう が やすく なります。",
        "mm": "လူ ၂၀ နှင့်အထက် အဖွဲ့လိုက်လာရောက်ပါက အနုပညာပြတိုက် ဝင်ကြေးသက်သာသွားသည်။"
      },
      {
        "jp": "子どものころは公園のそばにある大きな団地に住んでいました。",
        "furigana": "こども の ころ は こうえん の そば に ある おおきな だんち に すんで いました。",
        "mm": "ငယ်စဉ်က ပန်းခြံအနီးရှိ ကြီးမားသော အိမ်ရာတိုက်တန်းကြီးတွင် နေထိုင်ခဲ့ဖူးသည်။"
      }
    ]
  },
  {
    "id": 223,
    "kanji": "賞",
    "strokes": 15,
    "onyomi": "ショウ",
    "kunyomi": "—",
    "english": "prize, award, reward, Nobel Prize",
    "romaji": "shou shouhin shoukin no-berushou",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "賞品",
        "cleanWord": "賞品",
        "reading": "しょうひん",
        "cleanReading": "しょうひん",
        "romaji": "shouhin",
        "meaning": "ဆုပစ္စည်း"
      },
      {
        "word": "賞金",
        "cleanWord": "賞金",
        "reading": "しょうきん",
        "cleanReading": "しょうきん",
        "romaji": "shoukin",
        "meaning": "ဆုကြေးငွေ"
      },
      {
        "word": "ノーベル賞",
        "cleanWord": "ノーベル賞",
        "reading": "ノーベルしょう",
        "cleanReading": "ノーベルしょう",
        "romaji": "no-berushou",
        "meaning": "နိုဘယ်ဆု"
      }
    ],
    "sentences": [
      {
        "jp": "商店街のくじ引きで一等が当たり、豪華な賞品をもらいました。",
        "furigana": "しょうてんがい の くじびき で いっとう が あたり、ごうか な しょうひん を もらいました。",
        "mm": "ဈေးတန်းကံစမ်းမဲတွင် ပထမဆုပေါက်၍ ခမ်းနားသော ဆုလက်ဆောင်ပစ္စည်း ရရှိခဲ့သည်။"
      },
      {
        "jp": "写真コンテストで入賞し、賞金の三万円で新しいレンズを買いました。",
        "furigana": "しゃしん こんてすと で にゅうしょう し、しょうきん の さんまんえん で あたらしい れんず を かいました。",
        "mm": "ဓာတ်ပုံပြိုင်ပွဲတွင် ဆုရရှိ၍ ဆုငွေယန်း ၃ သောင်းဖြင့် ကင်မရာမှန်ဘီလူးအသစ် ဝယ်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 224,
    "kanji": "幸",
    "strokes": 8,
    "onyomi": "コウ",
    "kunyomi": "しあわ-せ",
    "english": "happiness, happy, fortunate, unlucky",
    "romaji": "kou shiawase fukou kouun",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "幸せ(な)",
        "cleanWord": "幸せ",
        "reading": "しあわせ(な)",
        "cleanReading": "しあわせ",
        "romaji": "shiawase",
        "meaning": "ချမ်းသာသုခရှိသော၊ စိတ်ချမ်းသာသော"
      },
      {
        "word": "不幸(な)",
        "cleanWord": "不幸",
        "reading": "ふこう(な)",
        "cleanReading": "ふこう",
        "romaji": "fukou",
        "meaning": "ဆင်းရဲဒုက္ခခံရသော"
      },
      {
        "word": "幸運(な)",
        "cleanWord": "幸運",
        "reading": "こううん(な)",
        "cleanReading": "こううん",
        "romaji": "kouun",
        "meaning": "ကံကောင်းသော"
      }
    ],
    "sentences": [
      {
        "jp": "家族みんなが健康で笑い合える毎日が一番の幸せです。",
        "furigana": "かぞく みんな が けんこう で わらいあえる まいにち が いちばん の しあわせ です。",
        "mm": "မိသားစုအားလုံး ကျန်းမာပြီး အတူရယ်မောနိုင်သော နေ့ရက်တိုင်းသည် အကြီးမားဆုံးပျော်ရွှင်မှု ဖြစ်သည်။"
      },
      {
        "jp": "不幸な事故が二度と起きないように、安全対策を見直しました。",
        "furigana": "ふこう な じこ が にどと おきない よう に、あんぜん たいさく を みなおしました。",
        "mm": "ကံဆိုးသောမတော်တဆမှု နောက်တစ်ကြိမ်မဖြစ်ပွားစေရန် ဘေးကင်းရေးအစီအမံများကို ပြန်လည်သုံးသပ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 225,
    "kanji": "喜",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "よろこ-ぶ",
    "english": "rejoice, be glad, joy, delight",
    "romaji": "yorokobu yorokobi",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "喜ぶ",
        "cleanWord": "喜ぶ",
        "reading": "よろこぶ",
        "cleanReading": "よろこぶ",
        "romaji": "yorokobu",
        "meaning": "ဝမ်းသာသည်"
      },
      {
        "word": "喜び",
        "cleanWord": "喜び",
        "reading": "よろこび",
        "cleanReading": "よろこび",
        "romaji": "yorokobi",
        "meaning": "ဝမ်းသာမှု၊ ပျော်ရွှင်မှု၊ ပီတိ"
      }
    ],
    "sentences": [
      {
        "jp": "試験に合格したと伝えたら、両親がとても喜ぶ顔が見られました。",
        "furigana": "しけん に ごうかく した と つたえたら、りょうしん が とても よろこぶ かお が みられました。",
        "mm": "စာမေးပွဲအောင်မြင်ကြောင်း ပြောပြလိုက်ရာ မိဘနှစ်ပါး၏ အလွန်ဝမ်းသာပျော်ရွှင်သော မျက်နှာကို မြင်တွေ့ခဲ့ရသည်။"
      },
      {
        "jp": "長い努力のあとに得られる喜びは言葉では表せないほどです。",
        "furigana": "ながい どりょく の あと に えられる よろこび は ことば では あらわせない ほど です。",
        "mm": "အချိန်ကြာမြင့်စွာ ကြိုးစားပြီးနောက် ရရှိသောဝမ်းမြောက်မှုသည် စကားလုံးဖြင့် မဖော်ပြနိုင်လောက်အောင်ပင်။"
      }
    ]
  },
  {
    "id": 226,
    "kanji": "笑",
    "strokes": 10,
    "onyomi": "—",
    "kunyomi": "わら-う ・ え-む",
    "english": "laugh, smile, smiling face",
    "romaji": "warau emu warai egao",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "笑う",
        "cleanWord": "笑う",
        "reading": "わらう",
        "cleanReading": "わらう",
        "romaji": "warau",
        "meaning": "ရယ်မောသည်"
      },
      {
        "word": "笑い",
        "cleanWord": "笑い",
        "reading": "わらい",
        "cleanReading": "わらい",
        "romaji": "warai",
        "meaning": "ရယ်မောခြင်း"
      },
      {
        "word": "笑顔",
        "cleanWord": "笑顔",
        "reading": "えがお",
        "cleanReading": "えがお",
        "romaji": "egao",
        "meaning": "အပြုံးမျက်နှာ"
      }
    ],
    "sentences": [
      {
        "jp": "面白いお笑い番組を見て、家族みんなで声を出して笑うのが好きです。",
        "furigana": "おもしろい おわらい ばんぐみ を みて、かぞく みんな で こえ を だして わらう の が すき です。",
        "mm": "ရယ်စရာဟာသတီဗီအစီအစဉ်ကြည့်ရင်း မိသားစုအားလုံး အသံထွက်ရယ်မောရသည်ကို နှစ်သက်သည်။"
      },
      {
        "jp": "明るい笑いが絶えない職場なので、毎日楽しく働けます。",
        "furigana": "あかるい わらい が たえない しょくば なので、まいにち たのしく はたらけます。",
        "mm": "ရွှင်လန်းသောရယ်မောသံများ မပြတ်ရှိနေသော လုပ်ငန်းခွင်ဖြစ်သဖြင့် နေ့စဉ်ပျော်ရွှင်စွာ အလုပ်လုပ်နိုင်သည်။"
      }
    ]
  },
  {
    "id": 227,
    "kanji": "涙",
    "strokes": 10,
    "onyomi": "—",
    "kunyomi": "なみだ",
    "english": "tears, cry",
    "romaji": "namida",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "涙",
        "cleanWord": "涙",
        "reading": "なみだ",
        "cleanReading": "なみだ",
        "romaji": "namida",
        "meaning": "မျက်ရည်"
      }
    ],
    "sentences": [
      {
        "jp": "感動的な映画のラストシーンを見て、思わず涙があふれました。",
        "furigana": "かんどうてき な えいが の らすと しーん を みて、おもわず なみだ が あふれました。",
        "mm": "စိတ်လှုပ်ရှားဖွယ် ရုပ်ရှင်၏နောက်ဆုံးဇာတ်ဝင်ခန်းကို ကြည့်၍ အမှတ်မထင် မျက်ရည်များစီးကျလာခဲ့သည်။"
      },
      {
        "jp": "玉ねぎを細かく切っていたら、目にしみて涙が止まりませんでした。",
        "furigana": "たまねぎ を こまかく きって いたら、め に しみて なみだ が とまりません でした。",
        "mm": "ကြက်သွန်နီကို သေးသေးလှီးနေစဉ် မျက်စိစပ်၍ မျက်ရည်မရပ်တော့ဘဲ ကျနေခဲ့သည်။"
      }
    ]
  },
  {
    "id": 228,
    "kanji": "流",
    "strokes": 10,
    "onyomi": "リュウ",
    "kunyomi": "なが-れ",
    "english": "flow, pour, fashion, trend, first-class",
    "romaji": "ryuu nagare nagareru nagasu ryuukou ichiryuu",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "(~が)流れる",
        "cleanWord": "流れる",
        "reading": "(~が)ながれる",
        "cleanReading": "ながれる",
        "romaji": "nagareru",
        "meaning": "ရေစီးသည်၊ စီးဆင်းသည်"
      },
      {
        "word": "(~を)流す",
        "cleanWord": "流す",
        "reading": "(~を)ながす",
        "cleanReading": "ながす",
        "romaji": "nagasu",
        "meaning": "ရေသွန်သည်၊ ရေမျှောသည်"
      },
      {
        "word": "流れ",
        "cleanWord": "流れ",
        "reading": "ながれ",
        "cleanReading": "ながれ",
        "romaji": "nagare",
        "meaning": "ရေစီးခြင်း၊ စီးဆင်းခြင်း"
      },
      {
        "word": "流行(する)",
        "cleanWord": "流行",
        "reading": "りゅうこう(する)",
        "cleanReading": "りゅうこう",
        "romaji": "ryuukou",
        "meaning": "ခေတ်စားသည်၊ ရေပန်းစားသည်"
      },
      {
        "word": "一流",
        "cleanWord": "一流",
        "reading": "いちりゅう",
        "cleanReading": "いちりゅう",
        "romaji": "ichiryuu",
        "meaning": "ပထမတန်းစား"
      }
    ],
    "sentences": [
      {
        "jp": "この町の真ん中をきれいな水が流れる大きな川が通っています。",
        "furigana": "この まち の まんなか を きれい な みず が ながれる おおきな かわ が とおって います。",
        "mm": "ဤမြို့၏အလယ်တည့်တည့်တွင် ကြည်လင်သောရေစီးဆင်းနေသည့် မြစ်ကြီးတစ်စင်း ဖြတ်သန်းသွားသည်။"
      },
      {
        "jp": "カフェの中で心地よいジャズの音楽を流す工夫をしています。",
        "furigana": "かふぇ の なか で ここちよい じゃず の おんがく を ながす くふう を して います。",
        "mm": "ကော်ဖီဆိုင်အတွင်း၌ စိတ်ချမ်းမြေ့ဖွယ် ဂျက်ဇ်ဂီတဖွင့်ထားရန် စီစဉ်ထားသည်။"
      }
    ]
  },
  {
    "id": 229,
    "kanji": "泣",
    "strokes": 8,
    "onyomi": "—",
    "kunyomi": "な-く",
    "english": "cry, weep",
    "romaji": "naku",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "泣く",
        "cleanWord": "泣く",
        "reading": "なく",
        "cleanReading": "なく",
        "romaji": "naku",
        "meaning": "ငိုသည်"
      },
      {
        "word": "★鳴く",
        "cleanWord": "鳴く",
        "reading": "なく",
        "cleanReading": "なく",
        "romaji": "naku",
        "meaning": "အော်မြည်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "夜中に赤ちゃんが泣く声で起きて、ミルクを作ってあげました。",
        "furigana": "よなか に あかちゃん が なく こえ で おきて、みるく を つくって あげました。",
        "mm": "ညသန်းခေါင်ယံတွင် ကလေးငိုသံကြောင့် နိုးလာပြီး နို့ဖျော်တိုက်ပေးခဲ့သည်။"
      },
      {
        "jp": "卒業式で友達と別れるのが寂しくて、思わず泣いてしまいました。",
        "furigana": "そつぎょうしき で ともだち と わかれる の が さびしくて、おもわず ないて しまいました。",
        "mm": "ကျောင်းဆင်းပွဲတွင် သူငယ်ချင်းများနှင့်ခွဲရမည်ကို ဝမ်းနည်း၍ အမှတ်မထင် ငိုမိသွားခဲ့သည်။"
      }
    ]
  },
  {
    "id": 230,
    "kanji": "悲",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "かな-しむ ・ かな-しい",
    "english": "sad, sorrow, grieve",
    "romaji": "kanashimu kanashii kanashimi",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "悲しい",
        "cleanWord": "悲しい",
        "reading": "かなしい",
        "cleanReading": "かなしい",
        "romaji": "kanashii",
        "meaning": "ဝမ်းနည်းသော"
      },
      {
        "word": "悲しむ",
        "cleanWord": "悲しむ",
        "reading": "かなしむ",
        "cleanReading": "かなしむ",
        "romaji": "kanashimu",
        "meaning": "ဝမ်းနည်းသည်"
      },
      {
        "word": "悲しみ",
        "cleanWord": "悲しみ",
        "reading": "かなしみ",
        "cleanReading": "かなしみ",
        "romaji": "kanashimi",
        "meaning": "ဝမ်းနည်းမှု၊ ဝမ်းနည်းခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "かわいがっていたペットがいなくなって、とても悲しい気持ちです。",
        "furigana": "かわいがって いた ぺっと が いなく なって、とても かなしい きもち です。",
        "mm": "ချစ်ခင်ခဲ့ရသော အိမ်မွေးတိရစ္ဆာန်လေး ပျောက်ဆုံးသွားသဖြင့် အလွန်ဝမ်းနည်းကြေကွဲမိသည်။"
      },
      {
        "jp": "いつまでも悲しむだけでなく、前向きに歩き出そうと決めました。",
        "furigana": "いつまでも かなしむ だけ で なく、まえむき に あるきだそう と きめました。",
        "mm": "အမြဲတမ်း ဝမ်းနည်းပူဆွေးနေရုံသာမက အကောင်းမြင်စိတ်ဖြင့် ရှေ့ဆက်လျှောက်ရန် ဆုံးဖြတ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 231,
    "kanji": "怒",
    "strokes": 9,
    "onyomi": "—",
    "kunyomi": "おこ-る ・ いか-り",
    "english": "get angry, anger, rage, yell",
    "romaji": "okoru ikari donaru",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "怒る",
        "cleanWord": "怒る",
        "reading": "おこる",
        "cleanReading": "おこる",
        "romaji": "okoru",
        "meaning": "စိတ်ဆိုးသည်၊ ဒေါသထွက်သည်"
      },
      {
        "word": "怒り",
        "cleanWord": "怒り",
        "reading": "いかり",
        "cleanReading": "いかり",
        "romaji": "ikari",
        "meaning": "ဒေါသ"
      },
      {
        "word": "怒鳴る",
        "cleanWord": "怒鳴る",
        "reading": "どなる",
        "cleanReading": "どなる",
        "romaji": "donaru",
        "meaning": "မာန်မဲသည်"
      }
    ],
    "sentences": [
      {
        "jp": "普段は優しい先生でも、宿題を忘れるとさすがに怒ることがあります。",
        "furigana": "ふだん は やさしい せんせい でも、しゅくだい を わすれる と さすが に おこる こと が あります。",
        "mm": "ပုံမှန်အားဖြင့် သဘောကောင်းသောဆရာပင်လျှင် အိမ်စာမေ့ပါက စိတ်ဆိုးတတ်သည်။"
      },
      {
        "jp": "深呼吸をして怒りを静めてから、冷静に話し合いました。",
        "furigana": "しんこきゅう を して いかり を しずめて から、れいせい に はなしあいました。",
        "mm": "အသက်ပြင်းပြင်းရှူ၍ ဒေါသကိုဖြေလျှော့ပြီးမှ တည်ငြိမ်စွာ ဆွေးနွေးပြောဆိုခဲ့သည်။"
      }
    ]
  },
  {
    "id": 232,
    "kanji": "苦",
    "strokes": 8,
    "onyomi": "ク",
    "kunyomi": "くる-しむ ・ くる-しい ・ にが-い",
    "english": "suffer, painful, bitter, hardship, weak point",
    "romaji": "ku kurushimu kurushii nigai kurou kutsuu kujou nigate",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "苦しむ",
        "cleanWord": "苦しむ",
        "reading": "くるしむ",
        "cleanReading": "くるしむ",
        "romaji": "kurushimu",
        "meaning": "ဝေဒနာခံစားသည်၊ စိတ်သောကရောက်ပြီးစိတ်ညစ်သည်"
      },
      {
        "word": "苦しい",
        "cleanWord": "苦しい",
        "reading": "くるしい",
        "cleanReading": "くるしい",
        "romaji": "kurushii",
        "meaning": "ဆင်းရဲပင်ပန်းသော၊ ဝေဒနာရှိသော၊ စိတ်သောကရှိသော"
      },
      {
        "word": "苦い",
        "cleanWord": "苦い",
        "reading": "にがい",
        "cleanReading": "にがい",
        "romaji": "nigai",
        "meaning": "ခါးသော"
      },
      {
        "word": "苦労(する)",
        "cleanWord": "苦労",
        "reading": "くろう(する)",
        "cleanReading": "くろう",
        "romaji": "kurou",
        "meaning": "ဒုက္ခခံသည်၊ ပင်ပန်းဆင်းရဲသည်"
      },
      {
        "word": "苦痛",
        "cleanWord": "苦痛",
        "reading": "くつう",
        "cleanReading": "くつう",
        "romaji": "kutsuu",
        "meaning": "ဝေဒနာ"
      },
      {
        "word": "苦情",
        "cleanWord": "苦情",
        "reading": "くじょう",
        "cleanReading": "くじょう",
        "romaji": "kujou",
        "meaning": "တိုင်တန်းခြင်း၊ ညည်းညူခြင်း"
      },
      {
        "word": "苦手(な)",
        "cleanWord": "苦手",
        "reading": "にがて(な)",
        "cleanReading": "にがて",
        "romaji": "nigate",
        "meaning": "ညံ့ဖျင်းသော"
      }
    ],
    "sentences": [
      {
        "jp": "毎年春になると、ひどい花粉症に苦しむ人がたくさんいます。",
        "furigana": "まいとし はる に なる と、ひどい かふんしょう に くるしむ ひと が たくさん います。",
        "mm": "နှစ်စဉ်နွေဦးရာသီရောက်တိုင်း ပြင်းထန်သော ဝတ်မှုန်ဓာတ်မတည့်ရောဂါဖြင့် ဒုက္ခခံစားရသူ များစွာရှိသည်။"
      },
      {
        "jp": "長い坂道を急いで走ったので、息がとても苦しいです。",
        "furigana": "ながい さかみち を いそいで はしった ので、いき が とても くるしい です。",
        "mm": "ရှည်လျားသောကုန်းတက်လမ်းကို အမြန်ပြေးတက်ခဲ့သဖြင့် အသက်ရှူအလွန်ကျပ်နေသည်။"
      }
    ]
  },
  {
    "id": 233,
    "kanji": "忘",
    "strokes": 7,
    "onyomi": "ボウ",
    "kunyomi": "わす-れる",
    "english": "forget, lost item, year-end party",
    "romaji": "bou wasureru wasuremono bounenkai",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "忘れる",
        "cleanWord": "忘れる",
        "reading": "わすれる",
        "cleanReading": "わすれる",
        "romaji": "wasureru",
        "meaning": "မေ့သည်"
      },
      {
        "word": "忘れ物",
        "cleanWord": "忘れ物",
        "reading": "わすれもの",
        "cleanReading": "わすれもの",
        "romaji": "wasuremono",
        "meaning": "မေ့ကျန်ပစ္စည်း"
      },
      {
        "word": "忘年会",
        "cleanWord": "忘年会",
        "reading": "ぼうねんかい",
        "cleanReading": "ぼうねんかい",
        "romaji": "bounenkai",
        "meaning": "နှစ်ကုန်ပါတီ"
      }
    ],
    "sentences": [
      {
        "jp": "一度覚えた漢字も使わないとすぐ忘れるので、毎日書いています。",
        "furigana": "いちど おぼえた かんじ も つかわない と すぐ わすれる ので、まいにち かいて います。",
        "mm": "တစ်ခါမှတ်မိပြီးသား ခန်းဂျီးပင်လျှင် မသုံးပါက အလွယ်တကူမေ့တတ်သောကြောင့် နေ့စဉ်ရေးကျင့်နေသည်။"
      },
      {
        "jp": "電車を降りるときは、網棚に忘れ物がないか確かめてください。",
        "furigana": "でんしゃ を おりる とき は、あみだな に わすれもの が ない か たしかめて ください。",
        "mm": "ရထားပေါ်မှဆင်းသည့်အခါ အပေါ်စင်တွင် ကျန်ခဲ့သောပစ္စည်းရှိမရှိ သေချာစစ်ဆေးပါ။"
      }
    ]
  },
  {
    "id": 234,
    "kanji": "忙",
    "strokes": 6,
    "onyomi": "—",
    "kunyomi": "いそが-しい",
    "english": "busy, occupied",
    "romaji": "isogashii",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "忙しい",
        "cleanWord": "忙しい",
        "reading": "いそがしい",
        "cleanReading": "いそがしい",
        "romaji": "isogashii",
        "meaning": "အလုပ်ရှုပ်သော"
      }
    ],
    "sentences": [
      {
        "jp": "十二月は仕事も家の用事も多くて、一年で最も忙しい時期です。",
        "furigana": "じゅうにがつ は しごと も いえ の ようじ も おおくて、いちねん で もっとも いそがしい じき です。",
        "mm": "ဒီဇင်ဘာလသည် အလုပ်ကောအိမ်ကိစ္စပါများ၍ တစ်နှစ်တာအတွင်း အလုပ်အများဆုံးအချိန်ဖြစ်သည်။"
      },
      {
        "jp": "どんなに忙しい日でも、朝ごはんは抜かずに食べるようにしています。",
        "furigana": "どんなに いそがしい ひ でも、あさごはん は ぬかず に たべる よう に して います。",
        "mm": "မည်မျှပင် အလုပ်များသောနေ့ဖြစ်စေ မနက်စာကိုတော့ မလွတ်ဘဲ စားဖြစ်အောင်စားသည်။"
      }
    ]
  },
  {
    "id": 235,
    "kanji": "残",
    "strokes": 10,
    "onyomi": "ザン",
    "kunyomi": "のこ-る ・ のこ-す",
    "english": "remain, leave behind, overtime, regrettable",
    "romaji": "zan nokoru nokosu nokori zangyou zannen",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "(~が)残る",
        "cleanWord": "残る",
        "reading": "(~が)のこる",
        "cleanReading": "のこる",
        "romaji": "nokoru",
        "meaning": "ကျန်သည်၊ ကြွင်းကျန်သည်"
      },
      {
        "word": "(~を)残す",
        "cleanWord": "残す",
        "reading": "(~を)のこす",
        "cleanReading": "のこす",
        "romaji": "nokosu",
        "meaning": "ချန်သည်"
      },
      {
        "word": "残り",
        "cleanWord": "残り",
        "reading": "のこり",
        "cleanReading": "のこり",
        "romaji": "nokori",
        "meaning": "အကြွင်းအကျန်"
      },
      {
        "word": "残業",
        "cleanWord": "残業",
        "reading": "ざんぎょう",
        "cleanReading": "ざんぎょう",
        "romaji": "zangyou",
        "meaning": "အချိန်ပိုအလုပ်လုပ်ခြင်း"
      },
      {
        "word": "残念(な)",
        "cleanWord": "残念",
        "reading": "ざんねん(な)",
        "cleanReading": "ざんねん",
        "romaji": "zannen",
        "meaning": "စိတ်မကောင်းဖြစ်သော"
      }
    ],
    "sentences": [
      {
        "jp": "少し早めに出たので、集合時間までまだ十五分ほど残る計算です。",
        "furigana": "すこし はやめ に でた ので、しゅうごう じかん まで まだ じゅうごふん ほど のこる けいさん です。",
        "mm": "အနည်းငယ်စောထွက်လာသောကြောင့် စုရပ်အချိန်အထိ ၁၅ မိနစ်ခန့် ကျန်ဦးမည်ဟု တွက်ချက်ရသည်။"
      },
      {
        "jp": "食べ物を無駄にせず、お皿の料理を残すことがないようにします。",
        "furigana": "たべもの を むだ に せず、おさら の りょうり を のこす こと が ない よう に します。",
        "mm": "အစားအစာကို မဖြုန်းတီးဘဲ ပန်းကန်ထဲမှဟင်းလျာများ မကျန်အောင် စားသုံးလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 236,
    "kanji": "念",
    "strokes": 8,
    "onyomi": "ネン",
    "kunyomi": "—",
    "english": "commemoration, souvenir, anniversary",
    "romaji": "nen kinen kinenhin kinenbi",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "記念",
        "cleanWord": "記念",
        "reading": "きねん",
        "cleanReading": "きねん",
        "romaji": "kinen",
        "meaning": "အမှတ်တရ"
      },
      {
        "word": "記念品",
        "cleanWord": "記念品",
        "reading": "きねんひん",
        "cleanReading": "きねんひん",
        "romaji": "kinenhin",
        "meaning": "အမှတ်တရပစ္စည်း"
      },
      {
        "word": "記念日",
        "cleanWord": "記念日",
        "reading": "きねんび",
        "cleanReading": "きねんび",
        "romaji": "kinenbi",
        "meaning": "အမှတ်တရနေ့"
      }
    ],
    "sentences": [
      {
        "jp": "卒業の記念にクラス全員で桜の木の下で写真を撮りました。",
        "furigana": "そつぎょう の きねん に くらす ぜんいん で さくら の き の した で しゃしん を とりました。",
        "mm": "ကျောင်းဆင်းအမှတ်တရအဖြစ် တစ်တန်းလုံး ချယ်ရီပင်အောက်တွင် ဓာတ်ပုံရိုက်ခဲ့ကြသည်။"
      },
      {
        "jp": "イベントの参加者全員に、オリジナルの記念品が配られました。",
        "furigana": "いべんと の さんかしゃ ぜんいん に、おりじなる の きねんひん が くばられました。",
        "mm": "ပွဲသို့တက်ရောက်သူအားလုံးအား အထူးအမှတ်တရလက်ဆောင်ပစ္စည်းများ ဝေငှပေးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 237,
    "kanji": "礼",
    "strokes": 5,
    "onyomi": "レイ",
    "kunyomi": "—",
    "english": "thanks, gratitude, bow, polite, rude",
    "romaji": "rei orei shitsurei",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "お礼",
        "cleanWord": "お礼",
        "reading": "おれい",
        "cleanReading": "おれい",
        "romaji": "orei",
        "meaning": "ကျေးဇူး"
      },
      {
        "word": "礼",
        "cleanWord": "礼",
        "reading": "れい",
        "cleanReading": "れい",
        "romaji": "rei",
        "meaning": "အရိုအသေပြုခြင်း"
      },
      {
        "word": "失礼(な)",
        "cleanWord": "失礼",
        "reading": "しつれい(な)",
        "cleanReading": "しつれい",
        "romaji": "shitsurei",
        "meaning": "ရိုင်းပြသော၊ ရိုင်းစိုင်းသော"
      },
      {
        "word": "失礼",
        "cleanWord": "失礼",
        "reading": "しつれい(する)",
        "cleanReading": "しつれい",
        "romaji": "shitsurei",
        "meaning": "တဆိတ်လောက်၊ ကျေးဇူးပြု၍"
      }
    ],
    "sentences": [
      {
        "jp": "引っ越しを手伝ってくれた友達にお礼として食事をごちそうしました。",
        "furigana": "ひっこし を てつだって くれた ともだち に おれい として しょくじ を ごちそう しました。",
        "mm": "အိမ်ပြောင်းကူပေးခဲ့သော သူငယ်ချင်းကို ကျေးဇူးတုံ့ပြန်သည့်အနေဖြင့် ထမင်းဝယ်ကျွေးခဲ့သည်။"
      },
      {
        "jp": "試合の前と後には、お互いに頭を下げて礼をします。",
        "furigana": "しあい の まえ と あと には、おたがい に あたま を さげて れい を します。",
        "mm": "ပြိုင်ပွဲမစမီနှင့် ပြီးဆုံးချိန်တွင် အချင်းချင်း ဦးညွှတ်အရိုအသေပေးကြသည်။"
      }
    ]
  },
  {
    "id": 238,
    "kanji": "慣",
    "strokes": 14,
    "onyomi": "カン",
    "kunyomi": "な-れる",
    "english": "get used to, custom, habit",
    "romaji": "kan nareru shuukan",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "(~に)慣れる",
        "cleanWord": "慣れる",
        "reading": "(~に)なれる",
        "cleanReading": "なれる",
        "romaji": "nareru",
        "meaning": "ကျင့်သားရသည်"
      },
      {
        "word": "習慣",
        "cleanWord": "習慣",
        "reading": "しゅうかん",
        "cleanReading": "しゅうかん",
        "romaji": "shuukan",
        "meaning": "ဓလေ့ထုံးစံ"
      }
    ],
    "sentences": [
      {
        "jp": "新しい職場にも三か月ほどで慣れることができて安心しました。",
        "furigana": "あたらしい しょくば にも さんかげつ ほど で なれる こと が できて あんしん しました。",
        "mm": "အလုပ်ခွင်အသစ်နှင့်လည်း သုံးလခန့်အတွင်း အသားကျသွားနိုင်ခဲ့၍ စိတ်အေးသွားသည်။"
      },
      {
        "jp": "毎朝起きたらコップ一杯の水を飲むのが私の健康習慣です。",
        "furigana": "まいあさ おきたら こっぷ いっぱい の みず を のむ の が わたし の けんこう しゅうかん です。",
        "mm": "မနက်တိုင်း အိပ်ရာနိုးသည်နှင့် ရေတစ်ခွက်သောက်ခြင်းသည် ကျွန်တော့်၏ကျန်းမာရေးအလေ့အကျင့်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 239,
    "kanji": "亡",
    "strokes": 3,
    "onyomi": "ボウ",
    "kunyomi": "な-くなる",
    "english": "pass away, die, death",
    "romaji": "bou nakunaru shibou",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "(~が)亡くなる",
        "cleanWord": "亡くなる",
        "reading": "(~が)なくなる",
        "cleanReading": "なくなる",
        "romaji": "nakunaru",
        "meaning": "သေဆုံးသည်"
      },
      {
        "word": "死亡(する)",
        "cleanWord": "死亡",
        "reading": "しぼう(する)",
        "cleanReading": "しぼう",
        "romaji": "shibou",
        "meaning": "သေဆုံးမှု"
      }
    ],
    "sentences": [
      {
        "jp": "大切な祖父が亡くなる前に残してくれた言葉を今でも覚えています。",
        "furigana": "たいせつ な そふ が なくなる まえ に のこして くれた ことば を いま でも おぼえて います。",
        "mm": "ချစ်ခင်ရသောအဘိုး မကွယ်လွန်မီ မှာကြားခဲ့သောစကားများကို ယနေ့တိုင် မှတ်မိနေဆဲဖြစ်သည်။"
      },
      {
        "jp": "安全運転の徹底により、交通事故による死亡件数が減少しました。",
        "furigana": "あんぜん うんてん の てってい に より、こうつう じこ に よる しぼう けんすう が げんしょう しました。",
        "mm": "ဘေးကင်းစွာမောင်းနှင်မှု တင်းကျပ်လိုက်နာခြင်းကြောင့် ယာဉ်မတော်တဆ သေဆုံးမှုအရေအတွက် လျော့ကျသွားသည်။"
      }
    ]
  },
  {
    "id": 240,
    "kanji": "伝",
    "strokes": 6,
    "onyomi": "デン",
    "kunyomi": "つた-わる ・ つた-える",
    "english": "convey, transmit, message, help",
    "romaji": "den tsutawaru tsutaeru dengon tetsudau",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "(~が)伝わる",
        "cleanWord": "伝わる",
        "reading": "(~が)つたわる",
        "cleanReading": "つたわる",
        "romaji": "tsutawaru",
        "meaning": "တဆင့်ပြောခံရသည်၊ သတင်းရသည်"
      },
      {
        "word": "(~を)伝える",
        "cleanWord": "伝える",
        "reading": "(~を)つたえる",
        "cleanReading": "つたえる",
        "romaji": "tsutaeru",
        "meaning": "တဆင့်ပြောသည်"
      },
      {
        "word": "伝言",
        "cleanWord": "伝言",
        "reading": "でんごん",
        "cleanReading": "でんごん",
        "romaji": "dengon",
        "meaning": "တဆင့်စကား"
      },
      {
        "word": "手伝う",
        "cleanWord": "手伝う",
        "reading": "てつだう",
        "cleanReading": "てつだう",
        "romaji": "tetsudau",
        "meaning": "ကူညီသည်"
      }
    ],
    "sentences": [
      {
        "jp": "丁寧な言葉づかいをすれば、感謝の気持ちがきっと相手に伝わるはずです。",
        "furigana": "ていねい な ことばづかい を すれば、かんしゃ の きもち が きっと あいて に つたわる はず です。",
        "mm": "ယဉ်ကျေးသောစကားအသုံးအနှုန်းဖြင့်ပြောပါက ကျေးဇူးတင်စိတ်သည် တစ်ဖက်လူထံ သေချာပေါက် ရောက်ရှိမည်ဖြစ်သည်။"
      },
      {
        "jp": "自分の考えをはっきり相手に伝える練習を続けています。",
        "furigana": "じぶん の かんがえ を はっきり あいて に つたえる れんしゅう を つづけて います。",
        "mm": "မိမိ၏အတွေးအမြင်ကို တစ်ဖက်လူထံ ရှင်းလင်းစွာပြောပြနိုင်ရန် ဆက်လက်လေ့ကျင့်နေသည်။"
      }
    ]
  },
  {
    "id": 241,
    "kanji": "感",
    "strokes": 13,
    "onyomi": "カン",
    "kunyomi": "—",
    "english": "feel, impression, emotion, moved, admire",
    "romaji": "kan kanjiru kanji kansou kanjou kandou kanshin kankaku",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "感じる",
        "cleanWord": "感じる",
        "reading": "かんじる",
        "cleanReading": "かんじる",
        "romaji": "kanjiru",
        "meaning": "ခံစားသည်"
      },
      {
        "word": "感じ",
        "cleanWord": "感じ",
        "reading": "かんじ",
        "cleanReading": "かんじ",
        "romaji": "kanji",
        "meaning": "ခံစားမှု"
      },
      {
        "word": "感想",
        "cleanWord": "感想",
        "reading": "かんそう",
        "cleanReading": "かんそう",
        "romaji": "kansou",
        "meaning": "ခံစားချက်"
      },
      {
        "word": "感情",
        "cleanWord": "感情",
        "reading": "かんじょう",
        "cleanReading": "かんじょう",
        "romaji": "kanjou",
        "meaning": "အာရုံခံစားမှု"
      },
      {
        "word": "感動(する)",
        "cleanWord": "感動",
        "reading": "かんどう(する)",
        "cleanReading": "かんどう",
        "romaji": "kandou",
        "meaning": "စိတ်လှုပ်ရှားသည်"
      },
      {
        "word": "感心(する)",
        "cleanWord": "感心",
        "reading": "かんしん(する)",
        "cleanReading": "かんしん",
        "romaji": "kanshin",
        "meaning": "စိတ်ထဲမှချီးကျူးခြင်း"
      },
      {
        "word": "感覚",
        "cleanWord": "感覚",
        "reading": "かんかく",
        "cleanReading": "かんかく",
        "romaji": "kankaku",
        "meaning": "ထိတွေ့ခံစားမှု"
      }
    ],
    "sentences": [
      {
        "jp": "朝夕の風が涼しくなり、少しずつ秋の訪れを感じるようになりました。",
        "furigana": "あさゆう の かぜ が すずしく なり、すこしずつ あき の おとずれ を かんじる よう に なりました。",
        "mm": "မနက်ညနေလေပြေများ အေးမြလာပြီး ဆောင်းဦးရာသီရောက်ရှိလာပြီကို တဖြည်းဖြည်း ခံစားလာရသည်။"
      },
      {
        "jp": "そのカフェは木を多く使っていて、とても落ち着いた感じです。",
        "furigana": "その かふぇ は き を おおく つかって いて、とても おちついた かんじ です。",
        "mm": "ထိုကော်ဖီဆိုင်သည် သစ်သားများစွာအသုံးပြုထား၍ အလွန်အေးချမ်းတည်ငြိမ်သော ခံစားချက်ပေးသည်။"
      }
    ]
  },
  {
    "id": 242,
    "kanji": "濃",
    "strokes": 16,
    "onyomi": "—",
    "kunyomi": "こ-い",
    "english": "thick, dark color, strong flavor",
    "romaji": "koi kosa",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "濃い",
        "cleanWord": "濃い",
        "reading": "こい",
        "cleanReading": "こい",
        "romaji": "koi",
        "meaning": "ပျစ်သော၊ အရောင်ရင့်သော"
      },
      {
        "word": "濃さ",
        "cleanWord": "濃さ",
        "reading": "こさ",
        "cleanReading": "こさ",
        "romaji": "kosa",
        "meaning": "အရင့်"
      }
    ],
    "sentences": [
      {
        "jp": "眠気を覚ますために、朝は濃いコーヒーを一杯飲みます。",
        "furigana": "ねむけ を さます ため に、あさ は こい こーひー を いっぱい のみます。",
        "mm": "အိပ်ငိုက်ပြေစေရန် မနက်ခင်းတွင် ကော်ဖီပျစ်ပျစ်တစ်ခွက် သောက်လေ့ရှိသည်။"
      },
      {
        "jp": "ラーメンのスープの濃さは好みに合わせて選べます。",
        "furigana": "らーめん の すーぷ の こさ は このみ に あわせて えらべます。",
        "mm": "ရာမန်ခေါက်ဆွဲဟင်းရည်၏ အပျစ်အကျဲအရသာကို မိမိအကြိုက်အလိုက် ရွေးချယ်နိုင်သည်။"
      }
    ]
  },
  {
    "id": 243,
    "kanji": "厚",
    "strokes": 9,
    "onyomi": "—",
    "kunyomi": "あつ-い",
    "english": "thick, thickness, cardboard",
    "romaji": "atsui atsusa atsugami",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "厚い",
        "cleanWord": "厚い",
        "reading": "あつい",
        "cleanReading": "あつい",
        "romaji": "atsui",
        "meaning": "ထူသော"
      },
      {
        "word": "厚さ",
        "cleanWord": "厚さ",
        "reading": "あつさ",
        "cleanReading": "あつさ",
        "romaji": "atsusa",
        "meaning": "အထူ"
      },
      {
        "word": "厚紙",
        "cleanWord": "厚紙",
        "reading": "あつがみ",
        "cleanReading": "あつがみ",
        "romaji": "atsugami",
        "meaning": "စာရွက်အထူ"
      }
    ],
    "sentences": [
      {
        "jp": "北海道へ行くので、厚いダウンコートを用意しました。",
        "furigana": "ほっかいどう へ いく ので、あつい だうん こーと を ようい しました。",
        "mm": "ဟော့ကိုင်းဒိုးသို့သွားမည်ဖြစ်သောကြောင့် ထူထဲသော ဆောင်းတွင်းအနွေးထည်ကြီး ပြင်ဆင်ထားသည်။"
      },
      {
        "jp": "この小説は厚さが三センチもあって、読みごたえがあります。",
        "furigana": "この しょうせつ は あつさ が さんせんち も あって、よみごたえ が あります。",
        "mm": "ဤဝတ္ထုစာအုပ်သည် အထူ ၃ စင်တီမီတာရှိပြီး ဖတ်ရကျိုးနပ်သည်။"
      }
    ]
  },
  {
    "id": 244,
    "kanji": "薄",
    "strokes": 16,
    "onyomi": "—",
    "kunyomi": "うす-い",
    "english": "thin, pale, weak, light",
    "romaji": "usui",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "薄い",
        "cleanWord": "薄い",
        "reading": "うすい",
        "cleanReading": "うすい",
        "romaji": "usui",
        "meaning": "ပါးသော"
      }
    ],
    "sentences": [
      {
        "jp": "健康のために、普段から少し薄い味付けの料理を心がけています。",
        "furigana": "けんこう の ため に、ふだん から すこし うすい あじつけ の りょうり を こころがけて います。",
        "mm": "ကျန်းမာရေးအတွက် ပုံမှန်အားဖြင့် အရသာအနည်းငယ်ပေါ့သော ဟင်းလျာများကို ဂရုစိုက်ချက်ပြုတ်သည်။"
      },
      {
        "jp": "春先は昼と夜の気温差が大きいので、薄いカーディガンが便利です。",
        "furigana": "はるさき は ひる と よる の きおんさ が おおきい ので、うすい かーでぃがん が べんり です。",
        "mm": "နွေဦးအစတွင် နေ့နှင့်ည အပူချိန်ကွာခြားချက်ကြီးသဖြင့် ပါးလွှာသောအပေါ်ထပ်အင်္ကျီတစ်ထည် ဆောင်ထားလျှင် အဆင်ပြေသည်။"
      }
    ]
  },
  {
    "id": 245,
    "kanji": "細",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "ほそ-い",
    "english": "thin, slender, fine, detailed",
    "romaji": "hosoi hosonagai komakai",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "細い",
        "cleanWord": "細い",
        "reading": "ほそい",
        "cleanReading": "ほそい",
        "romaji": "hosoi",
        "meaning": "ပိန်သော"
      },
      {
        "word": "細長い",
        "cleanWord": "細長い",
        "reading": "ほそながい",
        "cleanReading": "ほそながい",
        "romaji": "hosonagai",
        "meaning": "သေးသွယ်သော"
      },
      {
        "word": "細かい",
        "cleanWord": "細かい",
        "reading": "こまかい",
        "cleanReading": "こまかい",
        "romaji": "komakai",
        "meaning": "သေးနုပ်သော"
      }
    ],
    "sentences": [
      {
        "jp": "この古い町には車が一台通れるくらいの細い路地がたくさんあります。",
        "furigana": "この ふるい まち には くるま が いちだい とおれる くらい の ほそい ろじ が たくさん あります。",
        "mm": "ဤရှေးဟောင်းမြို့တွင် ကားတစ်စီးသာဝင်နိုင်ရုံ လမ်းကြားကျဉ်းလေးများစွာ ရှိသည်။"
      },
      {
        "jp": "日本は北から南へ細長い形をしている島国です。",
        "furigana": "にほん は きた から みなみ へ ほそながい かたち を して いる しまぐに です。",
        "mm": "ဂျပန်နိုင်ငံသည် မြောက်မှတောင်သို့ သွယ်လျရှည်လျားသော ပုံသဏ္ဌာန်ရှိသည့် ကျွန်းနိုင်ငံဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 246,
    "kanji": "適",
    "strokes": 14,
    "onyomi": "テキ",
    "kunyomi": "—",
    "english": "suitable, appropriate, proper",
    "romaji": "teki tekitou tekisetsu",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "適当",
        "cleanWord": "適当",
        "reading": "てきとう",
        "cleanReading": "てきとう",
        "romaji": "tekitou",
        "meaning": "သင့်တော်သော"
      },
      {
        "word": "適切(な)",
        "cleanWord": "適切",
        "reading": "てきせつ(な)",
        "cleanReading": "てきせつ",
        "romaji": "tekisetsu",
        "meaning": "သင့်လျော်သော၊ ဆီလျော်သော"
      }
    ],
    "sentences": [
      {
        "jp": "休みの日に散歩するのに適当な公園が近くにできて嬉しいです。",
        "furigana": "やすみ の ひ に さんぽ する のに てきとう な こうえん が ちかく に できて うれしい です。",
        "mm": "ပိတ်ရက်တွင် လမ်းလျှောက်ရန် သင့်လျော်သောပန်းခြံတစ်ခု အနီး၌ဖြစ်လာ၍ ဝမ်းသာမိသည်။"
      },
      {
        "jp": "状況に合わせて適切な敬語を使えるようになりたいです。",
        "furigana": "じょうきょう に あわせて てきせつ な けいご を つかえる よう に なりたい です。",
        "mm": "အခြေအနေနှင့်ကိုက်ညီစွာ သင့်လျော်သော ယဉ်ကျေးမှုစကား (Keigo) သုံးတတ်လိုပါသည်။"
      }
    ]
  },
  {
    "id": 247,
    "kanji": "遠",
    "strokes": 13,
    "onyomi": "エン",
    "kunyomi": "とお-い",
    "english": "far, distant, excursion, field trip",
    "romaji": "en tooi ensoku",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "遠い",
        "cleanWord": "遠い",
        "reading": "とおい",
        "cleanReading": "とおい",
        "romaji": "tooi",
        "meaning": "ဝေးသော"
      },
      {
        "word": "遠足",
        "cleanWord": "遠足",
        "reading": "えんそく",
        "cleanReading": "えんそく",
        "romaji": "ensoku",
        "meaning": "ပျော်ပွဲစားထွက်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "家から会社まで少し遠いですが、電車で本が読めるので苦になりません。",
        "furigana": "いえ から かいしゃ まで すこし とおい です が、でんしゃ で ほん が よめる ので く に なりません。",
        "mm": "အိမ်မှကုမ္ပဏီအထိ အနည်းငယ်ဝေးသော်လည်း ရထားပေါ်တွင် စာဖတ်နိုင်သောကြောင့် မပင်ပန်းပါ။"
      },
      {
        "jp": "小学生のころ、秋の遠足で近くの山へ登ったのを覚えています。",
        "furigana": "しょうがくせい の ころ、あき の えんそく で ちかく の やま へ のぼった の を おぼえて います。",
        "mm": "မူလတန်းကျောင်းသားဘဝက ဆောင်းဦးလေ့လာရေးခရီးဖြင့် အနီးရှိတောင်ပေါ်တက်ခဲ့သည်ကို မှတ်မိနေသည်။"
      }
    ]
  },
  {
    "id": 248,
    "kanji": "若",
    "strokes": 8,
    "onyomi": "—",
    "kunyomi": "わか-い",
    "english": "young, youth",
    "romaji": "wakai wakamono",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "若い",
        "cleanWord": "若い",
        "reading": "わかい",
        "cleanReading": "わかい",
        "romaji": "wakai",
        "meaning": "ငယ်ရွယ်သော"
      },
      {
        "word": "若者",
        "cleanWord": "若者",
        "reading": "わかもの",
        "cleanReading": "わかもの",
        "romaji": "wakamono",
        "meaning": "လူငယ်"
      }
    ],
    "sentences": [
      {
        "jp": "祖母は八十歳ですが、毎日散歩しているので気持ちがとても若いです。",
        "furigana": "そぼ は はちじゅっさい です が、まいにち さんぽ して いる ので きもち が とても わかい です。",
        "mm": "အဘွားသည် အသက် ၈၀ ရှိပြီဖြစ်သော်လည်း နေ့စဉ်လမ်းလျှောက်သဖြင့် စိတ်ဓာတ်အလွန်နုပျိုသည်။"
      },
      {
        "jp": "最近は新しいカフェを巡るのが若者の間で流行っています。",
        "furigana": "さいきん は あたらしい かふぇ を めぐる の が わかもの の あいだ で はやって います。",
        "mm": "မကြာသေးမီက ကော်ဖီဆိုင်အသစ်များ လှည့်ပတ်သွားရောက်ခြင်းသည် လူငယ်များကြားတွင် ခေတ်စားနေသည်။"
      }
    ]
  },
  {
    "id": 249,
    "kanji": "静",
    "strokes": 14,
    "onyomi": "—",
    "kunyomi": "しず-か",
    "english": "quiet, calm, peaceful",
    "romaji": "shizuka shizukana",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "静か(な)",
        "cleanWord": "静か",
        "reading": "しずかな",
        "cleanReading": "しずかな",
        "romaji": "shizukana",
        "meaning": "တိတ်ဆိတ်သော"
      }
    ],
    "sentences": [
      {
        "jp": "試験勉強に集中したいときは、静かな図書館の自習室へ行きます。",
        "furigana": "しけん べんきょう に しゅうちゅう したい とき は、しずか な としょかん の じしゅうしつ へ いきます。",
        "mm": "စာမေးပွဲအတွက် စိတ်စူးစိုက်လေ့လာလိုသည့်အခါ တိတ်ဆိတ်သော စာကြည့်တိုက်စာဖတ်ခန်းသို့ သွားသည်။"
      },
      {
        "jp": "夜の十時を過ぎたら、アパートの中では静かにしてください。",
        "furigana": "よる の じゅうじ を すぎたら、あぱーと の なか では しずか に して ください。",
        "mm": "ည ၁၀ နာရီကျော်သွားပါက တိုက်ခန်းအတွင်း တိတ်ဆိတ်ငြိမ်သက်စွာ နေထိုင်ပေးပါ။"
      }
    ]
  },
  {
    "id": 250,
    "kanji": "最",
    "strokes": 12,
    "onyomi": "サイ",
    "kunyomi": "もっと-も",
    "english": "most, recently, first, last, best, worst",
    "romaji": "sai mottomo saikin saisho saigo saitei saikou",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "最も",
        "cleanWord": "最も",
        "reading": "もっとも",
        "cleanReading": "もっとも",
        "romaji": "mottomo",
        "meaning": "....ဆုံး"
      },
      {
        "word": "最近",
        "cleanWord": "最近",
        "reading": "さいきん",
        "cleanReading": "さいきん",
        "romaji": "saikin",
        "meaning": "အခုတလော"
      },
      {
        "word": "最初",
        "cleanWord": "最初",
        "reading": "さいしょ",
        "cleanReading": "さいしょ",
        "romaji": "saisho",
        "meaning": "ဦးဆုံး"
      },
      {
        "word": "最後",
        "cleanWord": "最後",
        "reading": "さいご",
        "cleanReading": "さいご",
        "romaji": "saigo",
        "meaning": "နောက်ဆုံး"
      },
      {
        "word": "最低",
        "cleanWord": "最低",
        "reading": "さいてい",
        "cleanReading": "さいてい",
        "romaji": "saitei",
        "meaning": "အောက်ဆုံး၊ အနိမ့်ဆုံး"
      },
      {
        "word": "最高",
        "cleanWord": "最高",
        "reading": "さいこう",
        "cleanReading": "さいこう",
        "romaji": "saikou",
        "meaning": "ထိပ်ဆုံး၊ အမြင့်ဆုံး၊ အကောင်းဆုံး"
      }
    ],
    "sentences": [
      {
        "jp": "日本で最も高い山は標高三千七百七十六メートルの富士山です。",
        "furigana": "にほん で もっとも たかい やま は ひょうこう さんぜんななひゃくななじゅうろく めーとる の ふじさん です。",
        "mm": "ဂျပန်နိုင်ငံတွင် အမြင့်ဆုံးတောင်မှာ အမြင့် ၃,၇၇၆ မီတာရှိသော ဖူဂျီတောင် ဖြစ်သည်။"
      },
      {
        "jp": "最近は仕事のあとに料理の動画を観て自炊を楽しんでいます。",
        "furigana": "さいきん は しごと の あと に りょうり の どうが を みて じすい を たのしんで います。",
        "mm": "မကြာသေးမီက အလုပ်ပြီးချိန်တွင် ဟင်းချက်ဗီဒီယိုများကြည့်၍ ကိုယ်တိုင်ချက်စားရခြင်းကို ပျော်မွေ့နေသည်။"
      }
    ]
  },
  {
    "id": 251,
    "kanji": "真",
    "strokes": 10,
    "onyomi": "シン",
    "kunyomi": "ま",
    "english": "true, pitch dark, right above, midnight, photo",
    "romaji": "shin ma makkura maue mayonaka shashin",
    "category": "Emotions, Relations & Qualities",
    "categoryJp": "感情・人間関係・性質",
    "categoryMm": "စိတ်ခံစားချက်နှင့် သဘာဝလက္ခဏာ",
    "vocab": [
      {
        "word": "真っ暗(な)",
        "cleanWord": "真っ暗",
        "reading": "まっくら(な)",
        "cleanReading": "まっくら",
        "romaji": "makkura",
        "meaning": "မှောင်မည်းသော"
      },
      {
        "word": "真上",
        "cleanWord": "真上",
        "reading": "まうえ",
        "cleanReading": "まうえ",
        "romaji": "maue",
        "meaning": "အပေါ်တည့်တည့်"
      },
      {
        "word": "真夜中",
        "cleanWord": "真夜中",
        "reading": "まよなか",
        "cleanReading": "まよなか",
        "romaji": "mayonaka",
        "meaning": "သန်းခေါင်ယံအချိန်"
      },
      {
        "word": "写真",
        "cleanWord": "写真",
        "reading": "しゃしん",
        "cleanReading": "しゃしん",
        "romaji": "shashin",
        "meaning": "ဓါတ်ပုံ"
      }
    ],
    "sentences": [
      {
        "jp": "停電になってしまい、部屋の中が一瞬で真っ暗になりました。",
        "furigana": "ていでん に なって しまい、へや の なか が いっしゅん で まっくら に なりました。",
        "mm": "မီးပျက်သွားသဖြင့် အခန်းတစ်ခုလုံး မျက်စိတစ်မှိတ်အတွင်း မှောင်မည်းသွားခဲ့သည်။"
      },
      {
        "jp": "飛行機が頭の真上を大きな音を立てて通り過ぎていきました。",
        "furigana": "ひこうき が あたま の まうえ を おおきな おと を たてて とおりすぎて いきました。",
        "mm": "လေယာဉ်ပျံသည် ဦးခေါင်းတည့်တည့်အပေါ်မှ အသံကျယ်ကျယ်မြည်၍ ဖြတ်သန်းသွားခဲ့သည်။"
      }
    ]
  },
  {
    "id": 252,
    "kanji": "登",
    "strokes": 12,
    "onyomi": "ト ・ トウ",
    "kunyomi": "のぼ-る",
    "english": "climb, mountaineering, register",
    "romaji": "to tou noboru yamanobori tozan touroku",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "登る",
        "cleanWord": "登る",
        "reading": "のぼる",
        "cleanReading": "のぼる",
        "romaji": "noboru",
        "meaning": "တက်သည်"
      },
      {
        "word": "山登り",
        "cleanWord": "山登り",
        "reading": "やまのぼり",
        "cleanReading": "やまのぼり",
        "romaji": "yamanobori",
        "meaning": "တောင်တက်ခြင်း"
      },
      {
        "word": "登山",
        "cleanWord": "登山",
        "reading": "とざん",
        "cleanReading": "とざん",
        "romaji": "tozan",
        "meaning": "တောင်တက်ခြင်း"
      },
      {
        "word": "登録(する)",
        "cleanWord": "登録",
        "reading": "とうろく(する)",
        "cleanReading": "とうろく",
        "romaji": "touroku",
        "meaning": "မှတ်ပုံတင်ခြင်း၊ အမည်စာရင်းသွင်းခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "来月の連休に、友達と高尾山へ登る計画を立てています。",
        "furigana": "らいげつ の れんきゅう に、ともだち と たかおさん へ のぼる けいかく を たてて います。",
        "mm": "လာမည့်လ ရက်ရှည်ပိတ်ရက်တွင် သူငယ်ချင်းများနှင့် တာကာအိုတောင်ပေါ်တက်ရန် စီစဉ်ထားသည်။"
      },
      {
        "jp": "父の趣味は山登りで、週末になるとカメラを持って出かけます。",
        "furigana": "ちち の しゅみ は やまのぼり で、しゅうまつ に なる と かめら を もって でかけます。",
        "mm": "အဖေ့ဝါသနာမှာ တောင်တက်ခြင်းဖြစ်ပြီး စနေတနင်္ဂနွေရောက်တိုင်း ကင်မရာယူ၍ ထွက်သွားလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 253,
    "kanji": "泳",
    "strokes": 8,
    "onyomi": "エイ",
    "kunyomi": "およ-ぐ",
    "english": "swim, swimming",
    "romaji": "ei oyogu suiei",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "泳ぐ",
        "cleanWord": "泳ぐ",
        "reading": "およぐ",
        "cleanReading": "およぐ",
        "romaji": "oyogu",
        "meaning": "ရေကူးသည်"
      },
      {
        "word": "水泳",
        "cleanWord": "水泳",
        "reading": "すいえい",
        "cleanReading": "すいえい",
        "romaji": "suiei",
        "meaning": "ရေကူးခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "夏になると、市民プールで一キロ泳ぐのが毎週末の日課です。",
        "furigana": "なつ に なる と、しみん ぷーる で いちきろ およぐ の が まいしゅうまつ の にっか です。",
        "mm": "နွေရာသီရောက်လျှင် မြို့နယ်ရေကူးကန်တွင် တစ်ကီလိုမီတာ ရေကူးခြင်းသည် အပတ်စဉ်လုပ်ရိုးလုပ်စဉ်ဖြစ်သည်။"
      },
      {
        "jp": "子どものころから水泳を習っていたので、海で泳ぐのも得意です。",
        "furigana": "こども の ころ から すいえい を ならって いた ので、うみ で およぐ の も とくい です。",
        "mm": "ငယ်စဉ်ကတည်းက ရေကူးသင်ထားခဲ့သောကြောင့် ပင်လယ်ထဲတွင် ရေကူးရသည်ကိုလည်း ကျွမ်းကျင်သည်။"
      }
    ]
  },
  {
    "id": 254,
    "kanji": "投",
    "strokes": 7,
    "onyomi": "—",
    "kunyomi": "な-げる",
    "english": "throw, pitch, cast",
    "romaji": "nageru",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "投げる",
        "cleanWord": "投げる",
        "reading": "なげる",
        "cleanReading": "なげる",
        "romaji": "nageru",
        "meaning": "ပစ်ပေါက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "公園で弟とキャッチボールをして、遠くまでボールを投げる練習をしました。",
        "furigana": "こうえん で おとうと と きゃっち ぼーる を して、とおく まで ぼーる を なげる れんしゅう を しました。",
        "mm": "ပန်းခြံထဲတွင် ညီလေးနှင့် ဘောလုံးအပေးအယူကစားရင်း အဝေးသို့ဘောလုံးပစ်လေ့ကျင့်ခဲ့သည်။"
      },
      {
        "jp": "ごみを窓から外へ投げるようなマナー違反はやめましょう。",
        "furigana": "ごみ を まど から そと へ なげる よう な まなー いはん は やめましょう。",
        "mm": "ပြတင်းပေါက်မှ အပြင်သို့အမှိုက်ပစ်ချခြင်းကဲ့သို့သော စည်းကမ်းဖောက်ဖျက်မှုမျိုး မလုပ်ကြပါနှင့်။"
      }
    ]
  },
  {
    "id": 255,
    "kanji": "打",
    "strokes": 5,
    "onyomi": "—",
    "kunyomi": "う-つ",
    "english": "hit, strike, beat",
    "romaji": "utsu",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "打つ",
        "cleanWord": "打つ",
        "reading": "うつ",
        "cleanReading": "うつ",
        "romaji": "utsu",
        "meaning": "ရိုက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "パソコンで日本語のレポートを速く打つ練習をしています。",
        "furigana": "ぱそこん で にほんご の れぽーと を はやく うつ れんしゅう を して います。",
        "mm": "ကွန်ပျူတာဖြင့် ဂျပန်ဘာသာအစီရင်ခံစာကို မြန်မြန်ရိုက်နိုင်အောင် လေ့ကျင့်နေသည်။"
      },
      {
        "jp": "急いで立ち上がった拍子に、棚の角に頭を打つところでした。",
        "furigana": "いそいで たちあがった ひょうし に、たな の かど に あたま を うつ ところ でした。",
        "mm": "အမြန်မတ်တတ်ထရပ်လိုက်ရာ စင်ထောင့်နှင့် ခေါင်းဆောင့်မိလုနီးပါး ဖြစ်သွားခဲ့သည်။"
      }
    ]
  },
  {
    "id": 256,
    "kanji": "着",
    "strokes": 12,
    "onyomi": "チャク",
    "kunyomi": "き-る ・ つ-く ・ -ぎ",
    "english": "wear, arrive, kimono, underwear, swimsuit",
    "romaji": "chaku kiru tsuku gi kimono shitagi mizugi touchaku toukyouchaku 12jichaku",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "着る",
        "cleanWord": "着る",
        "reading": "きる",
        "cleanReading": "きる",
        "romaji": "kiru",
        "meaning": "ဝတ်ဆင်သည် (အင်္ကျီ၊ အပေါ်ပိုင်း)"
      },
      {
        "word": "(~に)着く",
        "cleanWord": "着く",
        "reading": "(~に)つく",
        "cleanReading": "つく",
        "romaji": "tsuku",
        "meaning": "ရောက်ရှိသည်"
      },
      {
        "word": "着物",
        "cleanWord": "着物",
        "reading": "きもの",
        "cleanReading": "きもの",
        "romaji": "kimono",
        "meaning": "ကီမိုနို (ဂျပန်အမျိုးသမီးရိုးရာဝတ်စုံ)"
      },
      {
        "word": "下着",
        "cleanWord": "下着",
        "reading": "したぎ",
        "cleanReading": "したぎ",
        "romaji": "shitagi",
        "meaning": "အတွင်းခံ"
      },
      {
        "word": "水着",
        "cleanWord": "水着",
        "reading": "みずぎ",
        "cleanReading": "みずぎ",
        "romaji": "mizugi",
        "meaning": "ရေကူးဝတ်စုံ"
      },
      {
        "word": "到着",
        "cleanWord": "到着",
        "reading": "とうちゃく",
        "cleanReading": "とうちゃく",
        "romaji": "touchaku",
        "meaning": "ဆိုက်ရောက်ခြင်း"
      },
      {
        "word": "東京着",
        "cleanWord": "東京着",
        "reading": "とうきょうちゃく",
        "cleanReading": "とうきょうちゃく",
        "romaji": "toukyouchaku",
        "meaning": "တိုကျိုဆိုက်ရောက်ခြင်း"
      },
      {
        "word": "12時着",
        "cleanWord": "12時着",
        "reading": "12じちゃく",
        "cleanReading": "12じちゃく",
        "romaji": "12jichaku",
        "meaning": "၁၂နာရီရောက်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "お正月には伝統的な着物を着る人が多いです。",
        "furigana": "おしょうがつ には でんとうてき な きもの を きる ひと が おおい です。",
        "mm": "နှစ်သစ်ကူးပွဲတော်တွင် ရိုးရာကီမိုနိုဝတ်ဆင်သူများ များပြားသည်။"
      },
      {
        "jp": "空港に着く時間が分かったら、すぐにメッセージを送ってください。",
        "furigana": "くうこう に つく じかん が わかったら、すぐ に めっせーじ を おくって ください。",
        "mm": "လေဆိပ်သို့ ရောက်ရှိမည့်အချိန်ကို သိရှိသည်နှင့် ချက်ချင်းမက်ဆေ့ချ်ပို့ပေးပါ။"
      }
    ]
  },
  {
    "id": 257,
    "kanji": "降",
    "strokes": 10,
    "onyomi": "—",
    "kunyomi": "お-りる ・ ふ-る",
    "english": "get off, descend, rain, snow falls",
    "romaji": "oriru furu",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "降りる",
        "cleanWord": "降りる",
        "reading": "おりる",
        "cleanReading": "おりる",
        "romaji": "oriru",
        "meaning": "ဆင်းသည်"
      },
      {
        "word": "(~が)降る",
        "cleanWord": "降る",
        "reading": "(~が)ふる",
        "cleanReading": "ふる",
        "romaji": "furu",
        "meaning": "ရွာသည်"
      }
    ],
    "sentences": [
      {
        "jp": "次の駅で降りるので、今のうちにドアの近くへ移動しておきます。",
        "furigana": "つぎ の えき で おりる ので、いま の うち に どあ の ちかく へ いどう して おきます。",
        "mm": "နောက်ဘူတာတွင် ဆင်းမည်ဖြစ်သောကြောင့် ယခုကတည်းက တံခါးအနီးသို့ ရွှေ့ထားလိုက်သည်။"
      },
      {
        "jp": "雲が黒くなってきたので、もうすぐ雨が降るかもしれません。",
        "furigana": "くも が くろく なって きた ので、もうすぐ あめ が ふる かも しれません。",
        "mm": "တိမ်များမည်းမှောင်လာပြီဖြစ်သောကြောင့် မကြာမီ မိုးရွာလာနိုင်ပါသည်။"
      }
    ]
  },
  {
    "id": 258,
    "kanji": "迎",
    "strokes": 7,
    "onyomi": "—",
    "kunyomi": "むか-える",
    "english": "welcome, meet, pick up",
    "romaji": "mukaeru mukaeniiku mukae",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "迎える",
        "cleanWord": "迎える",
        "reading": "むかえる",
        "cleanReading": "むかえる",
        "romaji": "mukaeru",
        "meaning": "ကြိုဆိုသည်"
      },
      {
        "word": "迎えに行く",
        "cleanWord": "迎えに行く",
        "reading": "むかえにいく",
        "cleanReading": "むかえにいく",
        "romaji": "mukaeniiku",
        "meaning": "သွားကြိုသည်"
      },
      {
        "word": "迎え",
        "cleanWord": "迎え",
        "reading": "むかえ",
        "cleanReading": "むかえ",
        "romaji": "mukae",
        "meaning": "ကြိုဆိုခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "来年の春に新しい仲間をチームに迎える準備をしています。",
        "furigana": "らいねん の はる に あたらしい なかま を ちーむ に むかえる じゅんび を して います。",
        "mm": "လာမည့်နှစ် နွေဦးရာသီတွင် အဖွဲ့သားအသစ်များကို ကြိုဆိုရန် ပြင်ဆင်နေသည်။"
      },
      {
        "jp": "雨が強くなったので、駅まで妹を迎えに行くことにしました。",
        "furigana": "あめ が つよく なった ので、えき まで いもうと を むかえ に いく こと に しました。",
        "mm": "မိုးသည်းလာသောကြောင့် ညီမလေးကို ဘူတာရုံအထိ သွားကြိုပေးရန် ဆုံးဖြတ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 259,
    "kanji": "転",
    "strokes": 11,
    "onyomi": "テン",
    "kunyomi": "ころ-ぶ",
    "english": "fall down, transfer school/job, drive, bicycle",
    "romaji": "ten korobu tenkou tenkin unten jitensha kaiten",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "転ぶ",
        "cleanWord": "転ぶ",
        "reading": "ころぶ",
        "cleanReading": "ころぶ",
        "romaji": "korobu",
        "meaning": "လဲသည်၊ ခလုတ်တိုက်လဲသည်"
      },
      {
        "word": "転校(する)",
        "cleanWord": "転校",
        "reading": "てんこう(する)",
        "cleanReading": "てんこう",
        "romaji": "tenkou",
        "meaning": "ကျောင်းပြောင်းသည်"
      },
      {
        "word": "転勤(する)",
        "cleanWord": "転勤",
        "reading": "てんきん(する)",
        "cleanReading": "てんきん",
        "romaji": "tenkin",
        "meaning": "တာဝန်ကျနေရာပြောင်းခြင်း"
      },
      {
        "word": "運転(する)",
        "cleanWord": "運転",
        "reading": "うんてん(する)",
        "cleanReading": "うんてん",
        "romaji": "unten",
        "meaning": "ကားမောင်းသည်၊ ယာဉ်မောင်းသည်"
      },
      {
        "word": "自転車",
        "cleanWord": "自転車",
        "reading": "じてんしゃ",
        "cleanReading": "じてんしゃ",
        "romaji": "jitensha",
        "meaning": "စက်ဘီး"
      },
      {
        "word": "回転(する)",
        "cleanWord": "回転",
        "reading": "かいてん(する)",
        "cleanReading": "かいてん",
        "romaji": "kaiten",
        "meaning": "လည်နေသည်"
      }
    ],
    "sentences": [
      {
        "jp": "雨の日は駅の階段が滑りやすいので、転ぶ人がないように注意しています。",
        "furigana": "あめ の ひ は えき の かいだん が すべりやすい ので、ころぶ ひと が ない よう に ちゅうい して います。",
        "mm": "မိုးရွာသောနေ့တွင် ဘူတာလှေကားများ ချော်လဲလွယ်သဖြင့် ချော်မလဲအောင် သတိထားရသည်။"
      },
      {
        "jp": "父の転勤が決まり、来月から大阪の学校へ転校することになりました。",
        "furigana": "ちち の てんきん が きまり、らいげつ から おおさか の がっこう へ てんこう する こと に なりました。",
        "mm": "အဖေ့အလုပ်ပြောင်းရွှေ့ရမည်ဖြစ်၍ လာမည့်လမှစကာ အိုဆာကာရှိကျောင်းသို့ ကျောင်းပြောင်းရမည်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 260,
    "kanji": "育",
    "strokes": 8,
    "onyomi": "イク",
    "kunyomi": "そだ-つ ・ そだ-てる",
    "english": "grow up, raise, education, physical education",
    "romaji": "iku sodatsu sodateru kyouiku taiiku",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)育つ",
        "cleanWord": "育つ",
        "reading": "(~が)そだつ",
        "cleanReading": "そだつ",
        "romaji": "sodatsu",
        "meaning": "ကြီးထွားလာသည်"
      },
      {
        "word": "(~を)育てる",
        "cleanWord": "育てる",
        "reading": "(~を)そだてる",
        "cleanReading": "そだてる",
        "romaji": "sodateru",
        "meaning": "ပြုစုပျိုးထောင်သည်"
      },
      {
        "word": "教育",
        "cleanWord": "教育",
        "reading": "きょういく",
        "cleanReading": "きょういく",
        "romaji": "kyouiku",
        "meaning": "ပညာရေး"
      },
      {
        "word": "体育",
        "cleanWord": "体育",
        "reading": "たいいく",
        "cleanReading": "たいいく",
        "romaji": "taiiku",
        "meaning": "ကိုယ်လက်လှုပ်ရှားမှု၊ ကာယဗေဒ"
      }
    ],
    "sentences": [
      {
        "jp": "太陽の光をたっぷり浴びて、庭のトマトが元気に育つのが楽しみです。",
        "furigana": "たいよう の ひかり を たっぷり あびて、にわ の とまと が げんき に そだつ の が たのしみ です。",
        "mm": "နေရောင်ခြည်အပြည့်အဝရရှိ၍ ခြံထဲမှခရမ်းချဉ်သီးပင်များ သန်သန်မာမာကြီးထွားလာသည်ကို ကြည့်ရသည်မှာ ပျော်စရာကောင်းသည်။"
      },
      {
        "jp": "ベランダのプランターでバジルやミントなどのハーブを育てるのが趣味です。",
        "furigana": "べらんだ の ぷらんたー で ばじる や みんと など の はーぶ を そだてる の が しゅみ です。",
        "mm": "ဝရန်တာပန်းအိုးတွင် ပင်စိမ်းနှင့် ပူဒီနာကဲ့သို့သော ဟင်းခတ်အပင်များ စိုက်ပျိုးပြုစုရခြင်းသည် ဝါသနာဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 261,
    "kanji": "続",
    "strokes": 13,
    "onyomi": "—",
    "kunyomi": "つづ-く ・ つづ-ける",
    "english": "continue, last, proceed",
    "romaji": "tsuzuku tsuzukeru",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)続く",
        "cleanWord": "続く",
        "reading": "(~が)つづく",
        "cleanReading": "つづく",
        "romaji": "tsuzuku",
        "meaning": "ဆက်လက်ဖြစ်သည်၊ ဆက်သည်"
      },
      {
        "word": "(~を)続ける",
        "cleanWord": "続ける",
        "reading": "(~を)つづける",
        "cleanReading": "つづける",
        "romaji": "tsuzukeru",
        "meaning": "ဆက်လက်ပြုလုပ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "梅雨の時期は毎日ジメジメした雨の日が続くので、洗濯物が乾きません。",
        "furigana": "つゆ の じき は まいにち じめじめ した あめ の ひ が つづく ので、せんたくもの が かわきません。",
        "mm": "မိုးရာသီအချိန်တွင် နေ့စဉ်စိုထိုင်းပြီး မိုးရွာသောနေ့များ ဆက်တိုက်ဖြစ်နေ၍ အဝတ်များမခြောက်နိုင်ပါ။"
      },
      {
        "jp": "どんなに忙しくても、毎日十五分は漢字の勉強を続けるつもりです。",
        "furigana": "どんなに いそがしくても、まいにち じゅうごふん は かんじ の べんきょう を つづける つもり です。",
        "mm": "မည်မျှပင် အလုပ်များစေကာမူ နေ့စဉ် ၁၅ မိနစ်တော့ ခန်းဂျီးဆက်တိုက်လေ့လာသွားမည်။"
      }
    ]
  },
  {
    "id": 262,
    "kanji": "並",
    "strokes": 8,
    "onyomi": "—",
    "kunyomi": "なら-ぶ ・ なら-べる",
    "english": "line up, stand in line, arrange",
    "romaji": "narabu naraberu",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)並ぶ",
        "cleanWord": "並ぶ",
        "reading": "(~が)ならぶ",
        "cleanReading": "ならぶ",
        "romaji": "narabu",
        "meaning": "တန်းစီသည်"
      },
      {
        "word": "(~を)並べる",
        "cleanWord": "並べる",
        "reading": "(~を)ならべる",
        "cleanReading": "ならべる",
        "romaji": "naraberu",
        "meaning": "စီတန်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "人気のラーメン屋さんの前には、開店前から長い列に並ぶ人がいます。",
        "furigana": "にんき の らーめんやさん の まえ には、かいてん まえ から ながい れつ に ならぶ ひと が います。",
        "mm": "နာမည်ကြီး ရာမန်ခေါက်ဆွဲဆိုင်ရှေ့တွင် ဆိုင်မဖွင့်မီကတည်းက ရှည်လျားစွာတန်းစီစောင့်နေသူများရှိသည်။"
      },
      {
        "jp": "食卓にお皿とおはしをきれいに並べるのを手伝ってくれました。",
        "furigana": "しょくたく に おさら と おはし を きれい に ならべる の を てつだって くれました。",
        "mm": "ထမင်းစားပွဲပေါ်တွင် ပန်းကန်နှင့် တူများကို သပ်ရပ်စွာ စီတန်းချပေးရန် ကူညီပေးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 263,
    "kanji": "助",
    "strokes": 7,
    "onyomi": "ジョ",
    "kunyomi": "たす-かる ・ たす-ける",
    "english": "help, rescue, be saved, advice",
    "romaji": "jo tasukaru tasukeru jogen kyuujo",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)助かる",
        "cleanWord": "助かる",
        "reading": "(~が)たすかる",
        "cleanReading": "たすかる",
        "romaji": "tasukaru",
        "meaning": "အသက်ချမ်းသာရာရသည်"
      },
      {
        "word": "(~を)助ける",
        "cleanWord": "助ける",
        "reading": "(~を)たすける",
        "cleanReading": "たすける",
        "romaji": "tasukeru",
        "meaning": "ကယ်တင်သည်"
      },
      {
        "word": "助言(する)",
        "cleanWord": "助言",
        "reading": "じょげん(する)",
        "cleanReading": "じょげん",
        "romaji": "jogen",
        "meaning": "အကြံဉာဏ်ပေးသည်"
      },
      {
        "word": "救助(する)",
        "cleanWord": "救助",
        "reading": "きゅうじょ(する)",
        "cleanReading": "きゅうじょ",
        "romaji": "kyuujo",
        "meaning": "ကယ်တင်သည်၊ အသက်ကယ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "重い荷物を持つのを手伝ってくれて、本当に助かると思いました。",
        "furigana": "おもい にもつ を もつ の を てつだって くれて、ほんとう に たすかる と おもいました。",
        "mm": "လေးလံသောအထုပ်များ ကူသယ်ပေးသဖြင့် တကယ်ပင်အကူအညီဖြစ်သွားသည်ဟု တွေးမိသည်။"
      },
      {
        "jp": "困っている人を見かけたら、ためらわずに助ける人になりたいです。",
        "furigana": "こまって いる ひと を みかけたら、ためらわず に たすける ひと に なりたい です。",
        "mm": "အခက်အခဲတွေ့နေသူကို မြင်တွေ့ပါက မတွန့်ဆုတ်ဘဲ ကူညီတတ်သူတစ်ဦး ဖြစ်ချင်ပါသည်။"
      }
    ]
  },
  {
    "id": 264,
    "kanji": "焼",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "や-ける ・ や-く",
    "english": "bake, grill, burn, roast meat (yakiniku)",
    "romaji": "yakeru yaku yakiniku",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)焼ける",
        "cleanWord": "焼ける",
        "reading": "(~が)やける",
        "cleanReading": "やける",
        "romaji": "yakeru",
        "meaning": "လောင်ကျွမ်းသည်"
      },
      {
        "word": "(~を)焼く",
        "cleanWord": "焼く",
        "reading": "(~を)やく",
        "cleanReading": "やく",
        "romaji": "yaku",
        "meaning": "မီးကင်သည်"
      },
      {
        "word": "焼肉 / 焼き肉",
        "cleanWord": "焼肉",
        "reading": "やきにく",
        "cleanReading": "やきにく",
        "romaji": "yakiniku",
        "meaning": "အသားကင်"
      }
    ],
    "sentences": [
      {
        "jp": "オーブンから甘い匂いがしてきたので、もうすぐケーキが焼けるはずです。",
        "furigana": "おーぶん から あまい におい が して きた ので、もうすぐ けーき が やける はず です。",
        "mm": "မုန့်ဖုတ်စက်ထဲမှ မွှေးကြိုင်သောအနံ့ထွက်လာပြီဖြစ်၍ မကြာမီ ကိတ်မုန့်ကျက်တော့မည်ဖြစ်သည်။"
      },
      {
        "jp": "週末の朝は、フライパンで香ばしくパンケーキを焼くのが楽しみです。",
        "furigana": "しゅうまつ の あさ は、ふらいぱん で こうばしく ぱんけーき を やく の が たのしみ です。",
        "mm": "စနေတနင်္ဂနွေမနက်ခင်းတွင် ဒယ်အိုးဖြင့် ပန်ကိတ်မွှေးမွှေးလေး ဖုတ်စားရသည်မှာ ပျော်စရာကောင်းသည်။"
      }
    ]
  },
  {
    "id": 265,
    "kanji": "決",
    "strokes": 7,
    "onyomi": "ケツ ・ ケッ",
    "kunyomi": "き-まる ・ き-める",
    "english": "decide, be decided, solve, never",
    "romaji": "ketsu ke kimaru kimeru kaiketsu kesshitenai kettei",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)決まる",
        "cleanWord": "決まる",
        "reading": "(~が)きまる",
        "cleanReading": "きまる",
        "romaji": "kimaru",
        "meaning": "ဆုံးဖြတ်ပြီးဖြစ်သည်"
      },
      {
        "word": "(~を)決める",
        "cleanWord": "決める",
        "reading": "(~を)きめる",
        "cleanReading": "きめる",
        "romaji": "kimeru",
        "meaning": "ဆုံးဖြတ်သည်"
      },
      {
        "word": "解決(する)",
        "cleanWord": "解決",
        "reading": "かいけつ(する)",
        "cleanReading": "かいけつ",
        "romaji": "kaiketsu",
        "meaning": "ဖြေရှင်းသည်"
      },
      {
        "word": "決して~ない",
        "cleanWord": "決してない",
        "reading": "けっして~ない",
        "cleanReading": "けっしてない",
        "romaji": "kesshitenai",
        "meaning": "ဘယ်တော့မှ........မ....ဘူး"
      },
      {
        "word": "決定(する)",
        "cleanWord": "決定",
        "reading": "けってい(する)",
        "cleanReading": "けってい",
        "romaji": "kettei",
        "meaning": "ဆုံးဖြတ်အတည်ပြုသည်"
      }
    ],
    "sentences": [
      {
        "jp": "やっと来月から働く新しい会社が決まる連絡をもらいました。",
        "furigana": "やっと らいげつ から はたらく あたらしい かいしゃ が きまる れんらく を もらいました。",
        "mm": "နောက်ဆုံးတွင် လာမည့်လမှစ၍ အလုပ်ဝင်ရမည့် ကုမ္ပဏီအသစ် အတည်ပြုဆုံးဖြတ်ကြောင်း အကြောင်းကြားစာရရှိခဲ့သည်။"
      },
      {
        "jp": "家族みんなで話し合って、夏休みの旅行先を決めることにしました。",
        "furigana": "かぞく みんな で はなしあって、なつやすみ の りょこうさき を きめる こと に しました。",
        "mm": "မိသားစုအားလုံး တိုင်ပင်ဆွေးနွေး၍ နွေရာသီအားလပ်ရက် ခရီးသွားမည့်နေရာကို ဆုံးဖြတ်ရန် စီစဉ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 266,
    "kanji": "混",
    "strokes": 12,
    "onyomi": "コン",
    "kunyomi": "ま-ざる ・ ま-ぜる",
    "english": "mix, blend, crowded, congestion",
    "romaji": "kon mazaru mazeru konzatsu",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)混ざる",
        "cleanWord": "混ざる",
        "reading": "(~が)まざる",
        "cleanReading": "まざる",
        "romaji": "mazaru",
        "meaning": "ရောနှောပါနေသည်"
      },
      {
        "word": "(~を)混ぜる",
        "cleanWord": "混ぜる",
        "reading": "(~を)まぜる",
        "cleanReading": "まぜる",
        "romaji": "mazeru",
        "meaning": "ရောစပ်သည်"
      },
      {
        "word": "混雑(する)",
        "cleanWord": "混雑",
        "reading": "こんざつ(する)",
        "cleanReading": "こんざつ",
        "romaji": "konzatsu",
        "meaning": "ရှုပ်ယှက်ခတ်ခြင်း၊ လူရှုပ်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "油と水は性質が違うので、よく振っても完全に混ざることはありません。",
        "furigana": "あぶら と みず は せいしつ が ちがう ので、よく ふっても かんぜん に まざる こと は ありません。",
        "mm": "ဆီနှင့်ရေသည် သဘာဝမတူသောကြောင့် မည်မျှပင်လှုပ်ခါစေကာမူ လုံးဝရောနှောသွားခြင်းမရှိပါ။"
      },
      {
        "jp": "ドレッシングは使う前によく混ぜると、さらにおいしくなります。",
        "furigana": "どれっしんぐ は つかう まえ に よく まぜる と、さらに おいしく なります。",
        "mm": "အသုပ်ဆော့စ်ကို မသုံးမီ သေချာမွှေနှောက်လိုက်ပါက ပိုမိုအရသာရှိလာသည်။"
      }
    ]
  },
  {
    "id": 267,
    "kanji": "落",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "お-ちる ・ お-とす",
    "english": "fall, drop, lost property",
    "romaji": "ochiru otosu otoshimono",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)落ちる",
        "cleanWord": "落ちる",
        "reading": "(~が)おちる",
        "cleanReading": "おちる",
        "romaji": "ochiru",
        "meaning": "ပြုတ်ကျသည်၊ ကျသည်"
      },
      {
        "word": "(~を)落とす",
        "cleanWord": "落とす",
        "reading": "(~を)おとす",
        "cleanReading": "おとす",
        "romaji": "otosu",
        "meaning": "ပစ်ချသည်၊ ချသည်"
      },
      {
        "word": "落とし物",
        "cleanWord": "落とし物",
        "reading": "おとしもの",
        "cleanReading": "おとしもの",
        "romaji": "otoshimono",
        "meaning": "ကျကျန်ပစ္စည်း၊ မေ့ကျန်ပစ္စည်း"
      }
    ],
    "sentences": [
      {
        "jp": "ポケットに穴が開いていて、小銭が地面に落ちる音がしました。",
        "furigana": "ぽけっと に あな が あいて いて、こぜに が じめん に おちる おと が しました。",
        "mm": "အိတ်ကပ်ပေါက်နေသဖြင့် အကြွေစေ့များ မြေပေါ်သို့ပြုတ်ကျသံ ကြားလိုက်ရသည်။"
      },
      {
        "jp": "バスの中で定期券を落とすところでしたが、隣の人が拾ってくれました。",
        "furigana": "ばす の なか で ていきけん を おとす ところ でした が、となり の ひと が ひろって くれました。",
        "mm": "ဘတ်စ်ကားပေါ်တွင် ရထားလပေးကတ် ပြုတ်ကျလုနီးပါးဖြစ်သွားရာ ဘေးမှလူက ကောက်ပေးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 268,
    "kanji": "汚",
    "strokes": 6,
    "onyomi": "—",
    "kunyomi": "よご-れる ・ よご-す ・ きたな-い",
    "english": "get dirty, stain, dirty, filth",
    "romaji": "yogoreru yogosu kitanai yogore",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "(~が)汚れる",
        "cleanWord": "汚れる",
        "reading": "(~が)よごれる",
        "cleanReading": "よごれる",
        "romaji": "yogoreru",
        "meaning": "ပေကျံသည်"
      },
      {
        "word": "(~を)汚す",
        "cleanWord": "汚す",
        "reading": "(~を)よごす",
        "cleanReading": "よごす",
        "romaji": "yogosu",
        "meaning": "စွန်းထင်းသည်၊ ပေကျံအောင်လုပ်သည်"
      },
      {
        "word": "汚れ",
        "cleanWord": "汚れ",
        "reading": "よごれ",
        "cleanReading": "よごれ",
        "romaji": "yogore",
        "meaning": "အညစ်အကြေး"
      },
      {
        "word": "汚い",
        "cleanWord": "汚い",
        "reading": "きたない",
        "cleanReading": "きたない",
        "romaji": "kitanai",
        "meaning": "ညစ်ပတ်သော"
      }
    ],
    "sentences": [
      {
        "jp": "白い靴は雨の日に履くとすぐ汚れるので、晴れた日にだけ履きます。",
        "furigana": "しろい くつ は あめ の ひ に はく と すぐ よごれる ので、はれた ひ に だけ はきます。",
        "mm": "ဖိနပ်အဖြူသည် မိုးရွာသောနေ့တွင်စီးပါက ချက်ချင်းညစ်ပတ်လွယ်သဖြင့် နေသာသောနေ့တွင်သာ စီးသည်။"
      },
      {
        "jp": "料理中に服を汚すといけないので、必ずエプロンをつけています。",
        "furigana": "りょうりちゅう に ふく を よごす と いけない ので、かならず えぷろん を つけて います。",
        "mm": "ဟင်းချက်နေစဉ် အဝတ်အစားမပေကျံစေရန် အမြဲတမ်း အေပရွန်ဝတ်ဆင်လေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 269,
    "kanji": "然",
    "strokes": 12,
    "onyomi": "ゼン",
    "kunyomi": "—",
    "english": "nature, natural, of course, by chance",
    "romaji": "zen shizen touzen zenzennai guuzen",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "自然",
        "cleanWord": "自然",
        "reading": "しぜん",
        "cleanReading": "しぜん",
        "romaji": "shizen",
        "meaning": "သဘာဝ"
      },
      {
        "word": "当然",
        "cleanWord": "当然",
        "reading": "とうぜん",
        "cleanReading": "とうぜん",
        "romaji": "touzen",
        "meaning": "ပြောစရာမလို"
      },
      {
        "word": "全然~ない",
        "cleanWord": "全然ない",
        "reading": "ぜんぜん~ない",
        "cleanReading": "ぜんぜんない",
        "romaji": "zenzennai",
        "meaning": "လုံးဝ......မ...ဘူး"
      },
      {
        "word": "偶然",
        "cleanWord": "偶然",
        "reading": "ぐうぜん",
        "cleanReading": "ぐうぜん",
        "romaji": "guuzen",
        "meaning": "ရုတ်တရက်မမျှော်လင့်ဘဲ"
      }
    ],
    "sentences": [
      {
        "jp": "休みの日は都会を離れて、豊かな自然の中でゆっくり過ごしたいです。",
        "furigana": "やすみ の ひ は とかい を はなれて、ゆたか な しぜん の なか で ゆっくり すごしたい です。",
        "mm": "အားလပ်ရက်တွင် မြို့ပြနှင့်ဝေးရာသို့သွား၍ သဘာဝတရားအလယ်တွင် အေးအေးဆေးဆေး အနားယူချင်သည်။"
      },
      {
        "jp": "毎日コツコツ努力したのだから、合格するのは当然の結果です。",
        "furigana": "まいにち こつこつ どりょく した の だから、ごうかく する の は とうぜん の けっか です。",
        "mm": "နေ့စဉ်မပျက်မကွက် ကြိုးစားအားထုတ်ခဲ့သည့်အတွက် စာမေးပွဲအောင်မြင်ခြင်းမှာ သဘာဝကျသောရလဒ်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 270,
    "kanji": "報",
    "strokes": 12,
    "onyomi": "ホウ",
    "kunyomi": "—",
    "english": "report, information, weather forecast, warning",
    "romaji": "hou tenkiyohou jouhou houkoku keihou",
    "category": "Actions, Movement & Weather",
    "categoryJp": "動作・移動・気象",
    "categoryMm": "လှုပ်ရှားမှု၊ ရွေ့လျားမှုနှင့် မိုးလေဝသ",
    "vocab": [
      {
        "word": "天気予報",
        "cleanWord": "天気予報",
        "reading": "てんきよほう",
        "cleanReading": "てんきよほう",
        "romaji": "tenkiyohou",
        "meaning": "မိုးလေဝသခန့်မှန်းချက်"
      },
      {
        "word": "情報",
        "cleanWord": "情報",
        "reading": "じょうほう",
        "cleanReading": "じょうほう",
        "romaji": "jouhou",
        "meaning": "သတင်းအချက်အလက်"
      },
      {
        "word": "報告(する)",
        "cleanWord": "報告",
        "reading": "ほうこく(する)",
        "cleanReading": "ほうこく",
        "romaji": "houkoku",
        "meaning": "အစီအရင်ခံခြင်း"
      },
      {
        "word": "警報",
        "cleanWord": "警報",
        "reading": "けいほう",
        "cleanReading": "けいほう",
        "romaji": "keihou",
        "meaning": "သတိပေးမှု"
      }
    ],
    "sentences": [
      {
        "jp": "朝テレビの天気予報を見て、折りたたみ傘をかばんに入れました。",
        "furigana": "あさ てれび の てんき よほう を みて、おりたたみ がさ を かばん に いれました。",
        "mm": "မနက်တီဗီမိုးလေဝသခန့်မှန်းချက်ကို ကြည့်ပြီးနောက် ခေါက်ထီးကို အိတ်ထဲထည့်သွားခဲ့သည်။"
      },
      {
        "jp": "インターネットの情報が本当に正しいかどうか確かめることが大切です。",
        "furigana": "いんたーねっと の じょうほう が ほんとう に ただしい か どうか たしかめる こと が たいせつ です。",
        "mm": "အင်တာနက်ပေါ်မှ သတင်းအချက်အလက်များ အမှန်တကယ်မှန်ကန်မှုရှိမရှိ စစ်ဆေးခြင်းသည် အရေးကြီးသည်။"
      }
    ]
  },
  {
    "id": 271,
    "kanji": "晴",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "は-れる ・ は-れ",
    "english": "clear up, sunny, fine weather",
    "romaji": "hareru hare",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "晴れる",
        "cleanWord": "晴れる",
        "reading": "はれる",
        "cleanReading": "はれる",
        "romaji": "hareru",
        "meaning": "ရာသီဥတုသာယာသည်၊ နေသာသည်"
      },
      {
        "word": "晴れ",
        "cleanWord": "晴れ",
        "reading": "はれ",
        "cleanReading": "はれ",
        "romaji": "hare",
        "meaning": "နေသာခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "明日は朝からきれいに晴れる予報なので、布団を干そうと思います。",
        "furigana": "あした は あさ から きれい に はれる よほう なので、ふとん を ほそう と おもいます。",
        "mm": "မနက်ဖြန် မနက်ကတည်းက ရာသီဥတုကြည်လင်သာယာမည်ဟု ခန့်မှန်းထားသဖြင့် ဂွမ်းစောင်လှန်းမည်ဟု စဉ်းစားထားသည်။"
      },
      {
        "jp": "一週間ずっと晴れが続いていて、洗濯物がすぐ乾きます。",
        "furigana": "いっしゅうかん ずっと はれ が つづいて いて、せんたくもの が すぐ かわきます。",
        "mm": "တစ်ပတ်လုံး ဆက်တိုက်နေသာနေသဖြင့် လျှော်ထားသောအဝတ်များ ချက်ချင်းခြောက်သွေ့သည်။"
      }
    ]
  },
  {
    "id": 272,
    "kanji": "風",
    "strokes": 9,
    "onyomi": "フウ",
    "kunyomi": "かぜ",
    "english": "wind, cold (illness), typhoon, Japanese style",
    "romaji": "fuu kaze fuusoku taifuu wafuu",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "風",
        "cleanWord": "風",
        "reading": "かぜ",
        "cleanReading": "かぜ",
        "romaji": "kaze",
        "meaning": "လေ"
      },
      {
        "word": "風邪",
        "cleanWord": "風邪",
        "reading": "かぜ",
        "cleanReading": "かぜ",
        "romaji": "kaze",
        "meaning": "အအေးမိခြင်း"
      },
      {
        "word": "風速",
        "cleanWord": "風速",
        "reading": "ふうそく",
        "cleanReading": "ふうそく",
        "romaji": "fuusoku",
        "meaning": "လေတိုက်နှုန်း"
      },
      {
        "word": "台風",
        "cleanWord": "台風",
        "reading": "たいふう",
        "cleanReading": "たいふう",
        "romaji": "taifuu",
        "meaning": "တိုင်ဖုန်းမုန်တိုင်း"
      },
      {
        "word": "和風",
        "cleanWord": "和風",
        "reading": "わふう",
        "cleanReading": "わふう",
        "romaji": "wafuu",
        "meaning": "ဂျပန်စတိုင်"
      }
    ],
    "sentences": [
      {
        "jp": "海辺を歩いていると、涼しい潮風が気持ちよく頬にあたりました。",
        "furigana": "うみべ を あるいて いる と、すずしい しおかぜ が きもち よく ほほ に あたりました。",
        "mm": "ပင်လယ်ကမ်းခြေတစ်လျှောက် လမ်းလျှောက်နေစဉ် အေးမြသောပင်လယ်လေ ပါးပြင်ပေါ်သို့ ကြည်နူးဖွယ်တိုက်ခတ်လာသည်။"
      },
      {
        "jp": "季節の変わり目に風邪をひかないよう、温かい服装で寝ています。",
        "furigana": "きせつ の かわりめ に かぜ を ひかない よう、あたたかい ふくそう で ねて います。",
        "mm": "ရာသီအကူးအပြောင်းတွင် အအေးမမိစေရန် နွေးထွေးသောအဝတ်အစားဝတ်၍ အိပ်လေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 273,
    "kanji": "吹",
    "strokes": 7,
    "onyomi": "—",
    "kunyomi": "ふ-く",
    "english": "blow, play wind instrument",
    "romaji": "fuku",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "(~が)吹く",
        "cleanWord": "吹く",
        "reading": "(~が)ふく",
        "cleanReading": "ふく",
        "romaji": "fuku",
        "meaning": "တိုက်သည်၊ မှုတ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "春になると暖かい南風が吹く日が増えて、桜が一気に咲きます。",
        "furigana": "はる に なる と あたたかい みなみかぜ が ふく ひ が ふえて、さくら が いっき に さきます。",
        "mm": "နွေဦးရာသီရောက်လျှင် နွေးထွေးသောတောင်လေတိုက်ခတ်သည့်နေ့များ များလာပြီး ချယ်ရီပန်းများ တစ်ပြိုင်နက်ပွင့်လာသည်။"
      },
      {
        "jp": "誕生日のケーキに立てたろうそくの火を一息で吹くことができました。",
        "furigana": "たんじょうび の けーき に たてた ろうそく の ひ を ひといき で ふく こと が できました。",
        "mm": "မွေးနေ့ကိတ်ပေါ်တွင် စိုက်ထားသော ဖယောင်းတိုင်မီးကို တစ်ချက်တည်းဖြင့် မှုတ်ငြှိမ်းနိုင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 274,
    "kanji": "散",
    "strokes": 12,
    "onyomi": "サン",
    "kunyomi": "ち-る ・ ち-らかす",
    "english": "scatter, fall (blossoms), make a mess, walk",
    "romaji": "san chiru chirakasu sanpo",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "(~が)散る",
        "cleanWord": "散る",
        "reading": "(~が)ちる",
        "cleanReading": "ちる",
        "romaji": "chiru",
        "meaning": "ကြွေကျသည်"
      },
      {
        "word": "散らかす",
        "cleanWord": "散らかす",
        "reading": "ちらかす",
        "cleanReading": "ちらかす",
        "romaji": "chirakasu",
        "meaning": "ရှုပ်ပွစေသည်"
      },
      {
        "word": "散歩(する)",
        "cleanWord": "散歩",
        "reading": "さんぽ(する)",
        "cleanReading": "さんぽ",
        "romaji": "sanpo",
        "meaning": "လမ်းလျှောက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "強い雨が降ると、せっかく満開になった桜の花びらが散るかもしれません。",
        "furigana": "つよい あめ が ふる と、せっかく まんかい に なった さくら の はなびら が ちる かも しれません。",
        "mm": "မိုးသည်းထန်စွာရွာပါက အပြည့်အဝပွင့်နေသော ချယ်ရီပွင့်ဖတ်လေးများ ကြွေကျသွားနိုင်သည်။"
      },
      {
        "jp": "弟はおもちゃで遊んだあと、部屋を散らかすだけで片づけません。",
        "furigana": "おとうと は おもちゃ で あそんだ あと、へや を ちらかす だけ で かたづけません。",
        "mm": "ညီလေးသည် အရုပ်များဖြင့်ကစားပြီးနောက် အခန်းကို ရှုပ်ပွအောင်လုပ်ထားရုံသာလုပ်ပြီး မသိမ်းဆည်းပါ။"
      }
    ]
  },
  {
    "id": 275,
    "kanji": "雪",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "ゆき",
    "english": "snow, heavy snow",
    "romaji": "yuki ooyuki",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "雪",
        "cleanWord": "雪",
        "reading": "ゆき",
        "cleanReading": "ゆき",
        "romaji": "yuki",
        "meaning": "နှင်း"
      },
      {
        "word": "大雪",
        "cleanWord": "大雪",
        "reading": "おおゆき",
        "cleanReading": "おおゆき",
        "romaji": "ooyuki",
        "meaning": "နှင်းများ"
      }
    ],
    "sentences": [
      {
        "jp": "夜のうちに降った雪で、朝起きたら町全体が真っ白になっていました。",
        "furigana": "よる の うち に ふった ゆき で、あさ おきたら まち ぜんたい が まっしろ に なって いました。",
        "mm": "ညတွင်းချင်းကျခဲ့သောနှင်းများကြောင့် မနက်နိုးလာသည့်အခါ မြို့တစ်ခုလုံး ဖြူဖွေးနေခဲ့သည်။"
      },
      {
        "jp": "大雪のせいで高速道路が通行止めになり、バスが遅れました。",
        "furigana": "おおゆき の せい で こうそく どうろ が つうこうどめ に なり、ばす が おくれました。",
        "mm": "နှင်းထူထပ်စွာကျဆင်းမှုကြောင့် အမြန်လမ်းမကြီး ပိတ်သွားပြီး ဘတ်စ်ကားနောက်ကျခဲ့သည်။"
      }
    ]
  },
  {
    "id": 276,
    "kanji": "雲",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "くも",
    "english": "cloud, cloudy",
    "romaji": "kumo",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "雲",
        "cleanWord": "雲",
        "reading": "くも",
        "cleanReading": "くも",
        "romaji": "kumo",
        "meaning": "တိမ်"
      }
    ],
    "sentences": [
      {
        "jp": "今日は空に雲ひとつない、とてもきれいな秋晴れです。",
        "furigana": "きょう は そら に くも ひとつ ない、とても きれい な あきばれ です。",
        "mm": "ယနေ့ ကောင်းကင်တွင် တိမ်တစ်စမျှမရှိဘဲ အလွန်ကြည်လင်သာယာသော ဆောင်းဦးနေ့ဖြစ်သည်။"
      },
      {
        "jp": "飛行機の窓から白い雲の上を眺めるのが大好きです。",
        "furigana": "ひこうき の まど から しろい くも の うえ を ながめる の が だいすき です。",
        "mm": "လေယာဉ်ပြတင်းပေါက်မှတစ်ဆင့် အဖြူရောင်တိမ်တိုက်များအပေါ် ငေးကြည့်ရသည်ကို အလွန်နှစ်သက်သည်။"
      }
    ]
  },
  {
    "id": 277,
    "kanji": "波",
    "strokes": 8,
    "onyomi": "ハ ・ パ",
    "kunyomi": "なみ",
    "english": "wave, radio wave",
    "romaji": "ha pa nami denpa",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "波",
        "cleanWord": "波",
        "reading": "なみ",
        "cleanReading": "なみ",
        "romaji": "nami",
        "meaning": "လှိုင်း"
      },
      {
        "word": "電波",
        "cleanWord": "電波",
        "reading": "でんぱ",
        "cleanReading": "でんぱ",
        "romaji": "denpa",
        "meaning": "လျှပ်စစ်လှိုင်း"
      }
    ],
    "sentences": [
      {
        "jp": "海岸に座って、静かな波の音を聞いていると心が落ち着きます。",
        "furigana": "かいがん に すわって、しずか な なみ の おと を きいて いる と こころ が おちつきます。",
        "mm": "ပင်လယ်ကမ်းခြေတွင်ထိုင်၍ ငြိမ်သက်သောလှိုင်းသံကို နားထောင်နေပါက စိတ်တည်ငြိမ်အေးချမ်းသွားသည်။"
      },
      {
        "jp": "山の奥に入ると、スマートフォンの電波が弱くてつながりません。",
        "furigana": "やま の おく に はいる と、すまーとふぉん の でんぱ が よわくて つながりません。",
        "mm": "တောင်တန်းအတွင်းပိုင်းသို့ ဝင်သွားပါက စမတ်ဖုန်းလိုင်းအားနည်းပြီး မမိတော့ပါ။"
      }
    ]
  },
  {
    "id": 278,
    "kanji": "海",
    "strokes": 9,
    "onyomi": "カイ",
    "kunyomi": "うみ",
    "english": "sea, ocean, overseas, abroad",
    "romaji": "kai umi kaigai",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "海",
        "cleanWord": "海",
        "reading": "うみ",
        "cleanReading": "うみ",
        "romaji": "umi",
        "meaning": "ပင်လယ်"
      },
      {
        "word": "海外",
        "cleanWord": "海外",
        "reading": "かいがい",
        "cleanReading": "かいがい",
        "romaji": "kaigai",
        "meaning": "နိုင်ငံခြား"
      }
    ],
    "sentences": [
      {
        "jp": "沖縄の海は驚くほど透明で、泳いでいる魚がよく見えます。",
        "furigana": "おきなわ の うみ は おどろく ほど とうめい で、およいで いる さかな が よく みえます。",
        "mm": "အိုကီနာဝါပင်လယ်ရေသည် အံ့ဩဖွယ်ကောင်းလောက်အောင် ကြည်လင်နေပြီး ကူးခတ်နေသောငါးများကို ထင်ရှားစွာမြင်ရသည်။"
      },
      {
        "jp": "将来は日本語と英語を生かして海外で働いてみたいです。",
        "furigana": "しょうらい は にほんご と えいご を いかして かいがい で はたらいて みたい です。",
        "mm": "အနာဂတ်တွင် ဂျပန်ဘာသာနှင့် အင်္ဂလိပ်ဘာသာကို အသုံးချ၍ နိုင်ငံခြားတွင် အလုပ်လုပ်ကြည့်ချင်သည်။"
      }
    ]
  },
  {
    "id": 279,
    "kanji": "同",
    "strokes": 6,
    "onyomi": "ドウ",
    "kunyomi": "おな-じ",
    "english": "same, simultaneously, equal amount",
    "romaji": "dou onaji doujini douryou",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "同時に",
        "cleanWord": "同時に",
        "reading": "どうじに",
        "cleanReading": "どうじに",
        "romaji": "doujini",
        "meaning": "တချိန်တည်း၊ တပြိုင်ထဲ"
      },
      {
        "word": "同量",
        "cleanWord": "同量",
        "reading": "どうりょう",
        "cleanReading": "どうりょう",
        "romaji": "douryou",
        "meaning": "ပမာဏတူ၊ အဆတူ"
      }
    ],
    "sentences": [
      {
        "jp": "二人の選手がまったく同時にゴールラインを駆け抜けました。",
        "furigana": "ふたり の せんしゅ が まったく どうじ に ごーるらいん を かけぬけました。",
        "mm": "ကစားသမားနှစ်ဦးသည် တစ်ပြိုင်နက်တည်း ပန်းဝင်စည်းကို ဖြတ်ကျော်ဝင်ရောက်သွားခဲ့ကြသည်။"
      },
      {
        "jp": "しょう油とみりんを同量ずつ混ぜて、照り焼きのたれを作ります。",
        "furigana": "しょうゆ と みりん を どうりょう ずつ まぜて、てりやき の たれ を つくります。",
        "mm": "ပဲငံပြာရည်နှင့် မီရင်းကို ပမာဏတူညီစွာရောစပ်၍ တယ်ရီယာကီဆော့စ် ပြုလုပ်သည်။"
      }
    ]
  },
  {
    "id": 280,
    "kanji": "植",
    "strokes": 12,
    "onyomi": "ショク",
    "kunyomi": "う-える",
    "english": "plant, vegetation, botanical",
    "romaji": "shoku ueru shokubutsu",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "植える",
        "cleanWord": "植える",
        "reading": "うえる",
        "cleanReading": "うえる",
        "romaji": "ueru",
        "meaning": "စိုက်ပျိုးသည်"
      },
      {
        "word": "植物",
        "cleanWord": "植物",
        "reading": "しょくぶつ",
        "cleanReading": "しょくぶつ",
        "romaji": "shokubutsu",
        "meaning": "သစ်ပင်ပန်းမံ"
      }
    ],
    "sentences": [
      {
        "jp": "休みの日に庭の花壇へチューリップの球根を植える予定です。",
        "furigana": "やすみ の ひ に にわ の かだん へ ちゅーりっぷ の きゅうこん を うえる よてい です。",
        "mm": "အားလပ်ရက်တွင် ခြံထဲမှပန်းခင်း၌ ကျူးလစ်ပန်းမျိုးဥများ စိုက်ပျိုးရန် စီစဉ်ထားသည်။"
      },
      {
        "jp": "部屋に観葉植物をいくつか置くと、空間がとても明るくなります。",
        "furigana": "へや に かんよう しょくぶつ を いくつか おく と、くうかん が とても あかるく なります。",
        "mm": "အခန်းထဲတွင် အလှစိုက်အပင်အနည်းငယ် ထားရှိပါက နေရာတစ်ခုလုံး လန်းဆန်းတောက်ပလာသည်။"
      }
    ]
  },
  {
    "id": 281,
    "kanji": "緑",
    "strokes": 14,
    "onyomi": "—",
    "kunyomi": "みどり",
    "english": "green, greenery",
    "romaji": "midori midoriiro",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "緑",
        "cleanWord": "緑",
        "reading": "みどり",
        "cleanReading": "みどり",
        "romaji": "midori",
        "meaning": "အစိမ်း"
      },
      {
        "word": "緑色",
        "cleanWord": "緑色",
        "reading": "みどりいろ",
        "cleanReading": "みどりいろ",
        "romaji": "midoriiro",
        "meaning": "အစိမ်းရောင်"
      }
    ],
    "sentences": [
      {
        "jp": "五月になると山の緑が深くなり、ハイキングに最適な季節になります。",
        "furigana": "ごがつ に なる と やま の みどり が ふかく なり、はいきんぐ に さいてき な きせつ に なります。",
        "mm": "မေလရောက်လျှင် တောင်တန်းများ စိမ်းလန်းစိုပြည်လာပြီး တောင်တက်ခရီးအတွက် အသင့်တော်ဆုံးရာသီ ဖြစ်လာသည်။"
      },
      {
        "jp": "母に贈るスカーフは、落ち着いた緑色のものを選びました。",
        "furigana": "はは に おくる すかーふ は、おちついた みどりいろ の もの を えらびました。",
        "mm": "အမေ့ကိုပေးမည့် လည်စည်းပဝါအတွက် တည်ငြိမ်သောအစိမ်းရောင်ကို ရွေးချယ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 282,
    "kanji": "葉",
    "strokes": 12,
    "onyomi": "ヨウ",
    "kunyomi": "は",
    "english": "leaf, foliage, word, language",
    "romaji": "you ha kotoba happa",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "葉",
        "cleanWord": "葉",
        "reading": "は",
        "cleanReading": "は",
        "romaji": "ha",
        "meaning": "အရွက်"
      },
      {
        "word": "言葉",
        "cleanWord": "言葉",
        "reading": "ことば",
        "cleanReading": "ことば",
        "romaji": "kotoba",
        "meaning": "စကားလုံး"
      },
      {
        "word": "葉っぱ",
        "cleanWord": "葉っぱ",
        "reading": "はっぱ",
        "cleanReading": "はっぱ",
        "romaji": "happa",
        "meaning": "အရွက်၊ သစ်ရွက်"
      }
    ],
    "sentences": [
      {
        "jp": "秋風が吹くたびに、イチョウの黄色い葉がひらひらと落ちてきます。",
        "furigana": "あきかぜ が ふく たび に、いちょう の きいろい は が ひらひら と おちて きます。",
        "mm": "ဆောင်းဦးလေတိုက်ခတ်တိုင်း ဂင်ကိုပင်၏ အဝါရောင်သစ်ရွက်လေးများ တဖြုတ်ဖြုတ်ကြွေကျလာသည်။"
      },
      {
        "jp": "温かい言葉をかけてもらえて、沈んでいた心が軽くなりました。",
        "furigana": "あたたかい ことば を かけて もらえて、しずんで いた こころ が かるく なりました。",
        "mm": "နွေးထွေးသောအားပေးစကား ပြောပေးသဖြင့် ညှိုးငယ်နေသောစိတ်များ ပေါ့ပါးသွားခဲ့သည်။"
      }
    ]
  },
  {
    "id": 283,
    "kanji": "土",
    "strokes": 3,
    "onyomi": "ト ・ ド",
    "kunyomi": "つち",
    "english": "soil, earth, land, Saturday",
    "romaji": "to do tsuchi tochi doyoubi",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "土",
        "cleanWord": "土",
        "reading": "つち",
        "cleanReading": "つち",
        "romaji": "tsuchi",
        "meaning": "မြေ"
      },
      {
        "word": "土地",
        "cleanWord": "土地",
        "reading": "とち",
        "cleanReading": "とち",
        "romaji": "tochi",
        "meaning": "မြေကြီး"
      },
      {
        "word": "土曜日",
        "cleanWord": "土曜日",
        "reading": "どようび",
        "cleanReading": "どようび",
        "romaji": "doyoubi",
        "meaning": "စနေနေ့"
      }
    ],
    "sentences": [
      {
        "jp": "野菜をおいしく育てるには、栄養たっぷりの柔らかい土が必要です。",
        "furigana": "やさい を おいしく そだてる には、えいよう たっぷり の やわらかい つち が ひつよう です。",
        "mm": "ဟင်းသီးဟင်းရွက်များ အရသာရှိစွာကြီးထွားစေရန် အာဟာရပြည့်ဝပြီး ပွရွသောမြေဆီလွှာ လိုအပ်သည်။"
      },
      {
        "jp": "駅の近くは人気が高いので、土地の値段が年々上がっています。",
        "furigana": "えき の ちかく は にんき が たかい ので、とち の ねだん が ねんねん あがって います。",
        "mm": "ဘူတာအနီးတစ်ဝိုက်သည် လူကြိုက်များသောကြောင့် မြေဈေးနှုန်း တစ်နှစ်ထက်တစ်နှစ် မြင့်တက်နေသည်။"
      }
    ]
  },
  {
    "id": 284,
    "kanji": "草",
    "strokes": 9,
    "onyomi": "ソウ",
    "kunyomi": "くさ",
    "english": "grass, weeds, grassland",
    "romaji": "sou kusa sougen",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "草",
        "cleanWord": "草",
        "reading": "くさ",
        "cleanReading": "くさ",
        "romaji": "kusa",
        "meaning": "မြက်"
      },
      {
        "word": "草原",
        "cleanWord": "草原",
        "reading": "そうげん",
        "cleanReading": "そうげん",
        "romaji": "sougen",
        "meaning": "မြက်ခင်းပြင်"
      }
    ],
    "sentences": [
      {
        "jp": "雨が降ったあとは庭の草がすぐ伸びるので、週末に抜きます。",
        "furigana": "あめ が ふった あと は にわ の くさ が すぐ のびる ので、しゅうまつ に ぬきます。",
        "mm": "မိုးရွာပြီးနောက် ခြံထဲမှမြက်ပင်များ အမြန်ရှည်လာသဖြင့် စနေတနင်္ဂနွေတွင် နှုတ်ရှင်းမည်။"
      },
      {
        "jp": "北海道の広い草原で、たくさんの牛がのんびり草を食べていました。",
        "furigana": "ほっかいどう の ひろい そうげん で、たくさん の うし が のんびり くさ を たべて いました。",
        "mm": "ဟော့ကိုင်းဒိုး၏ ကျယ်ပြန့်သောမြက်ခင်းပြင်ကြီးတွင် နွားအများအပြား အေးအေးဆေးဆေး မြက်စားနေကြသည်။"
      }
    ]
  },
  {
    "id": 285,
    "kanji": "枝",
    "strokes": 8,
    "onyomi": "—",
    "kunyomi": "えだ",
    "english": "branch, twig, fork",
    "romaji": "eda edawakare",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "枝",
        "cleanWord": "枝",
        "reading": "えだ",
        "cleanReading": "えだ",
        "romaji": "eda",
        "meaning": "အကိုင်း"
      },
      {
        "word": "枝分かれ",
        "cleanWord": "枝分かれ",
        "reading": "えだわかれ",
        "cleanReading": "えだわかれ",
        "romaji": "edawakare",
        "meaning": "အကိုင်းဖြာထွက်"
      }
    ],
    "sentences": [
      {
        "jp": "窓の外の桜の枝に、かわいい小鳥が二羽とまっていました。",
        "furigana": "まど の そと の さくら の えだ に、かわいい ことり が にわ とまって いました。",
        "mm": "ပြတင်းပေါက်အပြင်ဘက်ရှိ ချယ်ရီပင်အကိုင်းပေါ်တွင် ချစ်စရာငှက်ကလေးနှစ်ကောင် နားနေခဲ့သည်။"
      },
      {
        "jp": "山の入り口を過ぎると、道が右と左に枝分かれしています。",
        "furigana": "やま の いりぐち を すぎる と、みち が みぎ と ひだり に えだわかれ して います。",
        "mm": "တောင်ဝင်ပေါက်ကို ကျော်သွားပြီးနောက် လမ်းသည် ညာဘက်နှင့်ဘယ်ဘက်သို့ ခွဲထွက်သွားသည်။"
      }
    ]
  },
  {
    "id": 286,
    "kanji": "根",
    "strokes": 10,
    "onyomi": "—",
    "kunyomi": "ね",
    "english": "root, roof",
    "romaji": "ne yane nekko",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "根",
        "cleanWord": "根",
        "reading": "ね",
        "cleanReading": "ね",
        "romaji": "ne",
        "meaning": "အမြစ်"
      },
      {
        "word": "屋根",
        "cleanWord": "屋根",
        "reading": "やね",
        "cleanReading": "やね",
        "romaji": "yane",
        "meaning": "အိမ်ခေါင်မိုး"
      },
      {
        "word": "根っこ",
        "cleanWord": "根っこ",
        "reading": "ねっこ",
        "cleanReading": "ねっこ",
        "romaji": "nekko",
        "meaning": "ရေသောက်မြစ်၊ ရင်းမြစ်၊ အမြစ်"
      }
    ],
    "sentences": [
      {
        "jp": "大木は地面の奥深くまで太い根を張っているので、台風でも倒れません。",
        "furigana": "たいぼく は じめん の おくふかく まで ふとい ね を はって いる ので、たいふう でも たおれません。",
        "mm": "သစ်ပင်ကြီးများသည် မြေအောက်နက်ရှိုင်းစွာ အမြစ်ကြီးများတွယ်ထားသဖြင့် မုန်တိုင်းတိုက်သော်လည်း မလဲပြိုပါ။"
      },
      {
        "jp": "古い日本の民家は、立派な瓦の屋根が特徴的です。",
        "furigana": "ふるい にほん の みんか は、りっぱ な かわら の やね が とくちょうてき です。",
        "mm": "ရှေးဟောင်းဂျပန်နေအိမ်များသည် ခန့်ညားသော အုတ်ကြွပ်ခေါင်မိုးများဖြင့် ထူးခြားလှပသည်။"
      }
    ]
  },
  {
    "id": 287,
    "kanji": "農",
    "strokes": 13,
    "onyomi": "ノウ",
    "kunyomi": "—",
    "english": "agriculture, farming, farmer",
    "romaji": "nou nougyou nousagyou nouka",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "農業",
        "cleanWord": "農業",
        "reading": "のうぎょう",
        "cleanReading": "のうぎょう",
        "romaji": "nougyou",
        "meaning": "လယ်ယာစိုက်ပျိုးရေး"
      },
      {
        "word": "農作業",
        "cleanWord": "農作業",
        "reading": "のうさぎょう",
        "cleanReading": "のうさぎょう",
        "romaji": "nousagyou",
        "meaning": "လယ်ယာလုပ်ငန်း"
      },
      {
        "word": "農家",
        "cleanWord": "農家",
        "reading": "のうか",
        "cleanReading": "のうか",
        "romaji": "nouka",
        "meaning": "လယ်လုပ်သူမိသားစု"
      }
    ],
    "sentences": [
      {
        "jp": "祖父は昔からこの町で米と野菜を作る農業を続けています。",
        "furigana": "そふ は むかし から この まち で こめ と やさい を つくる のうぎょう を つづけて います。",
        "mm": "အဘိုးသည် ရှေးယခင်ကတည်းက ဤမြို့တွင် စပါးနှင့်ဟင်းသီးဟင်းရွက်စိုက်ပျိုးသော စိုက်ပျိုးရေးလုပ်ငန်း လုပ်ကိုင်နေသည်။"
      },
      {
        "jp": "夏休みは早朝から祖父母の農作業を手伝っていい汗をかきました。",
        "furigana": "なつやすみ は そうちょう から そふぼ の のうさぎょう を てつだって いい あせ を かきました。",
        "mm": "နွေရာသီကျောင်းပိတ်ရက်တွင် မနက်အစောကြီးကတည်းက အဘိုးအဘွားတို့၏ လယ်ယာလုပ်ငန်းကို ကူညီလုပ်ကိုင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 288,
    "kanji": "紅",
    "strokes": 9,
    "onyomi": "コウ",
    "kunyomi": "—",
    "english": "crimson, autumn leaves, black tea",
    "romaji": "kou kouyou momiji koucha",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "紅葉",
        "cleanWord": "紅葉",
        "reading": "こうよう",
        "cleanReading": "こうよう",
        "romaji": "kouyou",
        "meaning": "အရွက်နီ"
      },
      {
        "word": "★紅葉",
        "cleanWord": "紅葉",
        "reading": "もみじ",
        "cleanReading": "もみじ",
        "romaji": "momiji",
        "meaning": "Momiji အရွက်၊ မေပယ်ရွက်"
      },
      {
        "word": "紅茶",
        "cleanWord": "紅茶",
        "reading": "こうちゃ",
        "cleanReading": "こうちゃ",
        "romaji": "koucha",
        "meaning": "လက်ဖက်ရည်"
      }
    ],
    "sentences": [
      {
        "jp": "十一月中旬になると、京都の寺は真っ赤な紅葉で美しく彩られます。",
        "furigana": "じゅういちがつ ちゅうじゅん に なる と、きょうと の てら は まっか な こうよう で うつくしく いろどられます。",
        "mm": "နိုဝင်ဘာလလယ်ရောက်လျှင် ကျိုတိုရှိဘုရားကျောင်းများသည် နီရဲသောဆောင်းဦးရွက်များဖြင့် လှပစွာတင့်တယ်နေသည်။"
      },
      {
        "jp": "公園で形のきれいな紅葉の葉を拾って、本のしおりにしました。",
        "furigana": "こうえん で かたち の きれい な もみじ の は を ひろって、ほん の しおり に しました。",
        "mm": "ပန်းခြံထဲတွင် ပုံသဏ္ဌာန်လှပသော မေပယ်ရွက်လေးတစ်ရွက်ကောက်၍ စာအုပ်ညှပ်ကတ်ပြုလုပ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 289,
    "kanji": "黄",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "き",
    "english": "yellow",
    "romaji": "ki kiiro kiiroi",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "黄色",
        "cleanWord": "黄色",
        "reading": "きいろ",
        "cleanReading": "きいろ",
        "romaji": "kiiro",
        "meaning": "အဝါရောင်"
      },
      {
        "word": "黄色い",
        "cleanWord": "黄色い",
        "reading": "きいろい",
        "cleanReading": "きいろい",
        "romaji": "kiiroi",
        "meaning": "အဝါရောင်ဝါသော"
      }
    ],
    "sentences": [
      {
        "jp": "小学生は交通安全のため、登下校のときに黄色の帽子をかぶります。",
        "furigana": "しょうがくせい は こうつう あんぜん の ため、とうげこう の とき に きいろ の ぼうし を かぶります。",
        "mm": "မူလတန်းကျောင်းသားများသည် ယာဉ်အန္တရာယ်ကင်းရှင်းရေးအတွက် ကျောင်းအသွားအပြန်တွင် အဝါရောင်ဦးထုပ်ဆောင်းကြသည်။"
      },
      {
        "jp": "春になると、川沿いに黄色い菜の花が一面に咲いてきれいです。",
        "furigana": "はる に なる と、かわぞい に きいろい なのはな が いちめん に さいて きれい です。",
        "mm": "နွေဦးရာသီရောက်လျှင် မြစ်ကမ်းတစ်လျှောက် အဝါရောင်မုန်ညင်းပန်းများ အပြည့်ပွင့်၍ အလွန်လှပသည်။"
      }
    ]
  },
  {
    "id": 290,
    "kanji": "裏",
    "strokes": 13,
    "onyomi": "—",
    "kunyomi": "うら",
    "english": "back, reverse side, turn inside out",
    "romaji": "ura uragaesu uragawa uragaeshininaru",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "裏",
        "cleanWord": "裏",
        "reading": "うら",
        "cleanReading": "うら",
        "romaji": "ura",
        "meaning": "နောက်ဘက်၊ ကျောဘက်"
      },
      {
        "word": "裏返す",
        "cleanWord": "裏返す",
        "reading": "うらがえす",
        "cleanReading": "うらがえす",
        "romaji": "uragaesu",
        "meaning": "ပြောင်းပြန်လှန်သည်"
      },
      {
        "word": "裏側",
        "cleanWord": "裏側",
        "reading": "うらがわ",
        "cleanReading": "うらがわ",
        "romaji": "uragawa",
        "meaning": "နောက်ဘက် (မမြင်ရသောအပိုင်:)"
      },
      {
        "word": "裏返しになる",
        "cleanWord": "裏返しになる",
        "reading": "うらがえしになる",
        "cleanReading": "うらがえしになる",
        "romaji": "uragaeshininaru",
        "meaning": "ပြောင်းပြန်ဖြစ်သည်၊ ဆန့်ကျင်ဘက်ဖြစ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "申込書の裏にも記入欄があるので、忘れずに確認してください。",
        "furigana": "もうしこみしょ の うら にも きにゅうらん が ある ので、わすれず に かくにん して ください。",
        "mm": "လျှောက်လွှာ၏ကျောဘက်တွင်လည်း ဖြည့်စွက်ရမည့်အကွက်ရှိသောကြောင့် မမေ့မလျော့ စစ်ဆေးပေးပါ။"
      },
      {
        "jp": "フライパンの肉に焼き色がついたら、菜ばしで裏返すタイミングです。",
        "furigana": "ふらいぱん の にく に やきいろ が ついたら、さいばし で うらがえす たいみんぐ です。",
        "mm": "ဒယ်အိုးထဲမှအသား အရောင်ရဲလာပါက ချက်ပြုတ်တူဖြင့် တစ်ဖက်လှန်ရမည့်အချိန် ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 291,
    "kanji": "虫",
    "strokes": 6,
    "onyomi": "—",
    "kunyomi": "むし",
    "english": "insect, bug, worm",
    "romaji": "mushi",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "虫",
        "cleanWord": "虫",
        "reading": "むし",
        "cleanReading": "むし",
        "romaji": "mushi",
        "meaning": "ပိုးကောင်"
      }
    ],
    "sentences": [
      {
        "jp": "夏の夜、網戸を閉め忘れると部屋の中に虫が入ってきます。",
        "furigana": "なつ の よる、あみど を しめわすれる と へや の なか に むし が はいって きます。",
        "mm": "နွေရာသီညတွင် ခြင်လုံဇကာတံခါးပိတ်ရန်မေ့သွားပါက အခန်းထဲသို့ ပိုးကောင်များဝင်လာတတ်သည်။"
      },
      {
        "jp": "子どものころは夏休みに虫取り網を持って公園を走り回りました。",
        "furigana": "こども の ころ は なつやすみ に むしとりあみ を もって こうえん を はしりまわりました。",
        "mm": "ငယ်စဉ်က နွေရာသီကျောင်းပိတ်ရက်တွင် ပိုးကောင်ဖမ်းပိုက်ကိုင်၍ ပန်းခြံထဲ ပြေးလွှားဆော့ကစားခဲ့သည်။"
      }
    ]
  },
  {
    "id": 292,
    "kanji": "鳴",
    "strokes": 14,
    "onyomi": "—",
    "kunyomi": "な-く ・ な-る",
    "english": "chirp, bark, sing, ring, sound",
    "romaji": "naku naru",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "(~が)鳴く",
        "cleanWord": "鳴く",
        "reading": "(~が)なく",
        "cleanReading": "なく",
        "romaji": "naku",
        "meaning": "အော်မြည်သည်"
      },
      {
        "word": "(~が)鳴る",
        "cleanWord": "鳴る",
        "reading": "(~が)なる",
        "cleanReading": "なる",
        "romaji": "naru",
        "meaning": "မြည်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "秋の夜長に庭の草むらで鈴虫が涼しげに鳴く声が聞こえます。",
        "furigana": "あき の よなが に にわ の くさむら で すずむし が すずしげ に なく こえ が きこえます。",
        "mm": "ဆောင်းဦးညရှည်တွင် ခြံထဲမှမြက်တောထဲ၌ ပုရစ်ကောင်လေးများ အေးမြသာယာစွာအော်မြည်သံကို ကြားရသည်။"
      },
      {
        "jp": "毎朝六時に目覚まし時計が鳴ると、すぐ布団から出るようにしています。",
        "furigana": "まいあさ ろくじ に めざまし どけい が なる と、すぐ ふとん から でる よう に して います。",
        "mm": "မနက်တိုင်း ၆ နာရီတွင် နှိုးစက်မြည်သည်နှင့် ချက်ချင်းအိပ်ရာမှ ထလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 293,
    "kanji": "池",
    "strokes": 6,
    "onyomi": "チ",
    "kunyomi": "いけ",
    "english": "pond, battery",
    "romaji": "chi ike denchi",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "池",
        "cleanWord": "池",
        "reading": "いけ",
        "cleanReading": "いけ",
        "romaji": "ike",
        "meaning": "ရေကန်"
      },
      {
        "word": "電池",
        "cleanWord": "電池",
        "reading": "でんち",
        "cleanReading": "でんち",
        "romaji": "denchi",
        "meaning": "ဓါတ်ခဲ"
      }
    ],
    "sentences": [
      {
        "jp": "日本庭園の大きな池では、色とりどりの鯉がゆったり泳いでいました。",
        "furigana": "にほん ていえん の おおきな いけ では、いろとりどり の こい が ゆったり およいで いました。",
        "mm": "ဂျပန်ဥယျာဉ်ထဲရှိ ရေကန်ကြီးတွင် အရောင်အသွေးစုံလင်သော ကိုအိငါးများ အေးအေးဆေးဆေး ကူးခတ်နေကြသည်။"
      },
      {
        "jp": "リモコンが反応しなくなったので、新しい乾電池に取り替えました。",
        "furigana": "りもこん が はんのう しなく なった ので、あたらしい かんでんち に とりかえました。",
        "mm": "ရီမုတ်ကွန်ထရိုး အလုပ်မလုပ်တော့သဖြင့် ဓာတ်ခဲအသစ် လဲလှယ်တပ်ဆင်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 294,
    "kanji": "毛",
    "strokes": 4,
    "onyomi": "モウ",
    "kunyomi": "け",
    "english": "hair, fur, wool, blanket",
    "romaji": "mou ke kaminoke moufu",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "毛",
        "cleanWord": "毛",
        "reading": "け",
        "cleanReading": "け",
        "romaji": "ke",
        "meaning": "အမွှေး"
      },
      {
        "word": "髪の毛",
        "cleanWord": "髪の毛",
        "reading": "かみのけ",
        "cleanReading": "かみのけ",
        "romaji": "kaminoke",
        "meaning": "ဆံပင်မွှေး"
      },
      {
        "word": "毛布",
        "cleanWord": "毛布",
        "reading": "もうふ",
        "cleanReading": "もうふ",
        "romaji": "moufu",
        "meaning": "စောင်"
      }
    ],
    "sentences": [
      {
        "jp": "寒い季節は、暖かい羊の毛で編んだセーターが欠かせません。",
        "furigana": "さむい きせつ は、あたたかい ひつじ の け で あんだ せーたー が かかせません。",
        "mm": "အေးမြသောရာသီတွင် နွေးထွေးသည့်သိုးမွေးဖြင့် ရက်လုပ်ထားသော ဆွယ်တာအင်္ကျီသည် မရှိမဖြစ်လိုအပ်သည်။"
      },
      {
        "jp": "夏に向けて暑くなってきたので、美容院で髪の毛を短く切りました。",
        "furigana": "なつ に むけて あつく なって きた ので、びよういん で かみのけ を みじかく きりました。",
        "mm": "နွေရာသီရောက်လာပြီး ပူလာသောကြောင့် အလှပြင်ဆိုင်တွင် ဆံပင်တိုတိုညှပ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 295,
    "kanji": "血",
    "strokes": 6,
    "onyomi": "ケツ",
    "kunyomi": "ち",
    "english": "blood, bleeding",
    "romaji": "ketsu chi shukketsu",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "血",
        "cleanWord": "血",
        "reading": "ち",
        "cleanReading": "ち",
        "romaji": "chi",
        "meaning": "သွေး"
      },
      {
        "word": "出血(する)",
        "cleanWord": "出血",
        "reading": "しゅっけつ",
        "cleanReading": "しゅっけつ",
        "romaji": "shukketsu",
        "meaning": "သွေးထွက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "紙の端で指を切ってしまい、少し血が出たので絆創膏を貼りました。",
        "furigana": "かみ の はし で ゆび を きって しまい、すこし ち が でた ので ばんそうこう を はりました。",
        "mm": "စက္ကူအစွန်းဖြင့် လက်ချောင်းရှသွားပြီး သွေးအနည်းငယ်ထွက်သဖြင့် ပလာစတာကပ်လိုက်သည်။"
      },
      {
        "jp": "転んで膝から出血したので、まずきれいな水で傷口を洗いました。",
        "furigana": "ころんで ひざ から しゅっけつ した ので、まず きれい な みず で きずぐち を あらいました。",
        "mm": "ချော်လဲ၍ ဒူးခေါင်းမှသွေးထွက်သွားသောကြောင့် သန့်ရှင်းသောရေဖြင့် ဒဏ်ရာကို အရင်ဆေးကြောခဲ့သည်။"
      }
    ]
  },
  {
    "id": 296,
    "kanji": "吸",
    "strokes": 6,
    "onyomi": "キュウ",
    "kunyomi": "す-う",
    "english": "inhale, smoke, breathe, absorb",
    "romaji": "kyuu suu kokyuu",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "吸う",
        "cleanWord": "吸う",
        "reading": "すう",
        "cleanReading": "すう",
        "romaji": "suu",
        "meaning": "ရှူသည်"
      },
      {
        "word": "呼吸(する)",
        "cleanWord": "呼吸",
        "reading": "こきゅう(する)",
        "cleanReading": "こきゅう",
        "romaji": "kokyuu",
        "meaning": "အသက်ရှုသည်"
      }
    ],
    "sentences": [
      {
        "jp": "山頂に着いて、澄んだおいしい空気を胸いっぱいに吸うことができました。",
        "furigana": "さんちょう に ついて、すんだ おいしい くうき を むね いっぱい に すう こと が できました。",
        "mm": "တောင်ထိပ်သို့ရောက်ရှိပြီး သန့်ရှင်းလတ်ဆတ်သောလေကို ရင်ခွင်အပြည့် ရှူသွင်းနိုင်ခဲ့သည်။"
      },
      {
        "jp": "緊張してドキドキするときは、ゆっくり呼吸を整えてから話します。",
        "furigana": "きんちょう して どきどき する とき は、ゆっくり こきゅう を ととのえて から はなします。",
        "mm": "စိတ်လှုပ်ရှား၍ ရင်ခုန်မြန်နေသည့်အခါ အသက်ရှူနှုန်းကို ဖြည်းဖြည်းချင်းထိန်းညှိပြီးမှ စကားပြောသည်။"
      }
    ]
  },
  {
    "id": 297,
    "kanji": "命",
    "strokes": 8,
    "onyomi": "メイ",
    "kunyomi": "いのち",
    "english": "life, fate",
    "romaji": "mei inochi seimei",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "命",
        "cleanWord": "命",
        "reading": "いのち",
        "cleanReading": "いのち",
        "romaji": "inochi",
        "meaning": "အသက်၊ ဇီဝိန်"
      },
      {
        "word": "生命",
        "cleanWord": "生命",
        "reading": "せいめい",
        "cleanReading": "せいめい",
        "romaji": "seimei",
        "meaning": "အသက်"
      }
    ],
    "sentences": [
      {
        "jp": "どんな小さな生き物にも、私たちと同じ大切な命があります。",
        "furigana": "どんな ちいさな いきもの にも、わたしたち と おなじ たいせつ な いのち が あります。",
        "mm": "မည်မျှပင်သေးငယ်သော သက်ရှိသတ္တဝါဖြစ်စေ ကျွန်ုပ်တို့နှင့်တူညီသော အဖိုးတန်အသက်ရှိသည်။"
      },
      {
        "jp": "宇宙のどこかに地球以外の生命が存在するのか興味があります。",
        "furigana": "うちゅう の どこか に ちきゅう いがい の せいめい が そんざい する の か きょうみ が あります。",
        "mm": "စကြဝဠာတစ်နေရာရာတွင် ကမ္ဘာမြေအပြင် အခြားသက်ရှိများရှိမရှိ စိတ်ဝင်စားမိသည်။"
      }
    ]
  },
  {
    "id": 298,
    "kanji": "地",
    "strokes": 6,
    "onyomi": "チ ・ ジ",
    "kunyomi": "—",
    "english": "ground, land, region, geography, earthquake",
    "romaji": "chi ji tochi kankouchi sanchi chiri akichi chihou jimen jimi jishin",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "土地",
        "cleanWord": "土地",
        "reading": "とち",
        "cleanReading": "とち",
        "romaji": "tochi",
        "meaning": "မြေ"
      },
      {
        "word": "観光地",
        "cleanWord": "観光地",
        "reading": "かんこうち",
        "cleanReading": "かんこうち",
        "romaji": "kankouchi",
        "meaning": "ခရီးသွားရန်နေရာ"
      },
      {
        "word": "産地",
        "cleanWord": "産地",
        "reading": "さんち",
        "cleanReading": "さんち",
        "romaji": "sanchi",
        "meaning": "ထွက်ရှိရာဒေသ"
      },
      {
        "word": "地理",
        "cleanWord": "地理",
        "reading": "ちり",
        "cleanReading": "ちり",
        "romaji": "chiri",
        "meaning": "ပထဝီ"
      },
      {
        "word": "空き地",
        "cleanWord": "空き地",
        "reading": "あきち",
        "cleanReading": "あきち",
        "romaji": "akichi",
        "meaning": "မြေလွတ်"
      },
      {
        "word": "地方",
        "cleanWord": "地方",
        "reading": "ちほう",
        "cleanReading": "ちほう",
        "romaji": "chihou",
        "meaning": "ဒေသနယ်"
      },
      {
        "word": "地面",
        "cleanWord": "地面",
        "reading": "じめん",
        "cleanReading": "じめん",
        "romaji": "jimen",
        "meaning": "မြေမျက်နှာပြင်"
      },
      {
        "word": "地味(な)",
        "cleanWord": "地味",
        "reading": "じみ(な)",
        "cleanReading": "じみ",
        "romaji": "jimi",
        "meaning": "မှေးမှိန်သော၊ မပေါ်လွင်သော"
      },
      {
        "word": "地震",
        "cleanWord": "地震",
        "reading": "じしん",
        "cleanReading": "じしん",
        "romaji": "jishin",
        "meaning": "ငလျင်"
      }
    ],
    "sentences": [
      {
        "jp": "祖父の故郷は自然が豊かで、広い土地でのびのびと暮らせます。",
        "furigana": "そふ の こきょう は しぜん が ゆたか で、ひろい とち で のびのび と くらせます。",
        "mm": "အဘိုး၏ဇာတိမြေသည် သဘာဝတရားပေါကြွယ်ဝပြီး ကျယ်ပြန့်သောမြေနေရာတွင် လွတ်လပ်စွာနေထိုင်နိုင်သည်။"
      },
      {
        "jp": "日光や箱根は、東京から日帰りで行ける人気の観光地です。",
        "furigana": "にっこう や はこね は、とうきょう から ひがえり で いける にんき の かんこうち です。",
        "mm": "နစ်ကိုနှင့် ဟာကိုနဲတို့သည် တိုကျိုမှ နေ့ချင်းပြန်သွားနိုင်သော နာမည်ကြီးခရီးသွားနေရာများ ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 299,
    "kanji": "他",
    "strokes": 5,
    "onyomi": "タ",
    "kunyomi": "ほか",
    "english": "other, another, stranger",
    "romaji": "ta hoka hokani sonohoka tanin",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "他",
        "cleanWord": "他",
        "reading": "ほか",
        "cleanReading": "ほか",
        "romaji": "hoka",
        "meaning": "တခြား"
      },
      {
        "word": "他に",
        "cleanWord": "他に",
        "reading": "ほかに",
        "cleanReading": "ほかに",
        "romaji": "hokani",
        "meaning": "ထို့ပြင်၊ နောက်ထပ်"
      },
      {
        "word": "その他",
        "cleanWord": "その他",
        "reading": "そのほか",
        "cleanReading": "そのほか",
        "romaji": "sonohoka",
        "meaning": "ဒီ့အပြင်၊ အဲ့ဒါအပြင်"
      },
      {
        "word": "他人",
        "cleanWord": "他人",
        "reading": "たにん",
        "cleanReading": "たにん",
        "romaji": "tanin",
        "meaning": "တခြားသူ၊ လူစိမ်း"
      }
    ],
    "sentences": [
      {
        "jp": "この店のメニューの中で、カレーの他にオムライスもとても人気です。",
        "furigana": "この みせ の めにゅー の なか で、かれー の ほか に おむらいす も とても にんき です。",
        "mm": "ဤဆိုင်၏မီနူးများထဲတွင် ကာရီထမင်းအပြင် ကြက်ဥလိပ်ထမင်းကြော်လည်း အလွန်လူကြိုက်များသည်။"
      },
      {
        "jp": "今の説明について、他に質問がある方は手を挙げてください。",
        "furigana": "いま の せつめい について、ほか に しつもん が ある かた は て を あげて ください。",
        "mm": "ယခုရှင်းပြချက်နှင့်ပတ်သက်၍ အခြားမေးခွန်းရှိသူများ လက်ထောင်ပေးပါ။"
      }
    ]
  },
  {
    "id": 300,
    "kanji": "皿",
    "strokes": 5,
    "onyomi": "—",
    "kunyomi": "さら ・ ざら",
    "english": "plate, dish, ashtray",
    "romaji": "sara zara haizara",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "皿",
        "cleanWord": "皿",
        "reading": "さら",
        "cleanReading": "さら",
        "romaji": "sara",
        "meaning": "ပန်းကန်ပြား"
      },
      {
        "word": "灰皿",
        "cleanWord": "灰皿",
        "reading": "はいざら",
        "cleanReading": "はいざら",
        "romaji": "haizara",
        "meaning": "ဆေးလိပ်ပြာခွက်"
      }
    ],
    "sentences": [
      {
        "jp": "温かい料理をきれいなお皿に盛りつけると、さらにおいしそうに見えます。",
        "furigana": "あたたかい りょうり を きれい な おさら に もりつける と、さらに おいしそう に みえます。",
        "mm": "ပူနွေးသောဟင်းလျာကို လှပသောပန်းကန်ထဲတွင် သပ်ရပ်စွာထည့်ပြင်ဆင်ပါက ပိုမိုစားချင်စဖွယ်ဖြစ်လာသည်။"
      },
      {
        "jp": "このレストランは全席禁煙なので、テーブルに灰皿はありません。",
        "furigana": "この れすとらん は ぜんせき きんえん なので、てーぶる に はいざら は ありません。",
        "mm": "ဤစားသောက်ဆိုင်သည် ထိုင်ခုံအားလုံး ဆေးလိပ်မသောက်ရဇုန်ဖြစ်သောကြောင့် စားပွဲပေါ်တွင် ဆေးလိပ်ပြာခွက်မရှိပါ။"
      }
    ]
  },
  {
    "id": 301,
    "kanji": "景",
    "strokes": 12,
    "onyomi": "ケイ",
    "kunyomi": "—",
    "english": "scenery, landscape, view",
    "romaji": "kei fuukei keshiki",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "風景",
        "cleanWord": "風景",
        "reading": "ふうけい",
        "cleanReading": "ふうけい",
        "romaji": "fuukei",
        "meaning": "မြင်ကွင်း၊ ရှုခင်း"
      },
      {
        "word": "景色",
        "cleanWord": "景色",
        "reading": "けしき",
        "cleanReading": "けしき",
        "romaji": "keshiki",
        "meaning": "တောတောင်ရှုခင်း၊ သဘာဝရှုခင်း"
      }
    ],
    "sentences": [
      {
        "jp": "新幹線の窓から見た夕暮れの田園風景がとても美しかったです。",
        "furigana": "しんかんせん の まど から みた ゆうぐれ の でんえん ふうけい が とても うつくしかった です。",
        "mm": "ရှင်ကန်ဆန်ရထားပြတင်းပေါက်မှ မြင်ခဲ့ရသော ညနေခင်းလယ်ကွင်းရှုခင်းသည် အလွန်လှပခဲ့သည်။"
      },
      {
        "jp": "山頂まで登ったら、苦労が吹き飛ぶほど素晴らしい景色が広がっていました。",
        "furigana": "さんちょう まで のぼったら、くろう が ふきとぶ ほど すばらしい けしき が ひろがって いました。",
        "mm": "တောင်ထိပ်အထိတက်ရောက်ပြီးနောက် ပင်ပန်းသမျှပျောက်သွားလောက်အောင် လှပခမ်းနားသောရှုခင်းကြီး မြင်တွေ့ခဲ့ရသည်။"
      }
    ]
  },
  {
    "id": 302,
    "kanji": "湖",
    "strokes": 12,
    "onyomi": "コ",
    "kunyomi": "みずうみ",
    "english": "lake, Inle Lake",
    "romaji": "ko mizuumi inre-ko",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "湖",
        "cleanWord": "湖",
        "reading": "みずうみ",
        "cleanReading": "みずうみ",
        "romaji": "mizuumi",
        "meaning": "ရေကန်"
      },
      {
        "word": "インレー湖",
        "cleanWord": "インレー湖",
        "reading": "インレーこ",
        "cleanReading": "インレーこ",
        "romaji": "inre-ko",
        "meaning": "အင်းလေးကန်"
      }
    ],
    "sentences": [
      {
        "jp": "夏休みに家族で静かな湖のほとりにあるキャンプ場へ泊まりました。",
        "furigana": "なつやすみ に かぞく で しずか な みずうみ の ほとり に ある きゃんぷじょう へ とまりました。",
        "mm": "နွေရာသီကျောင်းပိတ်ရက်တွင် မိသားစုနှင့်အတူ တိတ်ဆိတ်သောရေကန်ဘေးရှိ စခန်းချနေရာတွင် တည်းခိုခဲ့သည်။"
      },
      {
        "jp": "ミャンマーのインレー湖は、美しい自然と水上生活で世界的に有名です。",
        "furigana": "みゃんまー の いんれーこ は、うつくしい しぜん と すいじょう せいかつ で せかいてき に ゆうめい です。",
        "mm": "မြန်မာနိုင်ငံ၏ အင်းလေးကန်သည် လှပသောသဘာဝတရားနှင့် ရေပေါ်နေထိုင်မှုဘဝတို့ဖြင့် ကမ္ဘာကျော်သည်။"
      }
    ]
  },
  {
    "id": 303,
    "kanji": "船",
    "strokes": 11,
    "onyomi": "セン",
    "kunyomi": "ふね",
    "english": "ship, boat, vessel",
    "romaji": "sen fune oogatasen kogatasen",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "船",
        "cleanWord": "船",
        "reading": "ふね",
        "cleanReading": "ふね",
        "romaji": "fune",
        "meaning": "သင်္ဘော"
      },
      {
        "word": "大型船",
        "cleanWord": "大型船",
        "reading": "おおがたせん",
        "cleanReading": "おおがたせん",
        "romaji": "oogatasen",
        "meaning": "သင်္ဘောကြီး"
      },
      {
        "word": "小型船",
        "cleanWord": "小型船",
        "reading": "こがたせん",
        "cleanReading": "こがたせん",
        "romaji": "kogatasen",
        "meaning": "သင်္ဘောသေး"
      }
    ],
    "sentences": [
      {
        "jp": "港から小さな船に乗って、三十分ほど離れた島へ遊びに行きました。",
        "furigana": "みなと から ちいさな ふね に のって、さんじゅっぷん ほど はなれた しま へ あそび に いきました。",
        "mm": "ဆိပ်ကမ်းမှ သင်္ဘောငယ်စီး၍ မိနစ် ၃၀ ခန့်ဝေးသော ကျွန်းတစ်ကျွန်းသို့ အပျော်ခရီးသွားခဲ့သည်။"
      },
      {
        "jp": "横浜の港には世界中の国から豪華な大型船が入ってきます。",
        "furigana": "よこはま の みなと には せかいじゅう の くに から ごうか な おおがたせん が はいって きます。",
        "mm": "ယိုကိုဟားမားဆိပ်ကမ်းသို့ ကမ္ဘာတစ်ဝန်းမှ ခမ်းနားသော သင်္ဘောကြီးများ ဝင်ရောက်ဆိုက်ကပ်ကြသည်။"
      }
    ]
  },
  {
    "id": 304,
    "kanji": "石",
    "strokes": 5,
    "onyomi": "セキ ・ セッ",
    "kunyomi": "いし",
    "english": "stone, rock, soap, petroleum",
    "romaji": "seki se ishi sekken sekiyu",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "石",
        "cleanWord": "石",
        "reading": "いし",
        "cleanReading": "いし",
        "romaji": "ishi",
        "meaning": "ကျောက်ခဲ"
      },
      {
        "word": "石けん",
        "cleanWord": "石けん",
        "reading": "せっけん",
        "cleanReading": "せっけん",
        "romaji": "sekken",
        "meaning": "ဆပ်ပြာ"
      },
      {
        "word": "石油",
        "cleanWord": "石油",
        "reading": "せきゆ",
        "cleanReading": "せきゆ",
        "romaji": "sekiyu",
        "meaning": "ရေနံ"
      }
    ],
    "sentences": [
      {
        "jp": "川原で丸くてつるつるしたきれいな石を拾いました。",
        "furigana": "かわら で まるくて つるつる した きれい な いし を ひろいました。",
        "mm": "မြစ်ကမ်းစပ်တွင် လုံးဝန်းချောမွေ့ပြီး လှပသောကျောက်တုံးလေးတစ်တုံး ကောက်ယူခဲ့သည်။"
      },
      {
        "jp": "外から帰ったら、すぐ石けんで指の間まで丁寧に手を洗います。",
        "furigana": "そと から かえったら、すぐ せっけん で ゆび の あいだ まで ていねい に て を あらいます。",
        "mm": "အပြင်မှပြန်ရောက်သည်နှင့် ဆပ်ပြာဖြင့် လက်ချောင်းကြားများအထိ သေချာစွာလက်ဆေးသည်။"
      }
    ]
  },
  {
    "id": 305,
    "kanji": "岩",
    "strokes": 8,
    "onyomi": "ガン",
    "kunyomi": "いわ",
    "english": "rock, crag, boulder",
    "romaji": "gan iwa ganseki",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "岩",
        "cleanWord": "岩",
        "reading": "いわ",
        "cleanReading": "いわ",
        "romaji": "iwa",
        "meaning": "ကျောက်ဆောင်"
      },
      {
        "word": "岩石",
        "cleanWord": "岩石",
        "reading": "がんせき",
        "cleanReading": "がんせき",
        "romaji": "ganseki",
        "meaning": "ကျောက်ဆောင်၊ ကျောက်တုံး"
      }
    ],
    "sentences": [
      {
        "jp": "海岸の大きな岩の上に座って、水平線に沈む夕日を眺めました。",
        "furigana": "かいがん の おおきな いわ の うえ に すわって、すいへいせん に しずむ ゆうひ を ながめました。",
        "mm": "ပင်လယ်ကမ်းခြေရှိ ကျောက်ဆောင်ကြီးပေါ်တွင်ထိုင်၍ မိုးကုပ်စက်ဝိုင်းသို့ နေဝင်သွားသည်ကို ငေးကြည့်ခဲ့သည်။"
      },
      {
        "jp": "博物館で何百万年も前にできた珍しい岩石の標本を見ました。",
        "furigana": "はくぶつかん で なんびゃくまんねん も まえ に できた めずらしい がんせき の ひょうほん を みました。",
        "mm": "ပြတိုက်တွင် နှစ်သန်းပေါင်းများစွာက ဖြစ်ပေါ်ခဲ့သော ရှားပါးကျောက်သားနမူနာများကို ကြည့်ရှုခဲ့သည်။"
      }
    ]
  },
  {
    "id": 306,
    "kanji": "馬",
    "strokes": 10,
    "onyomi": "バ",
    "kunyomi": "うま",
    "english": "horse, horseback riding",
    "romaji": "ba uma jouba",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "馬",
        "cleanWord": "馬",
        "reading": "うま",
        "cleanReading": "うま",
        "romaji": "uma",
        "meaning": "မြင်း"
      },
      {
        "word": "乗馬(する)",
        "cleanWord": "乗馬",
        "reading": "じょうば(する)",
        "cleanReading": "じょうば",
        "romaji": "jouba",
        "meaning": "မြင်းစီးသည်"
      }
    ],
    "sentences": [
      {
        "jp": "牧場でかわいい馬にニンジンをあげる体験をしました。",
        "furigana": "ぼくじょう で かわいい うま に にんじん を あげる たいけん を しました。",
        "mm": "မွေးမြူရေးခြံတွင် ချစ်စရာမြင်းလေးများကို မုန်လာဥနီကျွေးသည့် အတွေ့အကြုံရခဲ့သည်။"
      },
      {
        "jp": "休みの日に高原のクラブで初めて乗馬にチャレンジしました。",
        "furigana": "やすみ の ひ に こうげん の くらぶ で はじめて じょうば に ちゃれんじ しました。",
        "mm": "ပိတ်ရက်တွင် ကုန်းမြင့်ကလပ်၌ ပထမဆုံးအကြိမ် မြင်းစီးခြင်းကို စမ်းသပ်ကြည့်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 307,
    "kanji": "砂",
    "strokes": 9,
    "onyomi": "サ",
    "kunyomi": "すな",
    "english": "sand, sugar, desert",
    "romaji": "sa suna satou sabaku",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "砂",
        "cleanWord": "砂",
        "reading": "すな",
        "cleanReading": "すな",
        "romaji": "suna",
        "meaning": "သဲ"
      },
      {
        "word": "砂糖",
        "cleanWord": "砂糖",
        "reading": "さとう",
        "cleanReading": "さとう",
        "romaji": "satou",
        "meaning": "သကြား"
      },
      {
        "word": "砂漠",
        "cleanWord": "砂漠",
        "reading": "さばく",
        "cleanReading": "さばく",
        "romaji": "sabaku",
        "meaning": "သဲကန္တာရ"
      }
    ],
    "sentences": [
      {
        "jp": "子どもたちが浜辺の白い砂で大きなお城を作って遊んでいました。",
        "furigana": "こどもたち が はまべ の しろい すな で おおきな おしろ を つくって あそんで いました。",
        "mm": "ကလေးများသည် ကမ်းခြေမှအဖြူရောင်သဲများဖြင့် ရဲတိုက်ကြီးတည်ဆောက်၍ ဆော့ကစားနေကြသည်။"
      },
      {
        "jp": "私はコーヒーに砂糖とミルクを入れず、ブラックで飲みます。",
        "furigana": "わたし は こーひー に さとう と みるく を いれず、ぶらっく で のみます。",
        "mm": "ကျွန်တော်သည် ကော်ဖီထဲသို့ သကြားနှင့်နို့မထည့်ဘဲ ဘလက်ကော်ဖီအတိုင်း သောက်လေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 308,
    "kanji": "島",
    "strokes": 10,
    "onyomi": "—",
    "kunyomi": "しま",
    "english": "island, island country",
    "romaji": "shima shimaguni jawatou",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "島",
        "cleanWord": "島",
        "reading": "しま",
        "cleanReading": "しま",
        "romaji": "shima",
        "meaning": "ကျွန်း"
      },
      {
        "word": "島国",
        "cleanWord": "島国",
        "reading": "しまぐに",
        "cleanReading": "しまぐに",
        "romaji": "shimaguni",
        "meaning": "ကျွန်းနိုင်ငံ"
      },
      {
        "word": "ジャワ島",
        "cleanWord": "ジャワ島",
        "reading": "じゃわとう",
        "cleanReading": "じゃわとう",
        "romaji": "jawatou",
        "meaning": "ဂျာဝါကျွန်း"
      }
    ],
    "sentences": [
      {
        "jp": "夏休みに南の島へ旅行して、美しいサンゴ礁を見てきました。",
        "furigana": "なつやすみ に みなみ の しま へ りょこう して、うつくしい さんごしょう を みて きました。",
        "mm": "နွေရာသီကျောင်းပိတ်ရက်တွင် တောင်ပိုင်းကျွန်းသို့ခရီးသွား၍ လှပသောသန္တာကျောက်တန်းများ ကြည့်ရှုခဲ့သည်။"
      },
      {
        "jp": "日本は周囲を海に囲まれた島国なので、魚料理が豊富です。",
        "furigana": "にほん は しゅうい を うみ に かこまれた しまぐに なので、さかな りょうり が ほうふ です。",
        "mm": "ဂျပန်နိုင်ငံသည် ပတ်လည်ပင်လယ်ဝိုင်းရံထားသော ကျွန်းနိုင်ငံဖြစ်၍ ငါးဟင်းလျာများ ပေါများလှသည်။"
      }
    ]
  },
  {
    "id": 309,
    "kanji": "油",
    "strokes": 8,
    "onyomi": "ユ",
    "kunyomi": "あぶら",
    "english": "oil, soy sauce",
    "romaji": "yu abura shouyu",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "油",
        "cleanWord": "油",
        "reading": "あぶら",
        "cleanReading": "あぶら",
        "romaji": "abura",
        "meaning": "ဆီ"
      },
      {
        "word": "しょう油",
        "cleanWord": "しょう油",
        "reading": "しょうゆ",
        "cleanReading": "しょうゆ",
        "romaji": "shouyu",
        "meaning": "ပဲငံပြာရည်"
      }
    ],
    "sentences": [
      {
        "jp": "フライパンに少量の油を引いて、野菜を強火でサッと炒めます。",
        "furigana": "ふらいぱん に しょうりょう の あぶら を ひいて、やさい を つよび で さっと いためます。",
        "mm": "ဒယ်အိုးထဲတွင် ဆီအနည်းငယ်ထည့်၍ ဟင်းသီးဟင်းရွက်များကို မီးပြင်းပြင်းဖြင့် ခပ်သွက်သွက်ကြော်သည်။"
      },
      {
        "jp": "お刺身を食べるときは、わさびとしょう油を少しつけていただきます。",
        "furigana": "おさしみ を たべる とき は、わさび と しょうゆ を すこし つけて いただきます。",
        "mm": "ဆာရှီမီငါးစိမ်းစားသည့်အခါ ဝါဆာဘီနှင့် ပဲငံပြာရည်အနည်းငယ်တို့၍ စားသုံးကြသည်။"
      }
    ]
  },
  {
    "id": 310,
    "kanji": "守",
    "strokes": 6,
    "onyomi": "—",
    "kunyomi": "まも-る ・ まも-り",
    "english": "protect, obey, charm/amulet, absence",
    "romaji": "mamoru mamori omamori rusu",
    "category": "Nature, Environment & Geography",
    "categoryJp": "自然・環境・地理",
    "categoryMm": "သဘာဝပတ်ဝန်းကျင်နှင့် ပထဝီဝင်",
    "vocab": [
      {
        "word": "守る",
        "cleanWord": "守る",
        "reading": "まもる",
        "cleanReading": "まもる",
        "romaji": "mamoru",
        "meaning": "လိုက်နာသည်၊ ထိန်းသိမ်းသည်"
      },
      {
        "word": "お守り",
        "cleanWord": "お守り",
        "reading": "おまもり",
        "cleanReading": "おまもり",
        "romaji": "omamori",
        "meaning": "အဆောင်"
      },
      {
        "word": "留守",
        "cleanWord": "留守",
        "reading": "るす",
        "cleanReading": "るす",
        "romaji": "rusu",
        "meaning": "အိမ်မှာမရှိခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "社会のルールや交通規則をしっかり守ることがみんなの安全につながります。",
        "furigana": "しゃかい の るーる や こうつう きそく を しっかり まもる こと が みんな の あんぜん に つながります。",
        "mm": "လူမှုစည်းကမ်းနှင့် ယာဉ်စည်းကမ်းများကို တိကျစွာလိုက်နာခြင်းသည် အားလုံး၏ဘေးကင်းရေးအတွက် အရေးပါသည်။"
      },
      {
        "jp": "試験の合格を願って、神社で学業のお守りを買いました。",
        "furigana": "しけん の ごうかく を ねがって、じんじゃ で がくぎょう の おまもり を かいました。",
        "mm": "စာမေးပွဲအောင်မြင်စေရန် ဆုတောင်း၍ နတ်ကွန်းမှ ပညာရေးအဆောင်လက်ဖွဲ့တစ်ခု ဝယ်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 311,
    "kanji": "置",
    "strokes": 13,
    "onyomi": "チ",
    "kunyomi": "お-く",
    "english": "put, place, storage place, position",
    "romaji": "chi oku okiba ichi",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "置く",
        "cleanWord": "置く",
        "reading": "おく",
        "cleanReading": "おく",
        "romaji": "oku",
        "meaning": "ထားသည်၊ တပ်ဆင်သည်၊ နေရာချပေးသည်"
      },
      {
        "word": "置き場",
        "cleanWord": "置き場",
        "reading": "おきば",
        "cleanReading": "おきば",
        "romaji": "okiba",
        "meaning": "ထားတဲ့နေရာ"
      },
      {
        "word": "位置",
        "cleanWord": "位置",
        "reading": "いち",
        "cleanReading": "いち",
        "romaji": "ichi",
        "meaning": "တည်နေရာ"
      }
    ],
    "sentences": [
      {
        "jp": "使ったハサミやペンは、すぐに元の場所へ置くようにしています。",
        "furigana": "つかった はさみ や ぺん は、すぐ に もと の ばしょ へ おく よう に して います。",
        "mm": "အသုံးပြုပြီးသော ကတ်ကြေးနှင့်ဘောပင်များကို မူလနေရာတွင် ချက်ချင်းပြန်ထားလေ့ရှိသည်။"
      },
      {
        "jp": "このマンションの自転車置き場は建物の裏にあります。",
        "furigana": "この まんしょん の じてんしゃ おきば は たてもの の うら に あります。",
        "mm": "ဤတိုက်ခန်း၏ စက်ဘီးထားရာနေရာသည် အဆောက်အအုံနောက်ဘက်တွင် ရှိပါသည်။"
      }
    ]
  },
  {
    "id": 312,
    "kanji": "昔",
    "strokes": 8,
    "onyomi": "—",
    "kunyomi": "むかし",
    "english": "old times, long ago, once upon a time",
    "romaji": "mukashi",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "昔",
        "cleanWord": "昔",
        "reading": "むかし",
        "cleanReading": "むかし",
        "romaji": "mukashi",
        "meaning": "ရှေးရှေးတုန်းက၊ ဟိုတုန်းက"
      }
    ],
    "sentences": [
      {
        "jp": "祖母から昔の町の暮らしについて面白い話をたくさん聞きました。",
        "furigana": "そぼ から むかし の まち の くらし について おもしろい はなし を たくさん ききました。",
        "mm": "အဘွားထံမှ ရှေးယခင်မြို့နေထိုင်မှုဘဝအကြောင်း စိတ်ဝင်စားဖွယ်ပုံပြင်များစွာ နားထောင်ခဲ့သည်။"
      },
      {
        "jp": "昔と比べると、今は海外の友達ともすぐ連絡できて便利です。",
        "furigana": "むかし と くらべる と、いま は かいがい の ともだち と も すぐ れんらく できて べんり です。",
        "mm": "ရှေးယခင်နှင့်နှိုင်းယှဉ်ပါက ယခုအခါ နိုင်ငံခြားမှသူငယ်ချင်းများနှင့်လည်း ချက်ချင်းဆက်သွယ်နိုင်၍ အဆင်ပြေသည်။"
      }
    ]
  },
  {
    "id": 313,
    "kanji": "未",
    "strokes": 5,
    "onyomi": "ミ",
    "kunyomi": "—",
    "english": "future, minor, unused, undecided",
    "romaji": "mi mirai miseinen mishiyou mitei",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "未来",
        "cleanWord": "未来",
        "reading": "みらい",
        "cleanReading": "みらい",
        "romaji": "mirai",
        "meaning": "အနာဂတ်"
      },
      {
        "word": "未成年",
        "cleanWord": "未成年",
        "reading": "みせいねん",
        "cleanReading": "みせいねん",
        "romaji": "miseinen",
        "meaning": "အရွယ်မရောက်သေးသူ"
      },
      {
        "word": "未使用",
        "cleanWord": "未使用",
        "reading": "みしよう",
        "cleanReading": "みしよう",
        "romaji": "mishiyou",
        "meaning": "မသုံးရသေးခြင်း"
      },
      {
        "word": "未定",
        "cleanWord": "未定",
        "reading": "みてい",
        "cleanReading": "みてい",
        "romaji": "mitei",
        "meaning": "မဆုံးဖြတ်ရသေးခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "明るい未来をつくるために、今できる勉強を精一杯頑張ります。",
        "furigana": "あかるい みらい を つくる ため に、いま できる べんきょう を せいいっぱい がんばります。",
        "mm": "တောက်ပသောအနာဂတ်တည်ဆောက်ရန် ယခုလုပ်နိုင်သောပညာသင်ယူမှုကို အစွမ်းကုန်ကြိုးစားမည်။"
      },
      {
        "jp": "日本の法律では、未成年のお酒とたばこは禁止されています。",
        "furigana": "にほん の ほうりつ では、みせいねん の おさけ と たばこ は きんし されて います。",
        "mm": "ဂျပန်ဥပဒေအရ အရွယ်မရောက်သေးသူများ အရက်သောက်ခြင်းနှင့် ဆေးလိပ်သောက်ခြင်းကို တားမြစ်ထားသည်။"
      }
    ]
  },
  {
    "id": 314,
    "kanji": "米",
    "strokes": 6,
    "onyomi": "ベイ",
    "kunyomi": "こめ",
    "english": "rice, USA, America",
    "romaji": "bei kome beikoku nanbei",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "米",
        "cleanWord": "米",
        "reading": "こめ",
        "cleanReading": "こめ",
        "romaji": "kome",
        "meaning": "ဆန်"
      },
      {
        "word": "米国",
        "cleanWord": "米国",
        "reading": "べいこく",
        "cleanReading": "べいこく",
        "romaji": "beikoku",
        "meaning": "အမေရိက"
      },
      {
        "word": "南米",
        "cleanWord": "南米",
        "reading": "なんべい",
        "cleanReading": "なんべい",
        "romaji": "nanbei",
        "meaning": "တောင်အမေရိက"
      }
    ],
    "sentences": [
      {
        "jp": "炊きたての日本のお米は甘くてつやつやしていて本当においしいです。",
        "furigana": "たきたて の にほん の おこめ は あまくて つやつや して いて ほんとう に おいしい です。",
        "mm": "ချက်ပြီးစဂျပန်ဆန်ထမင်းသည် ချိုမွှေးပြီး တောက်ပြောင်နေကာ တကယ်ပင်အရသာရှိလှသည်။"
      },
      {
        "jp": "兄は来年、研究のために米国の大学へ留学する予定です。",
        "furigana": "あに は らいねん、けんきゅう の ため に べいこく の だいがく へ りゅうがく する よてい です。",
        "mm": "အစ်ကိုသည် လာမည့်နှစ်တွင် သုတေသနလုပ်ရန် အမေရိကန်တက္ကသိုလ်သို့ ပညာတော်သင်သွားမည်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 315,
    "kanji": "酒",
    "strokes": 10,
    "onyomi": "シュ",
    "kunyomi": "さけ ・ さか",
    "english": "alcohol, sake, liquor store, drunk driving",
    "romaji": "shu sake saka sakaya nihonshu inshuunten",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "(お)酒",
        "cleanWord": "酒",
        "reading": "(お)さけ",
        "cleanReading": "さけ",
        "romaji": "sake",
        "meaning": "အရက်"
      },
      {
        "word": "酒屋",
        "cleanWord": "酒屋",
        "reading": "さかや",
        "cleanReading": "さかや",
        "romaji": "sakaya",
        "meaning": "အရက်ဆိုင်"
      },
      {
        "word": "日本酒",
        "cleanWord": "日本酒",
        "reading": "にほんしゅ",
        "cleanReading": "にほんしゅ",
        "romaji": "nihonshu",
        "meaning": "ဂျပန်အရက်"
      },
      {
        "word": "飲酒運転",
        "cleanWord": "飲酒運転",
        "reading": "いんしゅうんてん",
        "cleanReading": "いんしゅうんてん",
        "romaji": "inshuunten",
        "meaning": "အရက်သောက်ပြီးကားမောင်းခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "二十歳になって初めて、父と一緒にお酒を飲んで語り合いました。",
        "furigana": "はたち に なって はじめて、ちち と いっしょ に おさけ を のんで かたりあいました。",
        "mm": "အသက် ၂၀ ပြည့်ပြီး ပထမဆုံးအကြိမ် အဖေနှင့်အတူ အရက်သောက်ရင်း စကားလက်ဆုံကျခဲ့သည်။"
      },
      {
        "jp": "駅前の小さな酒屋では、日本各地の珍しい地酒を売っています。",
        "furigana": "えきまえ の ちいさな さかや では、にほん かくち の めずらしい じざけ を うって います。",
        "mm": "ဘူတာရှေ့ရှိ အရက်ဆိုင်ငယ်တွင် ဂျပန်ဒေသအသီးသီးမှ ရှားပါးဒေသထွက်ဆာကေးများ ရောင်းချသည်။"
      }
    ]
  },
  {
    "id": 316,
    "kanji": "乳",
    "strokes": 8,
    "onyomi": "ニュウ",
    "kunyomi": "—",
    "english": "milk, dairy products",
    "romaji": "nyuu gyuunyuu nyuuseihin",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "牛乳",
        "cleanWord": "牛乳",
        "reading": "ぎゅうにゅう",
        "cleanReading": "ぎゅうにゅう",
        "romaji": "gyuunyuu",
        "meaning": "နွားနို့"
      },
      {
        "word": "乳製品",
        "cleanWord": "乳製品",
        "reading": "にゅうせいひん",
        "cleanReading": "にゅうせいひん",
        "romaji": "nyuuseihin",
        "meaning": "နို့ဖြင့်ပြုလုပ်ထားသောကုန်ပစ္စည်း"
      }
    ],
    "sentences": [
      {
        "jp": "毎朝パンと一緒に冷たい牛乳をコップ一杯飲んでいます。",
        "furigana": "まいあさ ぱん と いっしょ に つめたい ぎゅうにゅう を こっぷ いっぱい のんで います。",
        "mm": "မနက်တိုင်း ပေါင်မုန့်နှင့်အတူ အေးမြသောနွားနို့တစ်ခွက် သောက်လေ့ရှိသည်။"
      },
      {
        "jp": "ヨーグルトやチーズなどの乳製品にはカルシウムが豊富に含まれています。",
        "furigana": "よーぐると や ちーず など の にゅうせいひん には かるしうむ が ほうふ に ふくまれて います。",
        "mm": "ဒိန်ချဉ်နှင့် ချိစ်ကဲ့သို့သော နို့ထွက်ပစ္စည်းများတွင် ကယ်လ်စီယမ်ဓာတ် ကြွယ်ဝစွာပါဝင်သည်။"
      }
    ]
  },
  {
    "id": 317,
    "kanji": "末",
    "strokes": 5,
    "onyomi": "マツ",
    "kunyomi": "すえ",
    "english": "end, weekend, end of month/year, youngest child",
    "romaji": "matsu sue shuumatsu getsumatsu ketsumatsu nenmatsu sueko",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "末",
        "cleanWord": "末",
        "reading": "すえ",
        "cleanReading": "すえ",
        "romaji": "sue",
        "meaning": "လနောက်ဆုံး၊ အဆုံး"
      },
      {
        "word": "週末",
        "cleanWord": "週末",
        "reading": "しゅうまつ",
        "cleanReading": "しゅうまつ",
        "romaji": "shuumatsu",
        "meaning": "စနေ၊ တနင်္ဂနွေ"
      },
      {
        "word": "月末",
        "cleanWord": "月末",
        "reading": "げつまつ",
        "cleanReading": "げつまつ",
        "romaji": "getsumatsu",
        "meaning": "လကုန်ရက်"
      },
      {
        "word": "結末",
        "cleanWord": "結末",
        "reading": "けつまつ",
        "cleanReading": "けつまつ",
        "romaji": "ketsumatsu",
        "meaning": "အဆုံးသတ်"
      },
      {
        "word": "年末",
        "cleanWord": "年末",
        "reading": "ねんまつ",
        "cleanReading": "ねんまつ",
        "romaji": "nenmatsu",
        "meaning": "နှစ်ကုန်ရက်"
      },
      {
        "word": "末子",
        "cleanWord": "末子",
        "reading": "すえこ",
        "cleanReading": "すえこ",
        "romaji": "sueko",
        "meaning": "အငယ်ဆုံးကလေး"
      }
    ],
    "sentences": [
      {
        "jp": "今月の末までに借りていた本をすべて図書館へ返さなければなりません。",
        "furigana": "こんげつ の すえ まで に かりて いた ほん を すべて としょかん へ かえさなければ なりません。",
        "mm": "ယခုလကုန်မတိုင်မီ ငှားထားသောစာအုပ်အားလုံးကို စာကြည့်တိုက်သို့ ပြန်အပ်ရမည်ဖြစ်သည်။"
      },
      {
        "jp": "週末はいつもより少し遅く起きて、ゆっくり朝ごはんを食べます。",
        "furigana": "しゅうまつ は いつも より すこし おそく おきて、ゆっくり あさごはん を たべます。",
        "mm": "စနေတနင်္ဂနွေတွင် ပုံမှန်ထက်အနည်းငယ်နောက်ကျထ၍ မနက်စာကို အေးအေးဆေးဆေး စားလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 318,
    "kanji": "列",
    "strokes": 6,
    "onyomi": "レツ",
    "kunyomi": "—",
    "english": "row, line, queue",
    "romaji": "retsu gyouretsu 2retsume",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "列",
        "cleanWord": "列",
        "reading": "れつ",
        "cleanReading": "れつ",
        "romaji": "retsu",
        "meaning": "အတန်း၊ စီတန်းနေသည့်အတန်း"
      },
      {
        "word": "行列",
        "cleanWord": "行列",
        "reading": "ぎょうれつ",
        "cleanReading": "ぎょうれつ",
        "romaji": "gyouretsu",
        "meaning": "လူတန်း"
      },
      {
        "word": "2列目",
        "cleanWord": "2列目",
        "reading": "2れつめ",
        "cleanReading": "2れつめ",
        "romaji": "2retsume",
        "meaning": "၂တန်းစီ"
      }
    ],
    "sentences": [
      {
        "jp": "電車に乗るときは、ホームの線に沿ってきれいな列を作って待ちます。",
        "furigana": "でんしゃ に のる とき は、ほーむ の せん に そって きれい な れつ を つくって まちます。",
        "mm": "ရထားစီးသည့်အခါ စင်္ကြံပေါ်မှမျဉ်းအတိုင်း သပ်ရပ်စွာတန်းစီ၍ စောင့်ဆိုင်းကြသည်။"
      },
      {
        "jp": "新しくオープンしたパン屋さんの前に三十人くらいの行列ができていました。",
        "furigana": "あたらしく おーぷん した ぱんやさん の まえ に さんじゅうにん くらい の ぎょうれつ が できて いました。",
        "mm": "အသစ်ဖွင့်လှစ်သော ပေါင်မုန့်ဆိုင်ရှေ့တွင် လူ ၃၀ ခန့် ရှည်လျားစွာတန်းစီနေကြသည်။"
      }
    ]
  },
  {
    "id": 319,
    "kanji": "例",
    "strokes": 8,
    "onyomi": "レイ",
    "kunyomi": "たと-えば",
    "english": "example, for instance",
    "romaji": "rei tatoeba",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "例えば",
        "cleanWord": "例えば",
        "reading": "たとえば",
        "cleanReading": "たとえば",
        "romaji": "tatoeba",
        "meaning": "ဥပမာအားဖြင့်"
      },
      {
        "word": "例",
        "cleanWord": "例",
        "reading": "れい",
        "cleanReading": "れい",
        "romaji": "rei",
        "meaning": "ဥပမာ"
      }
    ],
    "sentences": [
      {
        "jp": "日本の伝統的な文化には、例えば茶道や華道などがあります。",
        "furigana": "にほん の でんとうてき な ぶんか には、たとえば さどう や かどう など が あります。",
        "mm": "ဂျပန်ရိုးရာယဉ်ကျေးမှုများတွင် ဥပမာအားဖြင့် လက်ဖက်ရည်ဖျော်နည်းအနုပညာနှင့် ပန်းအလှထိုးပညာတို့ ပါဝင်သည်။"
      },
      {
        "jp": "先生は分かりやすい例を挙げて、新しい文法を説明してくれました。",
        "furigana": "せんせい は わかりやすい れい を あげて、あたらしい ぶんぽう を せつめい して くれました。",
        "mm": "ဆရာသည် နားလည်လွယ်သောဥပမာများပေး၍ သဒ္ဒါအသစ်ကို ရှင်းပြပေးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 320,
    "kanji": "生",
    "strokes": 5,
    "onyomi": "ショウ ・ ジョウ ・ セイ",
    "kunyomi": "い-きる ・ い-かす ・ は-える ・ なま ・ う-まれる",
    "english": "live, grow, raw vegetables, lifetime, birthday",
    "romaji": "shou jou sei ikiru ikasu haeru nama umareru namayasai isshou tanjoubi seinengappi",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "(~が)生きる",
        "cleanWord": "生きる",
        "reading": "(~が)いきる",
        "cleanReading": "いきる",
        "romaji": "ikiru",
        "meaning": "အသက်ရှင်သည်"
      },
      {
        "word": "(~を)生かす",
        "cleanWord": "生かす",
        "reading": "(~を)いかす",
        "cleanReading": "いかす",
        "romaji": "ikasu",
        "meaning": "အသက်ရှင်စေသည်၊ လက်တွေ့အသုံးချသည်"
      },
      {
        "word": "(~が)生える",
        "cleanWord": "生える",
        "reading": "(~が)はえる",
        "cleanReading": "はえる",
        "romaji": "haeru",
        "meaning": "ပေါက်သည် (မြက်၊ သွား)"
      },
      {
        "word": "生野菜",
        "cleanWord": "生野菜",
        "reading": "なまやさい",
        "cleanReading": "なまやさい",
        "romaji": "namayasai",
        "meaning": "ဟင်းသီးဟင်းရွက်အစိမ်း"
      },
      {
        "word": "一生",
        "cleanWord": "一生",
        "reading": "いっしょう",
        "cleanReading": "いっしょう",
        "romaji": "isshou",
        "meaning": "ရာသက်ပန်၊ တစ်ဘဝလုံး၊ တသက်လုံး"
      },
      {
        "word": "誕生日",
        "cleanWord": "誕生日",
        "reading": "たんじょうび",
        "cleanReading": "たんじょうび",
        "romaji": "tanjoubi",
        "meaning": "မွေးနေ့"
      },
      {
        "word": "生年月日",
        "cleanWord": "生年月日",
        "reading": "せいねんがっぴ",
        "cleanReading": "せいねんがっぴ",
        "romaji": "seinengappi",
        "meaning": "မွေးသက္ကရာဇ်"
      }
    ],
    "sentences": [
      {
        "jp": "自分の好きなことを大切にしながら、毎日楽しく生きるのが目標です。",
        "furigana": "じぶん の すき な こと を たいせつ に しながら、まいにち たのしく いきる の が もくひょう です。",
        "mm": "မိမိနှစ်သက်သောအရာများကို တန်ဖိုးထားရင်း နေ့စဉ်ပျော်ရွှင်စွာနေထိုင်ရှင်သန်ရန် ရည်မှန်းထားသည်။"
      },
      {
        "jp": "大学で学んだ専門知識をこれからの仕事に生かすつもりです。",
        "furigana": "だいがく で まなんだ せんもん ちしき を これから の しごと に いかす つもり です。",
        "mm": "တက္ကသိုလ်တွင် သင်ယူခဲ့သော အထူးပြုဗဟုသုတများကို နောင်အလုပ်တွင် အသုံးချသွားမည်။"
      }
    ]
  },
  {
    "id": 321,
    "kanji": "熱",
    "strokes": 15,
    "onyomi": "ネツ ・ ネッ",
    "kunyomi": "あつ-い",
    "english": "hot, fever, heat, enthusiastic",
    "romaji": "netsu ne atsui nesshin",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "熱い",
        "cleanWord": "熱い",
        "reading": "あつい",
        "cleanReading": "あつい",
        "romaji": "atsui",
        "meaning": "ပူသော (အရာဝတ္ထု)"
      },
      {
        "word": "熱",
        "cleanWord": "熱",
        "reading": "ねつ",
        "cleanReading": "ねつ",
        "romaji": "netsu",
        "meaning": "အပူ၊ အဖျား"
      },
      {
        "word": "熱心(な)",
        "cleanWord": "熱心",
        "reading": "ねっしん(な)",
        "cleanReading": "ねっしん",
        "romaji": "nesshin",
        "meaning": "ဝီရိယရှိသော၊ စိတ်အားထက်သန်သော"
      }
    ],
    "sentences": [
      {
        "jp": "淹れたての熱いお茶を飲むときは、やけどしないよう気をつけてください。",
        "furigana": "いれたて の あつい おちゃ を のむ とき は、やけど しない よう き を つけて ください。",
        "mm": "ဖျော်ပြီးစ ပူပြင်းသောလက်ဖက်ရည်သောက်သည့်အခါ အပူမလောင်စေရန် သတိထားပါ။"
      },
      {
        "jp": "朝から少し体がだるくて熱を測ったら、三十八度もありました。",
        "furigana": "あさ から すこし からだ が だるくて ねつ を はかったら、さんじゅうはちど も ありました。",
        "mm": "မနက်ကတည်းက ကိုယ်လက်မအီမသာဖြစ်၍ အဖျားတိုင်းကြည့်ရာ ၃၈ ဒီဂရီအထိ တက်နေခဲ့သည်။"
      }
    ]
  },
  {
    "id": 322,
    "kanji": "昨",
    "strokes": 9,
    "onyomi": "サク",
    "kunyomi": "—",
    "english": "yesterday, last year, last night",
    "romaji": "saku sakujitsu sakunen sakuya",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "昨日",
        "cleanWord": "昨日",
        "reading": "さくじつ / きのう",
        "cleanReading": "さくじつ",
        "romaji": "sakujitsu",
        "meaning": "မနေ့က"
      },
      {
        "word": "昨年",
        "cleanWord": "昨年",
        "reading": "さくねん",
        "cleanReading": "さくねん",
        "romaji": "sakunen",
        "meaning": "မနှစ်က"
      },
      {
        "word": "昨夜",
        "cleanWord": "昨夜",
        "reading": "さくや",
        "cleanReading": "さくや",
        "romaji": "sakuya",
        "meaning": "မနေ့ည"
      }
    ],
    "sentences": [
      {
        "jp": "昨日送っていただいた資料を拝見し、さっそく返事を書きました。",
        "furigana": "さくじつ おくって いただいた しりょう を はいけん し、さっそく へんじ を かきました。",
        "mm": "မနေ့ကပေးပို့လိုက်သော စာရွက်စာတမ်းကို ဖတ်ရှုပြီး ချက်ချင်းအကြောင်းပြန်စာရေးလိုက်ပါသည်။"
      },
      {
        "jp": "昨年の秋に初めて京都を訪れ、紅葉の美しさに感動しました。",
        "furigana": "さくねん の あき に はじめて きょうと を おとずれ、こうよう の うつくしさ に かんどう しました。",
        "mm": "မနှစ်က ဆောင်းဦးရာသီတွင် ကျိုတိုမြို့သို့ ပထမဆုံးအကြိမ်ရောက်ရှိပြီး ဆောင်းဦးရွက်အလှကို နှစ်သက်ကြည်နူးခဲ့သည်။"
      }
    ]
  },
  {
    "id": 323,
    "kanji": "痛",
    "strokes": 12,
    "onyomi": "ソウ",
    "kunyomi": "いた-む ・ いた-い",
    "english": "painful, hurt, headache",
    "romaji": "sou itamu itai zutsuu",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "痛い",
        "cleanWord": "痛い",
        "reading": "いたい",
        "cleanReading": "いたい",
        "romaji": "itai",
        "meaning": "နာကျင်သော"
      },
      {
        "word": "痛む",
        "cleanWord": "痛む",
        "reading": "いたむ",
        "cleanReading": "いたむ",
        "romaji": "itamu",
        "meaning": "နာကျင်သည်၊ ဒုက္ခခံရသည်"
      },
      {
        "word": "頭痛",
        "cleanWord": "頭痛",
        "reading": "ずつう",
        "cleanReading": "ずつう",
        "romaji": "zutsuu",
        "meaning": "ခေါင်းကိုက်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "新しい革靴を一日中履いて歩いたら、かかとが少し痛いです。",
        "furigana": "あたらしい かわぐつ を いちにちじゅう はいて あるいたら、かかと が すこし いたい です。",
        "mm": "သားရေဖိနပ်အသစ်ကို တစ်နေကုန်စီး၍ လမ်းလျှောက်ခဲ့ရာ ဖနောင့်အနည်းငယ်နာနေသည်။"
      },
      {
        "jp": "冷たいものを食べると右の奥歯が痛むので、歯医者を予約しました。",
        "furigana": "つめたい もの を たべる と みぎ の おくば が いたむ ので、はいしゃ を よやく しました。",
        "mm": "အအေးစာစားပါက ညာဘက်အံသွားကိုက်လာသဖြင့် သွားဆရာဝန်ထံ ရက်ချိန်းယူထားသည်။"
      }
    ]
  },
  {
    "id": 324,
    "kanji": "欲",
    "strokes": 11,
    "onyomi": "ヨク",
    "kunyomi": "ほ-しい",
    "english": "want, desire, appetite",
    "romaji": "yoku hoshii shokuyoku",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "欲しい",
        "cleanWord": "欲しい",
        "reading": "ほしい",
        "cleanReading": "ほしい",
        "romaji": "hoshii",
        "meaning": "လိုချင်သော"
      },
      {
        "word": "食欲",
        "cleanWord": "食欲",
        "reading": "しょくよく",
        "cleanReading": "しょくよく",
        "romaji": "shokuyoku",
        "meaning": "စားချင်သောက်ချင်စိတ်"
      }
    ],
    "sentences": [
      {
        "jp": "今年中に自分専用の使いやすいノートパソコンが欲しいです。",
        "furigana": "ことしじゅう に じぶん せんよう の つかいやすい のーと ぱそこん が ほしい です。",
        "mm": "ယခုနှစ်အတွင်း ကိုယ်ပိုင်အသုံးပြုရလွယ်ကူသော လက်ပ်တော့ကွန်ပျူတာတစ်လုံး လိုချင်ပါသည်။"
      },
      {
        "jp": "暑い夏でも、冷たいそうめんなら食欲が出ておいしく食べられます。",
        "furigana": "あつい なつ でも、つめたい そうめん なら しょくよく が でて おいしく たべられます。",
        "mm": "ပူပြင်းသောနွေရာသီတွင်ပင် အေးမြသောဆိုမန်ခေါက်ဆွဲဖြစ်ပါက စားချင်စိတ်ပေါ်ပြီး အရသာရှိစွာစားနိုင်သည်။"
      }
    ]
  },
  {
    "id": 325,
    "kanji": "早",
    "strokes": 6,
    "onyomi": "ソウ",
    "kunyomi": "はや-い",
    "english": "early, leave early",
    "romaji": "sou hayai soutai",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "早退(する)",
        "cleanWord": "早退",
        "reading": "そうたい(する)",
        "cleanReading": "そうたい",
        "romaji": "soutai",
        "meaning": "စောစောပြန်အနားယူသည်"
      },
      {
        "word": "早い",
        "cleanWord": "早い",
        "reading": "はやい",
        "cleanReading": "はやい",
        "romaji": "hayai",
        "meaning": "စောသော"
      }
    ],
    "sentences": [
      {
        "jp": "急にめまいがしてきたので、上司に許可をもらって早退しました。",
        "furigana": "きゅう に めまい が して きた ので、じょうし に きょか を もらって そうたい しました。",
        "mm": "ရုတ်တရက်ခေါင်းမူးလာသဖြင့် အထက်အရာရှိထံ ခွင့်ပြုချက်တောင်းပြီး စောပြန်ခဲ့သည်။"
      },
      {
        "jp": "月日の経つのは本当に早いもので、今年ももう十二月になりました。",
        "furigana": "つきひ の たつ の は ほんとう に はやい もの で、ことし も もう じゅうにがつ に なりました。",
        "mm": "အချိန်ကုန်လွန်မြန်ဆန်လိုက်သည်မှာ ယခုနှစ်လည်း ဒီဇင်ဘာလပင် ရောက်ရှိလာပြီ။"
      }
    ]
  },
  {
    "id": 326,
    "kanji": "薬",
    "strokes": 16,
    "onyomi": "ヤク ・ ヤッ",
    "kunyomi": "くすり",
    "english": "medicine, drug, headache pill, pharmacy",
    "romaji": "yaku ya kusuri zutsuuyaku yakuhin yakkyoku",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "薬",
        "cleanWord": "薬",
        "reading": "くすり",
        "cleanReading": "くすり",
        "romaji": "kusuri",
        "meaning": "ဆေး"
      },
      {
        "word": "頭痛薬",
        "cleanWord": "頭痛薬",
        "reading": "ずつうやく",
        "cleanReading": "ずつうやく",
        "romaji": "zutsuuyaku",
        "meaning": "ခေါင်းကိုက်ပျောက်ဆေး"
      },
      {
        "word": "薬品",
        "cleanWord": "薬品",
        "reading": "やくひん",
        "cleanReading": "やくひん",
        "romaji": "yakuhin",
        "meaning": "ဆေး၊ ဆေးဝါး"
      },
      {
        "word": "薬局",
        "cleanWord": "薬局",
        "reading": "やっきょく",
        "cleanReading": "やっきょく",
        "romaji": "yakkyoku",
        "meaning": "ဆေးဆိုင်"
      }
    ],
    "sentences": [
      {
        "jp": "病院でもらった薬は毎食後三十分以内に水で飲んでください。",
        "furigana": "びょういん で もらった くすり は まいしょくご さんじゅっぷん いない に みず で のんで ください。",
        "mm": "ဆေးရုံမှပေးလိုက်သောဆေးကို အစာစားပြီးတိုင်း မိနစ် ၃၀ အတွင်း ရေဖြင့်သောက်ပေးပါ။"
      },
      {
        "jp": "頭がズキズキするので、常備している頭痛薬を一回分飲みました。",
        "furigana": "あたま が ずきずき する ので、じょうび して いる ずつうやく を いっかいぶん のみました。",
        "mm": "ခေါင်းတဆစ်ဆစ်ကိုက်နေသဖြင့် အိမ်တွင်ဆောင်ထားသော ခေါင်းကိုက်ပျောက်ဆေး တစ်ကြိမ်စာ သောက်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 327,
    "kanji": "湯",
    "strokes": 12,
    "onyomi": "トウ",
    "kunyomi": "ゆ",
    "english": "hot water, boiling water",
    "romaji": "tou yu nettou",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "(お)湯",
        "cleanWord": "湯",
        "reading": "(お)ゆ",
        "cleanReading": "ゆ",
        "romaji": "yu",
        "meaning": "ရေနွေး"
      },
      {
        "word": "熱湯",
        "cleanWord": "熱湯",
        "reading": "ねっとう",
        "cleanReading": "ねっとう",
        "romaji": "nettou",
        "meaning": "ရေနွေးပူပူ"
      }
    ],
    "sentences": [
      {
        "jp": "朝起きたら、まず電気ケトルでお湯を沸かしてコーヒーを淹れます。",
        "furigana": "あさ おきたら、まず でんき けとる で おゆ を わして こーひー を いれます。",
        "mm": "မနက်အိပ်ရာနိုးသည်နှင့် လျှပ်စစ်ရေနွေးအိုးဖြင့် ရေနွေးတည်၍ ကော်ဖီဖျော်သည်။"
      },
      {
        "jp": "カップ麺に熱湯を注いでから三分待てば出来上がりです。",
        "furigana": "かっぷめん に ねっとう を そそいで から さんぷん まてば できあがり です。",
        "mm": "ခွက်ခေါက်ဆွဲထဲသို့ ရေနွေးပွက်ပွက်ဆူလောင်းထည့်ပြီး ၃ မိနစ်စောင့်ပါက စားသုံးနိုင်ပြီဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 328,
    "kanji": "師",
    "strokes": 10,
    "onyomi": "シ",
    "kunyomi": "—",
    "english": "doctor, physician, teacher",
    "romaji": "shi ishi kyoushi",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "医師",
        "cleanWord": "医師",
        "reading": "いし",
        "cleanReading": "いし",
        "romaji": "ishi",
        "meaning": "ဆရာဝန်"
      },
      {
        "word": "教師",
        "cleanWord": "教師",
        "reading": "きょうし",
        "cleanReading": "きょうし",
        "romaji": "kyoushi",
        "meaning": "ကျောင်းဆရာ"
      }
    ],
    "sentences": [
      {
        "jp": "診察室で医師から検査結果について丁寧な説明を受けました。",
        "furigana": "しんさつしつ で いし から けんさ けっか について ていねい な せつめい を うけました。",
        "mm": "စမ်းသပ်ခန်းထဲတွင် ဆရာဝန်ထံမှ ဆေးစစ်ချက်ရလဒ်အကြောင်း သေချာရှင်းပြမှု ခံယူခဲ့သည်။"
      },
      {
        "jp": "将来は母国で日本語を教える教師になるのが私の夢です。",
        "furigana": "しょうらい は ぼこく で にほんご を おしえる きょうし に なる の が わたし の ゆめ です。",
        "mm": "အနာဂတ်တွင် မွေးရပ်မြေ၌ ဂျပန်ဘာသာသင်ကြားပေးသော ဆရာတစ်ဦးဖြစ်လာရန် ကျွန်တော့်အိပ်မက်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 329,
    "kanji": "表",
    "strokes": 8,
    "onyomi": "ヒョウ ・ ピョウ",
    "kunyomi": "あらわ-れる ・ あらわ-す ・ おもて",
    "english": "express, appear, surface, table, facial expression",
    "romaji": "hyou pyou arawareru arawasu omote hyougen hyoujou jikokuhyou happyou daihyou",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "(~が)表れる",
        "cleanWord": "表れる",
        "reading": "(~が)あらわれる",
        "cleanReading": "あらわれる",
        "romaji": "arawareru",
        "meaning": "ဖြစ်ပေါ်လာသည်"
      },
      {
        "word": "(~を)表す",
        "cleanWord": "表す",
        "reading": "(~を)あらわす",
        "cleanReading": "あらわす",
        "romaji": "arawasu",
        "meaning": "ဖော်ပြသည်၊ ဖြစ်ပေါ်စေသည်"
      },
      {
        "word": "表",
        "cleanWord": "表",
        "reading": "おもて / ひょう",
        "cleanReading": "おもて",
        "romaji": "omote",
        "meaning": "မျက်နှာပြင်ဘက်၊ ဇယား"
      },
      {
        "word": "表現(する)",
        "cleanWord": "表現",
        "reading": "ひょうげん(する)",
        "cleanReading": "ひょうげん",
        "romaji": "hyougen",
        "meaning": "သရုပ်ဖော်ပြခြင်း"
      },
      {
        "word": "表情",
        "cleanWord": "表情",
        "reading": "ひょうじょう",
        "cleanReading": "ひょうじょう",
        "romaji": "hyoujou",
        "meaning": "မျက်နှာထား၊ မျက်နှာအမူအရာ"
      },
      {
        "word": "時刻表",
        "cleanWord": "時刻表",
        "reading": "じこくひょう",
        "cleanReading": "じこくひょう",
        "romaji": "jikokuhyou",
        "meaning": "အချိန်ဇယား"
      },
      {
        "word": "発表(する)",
        "cleanWord": "発表",
        "reading": "はっぴょう(する)",
        "cleanReading": "はっぴょう",
        "romaji": "happyou",
        "meaning": "ထုတ်ပြန်ကြေငြာခြင်း၊ စာတမ်းဖတ်ကြားခြင်း"
      },
      {
        "word": "代表(する)",
        "cleanWord": "代表",
        "reading": "だいひょう(する)",
        "cleanReading": "だいひょう",
        "romaji": "daihyou",
        "meaning": "ကိုယ်စားလှယ်၊ ကိုယ်စားပြုသူ"
      }
    ],
    "sentences": [
      {
        "jp": "毎日の練習を続ければ、きっと三か月後に良い成果が表れるはずです。",
        "furigana": "まいにち の れんしゅう を つづければ、きっと さんかげつご に よい せいか が あらわれる はず です。",
        "mm": "နေ့စဉ်လေ့ကျင့်မှု ဆက်တိုက်လုပ်ပါက သုံးလအကြာတွင် ကောင်းမွန်သောရလဒ်များ သေချာပေါက်ပေါ်လာမည်ဖြစ်သည်။"
      },
      {
        "jp": "心からの感謝の気持ちを言葉で表すのは意外と難しいですね。",
        "furigana": "こころ から の かんしゃ の きもち を ことば で あらわす の は いがい と むずかしい です ね。",
        "mm": "စိတ်ရင်းအမှန်ဖြင့် ကျေးဇူးတင်ကြောင်းကို စကားလုံးဖြင့်ဖော်ပြရန်မှာ ထင်ထားသည်ထက် ခက်ခဲသည်နော်။"
      }
    ]
  },
  {
    "id": 330,
    "kanji": "息",
    "strokes": 10,
    "onyomi": "—",
    "kunyomi": "いき",
    "english": "breath, breathing, son",
    "romaji": "iki musuko",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "息",
        "cleanWord": "息",
        "reading": "いき",
        "cleanReading": "いき",
        "romaji": "iki",
        "meaning": "အသက်ရှူခြင်း"
      },
      {
        "word": "★息子",
        "cleanWord": "息子",
        "reading": "むすこ",
        "cleanReading": "むすこ",
        "romaji": "musuko",
        "meaning": "သား"
      }
    ],
    "sentences": [
      {
        "jp": "長い階段を一気に駆け上がったら、肩で息をするほど疲れました。",
        "furigana": "ながい かいだん を いっき に かけあがったら、かた で いき を する ほど つかれました。",
        "mm": "ရှည်လျားသောလှေကားကို တစ်ရှိန်ထိုးပြေးတက်လိုက်ရာ အသက်မောဟိုက်သည်အထိ ပင်ပန်းသွားသည်။"
      },
      {
        "jp": "田中さんの息子さんは今年から東京の大学に通っているそうです。",
        "furigana": "たなかさん の むすこさん は ことし から とうきょう の だいがく に かよって いる そう です。",
        "mm": "တနကစံ၏သားသည် ယခုနှစ်မှစ၍ တိုကျိုရှိတက္ကသိုလ်တွင် တက်ရောက်နေသည်ဟု သိရသည်။"
      }
    ]
  },
  {
    "id": 331,
    "kanji": "祭",
    "strokes": 11,
    "onyomi": "サイ",
    "kunyomi": "まつ-り",
    "english": "festival, cultural festival, school festival",
    "romaji": "sai matsuri bunkasai gakuensai",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "(お)祭り",
        "cleanWord": "祭り",
        "reading": "(お)まつり",
        "cleanReading": "まつり",
        "romaji": "matsuri",
        "meaning": "ပွဲတော်"
      },
      {
        "word": "文化祭",
        "cleanWord": "文化祭",
        "reading": "ぶんかさい",
        "cleanReading": "ぶんかさい",
        "romaji": "bunkasai",
        "meaning": "ယဉ်ကျေးမှုဆိုင်ရာပွဲတော်"
      },
      {
        "word": "学園祭",
        "cleanWord": "学園祭",
        "reading": "がくえんさい",
        "cleanReading": "がくえんさい",
        "romaji": "gakuensai",
        "meaning": "ကျောင်းပွဲတော်"
      }
    ],
    "sentences": [
      {
        "jp": "夏になると浴衣を着て、近所の神社のお祭りへ遊びに行きます。",
        "furigana": "なつ に なる と ゆかた を きて、きんじょ の じんじゃ の おまつり へ あそび に いきます。",
        "mm": "နွေရာသီရောက်လျှင် ယူကာတာဝတ်ဆင်၍ အိမ်နီးနားရှိ နတ်ကွန်းပွဲတော်သို့ သွားရောက်လည်ပတ်ကြသည်။"
      },
      {
        "jp": "高校の文化祭で、私たちのクラスは手作りのクレープを売りました。",
        "furigana": "こうこう の ぶんかさい で、わたしたち の くらす は てづくり の くれーぷ を うりました。",
        "mm": "အထက်တန်းကျောင်း ယဉ်ကျေးမှုပွဲတော်တွင် ကျွန်ုပ်တို့အတန်းက လက်လုပ်ခရိပ်မုန့်များ ရောင်းချခဲ့သည်။"
      }
    ]
  },
  {
    "id": 332,
    "kanji": "神",
    "strokes": 9,
    "onyomi": "シン ・ ジン",
    "kunyomi": "かみ",
    "english": "god, Shinto shrine, myth",
    "romaji": "shin jin kami kamisama jinja shinwa",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "神様",
        "cleanWord": "神様",
        "reading": "かみさま",
        "cleanReading": "かみさま",
        "romaji": "kamisama",
        "meaning": "နတ်ဘုရား"
      },
      {
        "word": "神社",
        "cleanWord": "神社",
        "reading": "じんじゃ",
        "cleanReading": "じんじゃ",
        "romaji": "jinja",
        "meaning": "ရှင်တိုဘာသာဘုရားကျောင်း (shrine)"
      },
      {
        "word": "神話",
        "cleanWord": "神話",
        "reading": "しんわ",
        "cleanReading": "しんわ",
        "romaji": "shinwa",
        "meaning": "ဒဏ္ဍာရီပုံပြင်"
      }
    ],
    "sentences": [
      {
        "jp": "お正月には家族全員の健康と幸せを神様にお祈りします。",
        "furigana": "おしょうがつ には かぞく ぜんいん の けんこう と しあわせ を かみさま に おいのり します。",
        "mm": "နှစ်သစ်ကူးတွင် မိသားစုအားလုံး ကျန်းမာပျော်ရွှင်စေရန် ဘုရားသခင်ထံ ဆုတောင်းကြသည်။"
      },
      {
        "jp": "散歩の途中で大きな赤い鳥居のある古い神社を見つけました。",
        "furigana": "さんぽ の とちゅう で おおきな あかい とりい の ある ふるい じんじゃ を みつけました。",
        "mm": "လမ်းလျှောက်ထွက်နေစဉ် အနီရောင်တိုရီမုခ်ဦးကြီးရှိသော ရှေးဟောင်းနတ်ကွန်းတစ်ခုကို တွေ့ရှိခဲ့သည်။"
      }
    ]
  },
  {
    "id": 333,
    "kanji": "参",
    "strokes": 8,
    "onyomi": "サン",
    "kunyomi": "まい-る",
    "english": "visit a shrine, participate, reference book",
    "romaji": "san mairu omairisuru sanka sankasha sankousho",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "(~に)参る",
        "cleanWord": "参る",
        "reading": "(~に)まいる",
        "cleanReading": "まいる",
        "romaji": "mairu",
        "meaning": "ဖူးမြှော်သည်၊ လာသည်"
      },
      {
        "word": "(~に)お参りする",
        "cleanWord": "お参りする",
        "reading": "(~に)おまいりする",
        "cleanReading": "おまいりする",
        "romaji": "omairisuru",
        "meaning": "ဘုရားဖူးမြှော်သည်"
      },
      {
        "word": "(~に)参加する",
        "cleanWord": "参加する",
        "reading": "(~に)さんか(する)",
        "cleanReading": "さんか",
        "romaji": "sanka",
        "meaning": "ပါဝင်ဆင်နွှဲသည်"
      },
      {
        "word": "参加者",
        "cleanWord": "参加者",
        "reading": "さんかしゃ",
        "cleanReading": "さんかしゃ",
        "romaji": "sankasha",
        "meaning": "ပါဝင်သူ"
      },
      {
        "word": "参考書",
        "cleanWord": "参考書",
        "reading": "さんこうしょ",
        "cleanReading": "さんこうしょ",
        "romaji": "sankousho",
        "meaning": "မှီငြမ်းကိုးကားရန်စာအုပ်"
      }
    ],
    "sentences": [
      {
        "jp": "明日の午後二時に、ご挨拶のためそちらへ参る予定です。",
        "furigana": "あした の ごご にじ に、ごあいさつ の ため そちら へ まいる よてい です。",
        "mm": "မနက်ဖြန် မွန်းလွဲ ၂ နာရီတွင် နှုတ်ဆက်ရန်အတွက် ထိုနေရာသို့ လာရောက်ရန် စီစဉ်ထားပါသည်။"
      },
      {
        "jp": "元日の朝は少し早起きして、近所の神社へお参りすることにしています。",
        "furigana": "がんじつ の あさ は すこし はやおき して、きんじょ の じんじゃ へ おまいり する こと に して います。",
        "mm": "နှစ်ဆန်းတစ်ရက်နေ့မနက်တွင် အနည်းငယ်စောထ၍ အနီးရှိနတ်ကွန်းသို့ သွားရောက်ဂါရဝပြုဆုတောင်းလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 334,
    "kanji": "願",
    "strokes": 19,
    "onyomi": "—",
    "kunyomi": "ねが-う ・ ねが-い",
    "english": "wish, pray, request, please",
    "romaji": "negau negai onegai",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "願う",
        "cleanWord": "願う",
        "reading": "ねがう",
        "cleanReading": "ねがう",
        "romaji": "negau",
        "meaning": "မျှော်လင့်သည်၊ ဆုတောင်းသည်"
      },
      {
        "word": "お願い(する)",
        "cleanWord": "お願い",
        "reading": "おねがい(する)",
        "cleanReading": "おねがい",
        "romaji": "onegai",
        "meaning": "မေတ္တာရပ်ခံသည်"
      }
    ],
    "sentences": [
      {
        "jp": "世界中の人々が平和に暮らせる日が来ることを心から願うばかりです。",
        "furigana": "せかいじゅう の ひとびと が へいわ に くらせる ひ が くる こと を こころ から ねがう ばかり です。",
        "mm": "ကမ္ဘာတစ်ဝန်းရှိ ပြည်သူအားလုံး ငြိမ်းချမ်းစွာနေထိုင်နိုင်မည့်နေ့ ရောက်ရှိလာရန် စိတ်ရင်းမှဆုတောင်းမိသည်။"
      },
      {
        "jp": "先生に推薦状を書いていただけないか、丁寧にお願いしました。",
        "furigana": "せんせい に すいせんじょう を かいて いただけない か、ていねい に おねがい しました。",
        "mm": "ဆရာ့ထံ ထောက်ခံစာရေးပေးနိုင်မလားဟု ယဉ်ကျေးစွာ မေတ္တာရပ်ခံတောင်းဆိုခဲ့သည်။"
      }
    ]
  },
  {
    "id": 335,
    "kanji": "加",
    "strokes": 5,
    "onyomi": "カ",
    "kunyomi": "くわ-える",
    "english": "add, append, increase",
    "romaji": "ka kuwaeru tsuika zouka",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "加える",
        "cleanWord": "加える",
        "reading": "くわえる",
        "cleanReading": "くわえる",
        "romaji": "kuwaeru",
        "meaning": "ပေါင်းထည့်သည်၊ ထပ်ပေါင်းထည့်သည်"
      },
      {
        "word": "追加(する)",
        "cleanWord": "追加",
        "reading": "ついか(する)",
        "cleanReading": "ついか",
        "romaji": "tsuika",
        "meaning": "ထပ်ဖြည့်ခြင်း၊ ထပ်ပေါင်းခြင်း"
      },
      {
        "word": "(~が)増加(する)",
        "cleanWord": "増加",
        "reading": "(~が)ぞうか(する)",
        "cleanReading": "ぞうか",
        "romaji": "zouka",
        "meaning": "တိုးပွားလာသည်"
      }
    ],
    "sentences": [
      {
        "jp": "スープの味が少し薄かったので、塩とこしょうを少々加えることにしました。",
        "furigana": "すーぷ の あじ が すこし うすかった ので、しお と こしょう を しょうしょう くわえる こと に しました。",
        "mm": "ဟင်းချိုအရသာ အနည်းငယ်ပေါ့နေသဖြင့် ဆားနှင့်ငရုတ်ကောင်း အနည်းငယ်ထပ်ထည့်ရန် ဆုံးဖြတ်လိုက်သည်။"
      },
      {
        "jp": "料理がとてもおいしかったので、デザートも追加で注文しました。",
        "furigana": "りょうり が とても おいしかった ので、でざーと も ついか で ちゅうもん しました。",
        "mm": "ဟင်းလျာများ အလွန်အရသာရှိသောကြောင့် အချိုပွဲကိုပါ ထပ်မံမှာယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 336,
    "kanji": "性",
    "strokes": 8,
    "onyomi": "セイ",
    "kunyomi": "—",
    "english": "gender, male, female, personality, possibility",
    "romaji": "sei seibetsu dansei josei seikaku kanousei kikensei",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "性別",
        "cleanWord": "性別",
        "reading": "せいべつ",
        "cleanReading": "せいべつ",
        "romaji": "seibetsu",
        "meaning": "ကျား၊ မသတ်မှတ်ခြင်း"
      },
      {
        "word": "男性",
        "cleanWord": "男性",
        "reading": "だんせい",
        "cleanReading": "だんせい",
        "romaji": "dansei",
        "meaning": "ယောက်ျားလေး"
      },
      {
        "word": "女性",
        "cleanWord": "女性",
        "reading": "じょせい",
        "cleanReading": "じょせい",
        "romaji": "josei",
        "meaning": "မိန်းကလေး"
      },
      {
        "word": "性格",
        "cleanWord": "性格",
        "reading": "せいかく",
        "cleanReading": "せいかく",
        "romaji": "seikaku",
        "meaning": "စရိုက်"
      },
      {
        "word": "可能性",
        "cleanWord": "可能性",
        "reading": "かのうせい",
        "cleanReading": "かのうせい",
        "romaji": "kanousei",
        "meaning": "ဖြစ်နိုင်ခြေ"
      },
      {
        "word": "危険性",
        "cleanWord": "危険性",
        "reading": "きけんせい",
        "cleanReading": "きけんせい",
        "romaji": "kikensei",
        "meaning": "ဘေးအန္တရာယ်"
      }
    ],
    "sentences": [
      {
        "jp": "このスポーツ大会は年齢や性別に関係なく誰でも参加できます。",
        "furigana": "この すぽーつ たいかい は ねんれい や せいべつ に かんけい なく だれ でも さんか できます。",
        "mm": "ဤအားကစားပြိုင်ပွဲတွင် အသက်အရွယ်နှင့် ကျားမမရွေး မည်သူမဆို ပါဝင်ယှဉ်ပြိုင်နိုင်သည်။"
      },
      {
        "jp": "この会社では男性社員も積極的に育児休暇を取っています。",
        "furigana": "この かいしゃ では だんせい しゃいん も せっきょくてき に いくじ きゅうか を とって います。",
        "mm": "ဤကုမ္ပဏီတွင် အမျိုးသားဝန်ထမ်းများလည်း ကလေးပြုစုခွင့်ကို တက်ကြွစွာရယူလေ့ရှိကြသည်။"
      }
    ]
  },
  {
    "id": 337,
    "kanji": "様",
    "strokes": 14,
    "onyomi": "ヨウ",
    "kunyomi": "さま",
    "english": "Mr./Ms., customer, state, appearance",
    "romaji": "you sama okyakusama yousu",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "~様",
        "cleanWord": "様",
        "reading": "~さま",
        "cleanReading": "さま",
        "romaji": "sama",
        "meaning": "_ဦး ၊ _ဒေါ် ၊ _မောင် ၊ _မ"
      },
      {
        "word": "お客様",
        "cleanWord": "お客様",
        "reading": "おきゃくさま",
        "cleanReading": "おきゃくさま",
        "romaji": "okyakusama",
        "meaning": "ဧည့်သည်၊ ဖောက်သည်"
      },
      {
        "word": "様子",
        "cleanWord": "様子",
        "reading": "ようす",
        "cleanReading": "ようす",
        "romaji": "yousu",
        "meaning": "အခြေအနေ"
      }
    ],
    "sentences": [
      {
        "jp": "佐藤様、先日は温かいお心遣いをいただき誠にありがとうございました。",
        "furigana": "さとうさま、せんじつ は あたたかい おこころづかい を いただき まこと に ありがとう ございました。",
        "mm": "ဆာတိုစံ၊ ပြီးခဲ့သည့်ရက်က နွေးထွေးစွာဂရုစိုက်ပေးခဲ့သည့်အတွက် အထူးပင်ကျေးဇူးတင်ရှိပါသည်။"
      },
      {
        "jp": "お客様に満足していただけるよう、笑顔で接客しています。",
        "furigana": "おきゃくさま に まんぞく して いただける よう、えがお で せっきゃく して います。",
        "mm": "ဖောက်သည်များ စိတ်ကျေနပ်မှုရရှိစေရန် အပြုံးမျက်နှာဖြင့် ဝန်ဆောင်မှုပေးနေပါသည်။"
      }
    ]
  },
  {
    "id": 338,
    "kanji": "寺",
    "strokes": 6,
    "onyomi": "ジ",
    "kunyomi": "てら ・ -でら",
    "english": "Buddhist temple, Kiyomizu-dera, Kinkaku-ji",
    "romaji": "ji tera dera kiyomizudera kinkakuji",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "(お)寺",
        "cleanWord": "寺",
        "reading": "(お)てら",
        "cleanReading": "てら",
        "romaji": "tera",
        "meaning": "ဘုရားကျောင်း (Temple)"
      },
      {
        "word": "清水寺",
        "cleanWord": "清水寺",
        "reading": "きよみずでら",
        "cleanReading": "きよみずでら",
        "romaji": "kiyomizudera",
        "meaning": "Kiyomizudera (Kyoto ရှိဘုရားကျောင်းအမည်)"
      },
      {
        "word": "金閣寺",
        "cleanWord": "金閣寺",
        "reading": "きんかくじ",
        "cleanReading": "きんかくじ",
        "romaji": "kinkakuji",
        "meaning": "ရွှေကျောင်း (Kyoto ရှိ ဘုရားကျောင်းအမည်)"
      }
    ],
    "sentences": [
      {
        "jp": "奈良には千年以上前に建てられた立派な木造のお寺が残っています。",
        "furigana": "なら には せんねん いじょう まえ に たてられた りっぱ な もくぞう の おてら が のこって います。",
        "mm": "နာရာမြို့တွင် နှစ်ပေါင်းတစ်ထောင်ကျော်က တည်ဆောက်ခဲ့သော ခန့်ညားသည့်သစ်သားဘုရားကျောင်းကြီး ကျန်ရှိနေသည်။"
      },
      {
        "jp": "京都旅行では、まず有名な清水寺の舞台から街を眺めました。",
        "furigana": "きょうと りょこう では、まず ゆうめい な きよみずでら の ぶたい から まち を ながめました。",
        "mm": "ကျိုတိုခရီးစဉ်တွင် နာမည်ကြီး ခီယိုမိဇုဘုရားကျောင်း စင်မြင့်ပေါ်မှ မြို့ရှုခင်းကို အရင်ကြည့်ရှုခဲ့သည်။"
      }
    ]
  },
  {
    "id": 339,
    "kanji": "警",
    "strokes": 19,
    "onyomi": "ケイ",
    "kunyomi": "—",
    "english": "warn, warning, alarm",
    "romaji": "kei keikoku keihou",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "警告(する)",
        "cleanWord": "警告",
        "reading": "けいこく",
        "cleanReading": "けいこく",
        "romaji": "keikoku",
        "meaning": "သတိပေးမှု"
      },
      {
        "word": "警報",
        "cleanWord": "警報",
        "reading": "けいほう",
        "cleanReading": "けいほう",
        "romaji": "keihou",
        "meaning": "ဘေးအန္တရာယ်သတိပေးချက်"
      }
    ],
    "sentences": [
      {
        "jp": "セキュリティシステムが不審なアクセスを検知し、警告を表示しました。",
        "furigana": "せきゅりてぃ しすてむ が ふしん な あくせす を けんち し、けいこく を ひょうじ しました。",
        "mm": "လုံခြုံရေးစနစ်က မသင်္ကာဖွယ်ဝင်ရောက်မှုကို တွေ့ရှိပြီး သတိပေးချက်ပြသခဲ့သည်။"
      },
      {
        "jp": "大雨警報が出たので、今日の午後から学校は休校になりました。",
        "furigana": "おおあめ けいほう が でた ので、きょう の ごご から がっこう は きゅうこう に なりました。",
        "mm": "မိုးကြီးသတိပေးချက် ထုတ်ပြန်ထားသောကြောင့် ယနေ့မွန်းလွဲပိုင်းမှစ၍ ကျောင်းပိတ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 340,
    "kanji": "察",
    "strokes": 14,
    "onyomi": "サツ",
    "kunyomi": "—",
    "english": "police, police station, observe, medical exam",
    "romaji": "satsu keisatsu keisatsusho keisatsukan kansatsu shinsatsu",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "警察",
        "cleanWord": "警察",
        "reading": "けいさつ",
        "cleanReading": "けいさつ",
        "romaji": "keisatsu",
        "meaning": "ရဲ၊ ရဲအဖွဲ့"
      },
      {
        "word": "警察署",
        "cleanWord": "警察署",
        "reading": "けいさつしょ",
        "cleanReading": "けいさつしょ",
        "romaji": "keisatsusho",
        "meaning": "ရဲစခန်း"
      },
      {
        "word": "警察官",
        "cleanWord": "警察官",
        "reading": "けいさつかん",
        "cleanReading": "けいさつかん",
        "romaji": "keisatsukan",
        "meaning": "ရဲအရာရှိ"
      },
      {
        "word": "観察(する)",
        "cleanWord": "観察",
        "reading": "かんさつ(する)",
        "cleanReading": "かんさつ",
        "romaji": "kansatsu",
        "meaning": "ကြည့်ရှုတိုင်းတာခြင်း"
      },
      {
        "word": "診察(する)",
        "cleanWord": "診察",
        "reading": "しんさつ(する)",
        "cleanReading": "しんさつ",
        "romaji": "shinsatsu",
        "meaning": "ဆေးစစ်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "財布を落としてしまったので、すぐ近くの警察に届け出ました。",
        "furigana": "さいふ を おとして しまった ので、すぐ ちかく の けいさつ に とどけでました。",
        "mm": "ပိုက်ဆံအိတ်ကျပျောက်သွားသဖြင့် အနီးဆုံးရဲစခန်းသို့ ချက်ချင်းအကြောင်းကြားတိုင်ကြားခဲ့သည်။"
      },
      {
        "jp": "運転免許証の更新手続きのために、平日に警察署へ行きました。",
        "furigana": "うんてん めんきょしょう の こうしん てつづき の ため に、へいじつ に けいさつしょ へ いきました。",
        "mm": "ယာဉ်မောင်းလိုင်စင်သက်တမ်းတိုးရန် ကြားရက်တွင် ရဲစခန်းသို့ သွားရောက်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 341,
    "kanji": "官",
    "strokes": 8,
    "onyomi": "カン",
    "kunyomi": "—",
    "english": "government official, police officer, interviewer",
    "romaji": "kan keikan mensetsukan",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "警官",
        "cleanWord": "警官",
        "reading": "けいかん",
        "cleanReading": "けいかん",
        "romaji": "keikan",
        "meaning": "ပုလိပ်၊ ရဲအရာရှိ"
      },
      {
        "word": "面接官",
        "cleanWord": "面接官",
        "reading": "めんせつかん",
        "cleanReading": "めんせつかん",
        "romaji": "mensetsukan",
        "meaning": "လူတွေ့နှုတ်ဖြေမေးသူ"
      }
    ],
    "sentences": [
      {
        "jp": "大きな交差点で警官が車の交通整理をしていました。",
        "furigana": "おおきな こうさてん で けいかん が くるま の こうつう せいり を して いました。",
        "mm": "လမ်းဆုံကြီးတွင် ရဲအရာရှိက ယာဉ်အသွားအလာများကို ရှင်းလင်းထိန်းညှိပေးနေခဲ့သည်။"
      },
      {
        "jp": "就職の面接官からの質問に落ち着いてはっきり答えられました。",
        "furigana": "しゅうしょく の めんせつかん から の しつもん に おちついて はっきり こたえられました。",
        "mm": "အလုပ်အင်တာဗျူးစစ်ဆေးသူ၏ မေးခွန်းများကို တည်ငြိမ်ရှင်းလင်းစွာ ဖြေဆိုနိုင်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 342,
    "kanji": "告",
    "strokes": 7,
    "onyomi": "コク",
    "kunyomi": "—",
    "english": "report, advance notice, advertisement",
    "romaji": "koku houkoku yokoku koukoku",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "報告(する)",
        "cleanWord": "報告",
        "reading": "ほうこく(する)",
        "cleanReading": "ほうこく",
        "romaji": "houkoku",
        "meaning": "သတိပေးသည်"
      },
      {
        "word": "予告(する)",
        "cleanWord": "予告",
        "reading": "よこく(する)",
        "cleanReading": "よこく",
        "romaji": "yokoku",
        "meaning": "ကြိုတင်ကြေငြာသည်"
      },
      {
        "word": "広告",
        "cleanWord": "広告",
        "reading": "こうこく",
        "cleanReading": "こうこく",
        "romaji": "koukoku",
        "meaning": "ကြော်ငြာ"
      }
    ],
    "sentences": [
      {
        "jp": "出張から戻ったら、すぐ課長に結果を報告しなければなりません。",
        "furigana": "しゅっちょう から もどったら、すぐ かちょう に けっか を ほうこく しなければ なりません。",
        "mm": "အလုပ်ခရီးစဉ်မှ ပြန်ရောက်သည်နှင့် ဌာနခွဲမှူးထံ ရလဒ်များကို ချက်ချင်းအစီရင်ခံရမည်။"
      },
      {
        "jp": "来月公開される映画の予告編を見て、早く観たくなりました。",
        "furigana": "らいげつ こうかい される えいが の よこくへん を みて、はやく みたくなりました。",
        "mm": "လာမည့်လ ရုံတင်မည့်ရုပ်ရှင်၏ နမူနာဗီဒီယိုကိုကြည့်ပြီး မြန်မြန်ကြည့်ချင်လာပြီ။"
      }
    ]
  },
  {
    "id": 343,
    "kanji": "枚",
    "strokes": 8,
    "onyomi": "マイ",
    "kunyomi": "—",
    "english": "counter for flat objects, number of sheets",
    "romaji": "mai maisuu",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "~枚",
        "cleanWord": "枚",
        "reading": "~まい",
        "cleanReading": "まい",
        "romaji": "mai",
        "meaning": "အချပ်၊ စာရွက်၊ အထည် (အရေအတွက်)"
      },
      {
        "word": "枚数",
        "cleanWord": "枚数",
        "reading": "まいすう",
        "cleanReading": "まいすう",
        "romaji": "maisuu",
        "meaning": "အချပ်ရေအရေအတွက်"
      }
    ],
    "sentences": [
      {
        "jp": "このコピー機は一分間に五十枚まで印刷することができます。",
        "furigana": "この こぴーき は いっぷんかん に ごじゅうまい まで いんさつ する こと が できます。",
        "mm": "ဤမိတ္တူကူးစက်သည် တစ်မိနစ်လျှင် စာရွက် ၅၀ အထိ ပရင့်ထုတ်နိုင်သည်။"
      },
      {
        "jp": "会場の席に合わせて、配布する資料の枚数を数えました。",
        "furigana": "かいじょう の せき に あわせて、はいふ する しりょう の まいすう を かぞえました。",
        "mm": "ခန်းမထိုင်ခုံအရေအတွက်နှင့်အညီ ဝေငှမည့်စာရွက်အရေအတွက်ကို ရေတွက်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 344,
    "kanji": "件",
    "strokes": 6,
    "onyomi": "ケン",
    "kunyomi": "—",
    "english": "incident, case, condition, subject line",
    "romaji": "ken jiken jouken kenmei",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "事件",
        "cleanWord": "事件",
        "reading": "じけん",
        "cleanReading": "じけん",
        "romaji": "jiken",
        "meaning": "အမှု၊ မှုခင်း"
      },
      {
        "word": "条件",
        "cleanWord": "条件",
        "reading": "じょうけん",
        "cleanReading": "じょうけん",
        "romaji": "jouken",
        "meaning": "သတ်မှတ်ချက်၊ စည်းကမ်းသတ်မှတ်ချက်၊ စည်းမျဉ်း"
      },
      {
        "word": "件名",
        "cleanWord": "件名",
        "reading": "けんめい",
        "cleanReading": "けんめい",
        "romaji": "kenmei",
        "meaning": "အကြောင်းကိစ္စ"
      }
    ],
    "sentences": [
      {
        "jp": "昨夜のニュースで町の近くの大きな事件が報道されていました。",
        "furigana": "さくや の にゅーす で まち の ちかく の おおきな じけん が ほうどう されて いました。",
        "mm": "မနေ့ညသတင်းတွင် မြို့အနီး၌ဖြစ်ပွားခဲ့သော အမှုအခင်းကြီးတစ်ခုကို ထုတ်လွှင့်ခဲ့သည်။"
      },
      {
        "jp": "希望の条件に合う静かなアパートを三か月探してやっと見つけました。",
        "furigana": "きぼう の じょうけん に あう しずか な あぱーと を さんかげつ さがして やっと みつけました。",
        "mm": "လိုချင်သောအချက်အလက်များနှင့်ကိုက်ညီသည့် တိတ်ဆိတ်သောတိုက်ခန်းကို သုံးလကြာရှာဖွေပြီးမှ တွေ့ရှိခဲ့သည်။"
      }
    ]
  },
  {
    "id": 345,
    "kanji": "具",
    "strokes": 8,
    "onyomi": "グ",
    "kunyomi": "—",
    "english": "tool, furniture, stationery, condition, concrete",
    "romaji": "gu dougu kagu bunbougu kigu guai gutaiteki",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "道具",
        "cleanWord": "道具",
        "reading": "どうぐ",
        "cleanReading": "どうぐ",
        "romaji": "dougu",
        "meaning": "ကိရိယာတန်ဆာပလာ (ပလာရာစသည်)"
      },
      {
        "word": "家具",
        "cleanWord": "家具",
        "reading": "かぐ",
        "cleanReading": "かぐ",
        "romaji": "kagu",
        "meaning": "အိမ်ထောင်ပရိဘောဂ"
      },
      {
        "word": "文房具",
        "cleanWord": "文房具",
        "reading": "ぶんぼうぐ",
        "cleanReading": "ぶんぼうぐ",
        "romaji": "bunbougu",
        "meaning": "စာရေးကိရိယာ"
      },
      {
        "word": "器具",
        "cleanWord": "器具",
        "reading": "きぐ",
        "cleanReading": "きぐ",
        "romaji": "kigu",
        "meaning": "ကိရိယာပစ္စည်း"
      },
      {
        "word": "具合",
        "cleanWord": "具合",
        "reading": "ぐあい",
        "cleanReading": "ぐあい",
        "romaji": "guai",
        "meaning": "အခြေအနေ"
      },
      {
        "word": "具体的(な)",
        "cleanWord": "具体的",
        "reading": "ぐたいてき",
        "cleanReading": "ぐたいてき",
        "romaji": "gutaiteki",
        "meaning": "လက်တွေ့ကျကျ၊ အသေးစိတ်"
      }
    ],
    "sentences": [
      {
        "jp": "料理が楽しくなるように、使いやすい包丁などの道具をそろえました。",
        "furigana": "りょうり が たのしく なる よう に、つかいやすい ほうちょう など の どうぐ を そろえました。",
        "mm": "ဟင်းချက်ရပျော်ရွှင်စေရန် အသုံးပြုရလွယ်ကူသော ဓားစသည့် မီးဖိုချောင်သုံးပစ္စည်းများ စုံလင်အောင်ဝယ်ထားသည်။"
      },
      {
        "jp": "新生活に向けて、シンプルな木製の家具を注文しました。",
        "furigana": "しんせいかつ に むけて、しんぷる な もくせい の かぐ を ちゅうもん しました。",
        "mm": "နေထိုင်မှုဘဝအသစ်အတွက် ရိုးရှင်းသော သစ်သားပရိဘောဂများ မှာယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 346,
    "kanji": "可",
    "strokes": 5,
    "onyomi": "カ",
    "kunyomi": "—",
    "english": "possible, permit, allowed, pet friendly",
    "romaji": "ka kanou fukanou kyoka pettoka pettofuka",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "可能(な)",
        "cleanWord": "可能",
        "reading": "かのう(な)",
        "cleanReading": "かのう",
        "romaji": "kanou",
        "meaning": "ဖြစ်နိုင်သော"
      },
      {
        "word": "不可能(な)",
        "cleanWord": "不可能",
        "reading": "ふかのう(な)",
        "cleanReading": "ふかのう",
        "romaji": "fukanou",
        "meaning": "မဖြစ်နိုင်သော"
      },
      {
        "word": "許可(する)",
        "cleanWord": "許可",
        "reading": "きょか(する)",
        "cleanReading": "きょか",
        "romaji": "kyoka",
        "meaning": "ခွင့်ပြုသည်"
      },
      {
        "word": "ペット可",
        "cleanWord": "ペット可",
        "reading": "ペットか",
        "cleanReading": "ペットか",
        "romaji": "pettoka",
        "meaning": "အိမ်မွေးတိရစ္ဆာန် (ဝင်၊ မွေး)ခွင့်ပြုသည်"
      },
      {
        "word": "ペット不可",
        "cleanWord": "ペット不可",
        "reading": "ペットふか",
        "cleanReading": "ペットふか",
        "romaji": "pettofuka",
        "meaning": "အိမ်မွေးတိရစ္ဆာန် (ဝင်၊ မွေး)ခွင့်မပြုပါ"
      }
    ],
    "sentences": [
      {
        "jp": "このアプリを使えば、オフラインでも漢字の復習が可能です。",
        "furigana": "この あぷり を つかえば、おふらいん でも かんじ の ふくしゅう が かのう です。",
        "mm": "ဤအက်ပ်ကို အသုံးပြုပါက အင်တာနက်မရှိသည့်အချိန်တွင်ပင် ခန်းဂျီးပြန်လည်လေ့ကျင့်နိုင်သည်။"
      },
      {
        "jp": "一人では不可能に見える大きな仕事も、チームならやり遂げられます。",
        "furigana": "ひとり では ふかのう に みえる おおきな しごと も、ちーむ なら やりとげられます。",
        "mm": "တစ်ဦးတည်းဆိုလျှင် မဖြစ်နိုင်ဟုထင်ရသော အလုပ်ကြီးကိုပင် အဖွဲ့လိုက်ဆိုပါက အောင်မြင်စွာပြီးမြောက်နိုင်သည်။"
      }
    ]
  },
  {
    "id": 347,
    "kanji": "芸",
    "strokes": 7,
    "onyomi": "ゲイ",
    "kunyomi": "—",
    "english": "art, performance, entertainer",
    "romaji": "gei geijutsu geinoujin",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "芸",
        "cleanWord": "芸",
        "reading": "げい",
        "cleanReading": "げい",
        "romaji": "gei",
        "meaning": "အနုပညာဖျော်ဖြေမှု"
      },
      {
        "word": "芸術",
        "cleanWord": "芸術",
        "reading": "げいじゅつ",
        "cleanReading": "げいじゅつ",
        "romaji": "geijutsu",
        "meaning": "အနုပညာ (ရုပ်ရှင်၊ ဂီတ..)"
      },
      {
        "word": "芸能人",
        "cleanWord": "芸能人",
        "reading": "げいのうじん",
        "cleanReading": "げいのうじん",
        "romaji": "geinoujin",
        "meaning": "အနုပညာရှင်၊ ဖျော်ဖြေသူ"
      }
    ],
    "sentences": [
      {
        "jp": "日本の伝統的な芸である落語を初めて劇場で聞いて大笑いしました。",
        "furigana": "にほん の でんとうてき な げい で ある らくご を はじめて げきじょう で きいて おおわらい しました。",
        "mm": "ဂျပန်ရိုးရာဖျော်ဖြေရေးအနုပညာဖြစ်သော ရာကုဂိုဟာသပြဇာတ်ကို ဇာတ်ရုံတွင် ပထမဆုံးနားထောင်ပြီး အားရပါးရရယ်ခဲ့သည်။"
      },
      {
        "jp": "秋は「芸術の秋」と言われ、美術館やコンサートへ行く人が増えます。",
        "furigana": "あき は 「げいじゅつ の あき」 と いわれ、びじゅつかん や こんさーと へ いく ひと が ふえます。",
        "mm": "ဆောင်းဦးရာသီကို \"အနုပညာဆောင်းဦး\" ဟုခေါ်ဆိုကြပြီး ပြတိုက်နှင့် ဂီတပွဲသွားသူများ များပြားလာသည်။"
      }
    ]
  },
  {
    "id": 348,
    "kanji": "絵",
    "strokes": 12,
    "onyomi": "カイ ・ エ",
    "kunyomi": "—",
    "english": "picture, painting, picture book",
    "romaji": "kai e ehon kaiga",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "絵",
        "cleanWord": "絵",
        "reading": "え",
        "cleanReading": "え",
        "romaji": "e",
        "meaning": "ပန်းချီကား"
      },
      {
        "word": "絵本",
        "cleanWord": "絵本",
        "reading": "えほん",
        "cleanReading": "えほん",
        "romaji": "ehon",
        "meaning": "ရုပ်ပုံစာအုပ်"
      },
      {
        "word": "絵画",
        "cleanWord": "絵画",
        "reading": "かいが",
        "cleanReading": "かいが",
        "romaji": "kaiga",
        "meaning": "ပန်းချီကား၊ ပန်းချီ"
      }
    ],
    "sentences": [
      {
        "jp": "休みの日に公園のベンチに座って、景色の絵を描くのが好きです。",
        "furigana": "やすみ の ひ に こうえん の べんち に すわって、けしき の え を かく の が すき です。",
        "mm": "ပိတ်ရက်တွင် ပန်းခြံခုံတန်း၌ထိုင်၍ ရှုခင်းပန်းချီဆွဲရသည်ကို နှစ်သက်သည်။"
      },
      {
        "jp": "毎晩寝る前に、小さい娘に日本語の絵本を読み聞かせています。",
        "furigana": "まいばん ねる まえ に、ちいさい むすめ に にほんご の えほん を よみきかせて います。",
        "mm": "ညတိုင်းမအိပ်မီ သမီးငယ်လေးအား ဂျပန်ရုပ်ပုံစာအုပ် ဖတ်ပြလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 349,
    "kanji": "才",
    "strokes": 3,
    "onyomi": "サイ",
    "kunyomi": "—",
    "english": "talent, genius, years old",
    "romaji": "sai sainou tensai",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "才能",
        "cleanWord": "才能",
        "reading": "さいのう",
        "cleanReading": "さいのう",
        "romaji": "sainou",
        "meaning": "ပါရမီ၊ အရည်အချင်း"
      },
      {
        "word": "天才",
        "cleanWord": "天才",
        "reading": "てんさい",
        "cleanReading": "てんさい",
        "romaji": "tensai",
        "meaning": "ပါရမီရှင်"
      },
      {
        "word": "~才",
        "cleanWord": "才",
        "reading": "~さい",
        "cleanReading": "さい",
        "romaji": "sai",
        "meaning": "အသက်...နှစ် (အရေအတွက်)"
      }
    ],
    "sentences": [
      {
        "jp": "妹はピアノを一度聞いただけで弾けるほど音楽の才能があります。",
        "furigana": "いもうと は ぴあの を いちど きいた だけ で ひける ほど おんがく の さいのう が あります。",
        "mm": "ညီမလေးသည် စန္ဒရားတီးလုံးကို တစ်ကြိမ်နားထောင်ရုံဖြင့် ပြန်တီးနိုင်လောက်အောင် ဂီတပါရမီရှိသည်။"
      },
      {
        "jp": "モーツァルトは幼いころから作曲をした天才音楽家として知られています。",
        "furigana": "もーつぁると は おさない ころ から さっきょく を した てんさい おんがくか として しられて います。",
        "mm": "မိုးဇက်သည် ငယ်စဉ်ကတည်းက သီချင်းရေးစပ်ခဲ့သော ပါရမီရှင်ဂီတပညာရှင်အဖြစ် လူသိများသည်။"
      }
    ]
  },
  {
    "id": 350,
    "kanji": "能",
    "strokes": 10,
    "onyomi": "ノウ",
    "kunyomi": "—",
    "english": "ability, capability, possible",
    "romaji": "nou nouryoku kanou fukanou",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "能力",
        "cleanWord": "能力",
        "reading": "のうりょく",
        "cleanReading": "のうりょく",
        "romaji": "nouryoku",
        "meaning": "စွမ်းရည်"
      },
      {
        "word": "可能(な)",
        "cleanWord": "可能",
        "reading": "かのう(な)",
        "cleanReading": "かのう",
        "romaji": "kanou",
        "meaning": "ဖြစ်နိုင်သော"
      },
      {
        "word": "不可能(な)",
        "cleanWord": "不可能",
        "reading": "ふかのう(な)",
        "cleanReading": "ふかのう",
        "romaji": "fukanou",
        "meaning": "မဖြစ်နိုင်သော"
      }
    ],
    "sentences": [
      {
        "jp": "毎年七月と十二月に日本語能力試験が世界中で実施されます。",
        "furigana": "まいとし しちがつ と じゅうにがつ に にほんご のうりょく しけん が せかいじゅう で じっし されます。",
        "mm": "နှစ်စဉ် ဇူလိုင်လနှင့် ဒီဇင်ဘာလများတွင် ဂျပန်ဘာသာအရည်အချင်းစစ်စာမေးပွဲကို တစ်ကမ္ဘာလုံး၌ ကျင်းပသည်။"
      },
      {
        "jp": "なるべく早い時間にお返事できるよう、可能な限り確認します。",
        "furigana": "なるべく はやい じかん に おへんじ できる よう、かのう な かぎり かくにん します。",
        "mm": "တတ်နိုင်သမျှ အမြန်ဆုံးအကြောင်းပြန်နိုင်စေရန် ဖြစ်နိုင်သမျှ စစ်ဆေးဆောင်ရွက်ပါမည်။"
      }
    ]
  },
  {
    "id": 351,
    "kanji": "美",
    "strokes": 9,
    "onyomi": "—",
    "kunyomi": "うつく-しい",
    "english": "beautiful, art, art museum, beauty salon",
    "romaji": "utsukushii bijutsu bijutsukan bijin biyouin",
    "category": "Culture, Society & Arts",
    "categoryJp": "暮らし・文化・芸術",
    "categoryMm": "ယဉ်ကျေးမှု၊ လူမှုရေးနှင့် အနုပညာ",
    "vocab": [
      {
        "word": "美しい",
        "cleanWord": "美しい",
        "reading": "うつくしい",
        "cleanReading": "うつくしい",
        "romaji": "utsukushii",
        "meaning": "လှပသော"
      },
      {
        "word": "美術",
        "cleanWord": "美術",
        "reading": "びじゅつ",
        "cleanReading": "びじゅつ",
        "romaji": "bijutsu",
        "meaning": "အနုပညာ (ပန်းချီ၊ ပန်းပု....)"
      },
      {
        "word": "美術館",
        "cleanWord": "美術館",
        "reading": "びじゅつかん",
        "cleanReading": "びじゅつかん",
        "romaji": "bijutsukan",
        "meaning": "အနုပညာပြတိုက်"
      },
      {
        "word": "美人",
        "cleanWord": "美人",
        "reading": "びじん",
        "cleanReading": "びじん",
        "romaji": "bijin",
        "meaning": "မိန်းမလှ"
      },
      {
        "word": "美容院",
        "cleanWord": "美容院",
        "reading": "びよういん",
        "cleanReading": "びよういん",
        "romaji": "biyouin",
        "meaning": "အလှပြင်ဆိုင်"
      }
    ],
    "sentences": [
      {
        "jp": "冬の朝に遠くから見た雪化粧の富士山は息をのむほど美しいです。",
        "furigana": "ふゆ の あさ に とおく から みた ゆきげしょう の ふじさん は いき を のむ ほど うつくしい です。",
        "mm": "ဆောင်းရာသီမနက်ခင်း အဝေးမှမြင်ရသော နှင်းဖုံးနေသည့် ဖူဂျီတောင်သည် အသက်ရှူမှားလောက်အောင် လှပသည်။"
      },
      {
        "jp": "大学で日本の伝統美術について研究しています。",
        "furigana": "だいがく で にほん の でんとう びじゅつ について けんきゅう して います。",
        "mm": "တက္ကသိုလ်တွင် ဂျပန်ရိုးရာအနုပညာအကြောင်း သုတေသနပြုလုပ်လေ့လာနေသည်။"
      }
    ]
  },
  {
    "id": 352,
    "kanji": "行",
    "strokes": 6,
    "onyomi": "ギョウ ・ コウ",
    "kunyomi": "い-く ・ おこな-う",
    "english": "carry out, event, queue, line, action, trend",
    "romaji": "gyou kou iku okonau gyouji gyouretsu 1gyoume koudou jikkou ryuukou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "行う",
        "cleanWord": "行う",
        "reading": "おこなう",
        "cleanReading": "おこなう",
        "romaji": "okonau",
        "meaning": "ကျင်းပသည်"
      },
      {
        "word": "行事",
        "cleanWord": "行事",
        "reading": "ぎょうじ",
        "cleanReading": "ぎょうじ",
        "romaji": "gyouji",
        "meaning": "လုပ်ငန်းဆောင်တာ"
      },
      {
        "word": "行列",
        "cleanWord": "行列",
        "reading": "ぎょうれつ",
        "cleanReading": "ぎょうれつ",
        "romaji": "gyouretsu",
        "meaning": "စီတန်းခြင်း"
      },
      {
        "word": "1行目",
        "cleanWord": "1行目",
        "reading": "1ぎょうめ",
        "cleanReading": "1ぎょうめ",
        "romaji": "1gyoume",
        "meaning": "၁လိုင်းမြောက်"
      },
      {
        "word": "行動(する)",
        "cleanWord": "行動",
        "reading": "こうどう(する)",
        "cleanReading": "こうどう",
        "romaji": "koudou",
        "meaning": "လှုပ်ရှားမှု"
      },
      {
        "word": "実行(する)",
        "cleanWord": "実行",
        "reading": "じっこう(する)",
        "cleanReading": "じっこう",
        "romaji": "jikkou",
        "meaning": "လက်တွေ့ကျင့်သုံးခြင်း"
      },
      {
        "word": "流行(する) / 流行る",
        "cleanWord": "流行",
        "reading": "りゅうこう(する) / はやる",
        "cleanReading": "りゅうこう",
        "romaji": "ryuukou",
        "meaning": "ခေတ်စားသည်၊ ရေပန်းစားသည်"
      }
    ],
    "sentences": [
      {
        "jp": "来週の土曜日に地域の体育館でバドミントン大会を行う予定です。",
        "furigana": "らいしゅう の どようび に ちいき の たいいくかん で ばどみんとん たいかい を おこなう よてい です。",
        "mm": "လာမည့်စနေနေ့တွင် ရပ်ကွက်အားကစားရုံ၌ ကြက်တောင်ရိုက်ပြိုင်ပွဲ ကျင်းပရန် စီစဉ်ထားသည်။"
      },
      {
        "jp": "日本の季節ごとの伝統行事に参加すると、文化への理解が深まります。",
        "furigana": "にほん の きせつ ごと の でんとう ぎょうじ に さんか する と、ぶんか へ の りかい が ふかまります。",
        "mm": "ဂျပန်နိုင်ငံ၏ ရာသီအလိုက် ရိုးရာပွဲတော်အခမ်းအနားများတွင် ပါဝင်ပါက ယဉ်ကျေးမှုကို ပိုမိုနားလည်လာသည်။"
      }
    ]
  },
  {
    "id": 353,
    "kanji": "必",
    "strokes": 5,
    "onyomi": "ヒツ",
    "kunyomi": "かなら-ず",
    "english": "certainly, without fail, necessary",
    "romaji": "hitsu kanarazu hitsuyou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "必ず",
        "cleanWord": "必ず",
        "reading": "かならず",
        "cleanReading": "かならず",
        "romaji": "kanarazu",
        "meaning": "မပျက်မကွက်၊ သေချာပေါက်"
      },
      {
        "word": "必要(な)",
        "cleanWord": "必要",
        "reading": "ひつよう(な)",
        "cleanReading": "ひつよう",
        "romaji": "hitsuyou",
        "meaning": "လိုအပ်သော"
      }
    ],
    "sentences": [
      {
        "jp": "海外旅行へ行くときは、出発前にパスポートを必ず確認します。",
        "furigana": "かいがい りょこう へ いく とき は、しゅっぱつ まえ に ぱすぽーと を かならず かくにん します。",
        "mm": "နိုင်ငံခြားခရီးသွားသည့်အခါ မထွက်ခွာမီ နိုင်ငံကူးလက်မှတ်ကို မပျက်မကွက် သေချာစစ်ဆေးသည်။"
      },
      {
        "jp": "新しい銀行口座を開くには、在留カードと印鑑が必要です。",
        "furigana": "あたらしい ぎんこう こうざ を ひらく には、ざいりゅう かーど と いんかん が ひつよう です。",
        "mm": "ဘဏ်အကောင့်အသစ်ဖွင့်ရန် နေထိုင်ခွင့်ကတ်နှင့် တံဆိပ်တုံး လိုအပ်ပါသည်။"
      }
    ]
  },
  {
    "id": 354,
    "kanji": "要",
    "strokes": 9,
    "onyomi": "ヨウ",
    "kunyomi": "い-る",
    "english": "need, require, important",
    "romaji": "you iru juuyou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "(~が)要る",
        "cleanWord": "要る",
        "reading": "(~が)いる",
        "cleanReading": "いる",
        "romaji": "iru",
        "meaning": "လိုအပ်သည်"
      },
      {
        "word": "重要(な)",
        "cleanWord": "重要",
        "reading": "じゅうよう(な)",
        "cleanReading": "じゅうよう",
        "romaji": "juuyou",
        "meaning": "အရေးကြီးသော"
      }
    ],
    "sentences": [
      {
        "jp": "日本の図書館で本を借りるには、最初に利用者カードを作る必要があり、身分証が要るそうです。",
        "furigana": "にほん の としょかん で ほん を かりる には、さいしょ に りようしゃ かーど を つくる ひつよう が あり、みぶんしょう が いる そう です。",
        "mm": "ဂျပန်စာကြည့်တိုက်တွင် စာအုပ်ငှားရန် အသုံးပြုသူကတ်အရင်လုပ်ရပြီး မှတ်ပုံတင်ကတ် လိုအပ်သည်ဟု သိရသည်။"
      },
      {
        "jp": "今日の会議では、来年の新しいプロジェクトに関する重要な決定がありました。",
        "furigana": "きょう の かいぎ では、らいねん の あたらしい ぷろじぇくと に かんする じゅうよう な けってい が ありました。",
        "mm": "ယနေ့အစည်းအဝေးတွင် လာမည့်နှစ်စီမံကိန်းအသစ်နှင့်ပတ်သက်သော အရေးကြီးဆုံးဖြတ်ချက်တစ်ခု ချမှတ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 355,
    "kanji": "接",
    "strokes": 11,
    "onyomi": "セツ",
    "kunyomi": "—",
    "english": "interview, direct, touch, connect",
    "romaji": "setsu mensetsu chokusetsu",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "面接",
        "cleanWord": "面接",
        "reading": "めんせつ",
        "cleanReading": "めんせつ",
        "romaji": "mensetsu",
        "meaning": "အင်တာဗျူး"
      },
      {
        "word": "直接",
        "cleanWord": "直接",
        "reading": "ちょくせつ",
        "cleanReading": "ちょくせつ",
        "romaji": "chokusetsu",
        "meaning": "တိုက်ရိုက်"
      }
    ],
    "sentences": [
      {
        "jp": "アルバイトの面接のために、スーツを着て履歴書を持って行きました。",
        "furigana": "あるばいと の めんせつ の ため に、すーつ を きて りれきしょ を もって いきました。",
        "mm": "အချိန်ပိုင်းအလုပ်အင်တာဗျူးအတွက် ဝတ်စုံပြည့်ဝတ်၍ ကိုယ်ရေးရာဇဝင် ယူဆောင်သွားခဲ့သည်။"
      },
      {
        "jp": "メールだけでなく、大切なことは直接会って話すようにしています。",
        "furigana": "めーる だけ で なく、たいせつ な こと は ちょくせつ あって はなす よう に して います。",
        "mm": "အီးမေးလ်ဖြင့်သာမက အရေးကြီးသောကိစ္စများကို တိုက်ရိုက်တွေ့ဆုံပြောဆိုလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 356,
    "kanji": "際",
    "strokes": 14,
    "onyomi": "サイ",
    "kunyomi": "—",
    "english": "international, actually, associate with",
    "romaji": "sai kokusai kokusaiteki jissaini kousai",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "国際",
        "cleanWord": "国際",
        "reading": "こくさい",
        "cleanReading": "こくさい",
        "romaji": "kokusai",
        "meaning": "အပြည်ပြည်ဆိုင်ရာ"
      },
      {
        "word": "国際的(な)",
        "cleanWord": "国際的",
        "reading": "こくさいてき(な)",
        "cleanReading": "こくさいてき",
        "romaji": "kokusaiteki",
        "meaning": "အပြည်ပြည်ဆိုင်ရာနှင့်ဆိုင်သော"
      },
      {
        "word": "実際に",
        "cleanWord": "実際に",
        "reading": "じっさいに",
        "cleanReading": "じっさいに",
        "romaji": "jissaini",
        "meaning": "တကယ်ကို"
      },
      {
        "word": "(~と)交際(する)",
        "cleanWord": "交際",
        "reading": "(~と)こうさい(する)",
        "cleanReading": "こうさい",
        "romaji": "kousai",
        "meaning": "ပေါင်းသင်းဆက်ဆံသည်"
      }
    ],
    "sentences": [
      {
        "jp": "成田国際空港から直行便に乗って母国へ一時帰国しました。",
        "furigana": "なりた こくさい くうこう から ちょっこうびん に のって ぼこく へ いちじ きこく しました。",
        "mm": "နာရီတာအပြည်ပြည်ဆိုင်ရာလေဆိပ်မှ တိုက်ရိုက်လေယာဉ်စီး၍ မွေးရပ်မြေသို့ ခေတ္တပြန်ခဲ့သည်။"
      },
      {
        "jp": "将来は国際的な仕事ができる会社で自分の力を試したいです。",
        "furigana": "しょうらい は こくさいてき な しごと が できる かいしゃ で じぶん の ちから を ためしたい です。",
        "mm": "အနာဂတ်တွင် နိုင်ငံတကာနှင့်ဆက်စပ်အလုပ်လုပ်နိုင်သော ကုမ္ပဏီ၌ မိမိအရည်အချင်းကို စမ်းသပ်ကြည့်ချင်သည်။"
      }
    ]
  },
  {
    "id": 357,
    "kanji": "勤",
    "strokes": 12,
    "onyomi": "キン",
    "kunyomi": "つと-める",
    "english": "work for, commute, duty, transfer job",
    "romaji": "kin tsutomeru tsuukin kinmu kinmuchi tenkin shukkin kekkin",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "勤める",
        "cleanWord": "勤める",
        "reading": "つとめる",
        "cleanReading": "つとめる",
        "romaji": "tsutomeru",
        "meaning": "အလုပ်လုပ်သည်"
      },
      {
        "word": "通勤(する)",
        "cleanWord": "通勤",
        "reading": "つうきん(する)",
        "cleanReading": "つうきん",
        "romaji": "tsuukin",
        "meaning": "အလုပ်အသွားအပြန်လုပ်သည်"
      },
      {
        "word": "勤務(する)",
        "cleanWord": "勤務",
        "reading": "きんむ(する)",
        "cleanReading": "きんむ",
        "romaji": "kinmu",
        "meaning": "အမှုထမ်းဆောင်သည်"
      },
      {
        "word": "勤務地",
        "cleanWord": "勤務地",
        "reading": "きんむち",
        "cleanReading": "きんむち",
        "romaji": "kinmuchi",
        "meaning": "အလုပ်လုပ်သည့်နေရာ"
      },
      {
        "word": "転勤(する)",
        "cleanWord": "転勤",
        "reading": "てんきん(する)",
        "cleanReading": "てんきん",
        "romaji": "tenkin",
        "meaning": "အလုပ်တာဝန်ကျနေရာပြောင်းသည်"
      },
      {
        "word": "出勤(する)",
        "cleanWord": "出勤",
        "reading": "しゅっきん(する)",
        "cleanReading": "しゅっきん",
        "romaji": "shukkin",
        "meaning": "အလုပ်တက်သည်"
      },
      {
        "word": "欠勤(する)",
        "cleanWord": "欠勤",
        "reading": "けっきん(する)",
        "cleanReading": "けっきん",
        "romaji": "kekkin",
        "meaning": "အလုပ်ပျက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "兄は大学を卒業してから東京のIT企業に勤めることになりました。",
        "furigana": "あに は だいがく を そつぎょう して から とうきょう の あいてぃー きぎょう に つとめる こと に なりました。",
        "mm": "အစ်ကိုသည် တက္ကသိုလ်ဘွဲ့ရပြီးနောက် တိုကျိုရှိ အိုင်တီကုမ္ပဏီတွင် အလုပ်ဝင်လုပ်ရမည်ဖြစ်သည်။"
      },
      {
        "jp": "毎朝四十分かけて電車で会社まで通勤しています。",
        "furigana": "まいあさ よんじゅっぷん かけて でんしゃ で かいしゃ まで つうきん して います。",
        "mm": "မနက်တိုင်း ရထားဖြင့် မိနစ် ၄၀ ကြာ ကုမ္ပဏီသို့ အလုပ်အသွားအပြန်လုပ်နေသည်။"
      }
    ]
  },
  {
    "id": 358,
    "kanji": "職",
    "strokes": 18,
    "onyomi": "ショク",
    "kunyomi": "—",
    "english": "occupation, workplace, staff, find employment",
    "romaji": "shoku shokugyou shokuba shokuin shuushoku tenshoku",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "職業",
        "cleanWord": "職業",
        "reading": "しょくぎょう",
        "cleanReading": "しょくぎょう",
        "romaji": "shokugyou",
        "meaning": "အလုပ်အကိုင်"
      },
      {
        "word": "職場",
        "cleanWord": "職場",
        "reading": "しょくば",
        "cleanReading": "しょくば",
        "romaji": "shokuba",
        "meaning": "အလုပ်ခွင်၊ အလုပ်ဌာန"
      },
      {
        "word": "職員",
        "cleanWord": "職員",
        "reading": "しょくいん",
        "cleanReading": "しょくいん",
        "romaji": "shokuin",
        "meaning": "ဝန်ထမ်း"
      },
      {
        "word": "就職(する)",
        "cleanWord": "就職",
        "reading": "しゅうしょく(する)",
        "cleanReading": "しゅうしょく",
        "romaji": "shuushoku",
        "meaning": "အလုပ်ဝင်သည်"
      },
      {
        "word": "転職(する)",
        "cleanWord": "転職",
        "reading": "てんしょく(する)",
        "cleanReading": "てんしょく",
        "romaji": "tenshoku",
        "meaning": "အလုပ်ပြောင်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "子どものころ、将来なりたい職業は電車の運転士さんでした。",
        "furigana": "こども の ころ、しょうらい なりたい しょくぎょう は でんしゃ の うんてんしさん でした。",
        "mm": "ငယ်စဉ်က အနာဂတ်တွင်ဖြစ်ချင်ခဲ့သော အလုပ်အကိုင်မှာ ရထားမောင်းသူ ဖြစ်ခဲ့သည်။"
      },
      {
        "jp": "今の職場は同僚がみんな親切で、とても働きやすい環境です。",
        "furigana": "いま の しょくば は どうりょう が みんな しんせつ で、とても はたらきやすい かんきょう です。",
        "mm": "လက်ရှိအလုပ်ခွင်သည် လုပ်ဖော်ကိုင်ဖက်အားလုံး သဘောကောင်းပြီး အလွန်အလုပ်လုပ်ရအဆင်ပြေသော ပတ်ဝန်းကျင်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 359,
    "kanji": "当",
    "strokes": 6,
    "onyomi": "トウ",
    "kunyomi": "あ-たる ・ あ-てる",
    "english": "hit, win lottery, true, natural, our company",
    "romaji": "tou ataru ateru hontou touzen tekitou tousha",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "(~が)当たる",
        "cleanWord": "当たる",
        "reading": "(~が)あたる",
        "cleanReading": "あたる",
        "romaji": "ataru",
        "meaning": "ထိမှန်သည်၊ ပေါက်သည် (ထီ)"
      },
      {
        "word": "(~を)当てる",
        "cleanWord": "当てる",
        "reading": "(~を)あてる",
        "cleanReading": "あてる",
        "romaji": "ateru",
        "meaning": "ထိမှန်စေသည်၊ နေရောင်ခြည်အပူထိရောက်စေသည်"
      },
      {
        "word": "本当",
        "cleanWord": "本当",
        "reading": "ほんとう",
        "cleanReading": "ほんとう",
        "romaji": "hontou",
        "meaning": "တကယ်"
      },
      {
        "word": "当然",
        "cleanWord": "当然",
        "reading": "とうぜん",
        "cleanReading": "とうぜん",
        "romaji": "touzen",
        "meaning": "ပြောစရာမလို (ဖြစ်တတ်တဲ့သဘာဝ)"
      },
      {
        "word": "適当(な)",
        "cleanWord": "適当",
        "reading": "てきとう(な)",
        "cleanReading": "てきとう",
        "romaji": "tekitou",
        "meaning": "သင့်တော်သော"
      },
      {
        "word": "当社",
        "cleanWord": "当社",
        "reading": "とうしゃ",
        "cleanReading": "とうしゃ",
        "romaji": "tousha",
        "meaning": "မိမိ၏ကုမ္ပဏီ"
      }
    ],
    "sentences": [
      {
        "jp": "天気予報がよく当たるおかげで、傘を持って行くか決めやすいです。",
        "furigana": "てんき よほう が よく あたる おかげ で、かさ を もって いく か きめやすい です。",
        "mm": "မိုးလေဝသခန့်မှန်းချက် မကြာခဏမှန်ကန်သည့်ကျေးဇူးကြောင့် ထီးယူသွားမလား ဆုံးဖြတ်ရလွယ်ကူသည်။"
      },
      {
        "jp": "洗濯物が早く乾くように、太陽の光がよく当たるベランダに干します。",
        "furigana": "せんたくもの が はやく かわく よう に、たいよう の ひかり が よく あたる べらんだ に ほします。",
        "mm": "အဝတ်များအမြန်ခြောက်စေရန် နေရောင်ခြည်ကောင်းစွာထိတွေ့သော ဝရန်တာတွင် လှန်းထားသည်။"
      }
    ]
  },
  {
    "id": 360,
    "kanji": "談",
    "strokes": 15,
    "onyomi": "ダン",
    "kunyomi": "—",
    "english": "consult, discuss, joke",
    "romaji": "dan soudan joudan",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "相談(する)",
        "cleanWord": "相談",
        "reading": "そうだん(する)",
        "cleanReading": "そうだん",
        "romaji": "soudan",
        "meaning": "တိုင်ပင်ဆွေးနွေးသည်"
      },
      {
        "word": "冗談",
        "cleanWord": "冗談",
        "reading": "じょうだん",
        "cleanReading": "じょうだん",
        "romaji": "joudan",
        "meaning": "နောက်ပြောင်ခြင်း"
      }
    ],
    "sentences": [
      {
        "jp": "困ったことがあったら一人で抱え込まず、いつでも私に相談してください。",
        "furigana": "こまった こと が あったら ひとり で かかえこまず、いつ でも わたし に そうだん して ください。",
        "mm": "အခက်အခဲရှိပါက တစ်ယောက်တည်းကြိတ်မခံစားဘဲ အချိန်မရွေး ကျွန်တော့်ထံတိုင်ပင်ပေးပါ။"
      },
      {
        "jp": "彼はいつも面白い冗談を言って、会議室の空気を和ませてくれます。",
        "furigana": "かれ は いつも おもしろい じょうだん を いって、かいぎしつ の くうき を なごませて くれます。",
        "mm": "သူသည် အမြဲတမ်းရယ်စရာဟာသများပြော၍ အစည်းအဝေးခန်း၏အငွေ့အသက်ကို ပေါ့ပါးသွားစေတတ်သည်။"
      }
    ]
  },
  {
    "id": 361,
    "kanji": "格",
    "strokes": 10,
    "onyomi": "カク",
    "kunyomi": "—",
    "english": "character, price, qualification, pass exam",
    "romaji": "kaku seikaku kakaku shikaku goukaku",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "性格",
        "cleanWord": "性格",
        "reading": "せいかく",
        "cleanReading": "せいかく",
        "romaji": "seikaku",
        "meaning": "အကျင့်စရိုက်"
      },
      {
        "word": "価格",
        "cleanWord": "価格",
        "reading": "かかく",
        "cleanReading": "かかく",
        "romaji": "kakaku",
        "meaning": "တန်ဖိုး"
      },
      {
        "word": "資格",
        "cleanWord": "資格",
        "reading": "しかく",
        "cleanReading": "しかく",
        "romaji": "shikaku",
        "meaning": "အရည်အချင်း"
      },
      {
        "word": "(~に)合格(する)",
        "cleanWord": "合格",
        "reading": "(~に)ごうかく(する)",
        "cleanReading": "ごうかく",
        "romaji": "goukaku",
        "meaning": "စာမေးပွဲအောင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "兄と私は顔はよく似ていますが、性格はまったく反対です。",
        "furigana": "あに と わたし は かお は よく にて います が、せいかく は まったく はんたい です。",
        "mm": "အစ်ကိုနှင့်ကျွန်တော်သည် ရုပ်ချင်းအလွန်တူသော်လည်း စိတ်နေသဘောထားမှာ လုံးဝဆန့်ကျင်ဘက်ဖြစ်သည်။"
      },
      {
        "jp": "品質が良くて価格も手ごろなので、この店の靴を愛用しています。",
        "furigana": "ひんしつ が よくて かかく も てごろ なので、この みせ の くつ を あいよう して います。",
        "mm": "အရည်အသွေးကောင်းပြီး ဈေးနှုန်းလည်းသင့်တင့်သောကြောင့် ဤဆိုင်မှဖိနပ်များကို အမြဲဝယ်စီးသည်။"
      }
    ]
  },
  {
    "id": 362,
    "kanji": "少",
    "strokes": 4,
    "onyomi": "ショウ",
    "kunyomi": "すく-ない ・ すこ-し",
    "english": "few, a little, decrease",
    "romaji": "shou sukunai sukoshi genshou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "少ない",
        "cleanWord": "少ない",
        "reading": "すくない",
        "cleanReading": "すくない",
        "romaji": "sukunai",
        "meaning": "နည်းသော"
      },
      {
        "word": "少し",
        "cleanWord": "少し",
        "reading": "すこし",
        "cleanReading": "すこし",
        "romaji": "sukoshi",
        "meaning": "အနည်းငယ်"
      },
      {
        "word": "(~が)減少(する)",
        "cleanWord": "減少",
        "reading": "(~が)げんしょう(する)",
        "cleanReading": "げんしょう",
        "romaji": "genshou",
        "meaning": "လျော့နည်းသည်၊ လျော့ကျသည်"
      }
    ],
    "sentences": [
      {
        "jp": "今日は朝から雨なので、普段より公園を歩く人が少ないです。",
        "furigana": "きょう は あさ から あめ なので、ふだん より こうえん を あるく ひと が すくない です。",
        "mm": "ယနေ့မနက်ကတည်းက မိုးရွာနေသောကြောင့် ပုံမှန်ထက် ပန်းခြံထဲလမ်းလျှောက်သူ နည်းပါးနေသည်။"
      },
      {
        "jp": "毎日少しずつでも復習を続ければ、必ず日本語が上手になります。",
        "furigana": "まいにち すこしずつ でも ふくしゅう を つづければ、かならず にほんご が じょうず に なります。",
        "mm": "နေ့စဉ်အနည်းငယ်စီဖြစ်စေ ပြန်လည်လေ့ကျင့်နေပါက ဂျပန်စာသေချာပေါက် ကျွမ်းကျင်လာမည်။"
      }
    ]
  },
  {
    "id": 363,
    "kanji": "産",
    "strokes": 11,
    "onyomi": "サン",
    "kunyomi": "—",
    "english": "industry, production, souvenir, birthplace",
    "romaji": "san sangyou furansusan seisan sanchi omiyage",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "産業",
        "cleanWord": "産業",
        "reading": "さんぎょう",
        "cleanReading": "さんぎょう",
        "romaji": "sangyou",
        "meaning": "ထုတ်လုပ်မှုလုပ်ငန်း"
      },
      {
        "word": "フランス産",
        "cleanWord": "フランス産",
        "reading": "ふらんすさん",
        "cleanReading": "ふらんすさん",
        "romaji": "furansusan",
        "meaning": "ပြင်သစ်နိုင်ငံထွက်"
      },
      {
        "word": "生産(する)",
        "cleanWord": "生産",
        "reading": "せいさん(する)",
        "cleanReading": "せいさん",
        "romaji": "seisan",
        "meaning": "ထုတ်လုပ်သည်"
      },
      {
        "word": "産地",
        "cleanWord": "産地",
        "reading": "さんち",
        "cleanReading": "さんち",
        "romaji": "sanchi",
        "meaning": "ထွက်ရှိရာဒေသ"
      },
      {
        "word": "お土産",
        "cleanWord": "お土産",
        "reading": "おみやげ",
        "cleanReading": "おみやげ",
        "romaji": "omiyage",
        "meaning": "လက်ဆောင်ပစ္စည်း (ခရီးမှဝယ်လာသော)"
      }
    ],
    "sentences": [
      {
        "jp": "自動車や電子機器は、日本を代表する重要な産業の一つです。",
        "furigana": "じどうしゃ や でんし きき は、にほん を だいひょう する じゅうよう な さんぎょう の ひとつ です。",
        "mm": "မော်တော်ကားနှင့် အီလက်ထရွန်နစ်ပစ္စည်းများသည် ဂျပန်နိုင်ငံကို ကိုယ်စားပြုသော အရေးကြီးစက်မှုလုပ်ငန်းတစ်ခုဖြစ်သည်။"
      },
      {
        "jp": "パーティーのために、フランス産のチーズとワインを買ってきました。",
        "furigana": "ぱーてぃー の ため に、ふらんすさん の ちーず と わいん を かって きました。",
        "mm": "ပါတီပွဲအတွက် ပြင်သစ်နိုင်ငံထွက် ချိစ်နှင့် ဝိုင်ကို ဝယ်ယူလာခဲ့သည်။"
      }
    ]
  },
  {
    "id": 364,
    "kanji": "製",
    "strokes": 14,
    "onyomi": "セイ",
    "kunyomi": "—",
    "english": "manufactured, product, made in Japan",
    "romaji": "sei seihin nihonsei",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "製品",
        "cleanWord": "製品",
        "reading": "せいひん",
        "cleanReading": "せいひん",
        "romaji": "seihin",
        "meaning": "ထုတ်ကုန်၊ ကုန်ချော"
      },
      {
        "word": "日本製",
        "cleanWord": "日本製",
        "reading": "にほんせい",
        "cleanReading": "にほんせい",
        "romaji": "nihonsei",
        "meaning": "ဂျပန်နိုင်ငံထုတ် (Made in Japan)"
      }
    ],
    "sentences": [
      {
        "jp": "この会社の家電製品は丈夫で長持ちするので、世界中で人気があります。",
        "furigana": "この かいしゃ の かでん せいひん は じょうぶ で ながもち する ので、せかいじゅう で にんき が あります。",
        "mm": "ဤကုမ္ပဏီ၏ အိမ်သုံးလျှပ်စစ်ထုတ်ကုန်များသည် ခိုင်ခံ့ကြာရှည်ခံသောကြောင့် တစ်ကမ္ဘာလုံးတွင် လူကြိုက်များသည်။"
      },
      {
        "jp": "旅行のお土産に品質の高い日本製のカメラを買いました。",
        "furigana": "りょこう の おみやげ に ひんしつ の たかい にほんせい の かめら を かいました。",
        "mm": "ခရီးသွားအမှတ်တရအဖြစ် အရည်အသွေးမြင့် ဂျပန်နိုင်ငံထုတ် ကင်မရာတစ်လုံး ဝယ်ယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 365,
    "kanji": "造",
    "strokes": 10,
    "onyomi": "ゾウ",
    "kunyomi": "つく-る",
    "english": "make, build, manufacture",
    "romaji": "zou tsukuru seizou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "造る",
        "cleanWord": "造る",
        "reading": "つくる",
        "cleanReading": "つくる",
        "romaji": "tsukuru",
        "meaning": "တည်ဆောက်ပြုလုပ်သည်"
      },
      {
        "word": "製造(する)",
        "cleanWord": "製造",
        "reading": "せいぞう(する)",
        "cleanReading": "せいぞう",
        "romaji": "seizou",
        "meaning": "ကုန်ထုတ်လုပ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "伝統的な方法で美味しいみそやしょう油を造る工場を見学しました。",
        "furigana": "でんとうてき な ほうほう で おいしい みそ や しょうゆ を つくる こうじょう を けんがく しました。",
        "mm": "ရိုးရာနည်းလမ်းဖြင့် အရသာရှိသောမီဆိုနှင့် ပဲငံပြာရည်ထုတ်လုပ်သည့် စက်ရုံသို့ သွားရောက်လေ့လာခဲ့သည်။"
      },
      {
        "jp": "この工場では最新のロボットを使って自動車の部品を製造しています。",
        "furigana": "この こうじょう では さいしん の ろぼっと を つかって じどうしゃ の ぶひん を せいぞう して います。",
        "mm": "ဤစက်ရုံတွင် နောက်ဆုံးပေါ်စက်ရုပ်များအသုံးပြု၍ မော်တော်ကားအစိတ်အပိုင်းများ ထုတ်လုပ်နေသည်။"
      }
    ]
  },
  {
    "id": 366,
    "kanji": "労",
    "strokes": 7,
    "onyomi": "ロウ",
    "kunyomi": "—",
    "english": "labor, hardship, fatigue",
    "romaji": "rou kurou hirou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "苦労(する)",
        "cleanWord": "苦労",
        "reading": "くろう(する)",
        "cleanReading": "くろう",
        "romaji": "kurou",
        "meaning": "ဆင်းရဲပင်ပန်းသည်၊ ဒုက္ခခံသည်"
      },
      {
        "word": "疲労(する)",
        "cleanWord": "疲労",
        "reading": "ひろう(する)",
        "cleanReading": "ひろう",
        "romaji": "hirou",
        "meaning": "မောပန်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "日本に来たばかりのころは言葉が通じず苦労しましたが、今は楽しいです。",
        "furigana": "にほん に きた ばかり の ころ は ことば が つうじず くろう しました が、いま は たのしい です。",
        "mm": "ဂျပန်သို့ရောက်ခါစက ဘာသာစကားမပေါက်၍ အခက်အခဲကြုံခဲ့ရသော်လည်း ယခုအခါ ပျော်ရွှင်နေပြီ။"
      },
      {
        "jp": "一週間の疲労を取るため、日曜日は温泉でゆっくり休みました。",
        "furigana": "いっしゅうかん の ひろう を とる ため、にちようび は おんせん で ゆっくり やすみました。",
        "mm": "တစ်ပတ်တာပင်ပန်းနွမ်းနယ်မှုကို ဖြေဖျောက်ရန် တနင်္ဂနွေနေ့တွင် ရေပူစမ်း၌ အေးအေးဆေးဆေး အနားယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 367,
    "kanji": "働",
    "strokes": 13,
    "onyomi": "ドウ",
    "kunyomi": "はたら-く",
    "english": "work, labor, worker",
    "romaji": "dou hataraku roudou roudousha",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "働く",
        "cleanWord": "働く",
        "reading": "はたらく",
        "cleanReading": "はたらく",
        "romaji": "hataraku",
        "meaning": "အလုပ်လုပ်သည် (ကာယ)"
      },
      {
        "word": "労働(する)",
        "cleanWord": "労働",
        "reading": "ろうどう(する)",
        "cleanReading": "ろうどう",
        "romaji": "roudou",
        "meaning": "အလုပ်လုပ်သည်"
      },
      {
        "word": "労働者",
        "cleanWord": "労働者",
        "reading": "ろうどうしゃ",
        "cleanReading": "ろうどうしゃ",
        "romaji": "roudousha",
        "meaning": "အလုပ်သမား"
      }
    ],
    "sentences": [
      {
        "jp": "大学の授業がない週末は、駅前のカフェでアルバイトとして働くのが楽しいです。",
        "furigana": "だいがく の じゅぎょう が ない しゅうまつ は、えきまえ の かふぇ で あるばいと として はたらく の が たのしい です。",
        "mm": "တက္ကသိုလ်အတန်းမရှိသော စနေတနင်္ဂနွေတွင် ဘူတာရှေ့ကော်ဖီဆိုင်၌ အချိန်ပိုင်းအလုပ်လုပ်ရသည်မှာ ပျော်စရာကောင်းသည်။"
      },
      {
        "jp": "法律では、一日の労働時間や休日のルールがきちんと定められています。",
        "furigana": "ほうりつ では、いちにち の ろうどう じかん や きゅうじつ の るーる が きちんと さだめられて います。",
        "mm": "ဥပဒေတွင် တစ်နေ့တာအလုပ်ချိန်နှင့် အားလပ်ရက်စည်းမျဉ်းများကို တိကျစွာသတ်မှတ်ထားသည်။"
      }
    ]
  },
  {
    "id": 368,
    "kanji": "商",
    "strokes": 11,
    "onyomi": "ショウ",
    "kunyomi": "—",
    "english": "product, merchandise, commerce, business",
    "romaji": "shou shouhin shougyou shoubai",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "商品",
        "cleanWord": "商品",
        "reading": "しょうひん",
        "cleanReading": "しょうひん",
        "romaji": "shouhin",
        "meaning": "ကုန်ပစ္စည်း"
      },
      {
        "word": "商業",
        "cleanWord": "商業",
        "reading": "しょうぎょう",
        "cleanReading": "しょうぎょう",
        "romaji": "shougyou",
        "meaning": "ကုန်သွယ်မှု၊ အရောင်းအဝယ်လုပ်ငန်း"
      },
      {
        "word": "商売",
        "cleanWord": "商売",
        "reading": "しょうばい",
        "cleanReading": "しょうばい",
        "romaji": "shoubai",
        "meaning": "အရောင်းအဝယ်"
      }
    ],
    "sentences": [
      {
        "jp": "新発売の商品が棚に並んだので、さっそく一つ買ってみました。",
        "furigana": "しんはつばい の しょうひん が たな に ならんだ ので、さっそく ひとつ かって みました。",
        "mm": "အသစ်ထွက်ရှိသောကုန်ပစ္စည်း စင်ပေါ်တင်ထားပြီဖြစ်သဖြင့် ချက်ချင်းတစ်ခု ဝယ်စမ်းကြည့်လိုက်သည်။"
      },
      {
        "jp": "この駅前は百貨店や飲食店が集まる活気のある商業地域です。",
        "furigana": "この えきまえ は ひゃっかてん や いんしょくてん が あつまる かっき の ある しょうぎょう ちいき です。",
        "mm": "ဤဘူတာရှေ့သည် ကုန်တိုက်ကြီးများနှင့် စားသောက်ဆိုင်များစုဝေးနေသော စည်ကားသည့် စီးပွားရေးရပ်ကွက်ဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 369,
    "kanji": "首",
    "strokes": 9,
    "onyomi": "シュ",
    "kunyomi": "くび",
    "english": "neck, wrist, capital city, prime minister",
    "romaji": "shu kubi tekubi shuto shushou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "首",
        "cleanWord": "首",
        "reading": "くび",
        "cleanReading": "くび",
        "romaji": "kubi",
        "meaning": "လည်ပင်း"
      },
      {
        "word": "手首",
        "cleanWord": "手首",
        "reading": "てくび",
        "cleanReading": "てくび",
        "romaji": "tekubi",
        "meaning": "လက်ကောက်ဝတ်"
      },
      {
        "word": "首都",
        "cleanWord": "首都",
        "reading": "しゅと",
        "cleanReading": "しゅと",
        "romaji": "shuto",
        "meaning": "မြို့တော်"
      },
      {
        "word": "首相",
        "cleanWord": "首相",
        "reading": "しゅしょう",
        "cleanReading": "しゅしょう",
        "romaji": "shushou",
        "meaning": "ဝန်ကြီးချုပ်"
      }
    ],
    "sentences": [
      {
        "jp": "冬はマフラーで首を温めると、体全体がポカポカしてきます。",
        "furigana": "ふゆ は まふらー で くび を あたためる と、からだ ぜんたい が ぽかぽか して きます。",
        "mm": "ဆောင်းရာသီတွင် မာဖလာဖြင့် လည်ပင်းကိုနွေးအောင်ပတ်ထားပါက တစ်ကိုယ်လုံးနွေးထွေးလာသည်။"
      },
      {
        "jp": "重いフライパンを振りすぎて、右の手首が少し痛くなりました。",
        "furigana": "おもい ふらいぱん を ふりすぎて、みぎ の てくび が すこし いたく なりました。",
        "mm": "လေးလံသောဒယ်အိုးကို အလွန်အကျွံကိုင်မိသဖြင့် ညာဘက်လက်ကောက်ဝတ် အနည်းငယ်နာလာခဲ့သည်။"
      }
    ]
  },
  {
    "id": 370,
    "kanji": "都",
    "strokes": 11,
    "onyomi": "ト ・ ツ",
    "kunyomi": "—",
    "english": "metropolis, city, Tokyo, convenience",
    "romaji": "to tsu toshi tokai toukyouto todoufuken tsugou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "都市",
        "cleanWord": "都市",
        "reading": "とし",
        "cleanReading": "とし",
        "romaji": "toshi",
        "meaning": "မြို့ကြီး"
      },
      {
        "word": "都会",
        "cleanWord": "都会",
        "reading": "とかい",
        "cleanReading": "とかい",
        "romaji": "tokai",
        "meaning": "မြို့ကြီးပြကြီး"
      },
      {
        "word": "東京都",
        "cleanWord": "東京都",
        "reading": "とうきょうと",
        "cleanReading": "とうきょうと",
        "romaji": "toukyouto",
        "meaning": "တိုကျိုမြို့"
      },
      {
        "word": "都道府県",
        "cleanWord": "都道府県",
        "reading": "とどうふけん",
        "cleanReading": "とどうふけん",
        "romaji": "todoufuken",
        "meaning": "ဂျပန်မှပြည်နယ်ခရိုင်စီရင်စု"
      },
      {
        "word": "都合",
        "cleanWord": "都合",
        "reading": "つごう",
        "cleanReading": "つごう",
        "romaji": "tsugou",
        "meaning": "အခြေအနေ"
      }
    ],
    "sentences": [
      {
        "jp": "東京や大阪のような大きな都市は、交通網がとても発達しています。",
        "furigana": "とうきょう や おおさか の よう な おおきな とし は、こうつうもう が とても はったつ して います。",
        "mm": "တိုကျိုနှင့် အိုဆာကာကဲ့သို့သော မြို့ကြီးများတွင် လမ်းပန်းဆက်သွယ်ရေးကွန်ရက် အလွန်ဖွံ့ဖြိုးတိုးတက်သည်။"
      },
      {
        "jp": "都会の便利な暮らしも良いですが、時々静かな田舎が恋しくなります。",
        "furigana": "とかい の べんり な くらし も よい です が、ときどき しずか な いなか が こいしく なります。",
        "mm": "မြို့ကြီးပြကြီး၏ အဆင်ပြေသောနေထိုင်မှုလည်း ကောင်းမွန်သော်လည်း တစ်ခါတစ်ရံ တိတ်ဆိတ်သောကျေးလက်ကို လွမ်းဆွတ်မိသည်။"
      }
    ]
  },
  {
    "id": 371,
    "kanji": "平",
    "strokes": 5,
    "onyomi": "ヘイ",
    "kunyomi": "—",
    "english": "peace, weekday, average, fair",
    "romaji": "hei heiwa heijitsu heikin kouhei",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "平和",
        "cleanWord": "平和",
        "reading": "へいわ",
        "cleanReading": "へいわ",
        "romaji": "heiwa",
        "meaning": "ငြိမ်းချမ်းရေး"
      },
      {
        "word": "平日",
        "cleanWord": "平日",
        "reading": "へいじつ",
        "cleanReading": "へいじつ",
        "romaji": "heijitsu",
        "meaning": "ရိုးရိုးရက်၊ ကြားရက် (တနင်္လာမှသောကြာ)"
      },
      {
        "word": "平均",
        "cleanWord": "平均",
        "reading": "へいきん",
        "cleanReading": "へいきん",
        "romaji": "heikin",
        "meaning": "ပျမ်းမျှခြင်း"
      },
      {
        "word": "公平(な)",
        "cleanWord": "公平",
        "reading": "こうへい(な)",
        "cleanReading": "こうへい",
        "romaji": "kouhei",
        "meaning": "တရားမျှတသော"
      }
    ],
    "sentences": [
      {
        "jp": "世界中の子どもたちが笑顔で暮らせる平和な社会を願っています。",
        "furigana": "せかいじゅう の こどもたち が えがお で くらせる へいわ な しゃかい を ねがって います。",
        "mm": "ကမ္ဘာတစ်ဝန်းရှိ ကလေးများ အပြုံးမျက်နှာဖြင့်နေထိုင်နိုင်သော ငြိမ်းချမ်းသည့်လူ့အဖွဲ့အစည်းကို ဆုတောင်းမိသည်။"
      },
      {
        "jp": "人気のテーマパークは週末より平日のほうが待ち時間が短いです。",
        "furigana": "にんき の てーまぱーく は しゅうまつ より へいじつ の ほう が まちじかん が みじかい です。",
        "mm": "လူကြိုက်များသော ကစားကွင်းသည် စနေတနင်္ဂနွေထက် ကြားရက်များတွင် စောင့်ဆိုင်းချိန် ပိုတိုတောင်းသည်။"
      }
    ]
  },
  {
    "id": 372,
    "kanji": "経",
    "strokes": 11,
    "onyomi": "ケイ",
    "kunyomi": "た-つ",
    "english": "pass (time), experience",
    "romaji": "kei tatsu keiken",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "(~が)経つ",
        "cleanWord": "経つ",
        "reading": "(~が)たつ",
        "cleanReading": "たつ",
        "romaji": "tatsu",
        "meaning": "ကြာညောင်းသည်"
      },
      {
        "word": "経験(する)",
        "cleanWord": "経験",
        "reading": "けいけん(する)",
        "cleanReading": "けいけん",
        "romaji": "keiken",
        "meaning": "အတွေ့အကြုံယူသည်"
      }
    ],
    "sentences": [
      {
        "jp": "日本に来てから早くも三年が経つので、来年はN2に挑戦したいです。",
        "furigana": "にほん に きて から はやくも さんねん が たつ ので、らいねん は えぬに に ちょうせん したい です。",
        "mm": "ဂျပန်သို့ရောက်ရှိသည်မှာ သုံးနှစ်ပင်ပြည့်တော့မည်ဖြစ်၍ လာမည့်နှစ်တွင် N2 ဖြေဆိုစိန်ခေါ်ချင်သည်။"
      },
      {
        "jp": "海外での留学生活は、私の人生にとってかけがえのない経験になりました。",
        "furigana": "かいがい で の りゅうがく せいかつ は、わたし の じんせい にとって かけがえ の ない けいけん に なりました。",
        "mm": "နိုင်ငံခြားပညာတော်သင်ဘဝသည် ကျွန်တော့်ဘဝအတွက် အစားထိုးမရသော အဖိုးတန်အတွေ့အကြုံ ဖြစ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 373,
    "kanji": "済",
    "strokes": 11,
    "onyomi": "サイ ・ ザイ",
    "kunyomi": "す-む",
    "english": "finish, end, economy",
    "romaji": "sai zai sumu keizai",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "(~が)済む",
        "cleanWord": "済む",
        "reading": "(~が)すむ",
        "cleanReading": "すむ",
        "romaji": "sumu",
        "meaning": "ပြီးဆုံးသည်"
      },
      {
        "word": "経済",
        "cleanWord": "経済",
        "reading": "けいざい",
        "cleanReading": "けいざい",
        "romaji": "keizai",
        "meaning": "စီးပွားရေး"
      }
    ],
    "sentences": [
      {
        "jp": "大事な用事が午前中にすべて済むので、午後はゆっくり買い物できます。",
        "furigana": "だいじ な ようじ が ごぜんちゅう に すべて すむ ので、ごご は ゆっくり かいもの できます。",
        "mm": "အရေးကြီးကိစ္စများအားလုံး မနက်ပိုင်းတွင်ပြီးစီးသွားမည်ဖြစ်၍ မွန်းလွဲပိုင်း၌ အေးအေးဆေးဆေး ဈေးဝယ်နိုင်မည်။"
      },
      {
        "jp": "新聞の経済欄を毎日読むようにして、社会の流れを学んでいます。",
        "furigana": "しんぶん の けいざいらん を まいにち よむ よう に して、しゃかい の ながれ を まなんで います。",
        "mm": "သတင်းစာ၏ စီးပွားရေးကဏ္ဍကို နေ့စဉ်ဖတ်ရှု၍ လူမှုစီးပွားရေးအခြေအနေများကို လေ့လာနေသည်။"
      }
    ]
  },
  {
    "id": 374,
    "kanji": "成",
    "strokes": 6,
    "onyomi": "セイ",
    "kunyomi": "—",
    "english": "grow, adult, succeed, complete",
    "romaji": "sei seichou seijin seikou kansei",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "成長(する)",
        "cleanWord": "成長",
        "reading": "せいちょう",
        "cleanReading": "せいちょう",
        "romaji": "seichou",
        "meaning": "ကြီးထွားလာသည်"
      },
      {
        "word": "成人",
        "cleanWord": "成人",
        "reading": "せいじん",
        "cleanReading": "せいじん",
        "romaji": "seijin",
        "meaning": "အရွယ်ရောက်သူ၊ လူပြည့်ပြီးသူ"
      },
      {
        "word": "成功(する)",
        "cleanWord": "成功",
        "reading": "せいこう(する)",
        "cleanReading": "せいこう",
        "romaji": "seikou",
        "meaning": "အောင်မြင်သည်"
      },
      {
        "word": "完成(する)",
        "cleanWord": "完成",
        "reading": "かんせい(する)",
        "cleanReading": "かんせい",
        "romaji": "kansei",
        "meaning": "ပြီးမြောက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "久しぶりに会った弟が背も高くなり、立派に成長していて驚きました。",
        "furigana": "ひさしぶり に あった おとうと が せ も たかく なり、りっぱ に せいちょう して いて おどろきました。",
        "mm": "မတွေ့တာကြာပြီဖြစ်သော ညီလေးသည် အရပ်ရှည်ပြီး ကောင်းမွန်စွာကြီးပြင်းလာသည်ကိုမြင်၍ အံ့ဩသွားခဲ့သည်။"
      },
      {
        "jp": "日本では一月の第二月曜日に二十歳の門出を祝う成人の日があります。",
        "furigana": "にほん では いちがつ の だいに げつようび に はたち の かどで を いわう せいじん の ひ が あります。",
        "mm": "ဂျပန်နိုင်ငံတွင် ဇန်နဝါရီလ ဒုတိယတနင်္လာနေ့၌ အသက် ၂၀ ပြည့် လူလားမြောက်ခြင်းနေ့ကို ကျင်းပကြသည်။"
      }
    ]
  },
  {
    "id": 375,
    "kanji": "輸",
    "strokes": 16,
    "onyomi": "ユ",
    "kunyomi": "—",
    "english": "export, import, transport",
    "romaji": "yu yushutsu yunyuu yushutsunyuu yusou",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "輸出(する)",
        "cleanWord": "輸出",
        "reading": "ゆしゅつ(する)",
        "cleanReading": "ゆしゅつ",
        "romaji": "yushutsu",
        "meaning": "တင်ပို့သည်"
      },
      {
        "word": "輸入(する)",
        "cleanWord": "輸入",
        "reading": "ゆにゅう(する)",
        "cleanReading": "ゆにゅう",
        "romaji": "yunyuu",
        "meaning": "တင်သွင်းသည်"
      },
      {
        "word": "輸出入",
        "cleanWord": "輸出入",
        "reading": "ゆしゅつにゅう",
        "cleanReading": "ゆしゅつにゅう",
        "romaji": "yushutsunyuu",
        "meaning": "တင်ပို့တင်သွင်းခြင်း"
      },
      {
        "word": "輸送(する)",
        "cleanWord": "輸送",
        "reading": "ゆそう(する)",
        "cleanReading": "ゆそう",
        "romaji": "yusou",
        "meaning": "သယ်ယူပို့ဆောင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "日本は高品質な自動車や精密機械を世界各国へ輸出しています。",
        "furigana": "にほん は こうひんしつ な じどうしゃ や せいみつ きかい を せかい かっこく へ ゆしゅつ して います。",
        "mm": "ဂျပန်နိုင်ငံသည် အရည်အသွေးမြင့် မော်တော်ကားနှင့် တိကျစက်ကိရိယာများကို ကမ္ဘာ့နိုင်ငံအသီးသီးသို့ တင်ပို့ရောင်းချသည်။"
      },
      {
        "jp": "この店では東南アジアから輸入した新鮮なフルーツを売っています。",
        "furigana": "この みせ では とうなん あじあ から ゆにゅう した しんせん な ふるーつ を うって います。",
        "mm": "ဤဆိုင်တွင် အရှေ့တောင်အာရှမှ တင်သွင်းသော လတ်ဆတ်သည့်သစ်သီးများကို ရောင်းချသည်။"
      }
    ]
  },
  {
    "id": 376,
    "kanji": "貿",
    "strokes": 12,
    "onyomi": "ボウ",
    "kunyomi": "—",
    "english": "foreign trade, commerce",
    "romaji": "bou boueki",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "貿易",
        "cleanWord": "貿易",
        "reading": "ぼうえき",
        "cleanReading": "ぼうえき",
        "romaji": "boueki",
        "meaning": "ကူးသန်းရောင်းဝယ်ရေး"
      }
    ],
    "sentences": [
      {
        "jp": "大学を卒業したら、日本とミャンマーを結ぶ貿易会社で働きたいです。",
        "furigana": "だいがく を そつぎょう したら、にほん と みゃんまー を むすぶ ぼうえき がいしゃ で はたらきたい です。",
        "mm": "တက္ကသိုလ်ဘွဲ့ရပြီးပါက ဂျပန်နှင့်မြန်မာကို ချိတ်ဆက်ပေးသော ကုန်သွယ်ရေးကုမ္ပဏီတွင် အလုပ်လုပ်လိုသည်။"
      },
      {
        "jp": "港の発展とともに、近隣諸国との貿易がますます盛んになりました。",
        "furigana": "みなと の はってん と とも に、きんりん しょこく と の ぼうえき が ますます さかん に なりました。",
        "mm": "ဆိပ်ကမ်းဖွံ့ဖြိုးတိုးတက်လာသည်နှင့်အမျှ အိမ်နီးချင်းနိုင်ငံများနှင့် ကုန်သွယ်ရေး ပိုမိုထွန်းကားလာသည်။"
      }
    ]
  },
  {
    "id": 377,
    "kanji": "易",
    "strokes": 8,
    "onyomi": "エキ",
    "kunyomi": "やさ-しい",
    "english": "easy, simple, trade",
    "romaji": "eki yasashii youi",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "易しい",
        "cleanWord": "易しい",
        "reading": "やさしい",
        "cleanReading": "やさしい",
        "romaji": "yasashii",
        "meaning": "လွယ်ကူသော"
      },
      {
        "word": "容易(な)",
        "cleanWord": "容易",
        "reading": "ようい(な)",
        "cleanReading": "ようい",
        "romaji": "youi",
        "meaning": "လွယ်ကူသော"
      }
    ],
    "sentences": [
      {
        "jp": "初級の学習者にも読みやすいように、易しい日本語で書かれています。",
        "furigana": "しょきゅう の がくしゅうしゃ にも よみやすい よう に、やさしい にほんご で かかれて います。",
        "mm": "အခြေခံလေ့လာသူများပင် ဖတ်ရလွယ်ကူစေရန် ရိုးရှင်းလွယ်ကူသော ဂျပန်ဘာသာဖြင့် ရေးသားထားသည်။"
      },
      {
        "jp": "この新しいソフトは操作が容易なので、初心者でもすぐ覚えられます。",
        "furigana": "この あたらしい そふと は そうさ が ようい なので、しょしんしゃ でも すぐ おぼえられます。",
        "mm": "ဤဆော့ဖ်ဝဲအသစ်သည် အသုံးပြုရလွယ်ကူသောကြောင့် အစပြုသူများပင် ချက်ချင်းမှတ်မိနိုင်သည်။"
      }
    ]
  },
  {
    "id": 378,
    "kanji": "盛",
    "strokes": 11,
    "onyomi": "—",
    "kunyomi": "さか-ん ・ も-る",
    "english": "prosperous, popular, large serving",
    "romaji": "sakan moru oomori",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "盛ん(な)",
        "cleanWord": "盛ん",
        "reading": "さかん(な)",
        "cleanReading": "さかん",
        "romaji": "sakan",
        "meaning": "ထွန်းကားသော"
      },
      {
        "word": "大盛り",
        "cleanWord": "大盛り",
        "reading": "おおもり",
        "cleanReading": "おおもり",
        "romaji": "oomori",
        "meaning": "ပွဲကြီး (ထမင်း၊ ဟင်း)"
      }
    ],
    "sentences": [
      {
        "jp": "この地方では昔からりんごやぶどうの果物栽培がとても盛んです。",
        "furigana": "この ちほう では むかし から りんご や ぶどう の くだもの さいばい が とても さかん です。",
        "mm": "ဤဒေသတွင် ရှေးယခင်ကတည်းက ပန်းသီးနှင့်စပျစ်သီး စိုက်ပျိုးရေးလုပ်ငန်း အလွန်ထွန်းကားသည်။"
      },
      {
        "jp": "お腹がすごく空いていたので、ラーメンを大盛りで注文しました。",
        "furigana": "おなか が すごく すいて いた ので、らーめん を おおもり で ちゅうもん しました。",
        "mm": "ဗိုက်အလွန်ဆာနေသောကြောင့် ရာမန်ခေါက်ဆွဲကို ပွဲကြီးမှာစားလိုက်သည်။"
      }
    ]
  },
  {
    "id": 379,
    "kanji": "営",
    "strokes": 12,
    "onyomi": "エイ",
    "kunyomi": "—",
    "english": "business, open for business, management",
    "romaji": "ei eigyou keiei",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "営業(する)",
        "cleanWord": "営業",
        "reading": "えいぎょう(する)",
        "cleanReading": "えいぎょう",
        "romaji": "eigyou",
        "meaning": "အရောင်းအဝယ်လုပ်ခြင်း"
      },
      {
        "word": "経営(する)",
        "cleanWord": "経営",
        "reading": "けいえい(する)",
        "cleanReading": "けいえい",
        "romaji": "keiei",
        "meaning": "စီးပွားစီမံသည်၊ စီမံအုပ်ချုပ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "このレストランは朝七時から夜十一時まで毎日営業しています。",
        "furigana": "この れすとらん は あさ しちじ から よる じゅういちじ まで まいにち えいぎょう して います。",
        "mm": "ဤစားသောက်ဆိုင်သည် မနက် ၇ နာရီမှ ည ၁၁ နာရီအထိ နေ့စဉ်ဖွင့်လှစ်ရောင်းချသည်။"
      },
      {
        "jp": "伯父は駅の近くで三十年以上小さな書店を経営しています。",
        "furigana": "おじ は えき の ちかく で さんじゅうねん いじょう ちいさな しょてん を けいえい して います。",
        "mm": "ဦးလေးသည် ဘူတာအနီးတွင် နှစ်ပေါင်း ၃၀ ကျော်ကြာ စာအုပ်ဆိုင်ငယ်တစ်ဆိုင် ဖွင့်လှစ်စီမံလုပ်ကိုင်နေသည်။"
      }
    ]
  },
  {
    "id": 380,
    "kanji": "第",
    "strokes": 11,
    "onyomi": "ダイ",
    "kunyomi": "—",
    "english": "number, ordinal prefix, first",
    "romaji": "dai daiichi",
    "category": "Work, Business & Economy",
    "categoryJp": "仕事・経済・貿易",
    "categoryMm": "အလုပ်အကိုင်၊ စီးပွားရေးနှင့် ကုန်သွယ်ရေး",
    "vocab": [
      {
        "word": "第一",
        "cleanWord": "第一",
        "reading": "だいいち",
        "cleanReading": "だいいち",
        "romaji": "daiichi",
        "meaning": "ပထမ၊ အရေးကြီးသောအရာ"
      },
      {
        "word": "第~",
        "cleanWord": "第",
        "reading": "だい~",
        "cleanReading": "だい",
        "romaji": "dai",
        "meaning": "နံပါတ်.....မြောက် (ပထမ၊ ဒုတိယ....)"
      }
    ],
    "sentences": [
      {
        "jp": "どんなに忙しい仕事でも、健康と安全を第一に考えるべきです。",
        "furigana": "どんなに いそがしい しごと でも、けんこう と あんぜん を だいいち に かんがえる べき です。",
        "mm": "မည်မျှပင်အလုပ်များစေကာမူ ကျန်းမာရေးနှင့် ဘေးကင်းရေးကို ပထမဦးစားပေးအဖြစ် စဉ်းစားသင့်သည်။"
      },
      {
        "jp": "今日の授業では、教科書の第三章にある例文を音読しました。",
        "furigana": "きょう の じゅぎょう では、きょうかしょ の だいさんしょう に ある れいぶん を おんどく しました。",
        "mm": "ယနေ့အတန်းတွင် ကျောင်းသုံးစာအုပ် အခန်း ၃ ရှိ ဥပမာဝါကျများကို အသံထွက်ဖတ်ခဲ့ကြသည်။"
      }
    ]
  },
  {
    "id": 381,
    "kanji": "個",
    "strokes": 10,
    "onyomi": "コ",
    "kunyomi": "—",
    "english": "counter for small items, individual, personal",
    "romaji": "ko kosuu kojin kojinteki kosei",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "~個",
        "cleanWord": "個",
        "reading": "~こ",
        "cleanReading": "こ",
        "romaji": "ko",
        "meaning": ".......ခု (သေးသည့်ပစ္စည်းကိုရေတွက်ခြင်း)"
      },
      {
        "word": "個数",
        "cleanWord": "個数",
        "reading": "こすう",
        "cleanReading": "こすう",
        "romaji": "kosuu",
        "meaning": "အခုအရေအတွက်၊ အလုံးအရေအတွက်"
      },
      {
        "word": "個人",
        "cleanWord": "個人",
        "reading": "こじん",
        "cleanReading": "こじん",
        "romaji": "kojin",
        "meaning": "တစ်ဦးတည်း၊ ပုဂ္ဂလိက"
      },
      {
        "word": "個人的(な)",
        "cleanWord": "個人的",
        "reading": "こじんてき(な)",
        "cleanReading": "こじんてき",
        "romaji": "kojinteki",
        "meaning": "ကိုယ်ရေးကိုယ်တာနှင့်ဆိုင်သော"
      },
      {
        "word": "個性",
        "cleanWord": "個性",
        "reading": "こせい",
        "cleanReading": "こせい",
        "romaji": "kosei",
        "meaning": "ကိုယ်ရေးကိုယ်သွေး"
      }
    ],
    "sentences": [
      {
        "jp": "スーパーで旬の甘いみかんを五個買って帰りました。",
        "furigana": "すーぱー で しゅん の あまい みかん を ごこ かって かえりました。",
        "mm": "စူပါမားကတ်မှ ရာသီပေါ်ချိုမြိန်သော လိမ္မော်သီး ၅ လုံး ဝယ်ပြန်လာခဲ့သည်။"
      },
      {
        "jp": "注文する前に、必要な材料の個数をメモに書き出しました。",
        "furigana": "ちゅうもん する まえ に、ひつよう な ざいりょう の こすう を めも に かきだしました。",
        "mm": "မမှာယူမီ လိုအပ်သောပစ္စည်းအရေအတွက်ကို မှတ်စုစာရွက်ပေါ်တွင် ချရေးထားလိုက်သည်။"
      }
    ]
  },
  {
    "id": 382,
    "kanji": "政",
    "strokes": 9,
    "onyomi": "セイ",
    "kunyomi": "—",
    "english": "politics, politician, government",
    "romaji": "sei seiji seijika",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "政治",
        "cleanWord": "政治",
        "reading": "せいじ",
        "cleanReading": "せいじ",
        "romaji": "seiji",
        "meaning": "နိုင်ငံရေး"
      },
      {
        "word": "政治家",
        "cleanWord": "政治家",
        "reading": "せいじか",
        "cleanReading": "せいじか",
        "romaji": "seijika",
        "meaning": "နိုင်ငံရေးသမား"
      }
    ],
    "sentences": [
      {
        "jp": "選挙が近づくと、テレビや新聞で政治のニュースが増えてきます。",
        "furigana": "せんきょ が ちかづく と、てれび や しんぶん で せいじ の にゅーす が ふえて きます。",
        "mm": "ရွေးကောက်ပွဲနီးလာသည့်အခါ တီဗီနှင့်သတင်းစာများတွင် နိုင်ငံရေးသတင်းများ များပြားလာသည်။"
      },
      {
        "jp": "市民の暮らしを良くするために、政治家は国民の声に耳を傾ける必要があります。",
        "furigana": "しみん の くらし を よく する ため に、せいじか は こくみん の こえ に みみ を かたむける ひつよう が あります。",
        "mm": "ပြည်သူများ၏နေထိုင်မှုဘဝ တိုးတက်စေရန် နိုင်ငံရေးသမားများသည် ပြည်သူ့အသံကို နားထောင်ရန်လိုအပ်သည်။"
      }
    ]
  },
  {
    "id": 383,
    "kanji": "税",
    "strokes": 12,
    "onyomi": "ゼイ",
    "kunyomi": "—",
    "english": "tax, tax included, consumption tax",
    "romaji": "zei zeikin zeikomi shouhizei",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "税金",
        "cleanWord": "税金",
        "reading": "ぜいきん",
        "cleanReading": "ぜいきん",
        "romaji": "zeikin",
        "meaning": "အခွန်ငွေ"
      },
      {
        "word": "税込 / 税込み",
        "cleanWord": "税込",
        "reading": "ぜいこみ",
        "cleanReading": "ぜいこみ",
        "romaji": "zeikomi",
        "meaning": "အခွန်ငွေပါပြီး"
      },
      {
        "word": "消費税",
        "cleanWord": "消費税",
        "reading": "しょうひぜい",
        "cleanReading": "しょうひぜい",
        "romaji": "shouhizei",
        "meaning": "စားသုံးသူ၊ ဝယ်သူမှပေးရသောအဓွန်ငွေ (အခွန်ငွေ)"
      }
    ],
    "sentences": [
      {
        "jp": "私たちが納めた税金は、道路や学校、図書館などの整備に使われます。",
        "furigana": "わたしたち が おさめた ぜいきん は、どうろ や がっこう、としょかん など の せいび に つかわれます。",
        "mm": "ကျွန်ုပ်တို့ပေးဆောင်သော အခွန်ငွေများကို လမ်း၊ ကျောင်းနှင့် စာကြည့်တိုက်များ တည်ဆောက်ထိန်းသိမ်းရာတွင် အသုံးပြုသည်။"
      },
      {
        "jp": "このパンの値段は税込で二百二十円です。",
        "furigana": "この ぱん の ねだん は ぜいこみ で にひゃくにじゅうえん です。",
        "mm": "ဤပေါင်မုန့်၏ဈေးနှုန်းမှာ အခွန်အပါအဝင် ယန်း ၂၂၀ ဖြစ်ပါသည်။"
      }
    ]
  },
  {
    "id": 384,
    "kanji": "議",
    "strokes": 20,
    "onyomi": "ギ",
    "kunyomi": "—",
    "english": "member of parliament, meeting, chairperson, Diet",
    "romaji": "gi giin kaigi gichou gikai",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "議員",
        "cleanWord": "議員",
        "reading": "ぎいん",
        "cleanReading": "ぎいん",
        "romaji": "giin",
        "meaning": "လွှတ်တော်အမတ်"
      },
      {
        "word": "会議",
        "cleanWord": "会議",
        "reading": "かいぎ",
        "cleanReading": "かいぎ",
        "romaji": "kaigi",
        "meaning": "အစည်းအဝေး"
      },
      {
        "word": "議長",
        "cleanWord": "議長",
        "reading": "ぎちょう",
        "cleanReading": "ぎちょう",
        "romaji": "gichou",
        "meaning": "ဥက္ကဋ္ဌ"
      },
      {
        "word": "議会",
        "cleanWord": "議会",
        "reading": "ぎかい",
        "cleanReading": "ぎかい",
        "romaji": "gikai",
        "meaning": "လွှတ်တော်"
      }
    ],
    "sentences": [
      {
        "jp": "市民の代表として選ばれた議員が議会で地域の課題を話し合います。",
        "furigana": "しみん の だいひょう として えらばれた ぎいん が ぎかい で ちいき の かだい を はなしあいます。",
        "mm": "ပြည်သူ့ကိုယ်စားလှယ်အဖြစ် ရွေးချယ်ခံရသော လွှတ်တော်အမတ်များက လွှတ်တော်တွင် ဒေသပြဿနာများကို ဆွေးနွေးကြသည်။"
      },
      {
        "jp": "毎週月曜日の午前十時から、部署の定例会議が開かれます。",
        "furigana": "まいしゅう げつようび の ごぜん じゅうじ から、ぶしょ の ていれい かいぎ が ひらかれます。",
        "mm": "အပတ်စဉ် တနင်္လာနေ့ မနက် ၁၀ နာရီတိုင်း ဌာန၏ပုံမှန်အစည်းအဝေး ကျင်းပလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 385,
    "kanji": "論",
    "strokes": 15,
    "onyomi": "ロン",
    "kunyomi": "—",
    "english": "debate, conclusion, thesis, logic",
    "romaji": "ron giron ketsuron ronbun ronri ronriteki",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "議論(する)",
        "cleanWord": "議論",
        "reading": "ぎろん(する)",
        "cleanReading": "ぎろん",
        "romaji": "giron",
        "meaning": "ဆွေးနွေးမှု၊ အခြေအတင်ပြောဆိုသည်"
      },
      {
        "word": "結論",
        "cleanWord": "結論",
        "reading": "けつろん",
        "cleanReading": "けつろん",
        "romaji": "ketsuron",
        "meaning": "နိဂုံး"
      },
      {
        "word": "論文",
        "cleanWord": "論文",
        "reading": "ろんぶん",
        "cleanReading": "ろんぶん",
        "romaji": "ronbun",
        "meaning": "စာတမ်း"
      },
      {
        "word": "論理",
        "cleanWord": "論理",
        "reading": "ろんり",
        "cleanReading": "ろんり",
        "romaji": "ronri",
        "meaning": "ဆင်ခြင်တုံတရား"
      },
      {
        "word": "論理的(な)",
        "cleanWord": "論理的",
        "reading": "ろんりてき(な)",
        "cleanReading": "ろんりてき",
        "romaji": "ronriteki",
        "meaning": "ကျိုးကြောင်းဆီလျော်သော"
      }
    ],
    "sentences": [
      {
        "jp": "大学のゼミで環境保護の方法について活発な議論を行いました。",
        "furigana": "だいがく の ぜみ で かんきょう ほご の ほうほう について かっぱつ な ぎろん を おこないました。",
        "mm": "တက္ကသိုလ်ဆွေးနွေးပွဲတွင် သဘာဝပတ်ဝန်းကျင်ထိန်းသိမ်းရေးနည်းလမ်းများအကြောင်း တက်ကြွစွာ ဆွေးနွေးငြင်းခုံခဲ့ကြသည်။"
      },
      {
        "jp": "いろいろな意見を聞いた上で、全員が納得する結論を出しました。",
        "furigana": "いろいろな いけん を きいた うえ で、ぜんいん が なっとく する けつろん を だしました。",
        "mm": "ထင်မြင်ချက်အမျိုးမျိုးကို နားထောင်ပြီးနောက် အားလုံးသဘောတူလက်ခံနိုင်သော နိဂုံးချုပ်ဆုံးဖြတ်ချက် ချမှတ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 386,
    "kanji": "府",
    "strokes": 8,
    "onyomi": "フ",
    "kunyomi": "—",
    "english": "government, prefecture, Osaka, Kyoto",
    "romaji": "fu seifu todoufuken oosakafu kyoutofu",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "政府",
        "cleanWord": "政府",
        "reading": "せいふ",
        "cleanReading": "せいふ",
        "romaji": "seifu",
        "meaning": "အစိုးရ"
      },
      {
        "word": "都道府県",
        "cleanWord": "都道府県",
        "reading": "とどうふけん",
        "cleanReading": "とどうふけん",
        "romaji": "todoufuken",
        "meaning": "မြို့ခရိုင်ပြည်နယ်စီရင်စု"
      },
      {
        "word": "大阪府",
        "cleanWord": "大阪府",
        "reading": "おおさかふ",
        "cleanReading": "おおさかふ",
        "romaji": "oosakafu",
        "meaning": "အိုဆာကာနယ်"
      },
      {
        "word": "京都府",
        "cleanWord": "京都府",
        "reading": "きょうとふ",
        "cleanReading": "きょうとふ",
        "romaji": "kyoutofu",
        "meaning": "ကျိုတိုနယ်"
      }
    ],
    "sentences": [
      {
        "jp": "政府は新しい環境対策と子育て支援の計画を発表しました。",
        "furigana": "せいふ は あたらしい かんきょう たいさく と こそだて しえん の けいかく を はっぴょう しました。",
        "mm": "အစိုးရက သဘာဝပတ်ဝန်းကျင်ထိန်းသိမ်းရေးနှင့် ကလေးပြုစုပျိုးထောင်ရေး ထောက်ပံ့မှုအစီအစဉ်အသစ်ကို ကြေညာခဲ့သည်။"
      },
      {
        "jp": "日本の四十七の都道府県すべてをいつか旅行してみたいです。",
        "furigana": "にほん の よんじゅうなな の とどうふけん すべて を いつか りょこう して みたい です。",
        "mm": "ဂျပန်နိုင်ငံရှိ ခရိုင်ပြည်နယ် ၄၇ ခုလုံးကို တစ်နေ့နေ့တွင် ခရီးလှည့်လည်သွားကြည့်ချင်သည်။"
      }
    ]
  },
  {
    "id": 387,
    "kanji": "反",
    "strokes": 4,
    "onyomi": "ハン",
    "kunyomi": "—",
    "english": "opposite, oppose, anti-",
    "romaji": "han hantai hantaisuru",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "反対",
        "cleanWord": "反対",
        "reading": "はんたい",
        "cleanReading": "はんたい",
        "romaji": "hantai",
        "meaning": "ဆန့်ကျင်ဘက်"
      },
      {
        "word": "(~に)反対する",
        "cleanWord": "反対する",
        "reading": "(~に)はんたいする",
        "cleanReading": "はんたいする",
        "romaji": "hantaisuru",
        "meaning": "~ကိုဆန့်ကျင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "うっかり反対方向の電車に乗ってしまい、次の駅で慌てて降りました。",
        "furigana": "うっかり はんたい ほうこう の でんしゃ に のって しまい、つぎ の えき で あわてて おりました。",
        "mm": "မတော်တဆ ဆန့်ကျင်ဘက်လားရာရထား မှားစီးမိသွား၍ နောက်ဘူတာတွင် အလျင်အမြန်ဆင်းလိုက်ရသည်။"
      },
      {
        "jp": "公園の木を切る計画に対して、地域の住民から反対する声が多く上がりました。",
        "furigana": "こうえん の き を きる けいかく に たいして、ちいき の じゅうみん から はんたい する こえ が おおく あがりました。",
        "mm": "ပန်းခြံထဲမှသစ်ပင်များ ခုတ်လှဲမည့်အစီအစဉ်ကို ဒေသခံပြည်သူများထံမှ ကန့်ကွက်သံများစွာ ထွက်ပေါ်လာခဲ့သည်။"
      }
    ]
  },
  {
    "id": 388,
    "kanji": "移",
    "strokes": 11,
    "onyomi": "イ",
    "kunyomi": "うつ-る ・ うつ-す",
    "english": "move, transfer, shift",
    "romaji": "i utsuru utsusu idou",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "(~が)移る",
        "cleanWord": "移る",
        "reading": "(~が)うつる",
        "cleanReading": "うつる",
        "romaji": "utsuru",
        "meaning": "~ကရွှေ့ပြောင်းလာသည်"
      },
      {
        "word": "(~を)移す",
        "cleanWord": "移す",
        "reading": "(~を)うつす",
        "cleanReading": "うつす",
        "romaji": "utsusu",
        "meaning": "~ကိုရွှေ့ပြောင်းသည်"
      },
      {
        "word": "移動(する)",
        "cleanWord": "移動",
        "reading": "いどう(する)",
        "cleanReading": "いどう",
        "romaji": "idou",
        "meaning": "နေရာပြောင်းသည်၊ ရွှေ့ပြောင်းသည်"
      }
    ],
    "sentences": [
      {
        "jp": "秋から冬へ季節が移るにつれて、だんだん日が短くなっていきます。",
        "furigana": "あき から ふゆ へ きせつ が うつる に つれて、だんだん ひ が みじかく なって いきます。",
        "mm": "ဆောင်းဦးမှ ဆောင်းရာသီသို့ ရာသီကူးပြောင်းလာသည်နှင့်အမျှ နေ့တာတဖြည်းဖြည်း တိုတောင်းလာသည်။"
      },
      {
        "jp": "来月、本社のオフィスを新宿から品川へ移すことになりました。",
        "furigana": "らいげつ、ほんしゃ の おふぃす を しんじゅく から しながわ へ うつす こと に なりました。",
        "mm": "လာမည့်လတွင် ရုံးချုပ်ကို ရှင်ဂျုကုမှ ရှီနာဂါဝါသို့ ပြောင်းရွှေ့ရန် ဆုံးဖြတ်ခဲ့သည်။"
      }
    ]
  },
  {
    "id": 389,
    "kanji": "立",
    "strokes": 5,
    "onyomi": "リツ",
    "kunyomi": "た-つ ・ た-てる",
    "english": "stand, national, public, private, establish",
    "romaji": "ritsu tatsu tateru shashintate kokuritsu kouritsu shiritsu seiritsu",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "(~が)立つ",
        "cleanWord": "立つ",
        "reading": "(~が)たつ",
        "cleanReading": "たつ",
        "romaji": "tatsu",
        "meaning": "~က ထသည်၊ ရပ်သည်"
      },
      {
        "word": "(~を)立てる",
        "cleanWord": "立てる",
        "reading": "(~を)たてる",
        "cleanReading": "たてる",
        "romaji": "tateru",
        "meaning": "~ကို ထောင်သည်"
      },
      {
        "word": "写真立て",
        "cleanWord": "写真立て",
        "reading": "しゃしんたて",
        "cleanReading": "しゃしんたて",
        "romaji": "shashintate",
        "meaning": "ဓါတ်ပုံဘောင်"
      },
      {
        "word": "国立",
        "cleanWord": "国立",
        "reading": "こくりつ",
        "cleanReading": "こくりつ",
        "romaji": "kokuritsu",
        "meaning": "အစိုးရပိုင်၊"
      },
      {
        "word": "公立",
        "cleanWord": "公立",
        "reading": "こうりつ",
        "cleanReading": "こうりつ",
        "romaji": "kouritsu",
        "meaning": "ခရိုင်အစိုးရရှိသောကိုယ်ပိုင်အုပ်ချုပ်ရေးအဖွဲ့မှတည်ထောင်ထားသောအများပိုင်"
      },
      {
        "word": "私立",
        "cleanWord": "私立",
        "reading": "しりつ",
        "cleanReading": "しりつ",
        "romaji": "shiritsu",
        "meaning": "ကိုယ်ပိုင်၊ ပုဂ္ဂလိကပိုင်"
      },
      {
        "word": "成立(する)",
        "cleanWord": "成立",
        "reading": "せいりつ",
        "cleanReading": "せいりつ",
        "romaji": "seiritsu",
        "meaning": "တည်ထောင်သည်၊ အထမြောက်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "電車が混んでいるときは、ドアのそばに立つと乗り降りの邪魔になります。",
        "furigana": "でんしゃ が こんで いる とき は、どあ の そば に たつ と のりおり の じゃま に なります。",
        "mm": "ရထားကျပ်နေသည့်အချိန်တွင် တံခါးအနီး၌မတ်တတ်ရပ်နေပါက အတက်အဆင်းလုပ်သူများအတွက် အနှောင့်အယှက်ဖြစ်စေသည်။"
      },
      {
        "jp": "新しい年を迎える前に、今年一年の目標と計画を立てるようにしています。",
        "furigana": "あたらしい とし を むかえる まえ に、ことし いちねん の もくひょう と けいかく を たてる よう に して います。",
        "mm": "နှစ်သစ်မကူးမီ တစ်နှစ်တာရည်မှန်းချက်နှင့် အစီအစဉ်များ ချမှတ်ရေးဆွဲလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 390,
    "kanji": "示",
    "strokes": 5,
    "onyomi": "シ",
    "kunyomi": "しめ-す",
    "english": "show, indicate, display",
    "romaji": "shi shimesu hyouji",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "示す",
        "cleanWord": "示す",
        "reading": "しめす",
        "cleanReading": "しめす",
        "romaji": "shimesu",
        "meaning": "ညွှန်ပြသည်"
      },
      {
        "word": "表示",
        "cleanWord": "表示",
        "reading": "ひょうじ",
        "cleanReading": "ひょうじ",
        "romaji": "hyouji",
        "meaning": "ဖော်ပြသည်"
      }
    ],
    "sentences": [
      {
        "jp": "グラフや図を使ってデータを示すと、誰にでも分かりやすく伝わります。",
        "furigana": "ぐらふ や ず を つかって でーた を しめす と、だれ に でも わかりやすく つたわります。",
        "mm": "ဂရပ်နှင့်ပုံများအသုံးပြု၍ အချက်အလက်များကို ညွှန်ပြပါက မည်သူမဆို နားလည်လွယ်ကူစွာ သဘောပေါက်သည်။"
      },
      {
        "jp": "駅の電光掲示板に次の電車の到着時刻が表示されています。",
        "furigana": "えき の でんこう けいじばん に つぎ の でんしゃ の とうちゃく じこく が ひょうじ されて います。",
        "mm": "ဘူတာရှိ အီလက်ထရွန်နစ်ဆိုင်းဘုတ်ပေါ်တွင် နောက်ရထားဆိုက်ရောက်မည့်အချိန်ကို ဖော်ပြထားသည်။"
      }
    ]
  },
  {
    "id": 391,
    "kanji": "割",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "わ-れる ・ わ-る ・ わり",
    "english": "break, split, ratio, discount, timetable",
    "romaji": "wareru waru wari wariai yonwari waribiki jikanwari",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "(~が)割れる",
        "cleanWord": "割れる",
        "reading": "(~が)われる",
        "cleanReading": "われる",
        "romaji": "wareru",
        "meaning": "ကွဲသည်"
      },
      {
        "word": "(~を)割る",
        "cleanWord": "割る",
        "reading": "(~を)わる",
        "cleanReading": "わる",
        "romaji": "waru",
        "meaning": "ခွဲခြမ်းသည်"
      },
      {
        "word": "割合",
        "cleanWord": "割合",
        "reading": "わりあい",
        "cleanReading": "わりあい",
        "romaji": "wariai",
        "meaning": "အချိုးအစား၊ နှုန်း၊ နှိုင်းယှဉ်ခြင်းအားဖြင့်"
      },
      {
        "word": "4割",
        "cleanWord": "4割",
        "reading": "よんわり",
        "cleanReading": "よんわり",
        "romaji": "yonwari",
        "meaning": "၄၀ရာခိုင်နှုန်း"
      },
      {
        "word": "割引 / 割引き",
        "cleanWord": "割引",
        "reading": "わりびき",
        "cleanReading": "わりびき",
        "romaji": "waribiki",
        "meaning": "ဈေးလျှော့ခြင်း"
      },
      {
        "word": "時間割",
        "cleanWord": "時間割",
        "reading": "じかんわり",
        "cleanReading": "じかんわり",
        "romaji": "jikanwari",
        "meaning": "အချိန်ဇယား"
      }
    ],
    "sentences": [
      {
        "jp": "洗っていたガラスのコップを滑らせて落とし、床で割れる音がしました。",
        "furigana": "あらって いた がらす の こっぷ を すべらせて おとし、ゆか で われる おと が しました。",
        "mm": "ဆေးကြောနေသော ဖန်ခွက်လက်ချော်ပြုတ်ကျသွားပြီး ကြမ်းပြင်ပေါ်တွင် ကွဲကြေသံကြားလိုက်ရသည်။"
      },
      {
        "jp": "友達と四人でピザを一枚注文して、八切れに割ることにしました。",
        "furigana": "ともだち と よにん で ぴざ を いちまい ちゅうもん して、はちきれ に わる こと に しました。",
        "mm": "သူငယ်ချင်းလေးယောက် ပီဇာတစ်ချပ်မှာ၍ ၈ စိတ်ခွဲစားရန် ဆုံးဖြတ်လိုက်သည်။"
      }
    ]
  },
  {
    "id": 392,
    "kanji": "減",
    "strokes": 12,
    "onyomi": "ゲン",
    "kunyomi": "へ-る ・ へ-らす",
    "english": "decrease, reduce, weight loss",
    "romaji": "gen heru herasu genshou genryou",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "(~が)減る",
        "cleanWord": "減る",
        "reading": "(~が)へる",
        "cleanReading": "へる",
        "romaji": "heru",
        "meaning": "လျော့သည်"
      },
      {
        "word": "(~を)減らす",
        "cleanWord": "減らす",
        "reading": "(~を)へらす",
        "cleanReading": "へらす",
        "romaji": "herasu",
        "meaning": "လျှော့ချသည်"
      },
      {
        "word": "減少(する)",
        "cleanWord": "減少",
        "reading": "げんしょう(する)",
        "cleanReading": "げんしょう",
        "romaji": "genshou",
        "meaning": "လျော့နည်းမှု၊ လျော့ကျမှု"
      },
      {
        "word": "減量",
        "cleanWord": "減量",
        "reading": "げんりょう",
        "cleanReading": "げんりょう",
        "romaji": "genryou",
        "meaning": "လျှော့ချသောပမာဏ"
      }
    ],
    "sentences": [
      {
        "jp": "毎日三十分歩いてお菓子を控えたら、二か月で体重が三キロ減る結果になりました。",
        "furigana": "まいにち さんじゅっぷん あるいて おかし を ひかえたら、にかげつ で たいじゅう が さんきろ へる けっか に なりました。",
        "mm": "နေ့စဉ်မိနစ် ၃၀ လမ်းလျှောက်ပြီး မုန့်လျှော့စားလိုက်ရာ နှစ်လအတွင်း ကိုယ်အလေးချိန် ၃ ကီလိုကျသွားခဲ့သည်။"
      },
      {
        "jp": "環境のために、買い物袋を持参してプラスチックゴミを減らす努力をしています。",
        "furigana": "かんきょう の ため に、かいものぶくろ を じさん して ぷらすちっく ごみ を へらす どりょく を して います。",
        "mm": "သဘာဝပတ်ဝန်းကျင်အတွက် ဈေးဝယ်အိတ်ယူဆောင်သွား၍ ပလတ်စတစ်အမှိုက်လျှော့ချရန် ကြိုးစားနေသည်။"
      }
    ]
  },
  {
    "id": 393,
    "kanji": "倍",
    "strokes": 10,
    "onyomi": "バイ",
    "kunyomi": "—",
    "english": "times, double, multiple",
    "romaji": "bai sanbai",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "倍",
        "cleanWord": "倍",
        "reading": "ばい",
        "cleanReading": "ばい",
        "romaji": "bai",
        "meaning": "အဆ"
      },
      {
        "word": "3倍",
        "cleanWord": "3倍",
        "reading": "さんばい",
        "cleanReading": "さんばい",
        "romaji": "sanbai",
        "meaning": "၃ဆ"
      }
    ],
    "sentences": [
      {
        "jp": "この図書館は改装してから席の数が今までの二倍になりました。",
        "furigana": "この としょかん は かいそう して から せき の かず が いままで の にばい に なりました。",
        "mm": "ဤစာကြည့်တိုက်သည် ပြန်လည်ပြုပြင်ပြီးနောက် ထိုင်ခုံအရေအတွက် ယခင်ထက် နှစ်ဆဖြစ်လာခဲ့သည်။"
      },
      {
        "jp": "夏休みは観光客が多いため、ホテルの宿泊料金が普段の3倍になることもあります。",
        "furigana": "なつやすみ は かんこうきゃく が おおい ため、ほてる の しゅくはく りょうきん が ふだん の さんばい に なる こと も あります。",
        "mm": "နွေရာသီအားလပ်ရက်တွင် ခရီးသည်များပြားသောကြောင့် ဟိုတယ်တည်းခိုခ ပုံမှန်ထက် ၃ ဆအထိ မြင့်တက်တတ်သည်။"
      }
    ]
  },
  {
    "id": 394,
    "kanji": "増",
    "strokes": 14,
    "onyomi": "ゾウ",
    "kunyomi": "ふ-える ・ ふ-やす",
    "english": "increase, multiply, add",
    "romaji": "zou fueru fuyasu zouka zouryou",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "(~が)増える",
        "cleanWord": "増える",
        "reading": "(~が)ふえる",
        "cleanReading": "ふえる",
        "romaji": "fueru",
        "meaning": "တိုးပွားသည်"
      },
      {
        "word": "(~を)増やす",
        "cleanWord": "増やす",
        "reading": "(~を)ふやす",
        "cleanReading": "ふやす",
        "romaji": "fuyasu",
        "meaning": "တိုးပွားစေသည်"
      },
      {
        "word": "(~が)増加(する)",
        "cleanWord": "増加",
        "reading": "(~が)ぞうか(する)",
        "cleanReading": "ぞうか",
        "romaji": "zouka",
        "meaning": "တိုးပွားလာခြင်း"
      },
      {
        "word": "増量(する)",
        "cleanWord": "増量",
        "reading": "ぞうりょう(する)",
        "cleanReading": "ぞうりょう",
        "romaji": "zouryou",
        "meaning": "ပမာဏတိုးအောင်လုပ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "春になると暖かい日が増えて、外で散歩する人がどんどん増える季節です。",
        "furigana": "はる に なる と あたたかい ひ が ふえて、そと で さんぽ する ひと が どんどん ふえる きせつ です。",
        "mm": "နွေဦးရာသီရောက်လျှင် နွေးထွေးသောနေ့များများလာပြီး အပြင်တွင်လမ်းလျှောက်သူ တဖြည်းဖြည်းတိုးပွားလာသည်။"
      },
      {
        "jp": "日本語の語彙を増やすために、毎日ニュース記事を一つ読んでいます。",
        "furigana": "にほんご の ごい を ふやす ため に、まいにち にゅーす きじ を ひとつ よんで います。",
        "mm": "ဂျပန်ဝေါဟာရကြွယ်ဝတိုးပွားစေရန် နေ့စဉ်သတင်းဆောင်းပါးတစ်ပုဒ် ဖတ်ရှုလေ့ရှိသည်။"
      }
    ]
  },
  {
    "id": 395,
    "kanji": "価",
    "strokes": 8,
    "onyomi": "カ",
    "kunyomi": "—",
    "english": "price, value, fixed price, cost of living",
    "romaji": "ka kakaku kachi teika bukka kouka",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "価格",
        "cleanWord": "価格",
        "reading": "かかく",
        "cleanReading": "かかく",
        "romaji": "kakaku",
        "meaning": "ဈေးနှုန်း"
      },
      {
        "word": "価値",
        "cleanWord": "価値",
        "reading": "かち",
        "cleanReading": "かち",
        "romaji": "kachi",
        "meaning": "တန်ဖိုး"
      },
      {
        "word": "定価",
        "cleanWord": "定価",
        "reading": "ていか",
        "cleanReading": "ていか",
        "romaji": "teika",
        "meaning": "ပုံသေဈေးနှုန်း၊ သတ်မှတ်ဈေးနှုန်း"
      },
      {
        "word": "物価",
        "cleanWord": "物価",
        "reading": "ぶっか",
        "cleanReading": "ぶっか",
        "romaji": "bukka",
        "meaning": "ကုန်ဈေးနှုန်း"
      },
      {
        "word": "高価",
        "cleanWord": "高価",
        "reading": "こうか(な)",
        "cleanReading": "こうか",
        "romaji": "kouka",
        "meaning": "ဈေးကြီးသော၊ အဖိုးတန်သော"
      }
    ],
    "sentences": [
      {
        "jp": "最近はスーパーで卵や野菜などの食品価格が上がっていて大変です。",
        "furigana": "さいきん は すーぱー で たまご や やさい など の しょくひん かかく が あがって いて たいへん です。",
        "mm": "မကြာသေးမီက စူပါမားကတ်တွင် ကြက်ဥနှင့် ဟင်းသီးဟင်းရွက်စသည့် စားသောက်ကုန်ဈေးနှုန်းများ တက်နေ၍ အခက်တွေ့နေသည်။"
      },
      {
        "jp": "京都の古いお寺や庭園には、お金では買えない歴史的な価値があります。",
        "furigana": "きょうと の ふるい おてら や ていえん には、おかね では かえない れきしてき な かち が あります。",
        "mm": "ကျိုတိုရှိ ရှေးဟောင်းဘုရားကျောင်းနှင့် ဥယျာဉ်များတွင် ငွေဖြင့်ဝယ်မရနိုင်သော သမိုင်းတန်ဖိုးရှိသည်။"
      }
    ]
  },
  {
    "id": 396,
    "kanji": "関",
    "strokes": 14,
    "onyomi": "カン",
    "kunyomi": "—",
    "english": "interest, concern, relation, connection",
    "romaji": "kan kanshin kansuru kankei",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "関心",
        "cleanWord": "関心",
        "reading": "かんしん",
        "cleanReading": "かんしん",
        "romaji": "kanshin",
        "meaning": "စိတ်ဝင်စားမှု"
      },
      {
        "word": "(~に)関する",
        "cleanWord": "関する",
        "reading": "(~に)かんする",
        "cleanReading": "かんする",
        "romaji": "kansuru",
        "meaning": "ဆက်စပ်သည်၊ ပတ်သက်သည်"
      },
      {
        "word": "関係",
        "cleanWord": "関係",
        "reading": "かんけい",
        "cleanReading": "かんけい",
        "romaji": "kankei",
        "meaning": "ဆက်စပ်မှု၊ ပတ်သက်မှု"
      }
    ],
    "sentences": [
      {
        "jp": "最近、若い世代の間でも環境問題への関心が高まっています。",
        "furigana": "さいきん、わかい せだい の あいだ でも かんきょう もんだい へ の かんしん が たかまって います。",
        "mm": "မကြာသေးမီက လူငယ်မျိုးဆက်များကြားတွင်လည်း သဘာဝပတ်ဝန်းကျင်ပြဿနာအပေါ် စိတ်ဝင်စားမှု မြင့်တက်လာသည်။"
      },
      {
        "jp": "日本の伝統料理に関する本を図書館で二冊借りました。",
        "furigana": "にほん の でんとう りょうり に かんする ほん を としょかん で にさつ かりました。",
        "mm": "ဂျပန်ရိုးရာအစားအစာနှင့်ပတ်သက်သော စာအုပ်နှစ်အုပ်ကို စာကြည့်တိုက်မှ ငှားယူခဲ့သည်။"
      }
    ]
  },
  {
    "id": 397,
    "kanji": "存",
    "strokes": 6,
    "onyomi": "ソン ・ ゾン",
    "kunyomi": "—",
    "english": "save, preserve, know (humble/respectful)",
    "romaji": "son zon hozon zonjiageru gozonji",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "保存(する)",
        "cleanWord": "保存",
        "reading": "ほぞん(する)",
        "cleanReading": "ほぞん",
        "romaji": "hozon",
        "meaning": "ထိန်းသိမ်းသည်၊ သိုလှောင်သည်"
      },
      {
        "word": "存じ上げる",
        "cleanWord": "存じ上げる",
        "reading": "ぞんじあげる",
        "cleanReading": "ぞんじあげる",
        "romaji": "zonjiageru",
        "meaning": "သိသည် (မိမိသိသည်)"
      },
      {
        "word": "ご存じ",
        "cleanWord": "ご存じ",
        "reading": "ごぞんじ",
        "cleanReading": "ごぞんじ",
        "romaji": "gozonji",
        "meaning": "သိပါသည် (ယဉ်ကျေးသောအသုံး)"
      }
    ],
    "sentences": [
      {
        "jp": "開けたジャムは傷みやすいので、ふたをしっかり閉めて冷蔵庫で保存します。",
        "furigana": "あけた じゃむ は いたみやすい ので、ふた を しっかり しめて れいぞうこ で ほぞん します。",
        "mm": "ဖွင့်ပြီးသားယိုဘူးသည် ပျက်စီးလွယ်သောကြောင့် အဖုံးသေချာပိတ်၍ ရေခဲသေတ္တာထဲတွင် သိမ်းဆည်းထားသည်။"
      },
      {
        "jp": "先生の新しいご著書については、以前からよく存じ上げております。",
        "furigana": "せんせい の あたらしい ごちょしょ については、いぜん から よく ぞんじあげて おります。",
        "mm": "ဆရာ၏စာအုပ်အသစ်အကြောင်းကို ယခင်ကတည်းက ကောင်းစွာသိရှိထားပါသည်။"
      }
    ]
  },
  {
    "id": 398,
    "kanji": "想",
    "strokes": 13,
    "onyomi": "ソウ",
    "kunyomi": "—",
    "english": "ideal, impression, expectation, imagine",
    "romaji": "sou risou kansou yosou risouteki",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "理想",
        "cleanWord": "理想",
        "reading": "りそう",
        "cleanReading": "りそう",
        "romaji": "risou",
        "meaning": "စံပြု၊ အကောင်းဆုံး၊ စိတ်ကူးမျှော်လင့်ချက်"
      },
      {
        "word": "感想",
        "cleanWord": "感想",
        "reading": "かんそう",
        "cleanReading": "かんそう",
        "romaji": "kansou",
        "meaning": "ခံစားချက်"
      },
      {
        "word": "予想(する)",
        "cleanWord": "予想",
        "reading": "よそう(する)",
        "cleanReading": "よそう",
        "romaji": "yosou",
        "meaning": "ကြိုတင်ခန့်မှန်းသည်"
      },
      {
        "word": "理想的(な)",
        "cleanWord": "理想的",
        "reading": "りそうてき(な)",
        "cleanReading": "りそうてき",
        "romaji": "risouteki",
        "meaning": "စိတ်ကူးထဲမှာရှိသော"
      }
    ],
    "sentences": [
      {
        "jp": "駅から徒歩五分以内で日当たりが良い部屋が私の理想の住まいです。",
        "furigana": "えき から とほ ごふん いない で ひあたり が よい へや が わたし の りそう の すまい です。",
        "mm": "ဘူတာမှလမ်းလျှောက် ၅ မိနစ်အတွင်းရှိပြီး နေရောင်ခြည်ကောင်းစွာရသောအခန်းသည် ကျွန်တော့်၏ စံပြနေအိမ်ဖြစ်သည်။"
      },
      {
        "jp": "映画を見終わったあと、友達とカフェで感想を語り合いました。",
        "furigana": "えいが を みおわった あと、ともだち と かふぇ で かんそう を かたりあいました。",
        "mm": "ရုပ်ရှင်ကြည့်ပြီးနောက် သူငယ်ချင်းနှင့် ကော်ဖီဆိုင်တွင် ခံစားချက်အမြင်များ ဖလှယ်ပြောဆိုခဲ့ကြသည်။"
      }
    ]
  },
  {
    "id": 399,
    "kanji": "婚",
    "strokes": 11,
    "onyomi": "コン",
    "kunyomi": "—",
    "english": "marriage, wedding, engagement, honeymoon",
    "romaji": "kon kekkon kekkonshiki konyaku shinkonryokou",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "結婚",
        "cleanWord": "結婚",
        "reading": "けっこん",
        "cleanReading": "けっこん",
        "romaji": "kekkon",
        "meaning": "လက်ထပ်ခြင်း"
      },
      {
        "word": "結婚式",
        "cleanWord": "結婚式",
        "reading": "けっこんしき",
        "cleanReading": "けっこんしき",
        "romaji": "kekkonshiki",
        "meaning": "မင်္ဂလာဆောင်"
      },
      {
        "word": "婚約(する)",
        "cleanWord": "婚約",
        "reading": "こんやく(する)",
        "cleanReading": "こんやく",
        "romaji": "konyaku",
        "meaning": "စေ့စပ်သည်"
      },
      {
        "word": "新婚旅行",
        "cleanWord": "新婚旅行",
        "reading": "しんこんりょこう",
        "cleanReading": "しんこんりょこう",
        "romaji": "shinkonryokou",
        "meaning": "ဟန်းနီးမွန်းခရီး"
      }
    ],
    "sentences": [
      {
        "jp": "姉は大学時代から付き合っていた恋人と来年結婚する予定です。",
        "furigana": "あね は だいがく じだい から つきあって いた こいびと と らいねん けっこん する よてい です。",
        "mm": "အစ်မသည် တက္ကသိုလ်ကျောင်းသူဘဝကတည်းက တွဲခဲ့သောချစ်သူနှင့် လာမည့်နှစ်တွင် လက်ထပ်ရန် စီစဉ်ထားသည်။"
      },
      {
        "jp": "親友の結婚式に出席して、感動のあまり涙が出てしまいました。",
        "furigana": "しんゆう の けっこんしき に しゅっせき して、かんどう の あまり なみだ が でて しまいました。",
        "mm": "အခင်ဆုံးသူငယ်ချင်း၏ မင်္ဂလာဆောင်သို့တက်ရောက်၍ ဝမ်းသာကြည်နူးလွန်းသဖြင့် မျက်ရည်ကျမိသွားသည်။"
      }
    ]
  },
  {
    "id": 400,
    "kanji": "独",
    "strokes": 9,
    "onyomi": "ドク",
    "kunyomi": "—",
    "english": "single, unmarried, unique, independent",
    "romaji": "doku dokushin dokutoku dokuritsu",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "独身",
        "cleanWord": "独身",
        "reading": "どくしん",
        "cleanReading": "どくしん",
        "romaji": "dokushin",
        "meaning": "လူပျို၊ အပျို"
      },
      {
        "word": "独特(な)",
        "cleanWord": "独特",
        "reading": "どくとく(な)",
        "cleanReading": "どくとく",
        "romaji": "dokutoku",
        "meaning": "ထူးခြားသော၊ သီးသန့်ဖြစ်သော"
      },
      {
        "word": "独立(する)",
        "cleanWord": "独立",
        "reading": "どくりつ(する)",
        "cleanReading": "どくりつ",
        "romaji": "dokuritsu",
        "meaning": "ကိုယ့်ခြေထောက်ပေါ်ကိုယ်ရပ်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "二十代の独身時代には、休みのたびに一人で国内外を旅していました。",
        "furigana": "にじゅうだい の どくしん じだい には、やすみ の たび に ひとり で こくないがい を たび して いました。",
        "mm": "အသက် ၂၀ ကျော် လူပျိုအပျိုဘဝတွင် အားလပ်ရက်ရတိုင်း တစ်ယောက်တည်း ပြည်တွင်းပြည်ပ ခရီးသွားခဲ့သည်။"
      },
      {
        "jp": "この地方には他にはない独特の香りを持つ伝統的なお茶があります。",
        "furigana": "この ちほう には ほか には ない どくとく の かおり を もつ でんとうてき な おちゃ が あります。",
        "mm": "ဤဒေသတွင် အခြားနေရာ၌မရှိသော ထူးခြားသည့်ရနံ့ရှိသည့် ရိုးရာလက်ဖက်ရည်ရှိသည်။"
      }
    ]
  },
  {
    "id": 401,
    "kanji": "身",
    "strokes": 7,
    "onyomi": "シン",
    "kunyomi": "み",
    "english": "body, master a skill, contents, height",
    "romaji": "shin mi minitsuku minitsukeru nakami shinchou",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "(~が)身につく",
        "cleanWord": "身につく",
        "reading": "(~が)みにつく",
        "cleanReading": "みにつく",
        "romaji": "minitsuku",
        "meaning": "~တတ်သိသည်"
      },
      {
        "word": "(~を)身につける",
        "cleanWord": "身につける",
        "reading": "(~を)みにつける",
        "cleanReading": "みにつける",
        "romaji": "minitsukeru",
        "meaning": "~တတ်သိအောင်သင်သည်"
      },
      {
        "word": "中身",
        "cleanWord": "中身",
        "reading": "なかみ",
        "cleanReading": "なかみ",
        "romaji": "nakami",
        "meaning": "အတွင်းသား"
      },
      {
        "word": "身長",
        "cleanWord": "身長",
        "reading": "しんちょう",
        "cleanReading": "しんちょう",
        "romaji": "shinchou",
        "meaning": "အရပ်အမောင်း"
      }
    ],
    "sentences": [
      {
        "jp": "毎日少しずつ音読を続ければ、自然な日本語の表現がしっかり身につくはずです。",
        "furigana": "まいにち すこしずつ おんどく を つづければ、しぜん な にほんご の ひょうげん が しっかり み に つく はず です。",
        "mm": "နေ့စဉ်အနည်းငယ်စီ အသံထွက်ဖတ်လေ့ကျင့်နေပါက သဘာဝကျသော ဂျပန်အသုံးအနှုန်းများ ကျွမ်းကျင်တတ်မြောက်လာမည်ဖြစ်သည်။"
      },
      {
        "jp": "就職前にパソコンのスキルとビジネスマナーを身につけるつもりです。",
        "furigana": "しゅうしょく まえ に ぱそこん の すきる と びじねす まなー を み に つける つもり です。",
        "mm": "အလုပ်မဝင်မီ ကွန်ပျူတာကျွမ်းကျင်မှုနှင့် လုပ်ငန်းခွင်ယဉ်ကျေးမှုများကို တတ်မြောက်အောင်သင်ယူရန် စီစဉ်ထားသည်။"
      }
    ]
  },
  {
    "id": 402,
    "kanji": "夫",
    "strokes": 4,
    "onyomi": "フ ・ フウ",
    "kunyomi": "おっと",
    "english": "husband, Mrs., devise, contrive",
    "romaji": "fu fuu otto tanakafujin kufuu",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "夫",
        "cleanWord": "夫",
        "reading": "おっと",
        "cleanReading": "おっと",
        "romaji": "otto",
        "meaning": "ခင်ပွန်း"
      },
      {
        "word": "田中夫人",
        "cleanWord": "田中夫人",
        "reading": "たなかふじん",
        "cleanReading": "たなかふじん",
        "romaji": "tanakafujin",
        "meaning": "တနက၏ဇနီး"
      },
      {
        "word": "工夫(する)",
        "cleanWord": "工夫",
        "reading": "くふう(する)",
        "cleanReading": "くふう",
        "romaji": "kufuu",
        "meaning": "တီထွင်သည်"
      }
    ],
    "sentences": [
      {
        "jp": "休みの日は夫が美味しいパスタを作ってくれるので楽しみにしています。",
        "furigana": "やすみ の ひ は おっと が おいしい ぱすた を つくって くれる ので たのしみ に して います。",
        "mm": "အားလပ်ရက်တွင် ခင်ပွန်းက အရသာရှိသော ပါစတာခေါက်ဆွဲချက်ကျွေးတတ်သဖြင့် မျှော်လင့်စောင့်စားနေတတ်သည်။"
      },
      {
        "jp": "パーティーの会場で、和服姿の美しい田中夫人にお会いしました。",
        "furigana": "ぱーてぃー の かいじょう で、わふく すがた の うつくしい たなかふじん に おあい しました。",
        "mm": "ပါတီပွဲခန်းမတွင် ဂျပန်ရိုးရာဝတ်စုံဖြင့် လှပနေသော တနကဇနီးသည်နှင့် တွေ့ဆုံခဲ့သည်။"
      }
    ]
  },
  {
    "id": 403,
    "kanji": "婦",
    "strokes": 11,
    "onyomi": "フ",
    "kunyomi": "—",
    "english": "husband and wife, woman, housewife",
    "romaji": "fu fuufu fujin shufu",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "夫婦",
        "cleanWord": "夫婦",
        "reading": "ふうふ",
        "cleanReading": "ふうふ",
        "romaji": "fuufu",
        "meaning": "လင်မယား"
      },
      {
        "word": "婦人",
        "cleanWord": "婦人",
        "reading": "ふじん",
        "cleanReading": "ふじん",
        "romaji": "fujin",
        "meaning": "အမျိုးသမီး"
      },
      {
        "word": "主婦",
        "cleanWord": "主婦",
        "reading": "しゅふ",
        "cleanReading": "しゅふ",
        "romaji": "shufu",
        "meaning": "အိမ်ရှင်မ"
      }
    ],
    "sentences": [
      {
        "jp": "隣の家に住む老夫婦は、毎朝仲良く手をつないで散歩しています。",
        "furigana": "となり の いえ に すむ ろうふうふ は、まいあさ なかよく て を つないで さんぽ して います。",
        "mm": "ဘေးအိမ်တွင်နေထိုင်သော သက်ကြီးဇနီးမောင်နှံသည် မနက်တိုင်း ချစ်ခင်စွာလက်တွဲ၍ လမ်းလျှောက်လေ့ရှိသည်။"
      },
      {
        "jp": "百貨店の三階には婦人用の服やバッグの売り場があります。",
        "furigana": "ひゃっかてん の さんがい には ふじんよう の ふく や ばっぐ の うりば が あります。",
        "mm": "ကုန်တိုက်၏ တတိယထပ်တွင် အမျိုးသမီးဝတ်အင်္ကျီနှင့် အိတ်အရောင်းကောင်တာများ ရှိပါသည်။"
      }
    ]
  },
  {
    "id": 404,
    "kanji": "妻",
    "strokes": 8,
    "onyomi": "サイ",
    "kunyomi": "つま",
    "english": "wife, married couple",
    "romaji": "sai tsuma fusai tanakafusai",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "妻",
        "cleanWord": "妻",
        "reading": "つま",
        "cleanReading": "つま",
        "romaji": "tsuma",
        "meaning": "ဇနီး"
      },
      {
        "word": "夫妻",
        "cleanWord": "夫妻",
        "reading": "ふさい",
        "cleanReading": "ふさい",
        "romaji": "fusai",
        "meaning": "ဇနီးမောင်နှံ"
      },
      {
        "word": "田中夫妻",
        "cleanWord": "田中夫妻",
        "reading": "たなかふさい",
        "cleanReading": "たなかふさい",
        "romaji": "tanakafusai",
        "meaning": "တနက ဇနီးမောင်နှံ"
      }
    ],
    "sentences": [
      {
        "jp": "結婚十周年の記念に、妻へ大きな花束と感謝の手紙を贈りました。",
        "furigana": "けっこん じっしゅうねん の きねん に、つま へ おおきな はなたば と かんしゃ の てがみ を おくりました。",
        "mm": "မင်္ဂလာသက်တမ်း ၁၀ နှစ်ပြည့်အမှတ်တရအဖြစ် ဇနီးသည်ထံ ပန်းစည်းကြီးနှင့် ကျေးဇူးတင်စာတစ်စောင် ပေးအပ်ခဲ့သည်။"
      },
      {
        "jp": "佐藤夫妻はいつも温かく笑顔で迎えてくれる素敵なご家庭です。",
        "furigana": "さとうふさい は いつも あたたかく えがお で むかえて くれる すてき な ごかてい です。",
        "mm": "ဆာတိုဇနီးမောင်နှံသည် အမြဲတမ်းနွေးထွေးအပြုံးဖြင့် ကြိုဆိုတတ်သော နှစ်လိုဖွယ်မိသားစုဖြစ်သည်။"
      }
    ]
  },
  {
    "id": 405,
    "kanji": "奥",
    "strokes": 12,
    "onyomi": "—",
    "kunyomi": "おく",
    "english": "inner part, back, wife",
    "romaji": "oku okusan okusama",
    "category": "Politics, Proportions & Family",
    "categoryJp": "政治・割合・家族",
    "categoryMm": "နိုင်ငံရေး၊ အချိုးအစားနှင့် မိသားစု",
    "vocab": [
      {
        "word": "奥",
        "cleanWord": "奥",
        "reading": "おく",
        "cleanReading": "おく",
        "romaji": "oku",
        "meaning": "အတွင်း၊ အထဲ"
      },
      {
        "word": "奥さん",
        "cleanWord": "奥さん",
        "reading": "おくさん",
        "cleanReading": "おくさん",
        "romaji": "okusan",
        "meaning": "ဇနီးသည်"
      },
      {
        "word": "奥様",
        "cleanWord": "奥様",
        "reading": "おくさま",
        "cleanReading": "おくさま",
        "romaji": "okusama",
        "meaning": "ဇနီး"
      }
    ],
    "sentences": [
      {
        "jp": "この細い通りの一番奥に、隠れ家のような静かなカフェがあります。",
        "furigana": "この ほそい とおり の いちばん おく に、かくれが の よう な しずか な かふぇ が あります。",
        "mm": "ဤလမ်းကျဉ်းလေး၏ အတွင်းဆုံးနေရာတွင် ပုန်းအောင်းနားခိုရာလေးကဲ့သို့ တိတ်ဆိတ်သောကော်ဖီဆိုင်တစ်ဆိုင် ရှိသည်။"
      },
      {
        "jp": "山田さんの奥さんはとても料理が上手で、お菓子作りもプロ並みです。",
        "furigana": "やまださん の おくさん は とても りょうり が じょうず で、おかしづくり も ぷろなみ です。",
        "mm": "ယာမဒါစံ၏ဇနီးသည် ဟင်းချက်အလွန်ကောင်းပြီး မုန့်ဖုတ်ရာတွင်လည်း ပညာရှင်အဆင့်မျှ ကျွမ်းကျင်သည်။"
      }
    ]
  }
];
