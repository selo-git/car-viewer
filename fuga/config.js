// 車種ごとの設定（build.py が書き出す）
const CFG={
 "year": "1502-g370",
 "years": [
  {
   "id": "1502-g370",
   "era": "2015年2月〜",
   "name": "2015年2月〜　370GT",
   "tab": "370GT",
   "short": "370GT",
   "dot": "#26272a",
   "sum": "3.7L V6 の標準グレード。内装の選択肢がいちばん多い仕様です。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "18インチ（245/50R18）",
    "標準の内装は布（ネオソフィール／ジャカード織物）。スエード調は同じ価格帯の選択肢、本革とセミアニリン本革は注文装備",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0,
   "def": 1
  },
  {
   "id": "1502-ts",
   "era": "2015年2月〜",
   "name": "2015年2月〜　370GT Type S",
   "tab": "Type S",
   "short": "Type S",
   "dot": "#26272a",
   "sum": "専用バンパーと20インチのスポーティーなグレード。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "専用の前バンパー、艶のある黒の後ろディフューザー、20インチ（245/40R20）、4輪アルミ対向ピストンキャリパー",
    "マグネシウムのパドルシフト、アルミペダル、なめらかな革のハンドル。4輪アクティブステアとスポーツサスペンションも標準",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "20",
   "color": "black",
   "mats": {
    "DIFF": "BLACK_GLOSS",
    "PLATE": "PLATE_370gt_type_s",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "L_WHEEL": "LW_PM",
    "STITCH_WH": "ST_PM"
   },
   "std": {
    "diff": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "APD",
    "AUP",
    "BKT",
    "BT",
    "CI",
    "EFI",
    "GAS",
    "MEM",
    "PAD",
    "PG",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "ts_G",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1502-four",
   "era": "2015年2月〜",
   "name": "2015年2月〜　370GT FOUR",
   "tab": "FOUR",
   "short": "FOUR",
   "dot": "#26272a",
   "sum": "370GT の4輪駆動版。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "18インチ（245/50R18）",
    "全高は標準より 15mm 高い 1,515mm",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1502-foura",
   "era": "2015年2月〜",
   "name": "2015年2月〜　370GT FOUR A Package",
   "tab": "FOUR A",
   "short": "FOUR A",
   "dot": "#26272a",
   "sum": "4輪駆動の、装備を絞ったグレード。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "全高は標準より 15mm 高い 1,515mm",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four_a",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "GAS",
    "NOMEM",
    "RPD",
    "SI",
    "SNA",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1502-v370",
   "era": "2015年2月〜",
   "name": "2015年2月〜　370VIP",
   "tab": "370VIP",
   "short": "370VIP",
   "dot": "#3b2a24",
   "sum": "後席を重視した 3.7L の VIP。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "セミアニリン本革・銀粉本木目・スエード調の天井が標準",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370vip",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "GAS",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNA",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "sa_P"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {},
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1502-g250",
   "era": "2015年2月〜",
   "name": "2015年2月〜　250GT",
   "tab": "250GT",
   "short": "250GT",
   "dot": "#26272a",
   "sum": "2.5L V6 の標準グレード。外観は 370GT と同じで見分けは付きません（プレートの表示だけ変えています）。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "18インチ（245/50R18）",
    "標準の内装は布。本革とセミアニリン本革は注文装備",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1502-a250",
   "era": "2015年2月〜",
   "name": "2015年2月〜　250GT A Package",
   "tab": "250GT A",
   "short": "250 A",
   "dot": "#26272a",
   "sum": "2.5L の、装備を絞ったグレード。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "ハンドル右下のスイッチが無く、運転席まわりのスイッチも少なくなります",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt_a",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "GAS",
    "NOMEM",
    "RPD",
    "SI",
    "SNA",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1502-v250",
   "era": "2015年2月〜",
   "name": "2015年2月〜　250VIP",
   "tab": "250VIP",
   "short": "250VIP",
   "dot": "#121214",
   "sum": "後席を重視した 2.5L の VIP。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "内装は本革で、ブラックとベージュから選べます",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250vip",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "GAS",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNA",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "lea_G",
     "lea_C"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {
    "in": 2
   },
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1502-hv",
   "era": "2015年2月〜",
   "name": "2015年2月〜　HYBRID",
   "tab": "HYBRID",
   "short": "HYBRID",
   "dot": "#26272a",
   "sum": "モーター付き 3.5L V6 のハイブリッド。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "18インチ（245/50R18）",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "HV",
    "LH",
    "MEM",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1502-hva",
   "era": "2015年2月〜",
   "name": "2015年2月〜　HYBRID A Package",
   "tab": "HYBRID A",
   "short": "HV A",
   "dot": "#26272a",
   "sum": "ハイブリッドの、装備を絞ったグレード。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid_a",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "HV",
    "LH",
    "NOMEM",
    "RPD",
    "SI",
    "SNA",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1502-hvvip",
   "era": "2015年2月〜",
   "name": "2015年2月〜　HYBRID VIP",
   "tab": "HYBRID VIP",
   "short": "HV VIP",
   "dot": "#3b2a24",
   "sum": "最上級のハイブリッド VIP。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "セミアニリン本革・銀粉本木目・スエード調の天井が標準",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 前・ハンドル・ホイール中央が INFINITI のエンブレムで、後ろは FUGA の文字だけ"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid_vip",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "HV",
    "LH",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNA",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "sa_P"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {},
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1512-g370",
   "era": "2015年12月〜",
   "name": "2015年12月〜　370GT",
   "tab": "370GT",
   "short": "370GT",
   "dot": "#26272a",
   "sum": "3.7L V6 の標準グレード。内装の選択肢がいちばん多い仕様です。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "18インチ（245/50R18）",
    "標準の内装は布（ネオソフィール／ジャカード織物）。スエード調は同じ価格帯の選択肢、本革とセミアニリン本革は注文装備",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0,
   "def": 1
  },
  {
   "id": "1512-g370-cool",
   "era": "2015年12月〜",
   "name": "2015年12月　370GT クール エクスクルーシブ（特別仕様車）",
   "tab": "370GT クール",
   "short": "370GT COOL",
   "dot": "#dcd9cf",
   "sum": "2015年12月の特別仕様車。370GT に、白い本革・艶のある黒のグリル網・BOSE を組み合わせています。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "前席の肩と後ろの棚に BOSE のスピーカー。計器盤の上は濃い茶みのねずみ色",
    "サンルーフの設定は資料に無いため、付けていない姿です",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "GRILLE_MESH": "BLACK_GLOSS"
   },
   "std": {
    "mesh": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "lea_W"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-ts",
   "era": "2015年12月〜",
   "name": "2015年12月〜　370GT Type S",
   "tab": "Type S",
   "short": "Type S",
   "dot": "#26272a",
   "sum": "専用バンパーと20インチのスポーティーなグレード。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "専用の前バンパー、艶のある黒の後ろディフューザー、20インチ（245/40R20）、4輪アルミ対向ピストンキャリパー",
    "マグネシウムのパドルシフト、アルミペダル、なめらかな革のハンドル。4輪アクティブステアとスポーツサスペンションも標準",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "20",
   "color": "black",
   "mats": {
    "DIFF": "BLACK_GLOSS",
    "PLATE": "PLATE_370gt_type_s",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "L_WHEEL": "LW_PM",
    "STITCH_WH": "ST_PM"
   },
   "std": {
    "diff": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "APD",
    "AUP",
    "BKT",
    "BT",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PAD",
    "PG",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "ts_G",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-ts-cool",
   "era": "2015年12月〜",
   "name": "2015年12月　370GT Type S クール エクスクルーシブ（特別仕様車）",
   "tab": "Type S クール",
   "short": "Type S COOL",
   "dot": "#dcd9cf",
   "sum": "2015年12月の特別仕様車。370GT Type S に、白い本革・艶のある黒のグリル網・BOSE を組み合わせています。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "前席の肩と後ろの棚に BOSE のスピーカー。計器盤の上は濃い茶みのねずみ色",
    "サンルーフの設定は資料に無いため、付けていない姿です",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "20",
   "color": "black",
   "mats": {
    "DIFF": "BLACK_GLOSS",
    "PLATE": "PLATE_370gt_type_s",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "L_WHEEL": "LW_PM",
    "STITCH_WH": "ST_PM",
    "GRILLE_MESH": "BLACK_GLOSS"
   },
   "std": {
    "diff": [
     "艶のある黒",
     "#060607"
    ],
    "mesh": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "APD",
    "AUP",
    "BKT",
    "BT",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PAD",
    "PG",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "lea_W"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-four",
   "era": "2015年12月〜",
   "name": "2015年12月〜　370GT FOUR",
   "tab": "FOUR",
   "short": "FOUR",
   "dot": "#26272a",
   "sum": "370GT の4輪駆動版。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "18インチ（245/50R18）",
    "全高は標準より 15mm 高い 1,515mm",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1512-four-cool",
   "era": "2015年12月〜",
   "name": "2015年12月　370GT FOUR クール エクスクルーシブ（特別仕様車）",
   "tab": "FOUR クール",
   "short": "FOUR COOL",
   "dot": "#dcd9cf",
   "sum": "2015年12月の特別仕様車。370GT FOUR に、白い本革・艶のある黒のグリル網・BOSE を組み合わせています。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "前席の肩と後ろの棚に BOSE のスピーカー。計器盤の上は濃い茶みのねずみ色",
    "サンルーフの設定は資料に無いため、付けていない姿です",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "GRILLE_MESH": "BLACK_GLOSS"
   },
   "std": {
    "mesh": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "lea_W"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1512-foura",
   "era": "2015年12月〜",
   "name": "2015年12月〜　370GT FOUR A Package",
   "tab": "FOUR A",
   "short": "FOUR A",
   "dot": "#26272a",
   "sum": "4輪駆動の、装備を絞ったグレード。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "全高は標準より 15mm 高い 1,515mm",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four_a",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "NOMEM",
    "RPD",
    "SI",
    "SNA",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1512-v370",
   "era": "2015年12月〜",
   "name": "2015年12月〜　370VIP",
   "tab": "370VIP",
   "short": "370VIP",
   "dot": "#3b2a24",
   "sum": "後席を重視した 3.7L の VIP。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "セミアニリン本革・銀粉本木目・スエード調の天井が標準",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370vip",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNA",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "sa_P"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {},
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1512-g250",
   "era": "2015年12月〜",
   "name": "2015年12月〜　250GT",
   "tab": "250GT",
   "short": "250GT",
   "dot": "#26272a",
   "sum": "2.5L V6 の標準グレード。外観は 370GT と同じで見分けは付きません（プレートの表示だけ変えています）。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "18インチ（245/50R18）",
    "標準の内装は布。本革とセミアニリン本革は注文装備",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-g250-cool",
   "era": "2015年12月〜",
   "name": "2015年12月　250GT クール エクスクルーシブ（特別仕様車）",
   "tab": "250GT クール",
   "short": "250GT COOL",
   "dot": "#dcd9cf",
   "sum": "2015年12月の特別仕様車。250GT に、白い本革・艶のある黒のグリル網・BOSE を組み合わせています。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "前席の肩と後ろの棚に BOSE のスピーカー。計器盤の上は濃い茶みのねずみ色",
    "サンルーフの設定は資料に無いため、付けていない姿です",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "GRILLE_MESH": "BLACK_GLOSS"
   },
   "std": {
    "mesh": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "lea_W"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-a250",
   "era": "2015年12月〜",
   "name": "2015年12月〜　250GT A Package",
   "tab": "250GT A",
   "short": "250 A",
   "dot": "#26272a",
   "sum": "2.5L の、装備を絞ったグレード。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "ハンドル右下のスイッチが無く、運転席まわりのスイッチも少なくなります",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt_a",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "NOMEM",
    "RPD",
    "SI",
    "SNA",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-v250",
   "era": "2015年12月〜",
   "name": "2015年12月〜　250VIP",
   "tab": "250VIP",
   "short": "250VIP",
   "dot": "#121214",
   "sum": "後席を重視した 2.5L の VIP。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "内装は本革で、ブラックとベージュから選べます",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250vip",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNA",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "lea_G",
     "lea_C"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {
    "in": 2
   },
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1512-hv",
   "era": "2015年12月〜",
   "name": "2015年12月〜　HYBRID",
   "tab": "HYBRID",
   "short": "HYBRID",
   "dot": "#26272a",
   "sum": "モーター付き 3.5L V6 のハイブリッド。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "18インチ（245/50R18）",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "HV",
    "LH",
    "MEM",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-hv-cool",
   "era": "2015年12月〜",
   "name": "2015年12月　HYBRID クール エクスクルーシブ（特別仕様車）",
   "tab": "HYBRID クール",
   "short": "HYBRID COOL",
   "dot": "#dcd9cf",
   "sum": "2015年12月の特別仕様車。HYBRID に、白い本革・艶のある黒のグリル網・BOSE を組み合わせています。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前席の肩と後ろの棚に BOSE のスピーカー。計器盤の上は濃い茶みのねずみ色",
    "サンルーフの設定は資料に無いため、付けていない姿です",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "DIAL_tach": "DIAL_tachh",
    "GRILLE_MESH": "BLACK_GLOSS"
   },
   "std": {
    "mesh": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "HV",
    "LH",
    "MEM",
    "RPD",
    "SI",
    "SNA",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "lea_W"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-hva",
   "era": "2015年12月〜",
   "name": "2015年12月〜　HYBRID A Package",
   "tab": "HYBRID A",
   "short": "HV A",
   "dot": "#26272a",
   "sum": "ハイブリッドの、装備を絞ったグレード。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid_a",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "HV",
    "LH",
    "NOMEM",
    "RPD",
    "SI",
    "SNA",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1512-hvvip",
   "era": "2015年12月〜",
   "name": "2015年12月〜　HYBRID VIP",
   "tab": "HYBRID VIP",
   "short": "HV VIP",
   "dot": "#3b2a24",
   "sum": "最上級のハイブリッド VIP。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "セミアニリン本革・銀粉本木目・スエード調の天井が標準",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 後ろにも INFINITI のエンブレムが付き、自動ブレーキが全車標準に"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid_vip",
    "SW3_BASE": "GUNMETAL",
    "SW3_LINE": "CHROME_SATIN",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "HV",
    "LH",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNA",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "sa_P"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {},
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1711-g370",
   "era": "2017年11月〜",
   "name": "2017年11月〜　370GT",
   "tab": "370GT",
   "short": "370GT",
   "dot": "#26272a",
   "sum": "3.7L V6 の標準グレード。内装の選択肢がいちばん多い仕様です。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "18インチ（245/50R18）",
    "標準の内装は布（ネオソフィール／ジャカード織物）。スエード調は同じ価格帯の選択肢、本革とセミアニリン本革は注文装備",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0,
   "def": 1
  },
  {
   "id": "1711-ts",
   "era": "2017年11月〜",
   "name": "2017年11月〜　370GT Type S",
   "tab": "Type S",
   "short": "Type S",
   "dot": "#26272a",
   "sum": "専用バンパーと20インチのスポーティーなグレード。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "専用の前バンパー、艶のある黒の後ろディフューザー、20インチ（245/40R20）、4輪アルミ対向ピストンキャリパー",
    "マグネシウムのパドルシフト、アルミペダル、なめらかな革のハンドル。4輪アクティブステアとスポーツサスペンションも標準",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "20",
   "color": "black",
   "mats": {
    "DIFF": "BLACK_GLOSS",
    "PLATE": "PLATE_370gt_type_s",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "L_WHEEL": "LW_PM",
    "STITCH_WH": "ST_PM"
   },
   "std": {
    "diff": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "APD",
    "AUP",
    "BKT",
    "BT",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PAD",
    "PG",
    "SI",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "ts_G",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1711-four",
   "era": "2017年11月〜",
   "name": "2017年11月〜　370GT FOUR",
   "tab": "FOUR",
   "short": "FOUR",
   "dot": "#26272a",
   "sum": "370GT の4輪駆動版。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "18インチ（245/50R18）",
    "全高は標準より 15mm 高い 1,515mm",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1711-foura",
   "era": "2017年11月〜",
   "name": "2017年11月〜　370GT FOUR A Package",
   "tab": "FOUR A",
   "short": "FOUR A",
   "dot": "#26272a",
   "sum": "4輪駆動の、装備を絞ったグレード。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "全高は標準より 15mm 高い 1,515mm",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four_a",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "NOMEM",
    "RPD",
    "SI",
    "SNB",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1711-v370",
   "era": "2017年11月〜",
   "name": "2017年11月〜　370VIP",
   "tab": "370VIP",
   "short": "370VIP",
   "dot": "#3b2a24",
   "sum": "後席を重視した 3.7L の VIP。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "セミアニリン本革・銀粉本木目・スエード調の天井が標準",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370vip",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNB",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "sa_P"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {},
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1711-g250",
   "era": "2017年11月〜",
   "name": "2017年11月〜　250GT",
   "tab": "250GT",
   "short": "250GT",
   "dot": "#26272a",
   "sum": "2.5L V6 の標準グレード。外観は 370GT と同じで見分けは付きません（プレートの表示だけ変えています）。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "18インチ（245/50R18）",
    "標準の内装は布。本革とセミアニリン本革は注文装備",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SI",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1711-a250",
   "era": "2017年11月〜",
   "name": "2017年11月〜　250GT A Package",
   "tab": "250GT A",
   "short": "250 A",
   "dot": "#26272a",
   "sum": "2.5L の、装備を絞ったグレード。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "ハンドル右下のスイッチが無く、運転席まわりのスイッチも少なくなります",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt_a",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "NOMEM",
    "RPD",
    "SI",
    "SNB",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1711-v250",
   "era": "2017年11月〜",
   "name": "2017年11月〜　250VIP",
   "tab": "250VIP",
   "short": "250VIP",
   "dot": "#121214",
   "sum": "後席を重視した 2.5L の VIP。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "内装は本革で、ブラックとベージュから選べます",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250vip",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "GAS",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNB",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "lea_G",
     "lea_C"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {
    "in": 2
   },
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1711-hv",
   "era": "2017年11月〜",
   "name": "2017年11月〜　HYBRID",
   "tab": "HYBRID",
   "short": "HYBRID",
   "dot": "#26272a",
   "sum": "モーター付き 3.5L V6 のハイブリッド。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "18インチ（245/50R18）",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "HV",
    "LH",
    "MEM",
    "RPD",
    "SI",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1711-hva",
   "era": "2017年11月〜",
   "name": "2017年11月〜　HYBRID A Package",
   "tab": "HYBRID A",
   "short": "HV A",
   "dot": "#26272a",
   "sum": "ハイブリッドの、装備を絞ったグレード。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid_a",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "HV",
    "LH",
    "NOMEM",
    "RPD",
    "SI",
    "SNB",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1711-hvvip",
   "era": "2017年11月〜",
   "name": "2017年11月〜　HYBRID VIP",
   "tab": "HYBRID VIP",
   "short": "HV VIP",
   "dot": "#3b2a24",
   "sum": "最上級のハイブリッド VIP。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "セミアニリン本革・銀粉本木目・スエード調の天井が標準",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 遮音ガラスを採用し、計器盤右下のスイッチが飾りのない黒に（ソナーの位置もここから変えていますが、時期は推定）"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid_vip",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CI",
    "EFI",
    "ERI",
    "HV",
    "LH",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SI",
    "SNB",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "sa_P"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {},
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1912-g370",
   "era": "2019年12月〜",
   "name": "2019年12月〜　370GT",
   "tab": "370GT",
   "short": "370GT",
   "dot": "#26272a",
   "sum": "3.7L V6 の標準グレード。内装の選択肢がいちばん多い仕様です。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "18インチ（245/50R18）",
    "標準の内装は布（ネオソフィール／ジャカード織物）。スエード調は同じ価格帯の選択肢、本革とセミアニリン本革は注文装備",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,730kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SN",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0,
   "def": 1
  },
  {
   "id": "1912-ts",
   "era": "2019年12月〜",
   "name": "2019年12月〜　370GT Type S",
   "tab": "Type S",
   "short": "Type S",
   "dot": "#26272a",
   "sum": "専用バンパーと20インチのスポーティーなグレード。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "専用の前バンパー、艶のある黒の後ろディフューザー、20インチ（245/40R20）、4輪アルミ対向ピストンキャリパー",
    "マグネシウムのパドルシフト、アルミペダル、なめらかな革のハンドル。4輪アクティブステアとスポーツサスペンションも標準",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,770kg"
   ],
   "wheel": "20",
   "color": "black",
   "mats": {
    "DIFF": "BLACK_GLOSS",
    "PLATE": "PLATE_370gt_type_s",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "L_WHEEL": "LW_PM",
    "STITCH_WH": "ST_PM"
   },
   "std": {
    "diff": [
     "艶のある黒",
     "#060607"
    ]
   },
   "tags": [
    "APD",
    "AUP",
    "BKT",
    "BT",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "MEM",
    "PAD",
    "PG",
    "SN",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "ts_G",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "2205-ts-ps",
   "era": "2019年12月〜",
   "name": "2022年5月　370GT Type S PREMIUM SELECT EDITION（特別仕様車・限定100台）",
   "tab": "Type S PREMIUM",
   "short": "Type S PS",
   "dot": "#17181a",
   "sum": "2022年5月の特別仕様車（日産東京販売とオーテックの企画、限定100台）。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "グリルの枠・トランクの飾りが暗いメッキ。後ろの下側は艶のある黒",
    "リヤスポイラーとサンルーフ付き。ボディ色はホワイトパール・ブラック・ダークメタルグレーの3色だけ",
    "スポイラーの細かい形は写真からの推定です。内装の本革の色も資料に無く、推定です",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに"
   ],
   "wheel": "20",
   "color": "black",
   "mats": {
    "DIFF": "BLACK_GLOSS",
    "PLATE": "PLATE_370gt_type_s",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "L_WHEEL": "LW_PM",
    "STITCH_WH": "ST_PM",
    "CH_GRILLE": "DARK_CHROME",
    "CH_TRUNK": "DARK_CHROME"
   },
   "std": {
    "diff": [
     "艶のある黒",
     "#060607"
    ],
    "surround": [
     "暗いメッキ",
     "linear-gradient(135deg,#8d8e92,#3b3c40)"
    ],
    "trunkc": [
     "暗いメッキ",
     "linear-gradient(135deg,#8d8e92,#3b3c40)"
    ]
   },
   "tags": [
    "APD",
    "AUP",
    "BKT",
    "BT",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "MEM",
    "PAD",
    "PG",
    "SN",
    "SNB",
    "SPO",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "ts_G"
    ],
    "sr": [
     "1"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0,
   "colors": [
    "white",
    "black",
    "darkgray"
   ]
  },
  {
   "id": "1912-four",
   "era": "2019年12月〜",
   "name": "2019年12月〜　370GT FOUR",
   "tab": "FOUR",
   "short": "FOUR",
   "dot": "#26272a",
   "sum": "370GT の4輪駆動版。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "18インチ（245/50R18）",
    "全高は標準より 15mm 高い 1,515mm",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,820kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SN",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1912-foura",
   "era": "2019年12月〜",
   "name": "2019年12月〜　370GT FOUR A Package",
   "tab": "FOUR A",
   "short": "FOUR A",
   "dot": "#26272a",
   "sum": "4輪駆動の、装備を絞ったグレード。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、4輪駆動（アテーサE-TS）",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "全高は標準より 15mm 高い 1,515mm",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,810kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370gt_four_a",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "NOMEM",
    "RPD",
    "SN",
    "SNB",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.015,
   "rear": 0.0025
  },
  {
   "id": "1912-v370",
   "era": "2019年12月〜",
   "name": "2019年12月〜　370VIP",
   "tab": "370VIP",
   "short": "370VIP",
   "dot": "#3b2a24",
   "sum": "後席を重視した 3.7L の VIP。",
   "pts": [
    "3.7L V6（VQ37VHR、245kW・333PS）＋7速AT、後輪駆動",
    "セミアニリン本革・銀粉本木目・スエード調の天井が標準",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,760kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_370vip",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SN",
    "SNB",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "sa_P"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {},
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1912-g250",
   "era": "2019年12月〜",
   "name": "2019年12月〜　250GT",
   "tab": "250GT",
   "short": "250GT",
   "dot": "#26272a",
   "sum": "2.5L V6 の標準グレード。外観は 370GT と同じで見分けは付きません（プレートの表示だけ変えています）。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "18インチ（245/50R18）",
    "標準の内装は布。本革とセミアニリン本革は注文装備",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,710kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "MEM",
    "PG",
    "RPD",
    "SN",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1912-a250",
   "era": "2019年12月〜",
   "name": "2019年12月〜　250GT A Package",
   "tab": "250GT A",
   "short": "250 A",
   "dot": "#26272a",
   "sum": "2.5L の、装備を絞ったグレード。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "ハンドル右下のスイッチが無く、運転席まわりのスイッチも少なくなります",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,700kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250gt_a",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "NOMEM",
    "RPD",
    "SN",
    "SNB",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1912-v250",
   "era": "2019年12月〜",
   "name": "2019年12月〜　250VIP",
   "tab": "250VIP",
   "short": "250VIP",
   "dot": "#121214",
   "sum": "後席を重視した 2.5L の VIP。",
   "pts": [
    "2.5L V6（VQ25HR、165kW・225PS）＋7速AT、後輪駆動",
    "内装は本革で、ブラックとベージュから選べます",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,740kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_250vip",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "GAS",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SN",
    "SNB",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "lea_G",
     "lea_C"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {
    "in": 2
   },
   "lift": 0.01,
   "rear": 0.0
  },
  {
   "id": "1912-hv",
   "era": "2019年12月〜",
   "name": "2019年12月〜　HYBRID",
   "tab": "HYBRID",
   "short": "HYBRID",
   "dot": "#26272a",
   "sum": "モーター付き 3.5L V6 のハイブリッド。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "18インチ（245/50R18）",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,860kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "HV",
    "LH",
    "MEM",
    "RPD",
    "SN",
    "SNB",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue",
     "lea_G",
     "lea_C",
     "sa_P"
    ],
    "sr": [
     "0",
     "1"
    ],
    "au": [
     "std",
     "bose"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "2205-hv-ps",
   "era": "2019年12月〜",
   "name": "2022年5月　HYBRID PREMIUM SELECT EDITION（特別仕様車・限定100台）",
   "tab": "HYBRID PREMIUM",
   "short": "HYBRID PS",
   "dot": "#121214",
   "sum": "2022年5月の特別仕様車（日産東京販売とオーテックの企画、限定100台）。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "グリルの枠・トランクの飾り・前バンパーのモール・フォグの枠・18インチホイールが暗い色。後ろの下側は艶のある黒",
    "リヤスポイラーとサンルーフ付き。ボディ色はホワイトパールとブラックの2色だけ",
    "スポイラーの細かい形は写真からの推定です",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "BLACK_GLOSS",
    "PLATE": "PLATE_hybrid",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "DIAL_tach": "DIAL_tachh",
    "CH_GRILLE": "DARK_CHROME",
    "CH_TRUNK": "DARK_CHROME",
    "CH_BUMPER": "DARK_CHROME",
    "CH_FOG": "DARK_CHROME",
    "RIM": "RIM_GM"
   },
   "std": {
    "surround": [
     "暗いメッキ",
     "linear-gradient(135deg,#8d8e92,#3b3c40)"
    ],
    "trunkc": [
     "暗いメッキ",
     "linear-gradient(135deg,#8d8e92,#3b3c40)"
    ],
    "diff": [
     "艶のある黒",
     "#060607"
    ],
    "bumper": [
     "暗いメッキ",
     "linear-gradient(135deg,#8d8e92,#3b3c40)"
    ],
    "fog": [
     "暗いメッキ",
     "linear-gradient(135deg,#8d8e92,#3b3c40)"
    ]
   },
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "HV",
    "LH",
    "MEM",
    "RPD",
    "SN",
    "SNB",
    "SPO",
    "SSW",
    "STD"
   ],
   "opts": {
    "in": [
     "lea_G"
    ],
    "sr": [
     "1"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0,
   "colors": [
    "white",
    "black"
   ]
  },
  {
   "id": "1912-hva",
   "era": "2019年12月〜",
   "name": "2019年12月〜　HYBRID A Package",
   "tab": "HYBRID A",
   "short": "HV A",
   "dot": "#26272a",
   "sum": "ハイブリッドの、装備を絞ったグレード。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "電動のハンドル位置調整・シートの位置記憶・助手席オットマンなどが省かれ、本革・サンルーフ・BOSE は選べません",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,840kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid_a",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "AUP",
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "HV",
    "LH",
    "NOMEM",
    "RPD",
    "SN",
    "SNB",
    "STD"
   ],
   "opts": {
    "in": [
     "jac",
     "sue"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std"
    ]
   },
   "nstd": {},
   "lift": 0.0,
   "rear": 0.0
  },
  {
   "id": "1912-hvvip",
   "era": "2019年12月〜",
   "name": "2019年12月〜　HYBRID VIP",
   "tab": "HYBRID VIP",
   "short": "HV VIP",
   "dot": "#3b2a24",
   "sum": "最上級のハイブリッド VIP。",
   "pts": [
    "3.5L V6（VQ35HR、225kW・306PS）＋モーター（50kW・68PS）、後輪駆動",
    "前フェンダー後端に HYBRID の文字。左下のメーターは CHG／PWR 計、回転計の赤い帯は 7 から、後ろの棚の左にバッテリーの冷却口",
    "セミアニリン本革・銀粉本木目・スエード調の天井が標準",
    "後席の電動リクライニングとヒーター、肘掛けのスイッチ、リヤの電動サンシェードを装備",
    "Cピラーに VIP のエンブレム。全高は標準より 10mm 高い 1,510mm",
    "時期の違い: 前後・ハンドル・ホイール中央が NISSAN のエンブレムに。車両重量 1,880kg"
   ],
   "wheel": "18",
   "color": "black",
   "mats": {
    "DIFF": "PAINT",
    "PLATE": "PLATE_hybrid_vip",
    "SW3_BASE": "P_BLACK",
    "SW3_LINE": "P_BLACK",
    "DIAL_tach": "DIAL_tachh"
   },
   "std": {},
   "tags": [
    "BKS",
    "BS",
    "CN",
    "EFN",
    "ERN",
    "HV",
    "LH",
    "LV",
    "MEM",
    "RPD",
    "SHX",
    "SN",
    "SNB",
    "SSW",
    "VIP"
   ],
   "opts": {
    "in": [
     "sa_P"
    ],
    "sr": [
     "0"
    ],
    "au": [
     "std",
     "bose"
    ],
    "sh": [
     "down",
     "up"
    ],
    "arm": [
     "down",
     "open",
     "up"
    ],
    "sp": [
     "0",
     "1"
    ]
   },
   "nstd": {},
   "lift": 0.01,
   "rear": 0.0
  }
 ],
 "eras": {
  "2015年2月〜": "’15/2〜",
  "2015年12月〜": "’15/12〜",
  "2017年11月〜": "’17/11〜",
  "2019年12月〜": "’19/12〜"
 },
 "opts": [
  {
   "id": "in",
   "name": "内装",
   "always": 1,
   "eq": 1,
   "states": [
    {
     "id": "jac",
     "name": "ネオソフィール／ジャカード織物・ブラック",
     "short": "布 ブラック",
     "dot": "#26272a",
     "show": [
      "FAB",
      "KN1",
      "HST"
     ],
     "mats": {
      "L_SEAT": "SE_JAC_G",
      "L_INS": "SI_JAC_G",
      "L_UP": "SI_JAC_G",
      "STITCH": "ST_J",
      "STITCH_DR": "ST_J"
     },
     "note": "座る面はジャカード織物、まわりはネオソフィール（合成皮革）です。"
    },
    {
     "id": "sue",
     "name": "スエード調トリコット・ベージュ",
     "short": "スエード調 ベージュ",
     "dot": "#c8bb9a",
     "show": [
      "FAB",
      "KN1"
     ],
     "mats": {
      "L_SEAT": "SE_SUE_C",
      "L_INS": "SI_SUE_C",
      "L_UP": "SI_SUE_C",
      "TR_DASH": "TR_C",
      "TR_DOOR": "TR_C",
      "TR_ARM": "TR_C",
      "TR_CONS": "TR_C",
      "CONS_LID": "TR_C",
      "D_SOFT": "DS_C",
      "D_DOOR": "DS_C",
      "L_WHEEL": "LW_C",
      "P_WHEEL": "PW_C",
      "P_COL": "PW_C",
      "L_SHIFT": "LW_C",
      "GRILLE_DR": "GR_C",
      "P_SILL": "PB_C",
      "P_BELTC": "PB_C",
      "P_SEATB": "PB_C",
      "BELT": "BELT_C",
      "CARPET": "CP_C",
      "CARPET_MAT": "CM_C",
      "FOOTREST": "FR_C",
      "STITCH": "ST_C",
      "STITCH_DR": "ST_CD",
      "STITCH_WH": "ST_CW",
      "STITCH_HD": "ST_C",
      "SW_PANEL": "SP_C",
      "SPK_SEAT": "SK_CS",
      "SPK_NET": "SK_CS",
      "SEAT_GRIP": "SG_C",
      "BELT_GUIDE": "PB_C"
     },
     "note": "ドア・計器盤の下側・じゅうたんもベージュになります。"
    },
    {
     "id": "lea_G",
     "name": "本革・ブラック",
     "short": "本革 ブラック",
     "dot": "#121214",
     "show": [
      "LEA",
      "LS",
      "KN3",
      "BLT"
     ],
     "mats": {
      "L_SEAT": "SE_LEA_G",
      "L_INS": "SI_LEA_G",
      "L_UP": "SE_LEA_G"
     },
     "note": "座る面は細かい穴あき。前席は冷暖房付きになり、空調のつまみが3つに増えます。"
    },
    {
     "id": "lea_C",
     "name": "本革・ベージュ",
     "short": "本革 ベージュ",
     "dot": "#d3c29a",
     "show": [
      "LEA",
      "LS",
      "KN3",
      "BLT"
     ],
     "mats": {
      "L_SEAT": "SE_LEA_C",
      "L_INS": "SI_LEA_C",
      "L_UP": "SE_LEA_C",
      "TR_DASH": "TR_C",
      "TR_DOOR": "TR_C",
      "TR_ARM": "TR_C",
      "TR_CONS": "TR_C",
      "CONS_LID": "TR_C",
      "D_SOFT": "DS_C",
      "D_DOOR": "DS_C",
      "L_WHEEL": "LW_C",
      "P_WHEEL": "PW_C",
      "P_COL": "PW_C",
      "L_SHIFT": "LW_C",
      "GRILLE_DR": "GR_C",
      "P_SILL": "PB_C",
      "P_BELTC": "PB_C",
      "P_SEATB": "PB_C",
      "BELT": "BELT_C",
      "CARPET": "CP_C",
      "CARPET_MAT": "CM_C",
      "FOOTREST": "FR_C",
      "STITCH": "ST_C",
      "STITCH_DR": "ST_CD",
      "STITCH_WH": "ST_CW",
      "STITCH_HD": "ST_C",
      "SW_PANEL": "SP_C",
      "SPK_SEAT": "SK_C",
      "SPK_NET": "SK_C",
      "SEAT_GRIP": "SG_C",
      "BELT_GUIDE": "PB_C"
     },
     "note": "座る面は細かい穴あき。前席は冷暖房付きになり、空調のつまみが3つに増えます。ドア・計器盤の下側・じゅうたんもベージュになります。"
    },
    {
     "id": "sa_P",
     "name": "セミアニリン本革・ブラウン",
     "short": "セミアニリン ブラウン",
     "dot": "#3b2a24",
     "show": [
      "SA",
      "LS",
      "KN3",
      "BLT",
      "HST"
     ],
     "mats": {
      "L_SEAT": "SE_SA_P",
      "L_INS": "SI_SA_P",
      "L_UP": "SE_SA_P",
      "TR_ARM": "TR_P",
      "CONS_LID": "TR_P",
      "D_SOFT": "DS_P",
      "D_DOOR": "DS_P",
      "WOOD": "WOOD_AG",
      "WOOD_D": "WOOD_AGD",
      "WOOD_C": "WOOD_AGC",
      "HEADLINER": "ROOF_SUEDE",
      "STITCH": "ST_P",
      "STITCH_DR": "ST_P",
      "STITCH_HD": "ST_P",
      "L_WHEEL": "LW_PM",
      "STITCH_WH": "ST_PM",
      "SPK_SEAT": "SK_P",
      "SPK_NET": "SK_P"
     },
     "note": "プレミアムインテリアの内装。横に細かいひだの入った座る面、玉縁、銀粉本木目、スエード調の天井が付きます。"
    },
    {
     "id": "ts_G",
     "name": "Type S専用本革・ブラック",
     "short": "専用本革 ブラック",
     "dot": "#17181a",
     "show": [
      "LEA",
      "LS",
      "KN3"
     ],
     "mats": {
      "L_SEAT": "SE_LEA_G",
      "L_INS": "SI_TS_G",
      "L_UP": "SE_LEA_G"
     },
     "note": "Type S 専用の本革です。"
    },
    {
     "id": "lea_W",
     "name": "本革・ストーンホワイト",
     "short": "本革 ホワイト",
     "dot": "#dcd9cf",
     "show": [
      "LEA",
      "LS",
      "KN3",
      "BLT",
      "HST"
     ],
     "mats": {
      "L_SEAT": "SE_LEA_W",
      "L_INS": "SI_LEA_W",
      "L_UP": "SE_LEA_W",
      "TR_ARM": "TR_W",
      "CONS_LID": "TR_W",
      "D_SOFT": "DS_P",
      "D_DOOR": "DS_P",
      "STITCH": "ST_W",
      "STITCH_DR": "ST_W",
      "SPK_SEAT": "SK_W",
      "SPK_NET": "SK_W",
      "SEAT_GRIP": "SG_W"
     },
     "note": "この特別仕様車だけの白い本革です。"
    }
   ]
  },
  {
   "id": "sr",
   "name": "サンルーフ",
   "eq": 1,
   "states": [
    {
     "id": "0",
     "name": "サンルーフなし",
     "short": "なし",
     "dot": "#3a3c40",
     "show": [
      "RF0"
     ],
     "mats": {}
    },
    {
     "id": "1",
     "name": "電動ガラスサンルーフ付き",
     "short": "あり",
     "dot": "#0c0d0f",
     "show": [
      "RF1",
      "SR1"
     ],
     "mats": {},
     "note": "運転席側の天井にも持ち手が付きます。開口の大きさは写真からの推定です。"
    }
   ]
  },
  {
   "id": "au",
   "name": "オーディオ",
   "eq": 1,
   "states": [
    {
     "id": "std",
     "name": "標準の6スピーカー",
     "short": "標準",
     "dot": "#3a3c40",
     "show": [],
     "mats": {}
    },
    {
     "id": "bose",
     "name": "BOSE サウンドシステム（16スピーカー）",
     "short": "BOSE",
     "dot": "#9fa2a6",
     "show": [
      "BOSE"
     ],
     "mats": {},
     "note": "前席の肩にもスピーカーが付き、後ろの棚の形も変わります。"
    }
   ]
  },
  {
   "id": "sh",
   "name": "リヤサンシェード",
   "states": [
    {
     "id": "down",
     "name": "下ろした姿",
     "short": "下ろす",
     "dot": "#3a3c40",
     "show": [
      "SHD"
     ],
     "mats": {}
    },
    {
     "id": "up",
     "name": "上げた姿",
     "short": "上げる",
     "dot": "#77797d",
     "show": [
      "SHU"
     ],
     "mats": {},
     "note": "後ろのガラスの内側に電動の日よけを上げた姿です。"
    }
   ]
  },
  {
   "id": "arm",
   "name": "後席アームレスト",
   "states": [
    {
     "id": "down",
     "name": "前へ倒した姿",
     "short": "倒す",
     "dot": "#77797d",
     "show": [
      "ADN",
      "ACL"
     ],
     "mats": {},
     "note": "手元のスイッチで後席の背もたれ・空調・音響を操作できます。"
    },
    {
     "id": "open",
     "name": "倒して小物入れを開けた姿",
     "short": "開ける",
     "dot": "#a3a5a8",
     "show": [
      "ADN",
      "AOP"
     ],
     "mats": {}
    },
    {
     "id": "up",
     "name": "背もたれにしまった姿",
     "short": "しまう",
     "dot": "#3a3c40",
     "show": [
      "AUP"
     ],
     "mats": {}
    }
   ]
  },
  {
   "id": "sp",
   "name": "VIP特別装備",
   "states": [
    {
     "id": "0",
     "name": "付けていない姿",
     "short": "なし",
     "dot": "#3a3c40",
     "show": [],
     "mats": {}
    },
    {
     "id": "1",
     "name": "後席読書灯とFUGAの札付きカーペット",
     "short": "あり",
     "dot": "#d9d2bd",
     "show": [
      "SP"
     ],
     "mats": {},
     "note": "後席の読書灯と、FUGAの札が付いたカーペット（別料金の特別装備）です。"
    }
   ]
  }
 ],
 "optRule": [
  [
   [
    "in",
    "sa_P"
   ],
   [
    "sr",
    "1"
   ],
   "セミアニリン本革の内装（プレミアムインテリアパッケージ）とサンルーフは同時に選べません。"
  ]
 ],
 "colLab": [
  "この仕様の純正色",
  "ほかの純正色（この仕様には設定なし）"
 ],
 "color": "black",
 "ao2": "AUP",
 "floor": [
  3.7,
  6.9
 ],
 "wheelDot": "#8d9095",
 "rim": [
  "RIM"
 ],
 "wheels": [
  [
   "18",
   "18インチ",
   [
    "wh_18",
    "wh_18t"
   ]
  ],
  [
   "20",
   "20インチ（Type S）",
   [
    "wh_20",
    "wh_20t"
   ]
  ]
 ],
 "mats": {
  "DARK_CHROME": [
   [
    0.255,
    0.255,
    0.268
   ],
   1,
   0.06
  ],
  "RIM_GM": [
   [
    0.105,
    0.106,
    0.111
   ],
   1,
   0.21,
   {
    "cc": [
     0.7,
     0.03
    ]
   }
  ],
  "GRILLE_MESH": [
   [
    0.045,
    0.043,
    0.042
   ],
   0.3,
   0.35,
   {
    "cc": [
     0.2,
     0.1
    ]
   }
  ],
  "GLASS_ROOF": [
   [
    0.004,
    0.0044,
    0.0048
   ],
   0,
   0.03,
   {
    "cc": [
     1,
     0.02
    ]
   }
  ],
  "EMBLEM_INK": [
   [
    0.0075,
    0.0075,
    0.008
   ],
   0,
   0.16,
   {
    "cc": [
     0.6,
     0.05
    ]
   }
  ],
  "CALIPER_S": [
   [
    0.47,
    0.47,
    0.475
   ],
   0.85,
   0.34,
   {
    "cc": [
     0.25,
     0.2
    ]
   }
  ],
  "LED_AMBER": [
   [
    0.62,
    0.3,
    0.05
   ],
   0,
   0.25
  ],
  "STOP_REFL": [
   [
    0.62,
    0.62,
    0.63
   ],
   1,
   0.14
  ],
  "STOP_LED": [
   [
    0.4,
    0.02,
    0.015
   ],
   0,
   0.18,
   {
    "em": [
     [
      1,
      0.03,
      0.015
     ],
     0
    ],
    "lamp": [
     0,
     2.4
    ]
   }
  ],
  "DEFOG": [
   [
    0.115,
    0.055,
    0.026
   ],
   0.25,
   0.5,
   {
    "amap": "images/defog.png"
   }
  ],
  "SHADE_MESH": [
   [
    0.022,
    0.022,
    0.023
   ],
   0,
   0.75,
   {
    "alpha": 0.6
   }
  ],
  "CH_GRILLE": [
   [
    0.8,
    0.81,
    0.82
   ],
   1,
   0.05
  ],
  "CH_TRUNK": [
   [
    0.8,
    0.81,
    0.82
   ],
   1,
   0.05
  ],
  "CH_BUMPER": [
   [
    0.8,
    0.81,
    0.82
   ],
   1,
   0.05
  ],
  "CH_FOG": [
   [
    0.8,
    0.81,
    0.82
   ],
   1,
   0.05
  ],
  "TR_DASH": [
   [
    0.0185,
    0.0185,
    0.019
   ],
   0,
   0.5,
   {
    "grain": [
     760,
     0.00012
    ]
   }
  ],
  "TR_DOOR": [
   [
    0.0185,
    0.0185,
    0.019
   ],
   0,
   0.5,
   {
    "grain": [
     760,
     0.00012
    ]
   }
  ],
  "TR_ARM": [
   [
    0.0185,
    0.0185,
    0.019
   ],
   0,
   0.5,
   {
    "grain": [
     760,
     0.00012
    ]
   }
  ],
  "TR_CONS": [
   [
    0.0185,
    0.0185,
    0.019
   ],
   0,
   0.5,
   {
    "grain": [
     760,
     0.00012
    ]
   }
  ],
  "CONS_LID": [
   [
    0.0185,
    0.0185,
    0.019
   ],
   0,
   0.5,
   {
    "grain": [
     760,
     0.00012
    ]
   }
  ],
  "D_DOOR": [
   [
    0.0205,
    0.0205,
    0.0212
   ],
   0,
   0.6,
   {
    "grain": [
     700,
     0.00016
    ]
   }
  ],
  "P_COL": [
   [
    0.017,
    0.017,
    0.0175
   ],
   0,
   0.54
  ],
  "P_SILL": [
   [
    0.017,
    0.017,
    0.0175
   ],
   0,
   0.54
  ],
  "P_BELTC": [
   [
    0.017,
    0.017,
    0.0175
   ],
   0,
   0.54
  ],
  "P_SEATB": [
   [
    0.017,
    0.017,
    0.0175
   ],
   0,
   0.54
  ],
  "SW3_BASE": [
   [
    0.017,
    0.017,
    0.0175
   ],
   0,
   0.54
  ],
  "SW_PANEL": [
   [
    0.52,
    0.525,
    0.53
   ],
   0.75,
   0.38,
   {
    "cc": [
     0.25,
     0.15
    ]
   }
  ],
  "SILVER": [
   [
    0.52,
    0.525,
    0.53
   ],
   0.75,
   0.38,
   {
    "cc": [
     0.25,
     0.15
    ]
   }
  ],
  "SW_GREY": [
   [
    0.075,
    0.076,
    0.08
   ],
   0.35,
   0.38
  ],
  "HANDLE": [
   [
    0.56,
    0.565,
    0.575
   ],
   1,
   0.3
  ],
  "HANDLE_IN": [
   [
    0.0115,
    0.0115,
    0.012
   ],
   0,
   0.5
  ],
  "SW3_LINE": [
   [
    0.72,
    0.72,
    0.73
   ],
   1,
   0.17
  ],
  "GRILLE_BLK": [
   [
    0.02,
    0.02,
    0.021
   ],
   0,
   0.55,
   {
    "holes": [
     "x",
     417,
     0.33,
     [
      0.002,
      0.002,
      0.002
     ],
     0.0004
    ]
   }
  ],
  "GRILLE_DR": [
   [
    0.02,
    0.02,
    0.021
   ],
   0,
   0.55,
   {
    "holes": [
     "x",
     417,
     0.33,
     [
      0.002,
      0.002,
      0.002
     ],
     0.0004
    ]
   }
  ],
  "GRILLE_TRI": [
   [
    0.02,
    0.02,
    0.021
   ],
   0,
   0.55,
   {
    "holes": [
     "x",
     417,
     0.33,
     [
      0.002,
      0.002,
      0.002
     ],
     0.0004
    ]
   }
  ],
  "GRILLE_LIGHT": [
   [
    0.423,
    0.423,
    0.4005
   ],
   0,
   0.55,
   {
    "holes": [
     "x",
     417,
     0.33,
     [
      0.03,
      0.03,
      0.03
     ],
     0.0004
    ]
   }
  ],
  "FOOTREST": [
   [
    0.0165,
    0.0165,
    0.017
   ],
   0,
   1,
   {
    "grain": [
     420,
     0.0005,
     0.35
    ]
   }
  ],
  "STITCH": [
   [
    0.034,
    0.034,
    0.035
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "STITCH_DR": [
   [
    0.06,
    0.058,
    0.056
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "STITCH_WH": [
   [
    0.03,
    0.03,
    0.031
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "STITCH_HD": [
   [
    0.3,
    0.295,
    0.28
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "L_UP": [
   [
    0.0165,
    0.0165,
    0.017
   ],
   0,
   0.44,
   {
    "grain": [
     620,
     0.00016
    ]
   }
  ],
  "L_INS": [
   [
    0.0165,
    0.0165,
    0.017
   ],
   0,
   0.44,
   {
    "grain": [
     620,
     0.00016
    ]
   }
  ],
  "PIPING": [
   [
    0.056,
    0.039,
    0.034
   ],
   0,
   0.44
  ],
  "SE_LEA_G": [
   [
    0.0165,
    0.0165,
    0.017
   ],
   0,
   0.43,
   {
    "grain": [
     620,
     0.00016
    ]
   }
  ],
  "SE_LEA_C": [
   [
    0.52,
    0.46,
    0.33
   ],
   0,
   0.46,
   {
    "grain": [
     620,
     0.00016
    ]
   }
  ],
  "SE_LEA_W": [
   [
    0.62,
    0.62,
    0.6
   ],
   0,
   0.46,
   {
    "grain": [
     620,
     0.00016
    ]
   }
  ],
  "SE_SA_P": [
   [
    0.034,
    0.0235,
    0.0205
   ],
   0,
   0.5,
   {
    "grain": [
     620,
     0.00016
    ]
   }
  ],
  "SE_JAC_G": [
   [
    0.0178,
    0.0178,
    0.0185
   ],
   0,
   0.48,
   {
    "grain": [
     620,
     0.00016
    ]
   }
  ],
  "SE_SUE_C": [
   [
    0.475,
    0.41,
    0.29
   ],
   0,
   0.97,
   {
    "grain": [
     1500,
     0.0002,
     0.2
    ]
   }
  ],
  "SI_LEA_G": [
   [
    0.0172,
    0.0172,
    0.0177
   ],
   0,
   0.43,
   {
    "map": [
     "images/seat_lea_c.jpg",
     "images/seat_lea_n.jpg",
     2.25,
     1.0
    ]
   }
  ],
  "SI_LEA_C": [
   [
    0.52,
    0.46,
    0.33
   ],
   0,
   0.46,
   {
    "map": [
     "images/seat_lea_c.jpg",
     "images/seat_lea_n.jpg",
     2.25,
     1.0
    ]
   }
  ],
  "SI_LEA_W": [
   [
    0.62,
    0.62,
    0.6
   ],
   0,
   0.46,
   {
    "map": [
     "images/seat_lea_c.jpg",
     "images/seat_lea_n.jpg",
     2.25,
     1.0
    ]
   }
  ],
  "SI_TS_G": [
   [
    0.0172,
    0.0172,
    0.0177
   ],
   0,
   0.43,
   {
    "map": [
     "images/seat_ts_c.jpg",
     "images/seat_ts_n.jpg",
     2.25,
     1.0
    ]
   }
  ],
  "SI_SA_P": [
   [
    0.036,
    0.025,
    0.022
   ],
   0,
   0.5,
   {
    "map": [
     "images/seat_sa_c.jpg",
     "images/seat_sa_n.jpg",
     3.3333,
     1.0
    ]
   }
  ],
  "SI_JAC_G": [
   [
    0.0235,
    0.0236,
    0.025
   ],
   0,
   0.9,
   {
    "map": [
     "images/seat_jac_c.jpg",
     "images/seat_jac_n.jpg",
     2.2989,
     1.0
    ]
   }
  ],
  "SI_SUE_C": [
   [
    0.495,
    0.43,
    0.305
   ],
   0,
   0.97,
   {
    "map": [
     "images/seat_sue_c.jpg",
     "images/seat_sue_n.jpg",
     1.0,
     1.0
    ]
   }
  ],
  "TR_C": [
   [
    0.52,
    0.46,
    0.33
   ],
   0,
   0.52,
   {
    "grain": [
     760,
     0.00012
    ]
   }
  ],
  "DS_C": [
   [
    0.075,
    0.068,
    0.056
   ],
   0,
   0.58,
   {
    "grain": [
     700,
     0.00016
    ]
   }
  ],
  "LW_C": [
   [
    0.06,
    0.055,
    0.046
   ],
   0,
   0.42,
   {
    "grain": [
     800,
     0.0001
    ]
   }
  ],
  "PW_C": [
   [
    0.06,
    0.055,
    0.046
   ],
   0,
   0.52
  ],
  "GR_C": [
   [
    0.45,
    0.4,
    0.285
   ],
   0,
   0.6,
   {
    "holes": [
     "x",
     417,
     0.33,
     [
      0.05,
      0.045,
      0.034
     ],
     0.0004
    ]
   }
  ],
  "PB_C": [
   [
    0.5,
    0.44,
    0.315
   ],
   0,
   0.56
  ],
  "SP_C": [
   [
    0.115,
    0.103,
    0.086
   ],
   0.55,
   0.36,
   {
    "cc": [
     0.2,
     0.15
    ]
   }
  ],
  "CP_C": [
   [
    0.26,
    0.22,
    0.155
   ],
   0,
   1,
   {
    "grain": [
     420,
     0.0005,
     0.35
    ]
   }
  ],
  "CM_C": [
   [
    0.3,
    0.255,
    0.18
   ],
   0,
   1,
   {
    "grain": [
     420,
     0.0005,
     0.35
    ]
   }
  ],
  "FR_C": [
   [
    0.28,
    0.24,
    0.17
   ],
   0,
   1,
   {
    "grain": [
     420,
     0.0005,
     0.35
    ]
   }
  ],
  "BELT_C": [
   [
    0.36,
    0.335,
    0.26
   ],
   0,
   0.62
  ],
  "ST_C": [
   [
    0.4,
    0.345,
    0.24
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "ST_CD": [
   [
    0.6,
    0.535,
    0.42
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "ST_CW": [
   [
    0.115,
    0.105,
    0.088
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "WOOD_D": [
   [
    1,
    1,
    1
   ],
   0.1,
   0.34,
   {
    "cc": [
     1,
     0.02
    ],
    "wood": [
     [
      0.0135,
      0.0036,
      0.0019
     ],
     [
      0.06,
      0.0148,
      0.0056
     ],
     [
      0.115,
      0.0345,
      0.0125
     ]
    ],
    "axis": "z"
   }
  ],
  "WOOD_AGD": [
   [
    1,
    1,
    1
   ],
   0.1,
   0.34,
   {
    "cc": [
     1,
     0.02
    ],
    "silverwood": [
     [
      0.03,
      0.0195,
      0.016
     ],
     [
      0.066,
      0.043,
      0.035
     ],
     [
      0.34,
      0.285,
      0.245
     ]
    ],
    "axis": "z"
   }
  ],
  "WOOD_C": [
   [
    1,
    1,
    1
   ],
   0.1,
   0.34,
   {
    "cc": [
     1,
     0.02
    ],
    "wood": [
     [
      0.0135,
      0.0036,
      0.0019
     ],
     [
      0.06,
      0.0148,
      0.0056
     ],
     [
      0.115,
      0.0345,
      0.0125
     ]
    ],
    "axis": "c"
   }
  ],
  "WOOD_AGC": [
   [
    1,
    1,
    1
   ],
   0.1,
   0.34,
   {
    "cc": [
     1,
     0.02
    ],
    "silverwood": [
     [
      0.03,
      0.0195,
      0.016
     ],
     [
      0.066,
      0.043,
      0.035
     ],
     [
      0.34,
      0.285,
      0.245
     ]
    ],
    "axis": "c"
   }
  ],
  "DIFF": [
   [
    0.0045,
    0.0045,
    0.005
   ],
   0,
   0.09,
   {
    "cc": [
     1,
     0.03
    ]
   }
  ],
  "TR_P": [
   [
    0.034,
    0.0235,
    0.0205
   ],
   0,
   0.5,
   {
    "grain": [
     760,
     0.00012
    ]
   }
  ],
  "DS_P": [
   [
    0.045,
    0.04,
    0.038
   ],
   0,
   0.58,
   {
    "grain": [
     700,
     0.00016
    ]
   }
  ],
  "WOOD_AG": [
   [
    1,
    1,
    1
   ],
   0.1,
   0.34,
   {
    "cc": [
     1,
     0.02
    ],
    "silverwood": [
     [
      0.03,
      0.0195,
      0.016
     ],
     [
      0.066,
      0.043,
      0.035
     ],
     [
      0.34,
      0.285,
      0.245
     ]
    ]
   }
  ],
  "ROOF_SUEDE": [
   [
    0.5,
    0.5,
    0.475
   ],
   0,
   0.97,
   {
    "grain": [
     900,
     0.00025,
     0.16
    ]
   }
  ],
  "ST_P": [
   [
    0.062,
    0.045,
    0.039
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "LW_PM": [
   [
    0.0155,
    0.0155,
    0.016
   ],
   0,
   0.34,
   {
    "grain": [
     1200,
     5e-05
    ]
   }
  ],
  "ST_PM": [
   [
    0.36,
    0.355,
    0.34
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "TR_W": [
   [
    0.62,
    0.62,
    0.6
   ],
   0,
   0.48,
   {
    "grain": [
     760,
     0.00012
    ]
   }
  ],
  "ST_W": [
   [
    0.6,
    0.6,
    0.58
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "ST_J": [
   [
    0.036,
    0.036,
    0.038
   ],
   0,
   0.62,
   {
    "stitch": 2
   }
  ],
  "GUNMETAL": [
   [
    0.085,
    0.087,
    0.092
   ],
   0.8,
   0.32,
   {
    "cc": [
     0.2,
     0.1
    ]
   }
  ],
  "LABEL_DK": [
   [
    0.15,
    0.15,
    0.15
   ],
   0,
   0.42,
   {
    "label": 1
   }
  ],
  "SPK_NET": [
   [
    0.068,
    0.07,
    0.074
   ],
   0,
   0.78,
   {
    "holes": [
     "uv",
     50,
     0.3,
     [
      0.0034000000000000002,
      0.0035000000000000005,
      0.0037
     ],
     0.0003
    ]
   }
  ],
  "SPK_SEAT": [
   [
    0.02,
    0.02,
    0.0206
   ],
   0,
   0.78,
   {
    "holes": [
     "uv",
     50,
     0.3,
     [
      0.004,
      0.004,
      0.00412
     ],
     0.0003
    ]
   }
  ],
  "SK_C": [
   [
    0.47,
    0.415,
    0.3
   ],
   0,
   0.78,
   {
    "holes": [
     "uv",
     50,
     0.3,
     [
      0.094,
      0.083,
      0.06
     ],
     0.0003
    ]
   }
  ],
  "SK_CS": [
   [
    0.44,
    0.38,
    0.27
   ],
   0,
   0.78,
   {
    "holes": [
     "uv",
     50,
     0.3,
     [
      0.08800000000000001,
      0.07600000000000001,
      0.054000000000000006
     ],
     0.0003
    ]
   }
  ],
  "SK_P": [
   [
    0.034,
    0.025,
    0.022
   ],
   0,
   0.78,
   {
    "holes": [
     "uv",
     50,
     0.3,
     [
      0.0068000000000000005,
      0.005000000000000001,
      0.0044
     ],
     0.0003
    ]
   }
  ],
  "SK_W": [
   [
    0.56,
    0.56,
    0.54
   ],
   0,
   0.78,
   {
    "holes": [
     "uv",
     50,
     0.3,
     [
      0.11200000000000002,
      0.11200000000000002,
      0.10800000000000001
     ],
     0.0003
    ]
   }
  ],
  "FLARE": [
   [
    0.56,
    0.052,
    0.014
   ],
   0,
   0.34,
   {
    "cc": [
     0.25,
     0.05
    ]
   }
  ],
  "SEAT_GRIP": [
   [
    0.235,
    0.235,
    0.24
   ],
   0.35,
   0.42
  ],
  "SG_C": [
   [
    0.47,
    0.415,
    0.295
   ],
   0.05,
   0.48
  ],
  "SG_W": [
   [
    0.55,
    0.55,
    0.53
   ],
   0.05,
   0.46
  ],
  "SHELF_TRIM": [
   [
    0.075,
    0.075,
    0.078
   ],
   0,
   0.45
  ],
  "SPK_CLOTH": [
   [
    0.026,
    0.026,
    0.027
   ],
   0,
   0.9,
   {
    "grain": [
     1500,
     0.0003,
     0.35
    ]
   }
  ],
  "HV_MESH": [
   [
    0.034,
    0.034,
    0.035
   ],
   0,
   0.55,
   {
    "holes": [
     "y",
     500,
     0.33,
     [
      0.003,
      0.003,
      0.003
     ],
     0.0004
    ]
   }
  ],
  "LABEL_BASE": [
   [
    0.0085,
    0.0085,
    0.009
   ],
   0,
   0.4
  ],
  "BELT_GUIDE": [
   [
    0.055,
    0.055,
    0.06
   ],
   0.9,
   0.16,
   {
    "cc": [
     0.5,
     0.05
    ]
   }
  ],
  "ARM_GREY": [
   [
    0.046,
    0.048,
    0.049
   ],
   0.15,
   0.42
  ],
  "LCD_GREY": [
   [
    0.19,
    0.215,
    0.225
   ],
   0,
   0.12,
   {
    "cc": [
     0.6,
     0.03
    ]
   }
  ],
  "MARK_WHITE": [
   [
    0.72,
    0.72,
    0.71
   ],
   0,
   0.5
  ],
  "MAGNESIUM": [
   [
    0.42,
    0.425,
    0.43
   ],
   0.92,
   0.4
  ],
  "ALU_PEDAL": [
   [
    0.7,
    0.705,
    0.71
   ],
   0.75,
   0.32
  ]
 },
 "glass": {
  "GLASS_REAR": [
   0.66,
   [
    0.0036,
    0.0042,
    0.0042
   ],
   null
  ],
  "STOP_LENS": [
   0.1,
   [
    0.05,
    0.05,
    0.052
   ],
   null
  ]
 },
 "pics": {
  "DIAL_pwr": [
   "images/pwr.jpg",
   null,
   0.36,
   0.8,
   0.42
  ],
  "DIAL_tachh": [
   "images/tachh.jpg",
   null,
   0.36,
   0.8,
   0.42
  ],
  "TAG_FUGA": [
   "images/tag_fuga.jpg",
   null,
   0,
   1,
   0.28,
   0.85
  ],
  "PLATE_250gt": [
   "images/plate_250gt.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_250gt_a": [
   "images/plate_250gt_a.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_250vip": [
   "images/plate_250vip.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_370gt": [
   "images/plate_370gt.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_370gt_four": [
   "images/plate_370gt_four.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_370gt_four_a": [
   "images/plate_370gt_four_a.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_370gt_type_s": [
   "images/plate_370gt_type_s.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_370vip": [
   "images/plate_370vip.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_hybrid": [
   "images/plate_hybrid.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_hybrid_a": [
   "images/plate_hybrid_a.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_hybrid_vip": [
   "images/plate_hybrid_vip.jpg",
   null,
   0,
   1,
   0.36
  ]
 },
 "colors": [
  [
   "black",
   "スーパーブラック（KH3）",
   "ブラック",
   "#070708",
   [
    0.004,
    0.004,
    0.0043
   ],
   [
    0.0032,
    0.0032,
    0.0035
   ],
   [
    0.002,
    0.002,
    0.0022
   ],
   0.0,
   0.34,
   0.006,
   0,
   null,
   0.12
  ],
  [
   "darkblue",
   "ダークブルー（BW5）",
   "ダークブルー",
   "#0f2038",
   [
    0.0125,
    0.036,
    0.092
   ],
   [
    0.005,
    0.0145,
    0.04
   ],
   [
    0.001,
    0.0025,
    0.0075
   ],
   0.7,
   0.28,
   0.01
  ],
  [
   "white",
   "ブリリアントホワイトパール（QAB）",
   "ホワイトパール",
   "#ecebe5",
   [
    0.86,
    0.86,
    0.835
   ],
   [
    0.79,
    0.79,
    0.77
   ],
   [
    0.64,
    0.64,
    0.63
   ],
   0.0,
   0.36,
   0.01
  ],
  [
   "silver",
   "ブリリアントシルバー（K23）",
   "シルバー",
   "#b4b7ba",
   [
    0.66,
    0.67,
    0.68
   ],
   [
    0.4,
    0.405,
    0.415
   ],
   [
    0.105,
    0.108,
    0.112
   ],
   0.9,
   0.3,
   0.01
  ],
  [
   "darkgray",
   "ダークメタルグレー（KAD）",
   "グレー",
   "#55585d",
   [
    0.17,
    0.175,
    0.185
   ],
   [
    0.082,
    0.085,
    0.091
   ],
   [
    0.021,
    0.022,
    0.0235
   ],
   0.85,
   0.3,
   0.01
  ],
  [
   "brown",
   "プレミアムブラウン（CAN）",
   "ブラウン",
   "#4f3c31",
   [
    0.135,
    0.09,
    0.064
   ],
   [
    0.06,
    0.04,
    0.029
   ],
   [
    0.0145,
    0.0098,
    0.0076
   ],
   0.85,
   0.3,
   0.01
  ],
  [
   "garnet",
   "ガーネットブラック（GAC）",
   "ガーネット",
   "#24141c",
   [
    0.052,
    0.021,
    0.034
   ],
   [
    0.0165,
    0.0078,
    0.0118
   ],
   [
    0.004,
    0.002,
    0.003
   ],
   0.75,
   0.3,
   0.01
  ]
 ],
 "panels": [
  [
   "hood",
   "ボンネット"
  ],
  [
   "fbumper",
   "前バンパー"
  ],
  [
   "fender",
   "フェンダー"
  ],
  [
   "door",
   "ドア"
  ],
  [
   "quarter",
   "クォーター"
  ],
  [
   "sill",
   "サイドシル"
  ],
  [
   "roof",
   "ルーフ"
  ],
  [
   "mirror",
   "ドアミラー"
  ],
  [
   "trunk",
   "トランク"
  ],
  [
   "rbumper",
   "後ろバンパー"
  ]
 ],
 "parts": [
  [
   "emblem",
   "エンブレム",
   [
    "CHROME#emblem"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "letter",
   "車名の文字",
   [
    "CHROME#letter"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "surround",
   "グリルの枠",
   [
    "CH_GRILLE"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "mesh",
   "グリルの網",
   [
    "GRILLE_MESH"
   ],
   [
    "濃いグレー",
    "#2b2a2a"
   ]
  ],
  [
   "bumper",
   "前バンパーのモール",
   [
    "CH_BUMPER"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "fog",
   "フォグの枠",
   [
    "CH_FOG"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "window",
   "窓枠",
   [
    "CHROME#window"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "handle",
   "ドアハンドル",
   [
    "CHROME#handle"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "trunkc",
   "トランクのメッキ",
   [
    "CH_TRUNK"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "pillar",
   "ピラー・ミラー根元",
   [
    "BLACK_GLOSS#pillar"
   ],
   [
    "艶のある黒",
    "#060607"
   ]
  ],
  [
   "diff",
   "後ろバンパーの下側",
   [
    "DIFF"
   ],
   [
    "車体と同じ色",
    "linear-gradient(135deg,#8b8e93,#2a2b2e)"
   ]
  ],
  [
   "tip",
   "マフラー出口",
   [
    "EXHAUST_TIP"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#d8d8da,#8a8d91)"
   ]
  ],
  [
   "caliper",
   "ブレーキキャリパー",
   [
    "CALIPER",
    "CALIPER_S"
   ],
   [
    "シルバー",
    "#8e9194"
   ]
  ]
 ],
 "views": {
  "front": [
   3.2,
   1.2,
   4.8
  ],
  "side": [
   6.4,
   1.05,
   0.1
  ],
  "rear": [
   3.35,
   1.4,
   -4.8
  ]
 },
 "cabin": [
  {
   "name": "運転席",
   "at": [
    -0.375,
    1.155,
    -0.06
   ],
   "to": [
    -0.335,
    1.0,
    1.0
   ],
   "fov": 60
  },
  {
   "name": "助手席",
   "at": [
    0.375,
    1.155,
    -0.06
   ],
   "to": [
    0.1,
    0.96,
    1.0
   ],
   "fov": 60
  },
  {
   "name": "中央",
   "at": [
    0,
    1.1,
    -0.12
   ],
   "to": [
    0,
    0.8,
    0.9
   ],
   "fov": 60
  },
  {
   "name": "後席",
   "at": [
    0.36,
    1.13,
    -0.92
   ],
   "to": [
    0.02,
    0.92,
    0.6
   ],
   "fov": 62
  },
  {
   "name": "前席を見る",
   "at": [
    0,
    1.16,
    0.42
   ],
   "to": [
    0,
    0.8,
    -0.75
   ],
   "fov": 66
  },
  {
   "name": "後席を見る",
   "at": [
    0,
    1.19,
    0.02
   ],
   "to": [
    0,
    0.74,
    -1.0
   ],
   "fov": 66
  }
 ],
 "shots": [
  [
   "outdoor_f34",
   "370GT 前から"
  ],
  [
   "outdoor_side",
   "370GT 真横"
  ],
  [
   "outdoor_r34",
   "370GT 後ろから"
  ],
  [
   "studio_f34",
   "370GT スタジオ"
  ],
  [
   "detail_corner",
   "ヘッドライトとフォグ"
  ],
  [
   "detail_grille",
   "グリル"
  ],
  [
   "detail_wheel",
   "18インチとタイヤ"
  ],
  [
   "detail_rear",
   "テールランプ"
  ],
  [
   "ts_front34",
   "Type S 前から"
  ],
  [
   "ts_rear34",
   "Type S 後ろから"
  ],
  [
   "ts_nose",
   "Type S の専用バンパー"
  ],
  [
   "ts_wheel",
   "Type S の20インチ"
  ],
  [
   "hv_front34",
   "HYBRID 前から"
  ],
  [
   "hv_rear34",
   "HYBRID 後ろから"
  ],
  [
   "hv_letter",
   "HYBRID の文字"
  ],
  [
   "vip_rear34",
   "370VIP 後ろから"
  ],
  [
   "vip_letter",
   "VIP のエンブレム"
  ],
  [
   "four_front34",
   "370GT FOUR 前から"
  ],
  [
   "four_side",
   "370GT FOUR 真横"
  ],
  [
   "g250_front34",
   "250GT 前から"
  ],
  [
   "a250_front34",
   "250GT A Package 前から"
  ],
  [
   "sunroof",
   "サンルーフ"
  ],
  [
   "cool_front34",
   "クール エクスクルーシブ"
  ],
  [
   "cool_grille",
   "クールの黒いグリル網"
  ],
  [
   "ps_hv_front34",
   "PREMIUM SELECT（HYBRID）前から"
  ],
  [
   "ps_hv_rear34",
   "PREMIUM SELECT（HYBRID）後ろから"
  ],
  [
   "ps_hv_wheel",
   "PREMIUM SELECT の暗色ホイール"
  ],
  [
   "ps_hv_nose",
   "PREMIUM SELECT の暗色メッキ"
  ],
  [
   "ps_ts_front34",
   "PREMIUM SELECT（Type S）前から"
  ],
  [
   "ps_ts_rear34",
   "PREMIUM SELECT（Type S）後ろから"
  ],
  [
   "era1_front",
   "2015年2月〜 前のエンブレム"
  ],
  [
   "era1_rear",
   "2015年2月〜 後ろ"
  ],
  [
   "era2_rear",
   "2015年12月〜 後ろ"
  ],
  [
   "era4_front",
   "2019年12月〜 前のエンブレム"
  ],
  [
   "era4_rear",
   "2019年12月〜 後ろ"
  ],
  [
   "detail_int",
   "370GT 運転席まわり（布 ブラック）"
  ],
  [
   "int_meter",
   "メーター"
  ],
  [
   "int_console",
   "センターコンソール"
  ],
  [
   "int_seat",
   "前席（布 ブラック）"
  ],
  [
   "int_rear",
   "後席（布 ブラック）"
  ],
  [
   "int_pedal",
   "足元"
  ],
  [
   "ts_driver",
   "Type S 運転席"
  ],
  [
   "ts_pedal",
   "Type S のアルミペダル"
  ],
  [
   "ts_seat",
   "Type S 専用本革"
  ],
  [
   "hv_meter",
   "HYBRID のメーター"
  ],
  [
   "a250_dash",
   "A Package の計器盤"
  ],
  [
   "in_sue_dash",
   "スエード調 ベージュ"
  ],
  [
   "in_sue_seat",
   "スエード調の前席"
  ],
  [
   "in_leaG_dash",
   "本革 ブラック"
  ],
  [
   "in_leaG_seat",
   "本革 ブラックの前席"
  ],
  [
   "in_leaC_dash",
   "本革 ベージュ"
  ],
  [
   "in_leaC_seat",
   "本革 ベージュの前席"
  ],
  [
   "in_leaC_rear",
   "本革 ベージュの後席"
  ],
  [
   "in_saP_dash",
   "セミアニリン ブラウンと銀粉本木目"
  ],
  [
   "in_saP_seat",
   "セミアニリンの前席"
  ],
  [
   "in_saP_rear",
   "セミアニリンの後席"
  ],
  [
   "cool_dash",
   "クールの白い本革"
  ],
  [
   "cool_seat",
   "クールの前席"
  ],
  [
   "cool_rear",
   "クールの後席"
  ],
  [
   "vip_rearseat",
   "370VIP の後席"
  ],
  [
   "vip_arm",
   "VIP の肘掛け"
  ],
  [
   "vip_armopen",
   "肘掛けの小物入れ"
  ],
  [
   "vip_shade",
   "リヤ電動サンシェード"
  ],
  [
   "v250_rearseat",
   "250VIP の後席"
  ],
  [
   "sunroof_in",
   "サンルーフの車内側"
  ],
  [
   "bose_shelf",
   "後ろの棚と BOSE"
  ]
 ],
 "model": [
  "data/car_0.txt",
  "data/car_1.txt",
  "data/car_2.txt"
 ],
 "bytes": 17666700
};
const IN={
 "lea": [
  0.0165,
  0.0165,
  0.017
 ],
 "trim": [
  0.0185,
  0.0185,
  0.019
 ],
 "soft": [
  0.0205,
  0.0205,
  0.0212
 ],
 "light": [
  0.47,
  0.47,
  0.445
 ],
 "roof": [
  0.5,
  0.5,
  0.475
 ],
 "carpet": [
  0.013,
  0.013,
  0.0135
 ],
 "stitch": [
  0.115,
  0.11,
  0.105
 ]
};
for(const d of CFG.parts)if(d[4])d[4]=new RegExp(d[4]);
