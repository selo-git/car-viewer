// 車種ごとの設定（build.py が書き出す）
const CFG={
 "paintTone": 1.1,
 "exp": {
  "overcast": 0.8
 },
 "year": "2001",
 "years": [
  {
   "id": "2000rs",
   "era": "2000年5月〜",
   "name": "2000年5月〜　RS200",
   "tab": "RS200",
   "short": "RS200",
   "dot": "#f1f1ee",
   "sum": "フォグランプと濃いガラスのない、素のRS200。",
   "pts": [
    "フォグランプ: なし（黒い樹脂の蓋）",
    "窓: 前後とも薄い色のガラス",
    "グリル: 銀の三本桟、赤い盾のエンブレム",
    "ホイール: 17インチアルミとLSDはこのグレードでも標準",
    "ステアリング: 本革巻き",
    "メーター: 中央が速度計、左が回転計"
   ],
   "show": [
    "yr:GP",
    "yr:GB",
    "yr:EE",
    "yr:LE",
    "cabin:B",
    "yr:FN",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "white",
   "mats": {
    "BAND": "BAND_SV",
    "FRAME_EDGE": "FRAME_EDGE_SV",
    "WHEEL_ACC": "WHEEL_ACC_SV",
    "SWBASE": "SWBASE_SV",
    "DIAL_RING": "DIAL_RING_SV",
    "BRAKE_GRIP": "BRAKE_GRIP_SV",
    "SEAT_C": "SEAT_C_RB",
    "PLATE": "PLATE_1"
   },
   "std": {
    "band": [
     "シルバー",
     "#a9abae"
    ],
    "grille": [
     "シルバー",
     "#c4c5c4"
    ]
   },
   "colors": [
    "white",
    "pearl0",
    "silver",
    "black",
    "dgray",
    "redmica",
    "bluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2000",
   "era": "2000年5月〜",
   "name": "2000年5月〜　RS200 Z EDITION",
   "tab": "RS200 Z",
   "short": "RS200 Z",
   "dot": "#b9bcbf",
   "sum": "前期型の顔。三本桟の銀のグリルに赤いエンブレム、橙色のウインカー。",
   "pts": [
    "グリル: 銀の三本桟、赤い盾のエンブレム",
    "ヘッドライト: 銀の内枠、橙色のウインカー",
    "後ろ半分の窓: 濃い色のガラス",
    "メーター: 中央が速度計、左が回転計",
    "車内: ダッシュの帯・ステアリング・サイドブレーキが銀色",
    "シート: 横うねの織物"
   ],
   "show": [
    "yr:GP",
    "yr:GB",
    "yr:EE",
    "yr:LE",
    "cabin:B",
    "yr:FR",
    "yr:FG",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "silver",
   "mats": {
    "BAND": "BAND_SV",
    "FRAME_EDGE": "FRAME_EDGE_SV",
    "WHEEL_ACC": "WHEEL_ACC_SV",
    "SWBASE": "SWBASE_SV",
    "DIAL_RING": "DIAL_RING_SV",
    "BRAKE_GRIP": "BRAKE_GRIP_SV",
    "SEAT_C": "SEAT_C_RB",
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "PLATE": "PLATE_1"
   },
   "std": {
    "band": [
     "シルバー",
     "#a9abae"
    ],
    "grille": [
     "シルバー",
     "#c4c5c4"
    ]
   },
   "colors": [
    "white",
    "pearl0",
    "silver",
    "black",
    "dgray",
    "redmica",
    "bluemica",
    "yellow",
    "dgreen"
   ],
   "def": 1
  },
  {
   "id": "2000l",
   "era": "2000年5月〜",
   "name": "2000年5月〜　RS200 L EDITION",
   "tab": "RS200 L",
   "short": "RS200 L",
   "dot": "#173a2d",
   "sum": "黒いグリルと、アイボリーの革内装で仕立てた上級仕様。",
   "pts": [
    "グリル・エンブレム: 黒",
    "車内: 本革とエクセーヌのアイボリー（ドアやダッシュ下側の塗り分けは推定）",
    "メーター: 銀の円板のクロノグラフ調",
    "フォグランプ: プロジェクター式（1999年の同グレードから推定）",
    "後ろ半分の窓: 濃い色のガラス",
    "前席パワーシートとサイドエアバッグが標準（外から分かる違いは作っていません）"
   ],
   "show": [
    "yr:GP",
    "yr:GB",
    "yr:EE",
    "yr:LE",
    "cabin:B",
    "yr:FP",
    "yr:FG",
    "cabin:KL"
   ],
   "wheel": "std",
   "color": "dgreen",
   "mats": {
    "BAND": "BAND_SV",
    "FRAME_EDGE": "FRAME_EDGE_SV",
    "WHEEL_ACC": "WHEEL_ACC_SV",
    "SWBASE": "SWBASE_SV",
    "DIAL_RING": "DIAL_RING_SV",
    "BRAKE_GRIP": "BRAKE_GRIP_SV",
    "SEAT_C": "ECS_IVORY",
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "GRILLE_SILVER": "GRILLE_BK",
    "GRILLE_CHROME": "GRILLE_BK",
    "EMB_FACE": "EMB_FACE_BK",
    "SEAT": "L_IVORY",
    "SEAT_STITCH": "STITCH_IV",
    "DOORPAD": "L_IVORY",
    "DOOR": "L_IVORY_D",
    "DASH_LOW": "L_IVORY_D",
    "CONSOLE_LID": "L_IVORY",
    "P_BLACK#cside": "P_IVORY",
    "DMB_PANEL": "DMD_PANEL",
    "DMB_DIAL": "DMD_DIAL",
    "DMB_RING": "DMD_RING",
    "DMB_FACE": "DMD_FACE",
    "DMB_SUB": "DMD_SUB",
    "DMB_LCD": "DMD_LCD",
    "PLATE": "PLATE_1"
   },
   "std": {
    "band": [
     "シルバー",
     "#a9abae"
    ],
    "grille": [
     "ブラック",
     "#1b1c1e"
    ],
    "gframe": [
     "ブラック",
     "#1b1c1e"
    ]
   },
   "colors": [
    "white",
    "pearl0",
    "silver",
    "black",
    "dgray",
    "redmica",
    "bluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2000as",
   "era": "2000年5月〜",
   "name": "2000年5月〜　AS200",
   "tab": "AS200",
   "short": "AS200",
   "dot": "#4d5055",
   "sum": "2.0L直列6気筒の素のグレード。15インチの樹脂キャップと、フォグのない前まわり。",
   "pts": [
    "ホイール: 15インチに樹脂の全面キャップ、タイヤは側面の厚い195/65R15（アルミは注文装備）",
    "フォグランプ: なし（黒い樹脂の蓋）",
    "窓: 前後とも薄い色のガラス",
    "グリルの奥: RS200の6MTにある整流板がない",
    "メーター: 回転計は8,000まで。油圧計の代わりに瞬間燃費計",
    "ステアリング: 革巻きではない（ウレタンと推定）"
   ],
   "show": [
    "yr:GO",
    "yr:GB",
    "yr:EE",
    "yr:LE",
    "yr:FN",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "c15",
   "color": "dgray",
   "mats": {
    "BAND": "BAND_SV",
    "FRAME_EDGE": "FRAME_EDGE_SV",
    "WHEEL_ACC": "WHEEL_ACC_SV",
    "SWBASE": "SWBASE_SV",
    "DIAL_RING": "DIAL_RING_SV",
    "BRAKE_GRIP": "BRAKE_GRIP_SV",
    "SEAT_C": "SEAT_C_RB",
    "L_WHEEL": "WHEEL_UR",
    "WHEEL_STITCH": "WHEEL_UR",
    "ALU_PEDAL": "PEDAL_RUBBER",
    "CHROME_SATIN#lever": "P_BLACK",
    "DMB_PANEL": "DMC_PANEL",
    "DMB_DIAL": "DMC_DIAL",
    "DMB_RING": "DMC_RING",
    "DMB_FACE": "DMC_FACE",
    "DMB_SUB": "DMC_SUB",
    "DMB_LCD": "DMC_LCD",
    "PLATE": "PLATE_1"
   },
   "std": {
    "band": [
     "シルバー",
     "#a9abae"
    ],
    "grille": [
     "シルバー",
     "#c4c5c4"
    ]
   },
   "colors": [
    "white",
    "pearl0",
    "silver",
    "black",
    "dgray",
    "redmica",
    "bluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2000asz",
   "era": "2000年5月〜",
   "name": "2000年5月〜　AS200 Z EDITION",
   "tab": "AS200 Z",
   "short": "AS200 Z",
   "dot": "#7d1c20",
   "sum": "RS200 Zと同じ外観で、2.0L直列6気筒を積んだグレード。",
   "pts": [
    "17インチ・フォグランプ・濃い後席ガラスはRS200 Zと同じ",
    "グリルの奥: RS200の6MTにある整流板がない",
    "メーター: 回転計は8,000まで。油圧計の代わりに瞬間燃費計",
    "ステアリング: 本革巻き"
   ],
   "show": [
    "yr:GO",
    "yr:GB",
    "yr:EE",
    "yr:LE",
    "yr:FR",
    "yr:FG",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "redmica",
   "mats": {
    "BAND": "BAND_SV",
    "FRAME_EDGE": "FRAME_EDGE_SV",
    "WHEEL_ACC": "WHEEL_ACC_SV",
    "SWBASE": "SWBASE_SV",
    "DIAL_RING": "DIAL_RING_SV",
    "BRAKE_GRIP": "BRAKE_GRIP_SV",
    "SEAT_C": "SEAT_C_RB",
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "DMB_PANEL": "DMC_PANEL",
    "DMB_DIAL": "DMC_DIAL",
    "DMB_RING": "DMC_RING",
    "DMB_FACE": "DMC_FACE",
    "DMB_SUB": "DMC_SUB",
    "DMB_LCD": "DMC_LCD",
    "PLATE": "PLATE_1"
   },
   "std": {
    "band": [
     "シルバー",
     "#a9abae"
    ],
    "grille": [
     "シルバー",
     "#c4c5c4"
    ]
   },
   "colors": [
    "white",
    "pearl0",
    "silver",
    "black",
    "dgray",
    "redmica",
    "bluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2000asl",
   "era": "2000年5月〜",
   "name": "2000年5月〜　AS200 L EDITION",
   "tab": "AS200 L",
   "short": "AS200 L",
   "dot": "#eceef0",
   "sum": "RS200 Lと同じ仕立てで、2.0L直列6気筒を積んだグレード。",
   "pts": [
    "グリル・エンブレム: 黒",
    "グリルの奥: RS200の6MTにある整流板がない",
    "車内: 本革とエクセーヌのアイボリー（塗り分けは推定）",
    "メーター: 銀の円板。回転計は8,000まで、瞬間燃費計付き",
    "後ろ半分の窓: 濃い色のガラス",
    "前席パワーシートとサイドエアバッグが標準（外から分かる違いは作っていません）"
   ],
   "show": [
    "yr:GO",
    "yr:GB",
    "yr:EE",
    "yr:LE",
    "yr:FP",
    "yr:FG",
    "cabin:B",
    "cabin:KL"
   ],
   "wheel": "std",
   "color": "pearl0",
   "mats": {
    "BAND": "BAND_SV",
    "FRAME_EDGE": "FRAME_EDGE_SV",
    "WHEEL_ACC": "WHEEL_ACC_SV",
    "SWBASE": "SWBASE_SV",
    "DIAL_RING": "DIAL_RING_SV",
    "BRAKE_GRIP": "BRAKE_GRIP_SV",
    "SEAT_C": "ECS_IVORY",
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "GRILLE_SILVER": "GRILLE_BK",
    "GRILLE_CHROME": "GRILLE_BK",
    "EMB_FACE": "EMB_FACE_BK",
    "SEAT": "L_IVORY",
    "SEAT_STITCH": "STITCH_IV",
    "DOORPAD": "L_IVORY",
    "DOOR": "L_IVORY_D",
    "DASH_LOW": "L_IVORY_D",
    "CONSOLE_LID": "L_IVORY",
    "P_BLACK#cside": "P_IVORY",
    "DMB_PANEL": "DMG_PANEL",
    "DMB_DIAL": "DMG_DIAL",
    "DMB_RING": "DMG_RING",
    "DMB_FACE": "DMG_FACE",
    "DMB_SUB": "DMG_SUB",
    "DMB_LCD": "DMG_LCD",
    "PLATE": "PLATE_1"
   },
   "std": {
    "band": [
     "シルバー",
     "#a9abae"
    ],
    "grille": [
     "ブラック",
     "#1b1c1e"
    ],
    "gframe": [
     "ブラック",
     "#1b1c1e"
    ]
   },
   "colors": [
    "white",
    "pearl0",
    "silver",
    "black",
    "dgray",
    "redmica",
    "bluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2000i",
   "era": "2000年5月〜",
   "name": "2000年8月　AS200 “i EDITION”（特別仕様車）",
   "tab": "AS200 i",
   "short": "AS200 i",
   "dot": "#f1f1ee",
   "sum": "AS200に、黒いグリルと専用15インチアルミを付けた特別仕様車。",
   "pts": [
    "グリル・エンブレム: 黒",
    "ホイール: 専用15インチアルミ（同じ5本スポークの純正15インチをもとに再現）",
    "フォグランプ: プロジェクター式",
    "後ろ半分の窓: 濃い色のガラス",
    "車内: 黒いパネル、灰色の織物のシートとドア（柄は小さな写真から推定）",
    "本革巻きステアリングとサイドブレーキ、メッキのドアハンドル"
   ],
   "show": [
    "yr:GO",
    "yr:GB",
    "yr:EE",
    "yr:LE",
    "yr:FP",
    "yr:FG",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "a15",
   "color": "white",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "GRILLE_SILVER": "GRILLE_BK",
    "GRILLE_CHROME": "GRILLE_BK",
    "EMB_FACE": "EMB_FACE_BK",
    "SEAT_C": "CLOTH_GR",
    "DOORPAD": "DOORPAD_GR",
    "CHROME_SATIN#lever": "CHROME",
    "DMB_PANEL": "DMC_PANEL",
    "DMB_DIAL": "DMC_DIAL",
    "DMB_RING": "DMC_RING",
    "DMB_FACE": "DMC_FACE",
    "DMB_SUB": "DMC_SUB",
    "DMB_LCD": "DMC_LCD",
    "PLATE": "PLATE_11"
   },
   "std": {
    "grille": [
     "ブラック",
     "#1b1c1e"
    ],
    "gframe": [
     "ブラック",
     "#1b1c1e"
    ]
   },
   "colors": [
    "white",
    "pearl0",
    "silver",
    "black",
    "dgray",
    "redmica",
    "bluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2001e",
   "era": "2000年5月〜",
   "name": "2001年1月　AS200 ヨーロピアン エレガントエディション",
   "tab": "ヨーロピアン",
   "short": "欧州調",
   "dot": "#1f4f9a",
   "sum": "スエード調シートとアイボリー内装の、欧州調の仕様。正式名はヨーロピアン エレガントエディション。",
   "pts": [
    "グリル・エンブレム: 黒",
    "シート: 専用のスエード調、内装はアイボリー（塗り分けは推定）",
    "シフトノブ: 本革巻き",
    "メーター: 緑の照明（文字の色合いは推定）",
    "ホイール: 15インチに樹脂の全面キャップ、タイヤは側面の厚い195/65R15（アルミは注文装備）",
    "フォグランプ: なし（黒い樹脂の蓋）"
   ],
   "show": [
    "yr:GO",
    "yr:GB",
    "yr:EE",
    "yr:LE",
    "yr:FN",
    "cabin:B",
    "cabin:KL"
   ],
   "wheel": "c15",
   "color": "bluemica",
   "mats": {
    "BAND": "BAND_SV",
    "FRAME_EDGE": "FRAME_EDGE_SV",
    "WHEEL_ACC": "WHEEL_ACC_SV",
    "SWBASE": "SWBASE_SV",
    "DIAL_RING": "DIAL_RING_SV",
    "BRAKE_GRIP": "BRAKE_GRIP_SV",
    "SEAT_C": "ECS_IVORY",
    "GRILLE_SILVER": "GRILLE_BK",
    "GRILLE_CHROME": "GRILLE_BK",
    "EMB_FACE": "EMB_FACE_BK",
    "SEAT": "ECS_IVORY",
    "SEAT_STITCH": "STITCH_IV",
    "DOORPAD": "L_IVORY",
    "DOOR": "L_IVORY_D",
    "DASH_LOW": "L_IVORY_D",
    "CONSOLE_LID": "L_IVORY",
    "P_BLACK#cside": "P_IVORY",
    "L_WHEEL": "WHEEL_UR",
    "WHEEL_STITCH": "WHEEL_UR",
    "DMB_PANEL": "DMF_PANEL",
    "DMB_DIAL": "DMF_DIAL",
    "DMB_RING": "DMF_RING",
    "DMB_FACE": "DMF_FACE",
    "DMB_SUB": "DMF_SUB",
    "DMB_LCD": "DMF_LCD",
    "PLATE": "PLATE_12"
   },
   "std": {
    "band": [
     "シルバー",
     "#a9abae"
    ],
    "grille": [
     "ブラック",
     "#1b1c1e"
    ],
    "gframe": [
     "ブラック",
     "#1b1c1e"
    ]
   },
   "colors": [
    "white",
    "pearl0",
    "silver",
    "black",
    "dgray",
    "redmica",
    "bluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2001rs",
   "era": "2001年5月〜",
   "name": "2001年5月〜　RS200",
   "tab": "RS200",
   "short": "RS200",
   "dot": "#c4161c",
   "sum": "マイナーチェンジ後の素のRS200。ヘッドライトは前期と同じハロゲン。",
   "pts": [
    "ヘッドライト: ハロゲン、橙色のウインカー（HIDの設定なし）",
    "フォグランプ: 注文装備（付けていない姿）",
    "グリル: 鎖状の三段、黒い大きなエンブレム",
    "窓: 前後とも薄い色のガラス",
    "メーター: 中央が回転計、左が速度計",
    "ホイール: 17インチアルミが標準"
   ],
   "show": [
    "yr:GP",
    "yr:GA",
    "yr:EL",
    "yr:LE",
    "yr:FN",
    "cabin:A",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "superred",
   "mats": {
    "PLATE": "PLATE_2"
   },
   "std": {},
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "dgray",
    "superred",
    "dbluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2001",
   "era": "2001年5月〜",
   "name": "2001年5月〜　RS200 Z EDITION",
   "tab": "RS200 Z",
   "short": "RS200 Z",
   "dot": "#f2c21a",
   "sum": "マイナーチェンジ後の顔。鎖状の三段グリルと、大きくなった黒いエンブレム。",
   "pts": [
    "グリル: 鎖状の三段（エアログリル）、黒い大きなエンブレム",
    "ヘッドライト: 透明のウインカー（HIDはこの年式では注文装備）",
    "後ろ半分の窓: 濃い色のガラス",
    "メーター: 中央が回転計、左が速度計",
    "車内: 黒で統一、升目柄の織物シート",
    "全幅が1,720mmから1,725mmに"
   ],
   "show": [
    "yr:GP",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FR",
    "yr:FG",
    "cabin:A",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "yellow",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "PLATE": "PLATE_2"
   },
   "std": {},
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "dgray",
    "superred",
    "dbluemica",
    "yellow",
    "dgreen"
   ],
   "def": 1
  },
  {
   "id": "2001l",
   "era": "2001年5月〜",
   "name": "2001年5月〜　RS200 L EDITION",
   "tab": "RS200 L",
   "short": "RS200 L",
   "dot": "#14234a",
   "sum": "黒い革の内装にした上級仕様。",
   "pts": [
    "車内: 黒の本革とエクセーヌ（配色は中古部品の写真から）",
    "シフトノブ: 本革巻き",
    "グリル・灯火・ホイールはRS200 Zと同じ",
    "HIDは注文装備（付けた姿）",
    "後ろ半分の窓: 濃い色のガラス",
    "前席パワーシートとサイドエアバッグが標準（外から分かる違いは作っていません）"
   ],
   "show": [
    "yr:GP",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FR",
    "yr:FG",
    "cabin:A",
    "cabin:KL"
   ],
   "wheel": "std",
   "color": "dbluemica",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "SEAT": "L_BLACK",
    "SEAT_C": "ECS_BLACK",
    "PLATE": "PLATE_2"
   },
   "std": {},
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "dgray",
    "superred",
    "dbluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2001as",
   "era": "2001年5月〜",
   "name": "2001年5月〜　AS200",
   "tab": "AS200",
   "short": "AS200",
   "dot": "#f1f1ee",
   "sum": "ハロゲンライトと15インチの、素のAS200。",
   "pts": [
    "ホイール: 15インチに樹脂の全面キャップ、タイヤは側面の厚い195/65R15（アルミは注文装備）",
    "ヘッドライト: ハロゲン、橙色のウインカー（HIDの設定なし）",
    "フォグランプ: 注文装備（付けていない姿）",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "ステアリング: 革巻きではない（ウレタンと推定）",
    "窓: 前後とも薄い色のガラス"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LE",
    "yr:FN",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "c15",
   "color": "white",
   "mats": {
    "L_WHEEL": "WHEEL_UR",
    "WHEEL_STITCH": "WHEEL_UR",
    "ALU_PEDAL": "PEDAL_RUBBER",
    "CHROME_SATIN#lever": "P_BLACK",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_2"
   },
   "std": {},
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "dgray",
    "superred",
    "dbluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2001asz",
   "era": "2001年5月〜",
   "name": "2001年5月〜　AS200 Z EDITION",
   "tab": "AS200 Z",
   "short": "AS200 Z",
   "dot": "#b9bcbf",
   "sum": "RS200 Zと同じ外観で、メーターの配置が違う6気筒のグレード。",
   "pts": [
    "17インチ・灯火・濃い後席ガラスはRS200 Zと同じ",
    "グリルの奥: RS200の6MTにある整流板がない",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "ステアリング: 本革巻き"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FR",
    "yr:FG",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "silver",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_2"
   },
   "std": {},
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "dgray",
    "superred",
    "dbluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2001asl",
   "era": "2001年5月〜",
   "name": "2001年5月〜　AS200 L EDITION",
   "tab": "AS200 L",
   "short": "AS200 L",
   "dot": "#efede7",
   "sum": "黒い革の内装の6気筒。",
   "pts": [
    "車内: 黒の本革とエクセーヌ（配色は中古部品の写真から）",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "グリルの奥: RS200の6MTにある整流板がない",
    "シフトノブ: 本革巻き",
    "後ろ半分の窓: 濃い色のガラス",
    "前席パワーシートとサイドエアバッグが標準（外から分かる違いは作っていません）"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FR",
    "yr:FG",
    "cabin:B",
    "cabin:KL"
   ],
   "wheel": "std",
   "color": "pearl",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "SEAT": "L_BLACK",
    "SEAT_C": "ECS_BLACK",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_2"
   },
   "std": {},
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "dgray",
    "superred",
    "dbluemica",
    "yellow",
    "dgreen"
   ]
  },
  {
   "id": "2002z",
   "era": "2002年8月〜",
   "name": "2002年8月〜　RS200 Z EDITION",
   "tab": "RS200 Z",
   "short": "RS200 Z",
   "dot": "#b9bcbf",
   "sum": "前リップスポイラーとHIDが標準になった改良型。",
   "pts": [
    "前バンパー: リップスポイラーが標準",
    "ヘッドライト: HIDが標準",
    "フォグランプ: プロジェクター式",
    "灯火の内枠: 銀（スモーク調になるのは2003年8月から）",
    "後ろ半分の窓: 濃い色のガラス",
    "メーター: 中央が回転計、左が速度計"
   ],
   "show": [
    "yr:GP",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "yr:LP",
    "cabin:A",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "silver",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "PLATE": "PLATE_3"
   },
   "std": {},
   "def": 1
  },
  {
   "id": "2002l",
   "era": "2002年8月〜",
   "name": "2002年8月〜　RS200 L EDITION",
   "tab": "RS200 L",
   "short": "RS200 L",
   "dot": "#0b0b0c",
   "sum": "11本スポークの新しい17インチと、木目調のスイッチ台が付いた上級仕様。",
   "pts": [
    "ホイール: 新しい形の17インチ、11本スポーク（中央にトヨタのマーク）",
    "車内: 木目調のスイッチ台、黒の本革とエクセーヌ",
    "前バンパー: リップスポイラーが標準",
    "ヘッドライト: HIDが標準",
    "後ろ半分の窓: 濃い色のガラス",
    "前席パワーシートとサイドエアバッグが標準（外から分かる違いは作っていません）"
   ],
   "show": [
    "yr:GP",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "yr:LP",
    "cabin:A",
    "cabin:KL"
   ],
   "wheel": "l11",
   "color": "black",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "SEAT": "L_BLACK",
    "SEAT_C": "ECS_BLACK",
    "SWBASE": "WOOD",
    "PLATE": "PLATE_3"
   },
   "std": {}
  },
  {
   "id": "limited",
   "era": "2002年8月〜",
   "name": "2002年8月　RS200 “LIMITED”（特別仕様車）",
   "tab": "LIMITED",
   "short": "LIMITED",
   "dot": "#efede7",
   "sum": "プロジェクターフォグと、明るい仕上げの17インチを付けた特別仕様車。",
   "pts": [
    "グリル: 2001年5月〜のRS200と同じエアログリル（6MTのみ）",
    "後ろ半分の窓: 濃い色のガラス",
    "フォグランプ: プロジェクター式",
    "ホイール: 専用17インチ（明るい仕上げ）",
    "シフトノブ・ステアリング・サイドブレーキ: 本革巻き",
    "トルセンLSD（外からは見えません）"
   ],
   "show": [
    "yr:GP",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "cabin:A",
    "cabin:KL"
   ],
   "wheel": "std",
   "color": "pearl",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "RIM": "RIM_BR",
    "PLATE": "PLATE_3"
   },
   "std": {},
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "dbluemica"
   ]
  },
  {
   "id": "2002as",
   "era": "2002年8月〜",
   "name": "2002年8月〜　AS200",
   "tab": "AS200",
   "short": "AS200",
   "dot": "#f1f1ee",
   "sum": "ハロゲンライトと15インチの、素のAS200。",
   "pts": [
    "ホイール: 15インチに樹脂の全面キャップ（アルミの設定なし）",
    "ヘッドライト: ハロゲン（HIDは注文装備）",
    "フォグランプ: 注文装備（付けていない姿）",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "ステアリング: 革巻きではない（ウレタンと推定）",
    "窓: 前後とも薄い色のガラス"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LE",
    "yr:FN",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "c15",
   "color": "white",
   "mats": {
    "L_WHEEL": "WHEEL_UR",
    "WHEEL_STITCH": "WHEEL_UR",
    "ALU_PEDAL": "PEDAL_RUBBER",
    "CHROME_SATIN#lever": "P_BLACK",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_3"
   },
   "std": {}
  },
  {
   "id": "2002asz",
   "era": "2002年8月〜",
   "name": "2002年8月〜　AS200 Z EDITION",
   "tab": "AS200 Z",
   "short": "AS200 Z",
   "dot": "#14234a",
   "sum": "RS200 Zから前リップスポイラーを除いた外観の、6気筒のグレード。",
   "pts": [
    "前リップスポイラーは注文装備（付けていない姿）",
    "ヘッドライト: HIDが標準",
    "フォグランプ: プロジェクター式",
    "グリルの奥: RS200の6MTにある整流板がない",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "後ろ半分の窓: 濃い色のガラス"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "dbluemica",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_3"
   },
   "std": {}
  },
  {
   "id": "2002asl",
   "era": "2002年8月〜",
   "name": "2002年8月〜　AS200 L EDITION",
   "tab": "AS200 L",
   "short": "AS200 L",
   "dot": "#efede7",
   "sum": "11本スポークと木目調のスイッチ台が付いた、6気筒の上級仕様。",
   "pts": [
    "ホイール: 新しい形の17インチ、11本スポーク",
    "車内: 木目調のスイッチ台、黒の本革とエクセーヌ",
    "前リップスポイラーは注文装備（付けていない姿）",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "後ろ半分の窓: 濃い色のガラス",
    "前席パワーシートとサイドエアバッグが標準（外から分かる違いは作っていません）"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "cabin:B",
    "cabin:KL"
   ],
   "wheel": "l11",
   "color": "pearl",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "SEAT": "L_BLACK",
    "SEAT_C": "ECS_BLACK",
    "SWBASE": "WOOD",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_3"
   },
   "std": {}
  },
  {
   "id": "2003",
   "era": "2003年8月〜",
   "name": "2003年8月〜　RS200 Z EDITION",
   "tab": "RS200 Z",
   "short": "RS200 Z",
   "dot": "#c4161c",
   "sum": "最終型。灯火の内枠がスモーク調になり、前リップとHIDが標準。",
   "pts": [
    "前バンパー: リップスポイラーが標準",
    "ヘッドライト・フォグ・テールランプ: 内枠がスモーク調",
    "HIDヘッドランプが全グレードで標準",
    "フォグランプ: プロジェクター式",
    "後ろ半分の窓: 濃い色のガラス",
    "新色のダークブルーマイカメタリック"
   ],
   "show": [
    "yr:GP",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "yr:LP",
    "cabin:A",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "superred",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "HL_BEZEL": "HL_BEZEL_SM",
    "FOG_BEZEL": "FOG_BEZEL_SM",
    "TL_BEZEL": "TL_BEZEL_SM",
    "PLATE": "PLATE_4"
   },
   "std": {
    "bezel": [
     "スモーク調",
     "#4d4e52"
    ]
   },
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "superred",
    "dbluemet"
   ],
   "def": 1
  },
  {
   "id": "2003l",
   "era": "2003年8月〜",
   "name": "2003年8月〜　RS200 L EDITION",
   "tab": "RS200 L",
   "short": "RS200 L",
   "dot": "#b9bcbf",
   "sum": "最終型の上級仕様。本革シートとDVDナビが標準。",
   "pts": [
    "ホイール: 17インチ、11本スポーク",
    "車内: 黒の本革シート、木目調のスイッチ台",
    "前バンパー: リップスポイラーが標準",
    "灯火の内枠: スモーク調",
    "DVDナビが標準（画面の形は資料がなく、作っていません）",
    "後ろ半分の窓: 濃い色のガラス",
    "前席パワーシートとサイドエアバッグが標準（外から分かる違いは作っていません）"
   ],
   "show": [
    "yr:GP",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "yr:LP",
    "cabin:A",
    "cabin:KL"
   ],
   "wheel": "l11",
   "color": "silver",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "HL_BEZEL": "HL_BEZEL_SM",
    "FOG_BEZEL": "FOG_BEZEL_SM",
    "TL_BEZEL": "TL_BEZEL_SM",
    "SEAT": "L_BLACK",
    "SEAT_C": "L_BLACK",
    "SWBASE": "WOOD",
    "PLATE": "PLATE_4"
   },
   "std": {
    "bezel": [
     "スモーク調",
     "#4d4e52"
    ]
   },
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "superred",
    "dbluemet"
   ]
  },
  {
   "id": "limited2",
   "era": "2003年8月〜",
   "name": "2003年8月　RS200 “LIMITED II”（特別仕様車）",
   "tab": "LIMITED II",
   "short": "LTD II",
   "dot": "#1b2d52",
   "sum": "ワゴンの「ジータ」と同じ形のグリルを、スモークメッキで付けた特別仕様車。",
   "pts": [
    "グリル: ジータと同じ形の網目、スモークメッキ",
    "エンブレム・灯火の内枠: スモーク調",
    "ステアリングのマークと縫い目、メーターの輪: 銀色",
    "ホイール: 17インチ（明るい仕上げ）",
    "スポーツアルミペダル、本革巻き一式",
    "後ろ半分の窓: 濃い色のガラス",
    "トルセンLSD（外からは見えません）"
   ],
   "show": [
    "yr:GP",
    "yr:GZ",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "cabin:A",
    "cabin:KL"
   ],
   "wheel": "std",
   "color": "dbluemet",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "HL_BEZEL": "HL_BEZEL_SM",
    "FOG_BEZEL": "FOG_BEZEL_SM",
    "TL_BEZEL": "TL_BEZEL_SM",
    "RIM": "RIM_BR",
    "EMB_CHROME_L": "EMB_CHROME_SM",
    "WHEEL_STITCH": "WHEEL_STITCH_SV",
    "WHEEL_MARK": "WHEEL_MARK_SV",
    "DMA_RING": "DMA_RING_SV",
    "PLATE": "PLATE_5"
   },
   "std": {
    "bezel": [
     "スモーク調",
     "#4d4e52"
    ],
    "emblem": [
     "スモーク調",
     "#4d4e52"
    ],
    "grille": [
     "スモークメッキ",
     "#5c5d62"
    ]
   },
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "dbluemet"
   ]
  },
  {
   "id": "2003as",
   "era": "2003年8月〜",
   "name": "2003年8月〜　AS200",
   "tab": "AS200",
   "short": "AS200",
   "dot": "#f1f1ee",
   "sum": "最終型の素のAS200。フォグランプとHIDが標準になった。",
   "pts": [
    "ホイール: 15インチに樹脂の全面キャップ（アルミの設定なし）",
    "ヘッドライト: HIDが標準、内枠はスモーク調",
    "フォグランプ: 標準",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "ステアリング: 革巻きではない（ウレタンと推定）",
    "窓: 前後とも薄い色のガラス"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "c15",
   "color": "white",
   "mats": {
    "HL_BEZEL": "HL_BEZEL_SM",
    "FOG_BEZEL": "FOG_BEZEL_SM",
    "TL_BEZEL": "TL_BEZEL_SM",
    "L_WHEEL": "WHEEL_UR",
    "WHEEL_STITCH": "WHEEL_UR",
    "ALU_PEDAL": "PEDAL_RUBBER",
    "CHROME_SATIN#lever": "P_BLACK",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_4"
   },
   "std": {
    "bezel": [
     "スモーク調",
     "#4d4e52"
    ]
   },
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "superred",
    "dbluemet"
   ]
  },
  {
   "id": "2003asz",
   "era": "2003年8月〜",
   "name": "2003年8月〜　AS200 Z EDITION",
   "tab": "AS200 Z",
   "short": "AS200 Z",
   "dot": "#0b0b0c",
   "sum": "最終型の6気筒。灯火の内枠がスモーク調。",
   "pts": [
    "ヘッドライト・フォグ・テールランプ: 内枠がスモーク調",
    "前リップスポイラーは注文装備（付けていない姿）",
    "グリルの奥: RS200の6MTにある整流板がない",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "後ろ半分の窓: 濃い色のガラス"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "cabin:B",
    "cabin:KB"
   ],
   "wheel": "std",
   "color": "black",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "HL_BEZEL": "HL_BEZEL_SM",
    "FOG_BEZEL": "FOG_BEZEL_SM",
    "TL_BEZEL": "TL_BEZEL_SM",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_4"
   },
   "std": {
    "bezel": [
     "スモーク調",
     "#4d4e52"
    ]
   },
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "superred",
    "dbluemet"
   ]
  },
  {
   "id": "2003asl",
   "era": "2003年8月〜",
   "name": "2003年8月〜　AS200 L EDITION",
   "tab": "AS200 L",
   "short": "AS200 L",
   "dot": "#1b2d52",
   "sum": "最終型の6気筒の上級仕様。本革シートとDVDナビが標準。",
   "pts": [
    "ホイール: 17インチ、11本スポーク",
    "車内: 黒の本革シート、木目調のスイッチ台",
    "灯火の内枠: スモーク調",
    "メーター: 中央は速度計のまま、銀の円板に白い文字。回転計は8,000まで",
    "DVDナビが標準（画面の形は資料がなく、作っていません）",
    "後ろ半分の窓: 濃い色のガラス",
    "前席パワーシートとサイドエアバッグが標準（外から分かる違いは作っていません）"
   ],
   "show": [
    "yr:GO",
    "yr:GA",
    "yr:EL",
    "yr:LL",
    "yr:FP",
    "yr:FG",
    "cabin:B",
    "cabin:KL"
   ],
   "wheel": "l11",
   "color": "dbluemet",
   "mats": {
    "GLASS_REAR": "GLASS_REAR_PV",
    "GLASS_REARDOOR": "GLASS_REARDOOR_PV",
    "HL_BEZEL": "HL_BEZEL_SM",
    "FOG_BEZEL": "FOG_BEZEL_SM",
    "TL_BEZEL": "TL_BEZEL_SM",
    "SEAT": "L_BLACK",
    "SEAT_C": "L_BLACK",
    "SWBASE": "WOOD",
    "DMB_PANEL": "DME_PANEL",
    "DMB_DIAL": "DME_DIAL",
    "DMB_RING": "DME_RING",
    "DMB_FACE": "DME_FACE",
    "DMB_SUB": "DME_SUB",
    "DMB_LCD": "DME_LCD",
    "PLATE": "PLATE_4"
   },
   "std": {
    "bezel": [
     "スモーク調",
     "#4d4e52"
    ]
   },
   "colors": [
    "white",
    "pearl",
    "silver",
    "black",
    "superred",
    "dbluemet"
   ]
  }
 ],
 "eras": {
  "2000年5月〜": "’00/5〜",
  "2001年5月〜": "’01/5〜",
  "2002年8月〜": "’02/8〜",
  "2003年8月〜": "’03/8〜"
 },
 "color": "yellow",
 "floor": [
  3.4,
  6.4
 ],
 "wheelDot": "#a4a7ab",
 "rim": [
  "RIM",
  "RIM_CUT",
  "RIM_PT",
  "CAP_SV"
 ],
 "wheels": [
  [
   "std",
   "17インチ 5本スポーク",
   [
    "wh_std",
    "wh_t17"
   ]
  ],
  [
   "l11",
   "17インチ 11本スポーク",
   [
    "wh_l11",
    "wh_t17"
   ]
  ],
  [
   "a15",
   "15インチ アルミ",
   [
    "wh_a15",
    "wh_t15"
   ]
  ],
  [
   "c15",
   "15インチ 樹脂キャップ",
   [
    "wh_c15",
    "wh_t15"
   ]
  ]
 ],
 "mats": {
  "HL_BEZEL": [
   [
    0.62,
    0.63,
    0.64
   ],
   1,
   0.2
  ],
  "HL_EDGE": [
   [
    0.04,
    0.041,
    0.043
   ],
   0,
   0.32,
   {
    "cc": [
     0.5
    ]
   }
  ],
  "HL_TURN": [
   [
    0.8,
    0.81,
    0.82
   ],
   1,
   0.12
  ],
  "HL_PLATE": [
   [
    0.66,
    0.67,
    0.68
   ],
   1,
   0.26
  ],
  "RIB_DARK": [
   [
    0.075,
    0.078,
    0.08
   ],
   0.7,
   0.18,
   {
    "cc": [
     1
    ]
   }
  ],
  "RIB_LENS": [
   [
    0.8,
    0.81,
    0.82
   ],
   0.9,
   0.1,
   {
    "cc": [
     1
    ]
   }
  ],
  "LAMP_CHROME": [
   [
    0.86,
    0.87,
    0.88
   ],
   1,
   0.05
  ],
  "LAMP_SHADE": [
   [
    0.2,
    0.205,
    0.21
   ],
   1,
   0.2
  ],
  "AMBER_BULB": [
   [
    0.4,
    0.08,
    0.008
   ],
   0,
   0.12,
   {
    "cc": [
     1
    ],
    "em": [
     [
      1,
      0.28,
      0.02
     ],
     0.1
    ]
   }
  ],
  "FOG_BEZEL": [
   [
    0.62,
    0.63,
    0.64
   ],
   1,
   0.18
  ],
  "FOG_WELL": [
   [
    0.012,
    0.012,
    0.0125
   ],
   0,
   0.55
  ],
  "SM_INNER": [
   [
    0.5,
    0.49,
    0.47
   ],
   0.75,
   0.16,
   {
    "cc": [
     0.6
    ]
   }
  ],
  "SM_AMBER": [
   [
    0.33,
    0.175,
    0.085
   ],
   0.65,
   0.17,
   {
    "cc": [
     0.6
    ]
   }
  ],
  "TL_BEZEL": [
   [
    0.66,
    0.67,
    0.68
   ],
   1,
   0.095
  ],
  "TL_EDGE": [
   [
    0.105,
    0.107,
    0.108
   ],
   0.35,
   0.28,
   {
    "cc": [
     0.5
    ]
   }
  ],
  "TL_LIP": [
   [
    0.4,
    0.405,
    0.41
   ],
   1,
   0.24
  ],
  "TL_RIM": [
   [
    0.86,
    0.87,
    0.88
   ],
   1,
   0.06
  ],
  "TL_MIRROR": [
   [
    0.93,
    0.93,
    0.93
   ],
   1,
   0.05
  ],
  "TL_LINE": [
   [
    0.7,
    0.7,
    0.69
   ],
   0.6,
   0.22,
   {
    "cc": [
     0.5
    ]
   }
  ],
  "TL_RIB": [
   [
    0.3,
    0.305,
    0.31
   ],
   1,
   0.075
  ],
  "TL_RIBD": [
   [
    0.17,
    0.173,
    0.176
   ],
   1,
   0.075
  ],
  "TL_RIBL": [
   [
    0.88,
    0.885,
    0.89
   ],
   1,
   0.12
  ],
  "TL_AMBER": [
   [
    0.38,
    0.086,
    0.011
   ],
   0.55,
   0.12,
   {
    "cc": [
     0.6
    ]
   }
  ],
  "TL_GAP": [
   [
    0.01,
    0.01,
    0.0105
   ],
   0,
   0.45
  ],
  "TL_REDEDGE": [
   [
    0.55,
    0.03,
    0.025
   ],
   0.3,
   0.15,
   {
    "cc": [
     0.5
    ]
   }
  ],
  "TL_RED_FAKE": [
   [
    0.26,
    0.006,
    0.006
   ],
   0.2,
   0.16,
   {
    "cc": [
     1
    ],
    "em": [
     [
      1,
      0.03,
      0.02
     ],
     0
    ],
    "lamp": [
     0.02,
     1.9
    ]
   }
  ],
  "HMSL_LENS": [
   [
    0.42,
    0.006,
    0.01
   ],
   0,
   0.1,
   {
    "cc": [
     0.9
    ]
   }
  ],
  "HMSL_RIB": [
   [
    0.6,
    0.012,
    0.014
   ],
   0,
   0.22,
   {
    "cc": [
     0.4
    ]
   }
  ],
  "GAP_DARK": [
   [
    0.0045,
    0.0045,
    0.0048
   ],
   0,
   0.75,
   {
    "spec": 0.3,
    "env": 0.35
   }
  ],
  "RUBBER": [
   [
    0.0055,
    0.0055,
    0.0058
   ],
   0,
   0.55,
   {
    "spec": 0.5
   }
  ],
  "LINER": [
   [
    0.01,
    0.01,
    0.0105
   ],
   0,
   0.8,
   {
    "env": 0.5
   }
  ],
  "BODY_INNER": [
   [
    0.02,
    0.02,
    0.021
   ],
   0,
   0.6
  ],
  "FRAME_BLACK": [
   [
    0.012,
    0.012,
    0.013
   ],
   0,
   0.3,
   {
    "cc": [
     0.4
    ]
   }
  ],
  "PAD": [
   [
    0.03,
    0.03,
    0.03
   ],
   0,
   0.8
  ],
  "SUSP": [
   [
    0.045,
    0.045,
    0.047
   ],
   0.6,
   0.5
  ],
  "SPRING": [
   [
    0.06,
    0.06,
    0.065
   ],
   0.3,
   0.4
  ],
  "LUG": [
   [
    0.55,
    0.55,
    0.56
   ],
   1,
   0.16,
   {
    "cc": [
     0.3
    ]
   }
  ],
  "DEFOG": [
   [
    0.1,
    0.045,
    0.02
   ],
   0.2,
   0.5
  ],
  "EXHAUST_TIP": [
   [
    0.4,
    0.395,
    0.39
   ],
   1,
   0.24
  ],
  "GRILLE_SILVER": [
   [
    0.74,
    0.74,
    0.72
   ],
   1,
   0.33
  ],
  "GRILLE_CHROME": [
   [
    0.86,
    0.87,
    0.88
   ],
   1,
   0.055
  ],
  "GRILLE_SMOKE": [
   [
    0.3,
    0.3,
    0.315
   ],
   1,
   0.07
  ],
  "GRILLE_AERO": [
   [
    0.06,
    0.061,
    0.065
   ],
   0.9,
   0.2,
   {
    "cc": [
     0.5
    ]
   }
  ],
  "GRILLE_PLATE": [
   [
    0.022,
    0.022,
    0.0235
   ],
   0,
   0.55
  ],
  "GRILLE_DARK": [
   [
    0.0075,
    0.0075,
    0.008
   ],
   0,
   0.42
  ],
  "GRILLE_MESH": [
   [
    0.13,
    0.132,
    0.135
   ],
   1,
   0.32
  ],
  "EMB_CHROME": [
   [
    0.88,
    0.88,
    0.89
   ],
   1,
   0.06
  ],
  "EMB_FACE": [
   [
    0.105,
    0.0042,
    0.007
   ],
   0,
   0.14,
   {
    "cc": [
     0.6
    ]
   }
  ],
  "EMB_BLACK": [
   [
    0.0055,
    0.0062,
    0.0085
   ],
   0,
   0.08,
   {
    "cc": [
     0.8
    ]
   }
  ],
  "EMB_CHROME_L": [
   [
    0.8,
    0.8,
    0.82
   ],
   1,
   0.07
  ],
  "RIM": [
   [
    0.5,
    0.505,
    0.515
   ],
   0.9,
   0.36,
   {
    "cc": [
     0.55,
     0.05
    ]
   }
  ],
  "RIM_BR": [
   [
    0.66,
    0.665,
    0.675
   ],
   1,
   0.215,
   {
    "cc": [
     0.7
    ]
   }
  ],
  "SEAT": [
   [
    0.0195,
    0.0195,
    0.0205
   ],
   0,
   0.93,
   {
    "grain": [
     520,
     0.0003,
     0.3
    ]
   }
  ],
  "SEAT_C": [
   [
    1,
    1,
    1
   ],
   0,
   0.93,
   {
    "cloth": [
     "grid",
     [
      0.0125,
      0.0125,
      0.0132
     ],
     [
      0.0285,
      0.0287,
      0.03
     ],
     0.009
    ]
   }
  ],
  "SEAT_C_RB": [
   [
    1,
    1,
    1
   ],
   0,
   0.92,
   {
    "cloth": [
     "rib",
     [
      0.0125,
      0.0118,
      0.0114
     ],
     [
      0.04,
      0.0365,
      0.0345
     ],
     0.0044
    ]
   }
  ],
  "SEAT_STITCH": [
   [
    0.06,
    0.06,
    0.063
   ],
   0,
   0.6,
   {
    "stitch": 1
   }
  ],
  "HOOD": [
   [
    0.0165,
    0.0165,
    0.017
   ],
   0,
   0.62,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "DASH_LOW": [
   [
    0.0185,
    0.0185,
    0.019
   ],
   0,
   0.58,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "BAND": [
   [
    0.018,
    0.018,
    0.0186
   ],
   0,
   0.54,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "DOOR": [
   [
    0.0185,
    0.0185,
    0.019
   ],
   0,
   0.58,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "DOORPAD": [
   [
    0.026,
    0.026,
    0.028
   ],
   0,
   0.92,
   {
    "grain": [
     520,
     0.0003,
     0.3
    ]
   }
  ],
  "CONSOLE_LID": [
   [
    0.0165,
    0.0165,
    0.017
   ],
   0,
   0.5,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "LID": [
   [
    0.0185,
    0.0185,
    0.0192
   ],
   0,
   0.55,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "VISOR": [
   [
    0.44,
    0.44,
    0.415
   ],
   0,
   0.65,
   {
    "grain": [
     760,
     0.00012,
     0.12
    ]
   }
  ],
  "L_BOOT": [
   [
    0.0125,
    0.0125,
    0.0128
   ],
   0,
   0.46,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "BRAKE_GRIP": [
   [
    0.0165,
    0.0165,
    0.017
   ],
   0,
   0.5,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "WHEEL_ACC": [
   [
    0.0155,
    0.0155,
    0.016
   ],
   0,
   0.42,
   {
    "grain": [
     800,
     0.0001,
     0.12
    ]
   }
  ],
  "FRAME_EDGE": [
   [
    0.03,
    0.03,
    0.032
   ],
   0.3,
   0.3,
   {
    "cc": [
     0.3
    ]
   }
  ],
  "SWBASE": [
   [
    0.045,
    0.046,
    0.048
   ],
   0.6,
   0.34,
   {
    "cc": [
     0.2
    ]
   }
  ],
  "PANEL": [
   [
    0.135,
    0.138,
    0.142
   ],
   0.78,
   0.36,
   {
    "cc": [
     0.15
    ]
   }
  ],
  "PANEL_LOW": [
   [
    0.0165,
    0.0165,
    0.0172
   ],
   0,
   0.48
  ],
  "PANEL_TOP": [
   [
    0.0215,
    0.0215,
    0.0225
   ],
   0,
   0.42
  ],
  "SW_LIGHT": [
   [
    0.4,
    0.4,
    0.38
   ],
   0,
   0.45
  ],
  "REFLEX_RED": [
   [
    0.34,
    0.01,
    0.008
   ],
   0,
   0.16,
   {
    "cc": [
     0.8
    ]
   }
  ],
  "SPEAKER": [
   [
    0.018,
    0.018,
    0.0185
   ],
   0,
   0.85
  ],
  "AUDIO": [
   [
    0.04,
    0.041,
    0.044
   ],
   0.55,
   0.34,
   {
    "cc": [
     0.1
    ]
   }
  ],
  "KNOB_BLACK": [
   [
    0.016,
    0.016,
    0.017
   ],
   0,
   0.36
  ],
  "DIAL_RING": [
   [
    0.42,
    0.425,
    0.43
   ],
   0.95,
   0.3,
   {
    "cc": [
     0.15
    ]
   }
  ],
  "WHITE_LINE": [
   [
    0.8,
    0.8,
    0.78
   ],
   0,
   0.5
  ],
  "LED_OFF": [
   [
    0.1,
    0.045,
    0.012
   ],
   0,
   0.3,
   {
    "cc": [
     0.4
    ]
   }
  ],
  "SHIFT_RING": [
   [
    0.68,
    0.685,
    0.69
   ],
   1,
   0.27
  ],
  "SHIFT_BALL": [
   [
    0.8,
    0.8,
    0.81
   ],
   1,
   0.075
  ],
  "ALU_PEDAL": [
   [
    0.7,
    0.705,
    0.71
   ],
   1,
   0.34
  ],
  "PEDAL_RUBBER": [
   [
    0.014,
    0.014,
    0.0145
   ],
   0,
   0.72
  ],
  "DMA_KNURL": [
   [
    0.03,
    0.03,
    0.031
   ],
   0.3,
   0.34
  ],
  "NEEDLE_RED": [
   [
    0.62,
    0.06,
    0.018
   ],
   0,
   0.3,
   {
    "em": [
     [
      1,
      0.1,
      0.02
     ],
     0.55
    ]
   }
  ],
  "NEEDLE_WHITE": [
   [
    0.74,
    0.74,
    0.72
   ],
   0.2,
   0.35
  ],
  "WHEEL_BAND": [
   [
    0.62,
    0.625,
    0.63
   ],
   1,
   0.26
  ],
  "WHEEL_MARK": [
   [
    0.6,
    0.605,
    0.61
   ],
   0.45,
   0.36
  ],
  "EMB_PLATE": [
   [
    0.0125,
    0.0125,
    0.013
   ],
   0,
   0.34,
   {
    "cc": [
     0.2
    ]
   }
  ],
  "WHEEL_STITCH": [
   [
    0.04,
    0.04,
    0.042
   ],
   0,
   0.6
  ],
  "WINDOW_BLK": [
   [
    0.0065,
    0.0065,
    0.007
   ],
   0,
   0.1,
   {
    "cc": [
     0.5
    ]
   }
  ],
  "DECK_SILVER": [
   [
    0.3,
    0.305,
    0.31
   ],
   0.9,
   0.34
  ],
  "MAT_CLOTH": [
   [
    0.04,
    0.038,
    0.0375
   ],
   0,
   1,
   {
    "grain": [
     340,
     0.0005,
     0.45
    ]
   }
  ],
  "MAT_EDGE": [
   [
    0.0085,
    0.0085,
    0.0088
   ],
   0,
   0.9
  ],
  "HAZARD": [
   [
    0.02,
    0.02,
    0.021
   ],
   0,
   0.4
  ],
  "LIGHTER": [
   [
    0.56,
    0.565,
    0.57
   ],
   1,
   0.3
  ],
  "PRESET": [
   [
    0.3,
    0.285,
    0.265
   ],
   0,
   0.35,
   {
    "em": [
     [
      1,
      0.3,
      0.04
     ],
     0.06
    ]
   }
  ],
  "GRILLE_BK": [
   [
    0.024,
    0.0245,
    0.026
   ],
   0.55,
   0.19,
   {
    "cc": [
     0.9
    ]
   }
  ],
  "EMB_FACE_BK": [
   [
    0.0055,
    0.0055,
    0.0062
   ],
   0,
   0.1,
   {
    "cc": [
     0.8
    ]
   }
  ],
  "RESIN_BK": [
   [
    0.0115,
    0.0115,
    0.012
   ],
   0,
   0.34,
   {
    "cc": [
     0.15
    ]
   }
  ],
  "RAD_FIN": [
   [
    0.07,
    0.071,
    0.073
   ],
   0.8,
   0.42
  ],
  "RAD_BK": [
   [
    0.007,
    0.007,
    0.0075
   ],
   0,
   0.7
  ],
  "RIM_CUT": [
   [
    0.8,
    0.805,
    0.81
   ],
   1,
   0.24,
   {
    "cc": [
     0.6,
     0.04
    ]
   }
  ],
  "RIM_PT": [
   [
    0.33,
    0.337,
    0.348
   ],
   0.82,
   0.42,
   {
    "cc": [
     0.5,
     0.06
    ]
   }
  ],
  "CAP_SV": [
   [
    0.47,
    0.475,
    0.485
   ],
   0.82,
   0.34,
   {
    "cc": [
     0.5,
     0.05
    ]
   }
  ],
  "STEEL_BK": [
   [
    0.012,
    0.012,
    0.0125
   ],
   0.2,
   0.42
  ],
  "L_IVORY": [
   [
    0.56,
    0.475,
    0.355
   ],
   0,
   0.5,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "L_IVORY_D": [
   [
    0.5,
    0.425,
    0.32
   ],
   0,
   0.58,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "P_IVORY": [
   [
    0.48,
    0.41,
    0.31
   ],
   0,
   0.48
  ],
  "ECS_IVORY": [
   [
    0.46,
    0.385,
    0.285
   ],
   0,
   0.95,
   {
    "grain": [
     520,
     0.00025,
     0.16
    ]
   }
  ],
  "STITCH_IV": [
   [
    0.5,
    0.43,
    0.33
   ],
   0,
   0.6,
   {
    "stitch": 1
   }
  ],
  "L_BLACK": [
   [
    0.015,
    0.015,
    0.0155
   ],
   0,
   0.48,
   {
    "grain": [
     700,
     0.00016,
     0.12
    ]
   }
  ],
  "ECS_BLACK": [
   [
    0.017,
    0.017,
    0.0176
   ],
   0,
   0.95,
   {
    "grain": [
     520,
     0.00025,
     0.2
    ]
   }
  ],
  "CLOTH_GR": [
   [
    1,
    1,
    1
   ],
   0,
   0.93,
   {
    "cloth": [
     "grid",
     [
      0.092,
      0.093,
      0.097
     ],
     [
      0.138,
      0.139,
      0.145
     ],
     0.0032
    ]
   }
  ],
  "DOORPAD_GR": [
   [
    0.105,
    0.106,
    0.11
   ],
   0,
   0.92,
   {
    "grain": [
     520,
     0.0003,
     0.3
    ]
   }
  ],
  "WHEEL_UR": [
   [
    0.0165,
    0.0165,
    0.017
   ],
   0,
   0.54
  ],
  "HL_BEZEL_SM": [
   [
    0.135,
    0.138,
    0.145
   ],
   1,
   0.17,
   {
    "cc": [
     0.3
    ]
   }
  ],
  "FOG_BEZEL_SM": [
   [
    0.135,
    0.138,
    0.145
   ],
   1,
   0.17,
   {
    "cc": [
     0.3
    ]
   }
  ],
  "TL_BEZEL_SM": [
   [
    0.165,
    0.167,
    0.172
   ],
   1,
   0.105
  ],
  "EMB_CHROME_SM": [
   [
    0.3,
    0.3,
    0.315
   ],
   1,
   0.07
  ],
  "BAND_SV": [
   [
    0.37,
    0.37,
    0.373
   ],
   0.8,
   0.38
  ],
  "WHEEL_ACC_SV": [
   [
    0.36,
    0.361,
    0.365
   ],
   0.8,
   0.38
  ],
  "SWBASE_SV": [
   [
    0.36,
    0.361,
    0.365
   ],
   0.8,
   0.38
  ],
  "FRAME_EDGE_SV": [
   [
    0.52,
    0.523,
    0.527
   ],
   0.88,
   0.32
  ],
  "DIAL_RING_SV": [
   [
    0.66,
    0.665,
    0.67
   ],
   0.95,
   0.26
  ],
  "BRAKE_GRIP_SV": [
   [
    0.41,
    0.413,
    0.425
   ],
   0.55,
   0.4
  ],
  "WHEEL_STITCH_SV": [
   [
    0.46,
    0.462,
    0.47
   ],
   0,
   0.5
  ],
  "WHEEL_MARK_SV": [
   [
    0.82,
    0.825,
    0.83
   ],
   0.45,
   0.28
  ]
 },
 "glass": {
  "GLASS_REAR": [
   0.12,
   [
    0.004,
    0.006,
    0.005
   ]
  ],
  "GLASS_REARDOOR": [
   0.12,
   [
    0.004,
    0.006,
    0.005
   ]
  ],
  "GLASS_REAR_PV": [
   0.78,
   [
    0.003,
    0.0035,
    0.0035
   ]
  ],
  "GLASS_REARDOOR_PV": [
   0.78,
   [
    0.003,
    0.0035,
    0.0035
   ]
  ],
  "GLASS_METER": [
   0.02,
   [
    0,
    0,
    0
   ]
  ],
  "AMBER_LENS": [
   0.88,
   [
    0.42,
    0.06,
    0.0015
   ]
  ],
  "TL_RED": [
   0.8,
   [
    0.3,
    0.005,
    0.0042
   ],
   null,
   [
    [
     1,
     0.03,
     0.02
    ],
    0.04,
    1.6
   ]
  ]
 },
 "pics": {
  "DMA_PANEL": [
   "images/dialA.jpg",
   "images/dialA_e.jpg",
   0,
   1,
   0.5,
   0,
   0
  ],
  "DMA_DIAL": [
   "images/dialA.jpg",
   "images/dialA_e.jpg",
   0.55,
   1,
   0.46,
   0,
   0
  ],
  "DMA_RING": [
   "images/dialA.jpg",
   "images/dialA_e.jpg",
   0.55,
   1,
   0.4,
   0.55,
   0
  ],
  "DMA_FACE": [
   "images/dialA.jpg",
   "images/dialA_e.jpg",
   0.55,
   1,
   0.36,
   0.45,
   0
  ],
  "DMA_SUB": [
   "images/dialA.jpg",
   "images/dialA_e.jpg",
   0.55,
   1,
   0.4,
   0,
   0.1
  ],
  "DMA_LCD": [
   "images/dialA.jpg",
   "images/dialA_e.jpg",
   0.77,
   1,
   0.1,
   0,
   0.4
  ],
  "DMB_PANEL": [
   "images/dialB.jpg",
   "images/dialB_e.jpg",
   0,
   1,
   0.5,
   0,
   0
  ],
  "DMB_DIAL": [
   "images/dialB.jpg",
   "images/dialB_e.jpg",
   0.55,
   1,
   0.46,
   0,
   0
  ],
  "DMB_RING": [
   "images/dialB.jpg",
   "images/dialB_e.jpg",
   0.55,
   1,
   0.34,
   0.8,
   0
  ],
  "DMB_FACE": [
   "images/dialB.jpg",
   "images/dialB_e.jpg",
   0.55,
   1,
   0.36,
   0,
   0
  ],
  "DMB_SUB": [
   "images/dialB.jpg",
   "images/dialB_e.jpg",
   0.55,
   1,
   0.4,
   0,
   0.1
  ],
  "DMB_LCD": [
   "images/dialB.jpg",
   "images/dialB_e.jpg",
   0.77,
   1,
   0.1,
   0,
   0.4
  ],
  "DMA_RING_SV": [
   "images/dialA_sv.jpg",
   "images/dialA_sv.jpg",
   0.06,
   1,
   0.36,
   0.55,
   0
  ],
  "SCR_CLOCK": [
   "images/clock.jpg",
   null,
   0.7,
   0.6,
   0.12,
   0,
   0.4
  ],
  "SCR_AUDIO_A": [
   "images/audioA.jpg",
   null,
   0.42,
   0.6,
   0.12,
   0,
   0.4
  ],
  "SCR_AUDIO_B": [
   "images/audioB.jpg",
   null,
   0.42,
   0.6,
   0.12,
   0,
   0.4
  ],
  "PLATE_1": [
   "images/plate_1.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_2": [
   "images/plate_2.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_3": [
   "images/plate_3.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_4": [
   "images/plate_4.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_5": [
   "images/plate_5.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_11": [
   "images/plate_11.jpg",
   null,
   0,
   1,
   0.36
  ],
  "PLATE_12": [
   "images/plate_12.jpg",
   null,
   0,
   1,
   0.36
  ],
  "DMC_PANEL": [
   "images/dialC.jpg",
   "images/dialC_e.jpg",
   0,
   1,
   0.5,
   0,
   0
  ],
  "DMC_DIAL": [
   "images/dialC.jpg",
   "images/dialC_e.jpg",
   0.55,
   1,
   0.46,
   0,
   0
  ],
  "DMC_RING": [
   "images/dialC.jpg",
   "images/dialC_e.jpg",
   0.55,
   1,
   0.34,
   0.8,
   0
  ],
  "DMC_FACE": [
   "images/dialC.jpg",
   "images/dialC_e.jpg",
   0.55,
   1,
   0.36,
   0,
   0
  ],
  "DMC_SUB": [
   "images/dialC.jpg",
   "images/dialC_e.jpg",
   0.55,
   1,
   0.4,
   0,
   0.1
  ],
  "DMC_LCD": [
   "images/dialC.jpg",
   "images/dialC_e.jpg",
   0.77,
   1,
   0.1,
   0,
   0.4
  ],
  "DMF_PANEL": [
   "images/dialF.jpg",
   "images/dialF_e.jpg",
   0,
   1,
   0.5,
   0,
   0
  ],
  "DMF_DIAL": [
   "images/dialF.jpg",
   "images/dialF_e.jpg",
   0.55,
   1,
   0.46,
   0,
   0
  ],
  "DMF_RING": [
   "images/dialF.jpg",
   "images/dialF_e.jpg",
   0.55,
   1,
   0.34,
   0.8,
   0
  ],
  "DMF_FACE": [
   "images/dialF.jpg",
   "images/dialF_e.jpg",
   0.55,
   1,
   0.36,
   0,
   0
  ],
  "DMF_SUB": [
   "images/dialF.jpg",
   "images/dialF_e.jpg",
   0.55,
   1,
   0.4,
   0,
   0.1
  ],
  "DMF_LCD": [
   "images/dialF.jpg",
   "images/dialF_e.jpg",
   0.77,
   1,
   0.1,
   0,
   0.4
  ],
  "DMD_PANEL": [
   "images/dialD.jpg",
   "images/dialD_e.jpg",
   0,
   1,
   0.5,
   0,
   0
  ],
  "DMD_DIAL": [
   "images/dialD.jpg",
   "images/dialD_e.jpg",
   0.55,
   1,
   0.46,
   0,
   0
  ],
  "DMD_RING": [
   "images/dialD.jpg",
   "images/dialD_e.jpg",
   0.55,
   1,
   0.34,
   0,
   0
  ],
  "DMD_FACE": [
   "images/dialD.jpg",
   "images/dialD_e.jpg",
   0.55,
   1,
   0.36,
   0.45,
   0
  ],
  "DMD_SUB": [
   "images/dialD.jpg",
   "images/dialD_e.jpg",
   0.55,
   1,
   0.4,
   0,
   0.1
  ],
  "DMD_LCD": [
   "images/dialD.jpg",
   "images/dialD_e.jpg",
   0.77,
   1,
   0.1,
   0,
   0.4
  ],
  "DMG_PANEL": [
   "images/dialG.jpg",
   "images/dialG_e.jpg",
   0,
   1,
   0.5,
   0,
   0
  ],
  "DMG_DIAL": [
   "images/dialG.jpg",
   "images/dialG_e.jpg",
   0.55,
   1,
   0.46,
   0,
   0
  ],
  "DMG_RING": [
   "images/dialG.jpg",
   "images/dialG_e.jpg",
   0.55,
   1,
   0.34,
   0,
   0
  ],
  "DMG_FACE": [
   "images/dialG.jpg",
   "images/dialG_e.jpg",
   0.55,
   1,
   0.36,
   0.45,
   0
  ],
  "DMG_SUB": [
   "images/dialG.jpg",
   "images/dialG_e.jpg",
   0.55,
   1,
   0.4,
   0,
   0.1
  ],
  "DMG_LCD": [
   "images/dialG.jpg",
   "images/dialG_e.jpg",
   0.77,
   1,
   0.1,
   0,
   0.4
  ],
  "DME_PANEL": [
   "images/dialE.jpg",
   "images/dialE_e.jpg",
   0,
   1,
   0.5,
   0,
   0
  ],
  "DME_DIAL": [
   "images/dialE.jpg",
   "images/dialE_e.jpg",
   0.55,
   1,
   0.46,
   0,
   0
  ],
  "DME_RING": [
   "images/dialE.jpg",
   "images/dialE_e.jpg",
   0.55,
   1,
   0.34,
   0,
   0
  ],
  "DME_FACE": [
   "images/dialE.jpg",
   "images/dialE_e.jpg",
   0.55,
   1,
   0.36,
   0.45,
   0
  ],
  "DME_SUB": [
   "images/dialE.jpg",
   "images/dialE_e.jpg",
   0.55,
   1,
   0.4,
   0,
   0.1
  ],
  "DME_LCD": [
   "images/dialE.jpg",
   "images/dialE_e.jpg",
   0.77,
   1,
   0.1,
   0,
   0.4
  ],
  "PLATE": [
   "images/plate_2.jpg",
   null,
   0,
   1,
   0.36
  ]
 },
 "colors": [
  [
   "silver",
   "シルバーメタリック（1C0）",
   "シルバー",
   "#b9bcbf",
   [
    0.82,
    0.83,
    0.84
   ],
   [
    0.52,
    0.525,
    0.535
   ],
   [
    0.15,
    0.153,
    0.158
   ],
   0.9,
   0.3,
   0.01
  ],
  [
   "white",
   "スーパーホワイトⅡ（040）",
   "ホワイト",
   "#f1f1ee",
   [
    0.7,
    0.7,
    0.685
   ],
   [
    0.645,
    0.645,
    0.63
   ],
   [
    0.53,
    0.53,
    0.515
   ],
   0.0,
   0.38,
   0.01
  ],
  [
   "pearl0",
   "スーパーホワイトパールマイカ",
   "パールマイカ",
   "#eceef0",
   [
    0.7,
    0.706,
    0.708
   ],
   [
    0.635,
    0.64,
    0.646
   ],
   [
    0.515,
    0.52,
    0.525
   ],
   0.0,
   0.34,
   0.01
  ],
  [
   "pearl",
   "ホワイトパールクリスタルシャイン",
   "ホワイトパール",
   "#efede7",
   [
    0.71,
    0.703,
    0.682
   ],
   [
    0.65,
    0.643,
    0.624
   ],
   [
    0.53,
    0.525,
    0.51
   ],
   0.0,
   0.34,
   0.01
  ],
  [
   "black",
   "ブラック（202）",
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
   "dgray",
   "ダークグレーマイカメタリック（1E2）",
   "ダークグレー",
   "#4d5055",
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
   "redmica",
   "レッドマイカメタリック（3R3）",
   "レッドマイカ",
   "#7d1c20",
   [
    0.34,
    0.022,
    0.024
   ],
   [
    0.17,
    0.01,
    0.012
   ],
   [
    0.04,
    0.0026,
    0.003
   ],
   0.7,
   0.3,
   0.01
  ],
  [
   "superred",
   "スーパーレッドⅤ（3P0）",
   "スーパーレッド",
   "#c4161c",
   [
    0.5,
    0.0075,
    0.006
   ],
   [
    0.4,
    0.006,
    0.0048
   ],
   [
    0.23,
    0.0035,
    0.003
   ],
   0.0,
   0.38,
   0.01,
   0,
   null,
   0.3
  ],
  [
   "bluemica",
   "ブルーマイカ（8M6）",
   "ブルーマイカ",
   "#1f4f9a",
   [
    0.02,
    0.1,
    0.36
   ],
   [
    0.0095,
    0.049,
    0.18
   ],
   [
    0.0022,
    0.011,
    0.042
   ],
   0.7,
   0.3,
   0.01
  ],
  [
   "dbluemica",
   "ダークブルーマイカ（8E3）",
   "ダークブルー",
   "#14234a",
   [
    0.011,
    0.03,
    0.11
   ],
   [
    0.0042,
    0.0115,
    0.043
   ],
   [
    0.0009,
    0.0024,
    0.0085
   ],
   0.7,
   0.3,
   0.01
  ],
  [
   "dbluemet",
   "ダークブルーマイカメタリック（8P4）",
   "ダークブルーM",
   "#1b2d52",
   [
    0.0155,
    0.039,
    0.108
   ],
   [
    0.0062,
    0.0155,
    0.045
   ],
   [
    0.0014,
    0.0033,
    0.0095
   ],
   0.75,
   0.3,
   0.01
  ],
  [
   "yellow",
   "スーパーブライトイエロー（576）",
   "イエロー",
   "#f2c21a",
   [
    0.92,
    0.6,
    0.01
   ],
   [
    0.76,
    0.495,
    0.008
   ],
   [
    0.47,
    0.3,
    0.005
   ],
   0.0,
   0.38,
   0.01,
   0,
   null,
   0.3
  ],
  [
   "dgreen",
   "ダークグリーンマイカ（6Q7）",
   "ダークグリーン",
   "#173a2d",
   [
    0.019,
    0.078,
    0.052
   ],
   [
    0.0085,
    0.032,
    0.022
   ],
   [
    0.0019,
    0.0068,
    0.0048
   ],
   0.7,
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
   "ピラー・後ろ側面"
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
   "grille",
   "グリルの桟",
   [
    "GRILLE_SILVER#grille",
    "GRILLE_AERO#grille",
    "GRILLE_SMOKE#grille",
    "GRILLE_MESH#grille"
   ],
   [
    "濃いグレー",
    "#2b2c2f"
   ]
  ],
  [
   "gframe",
   "グリルの縁",
   [
    "GRILLE_CHROME#grille"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "emblem",
   "エンブレム",
   [
    "EMB_CHROME#emblem",
    "EMB_CHROME_L#emblem"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "letter",
   "後ろのALTEZZA文字",
   [
    "CHROME#letter"
   ],
   [
    "クローム",
    "linear-gradient(135deg,#f4f4f5,#9b9ea3)"
   ]
  ],
  [
   "bezel",
   "ライトの内枠",
   [
    "HL_BEZEL",
    "FOG_BEZEL",
    "TL_BEZEL"
   ],
   [
    "シルバー",
    "#b9bbbe"
   ]
  ],
  [
   "window",
   "窓枠",
   [
    "FRAME_BLACK#window"
   ],
   [
    "艶のある黒",
    "#0b0b0c"
   ]
  ],
  [
   "tip",
   "マフラー出口",
   [
    "EXHAUST_TIP"
   ],
   [
    "ステンレス",
    "linear-gradient(135deg,#c9c9ca,#77797c)"
   ]
  ],
  [
   "caliper",
   "ブレーキキャリパー",
   [
    "CALIPER"
   ],
   [
    "シルバー",
    "#8e9194"
   ]
  ],
  [
   "band",
   "内装の帯",
   [
    "BAND",
    "FRAME_EDGE"
   ],
   [
    "ブラック",
    "#1b1b1d"
   ]
  ]
 ],
 "views": {
  "front": [
   2.95,
   1.12,
   4.4
  ],
  "side": [
   5.85,
   1.0,
   0.05
  ],
  "rear": [
   3.05,
   1.3,
   -4.4
  ]
 },
 "cabin": [
  {
   "name": "運転席",
   "at": [
    -0.35,
    1.13,
    -0.2
   ],
   "to": [
    -0.31,
    0.985,
    1.0
   ],
   "fov": 60
  },
  {
   "name": "助手席",
   "at": [
    0.35,
    1.13,
    -0.2
   ],
   "to": [
    0.06,
    0.94,
    1.0
   ],
   "fov": 60
  },
  {
   "name": "中央",
   "at": [
    0,
    1.08,
    -0.26
   ],
   "to": [
    0,
    0.78,
    0.9
   ],
   "fov": 60
  },
  {
   "name": "後席",
   "at": [
    0.33,
    1.1,
    -1.02
   ],
   "to": [
    0.02,
    0.92,
    0.5
   ],
   "fov": 62
  },
  {
   "name": "前席を見る",
   "at": [
    0,
    1.13,
    0.34
   ],
   "to": [
    0,
    0.78,
    -0.75
   ],
   "fov": 66
  }
 ],
 "shots": [
  [
   "grades",
   "26仕様の一覧"
  ],
  [
   "compare",
   "年式の違い（代表の5仕様の比較表）"
  ],
  [
   "0_lineup_front34",
   "5台並び（左手前から 2000/5・2001/5・LIMITED・2003/8・LIMITED II）"
  ],
  [
   "0_lineup_front",
   "5台並び（正面）"
  ],
  [
   "0_lineup_rear34",
   "5台並び（後ろから）"
  ],
  [
   "6_front34",
   "2000年5月〜 RS200　前から"
  ],
  [
   "6_nose",
   "2000年5月〜 RS200　グリルとライト"
  ],
  [
   "1_front34",
   "2000年5月〜 RS200 Z EDITION　前から"
  ],
  [
   "1_nose",
   "2000年5月〜 RS200 Z EDITION　グリルとライト"
  ],
  [
   "1_rear34",
   "2000年5月〜 RS200 Z EDITION　後ろから"
  ],
  [
   "1_dash",
   "2000年5月〜 RS200 Z EDITION　車内全体"
  ],
  [
   "1_driver",
   "2000年5月〜 RS200 Z EDITION　運転席"
  ],
  [
   "1_meter",
   "2000年5月〜 RS200 Z EDITION　メーター"
  ],
  [
   "1_center",
   "2000年5月〜 RS200 Z EDITION　中央パネル"
  ],
  [
   "1_seat",
   "2000年5月〜 RS200 Z EDITION　前席"
  ],
  [
   "7_front34",
   "2000年5月〜 RS200 L EDITION　前から"
  ],
  [
   "7_nose",
   "2000年5月〜 RS200 L EDITION　グリルとライト"
  ],
  [
   "7_dash",
   "2000年5月〜 RS200 L EDITION　車内全体"
  ],
  [
   "7_meter",
   "2000年5月〜 RS200 L EDITION　メーター"
  ],
  [
   "7_seat",
   "2000年5月〜 RS200 L EDITION　前席"
  ],
  [
   "8_front34",
   "2000年5月〜 AS200　前から"
  ],
  [
   "8_nose",
   "2000年5月〜 AS200　グリルとライト"
  ],
  [
   "8_wheel",
   "2000年5月〜 AS200　ホイール"
  ],
  [
   "8_driver",
   "2000年5月〜 AS200　運転席"
  ],
  [
   "8_meter",
   "2000年5月〜 AS200　メーター"
  ],
  [
   "9_front34",
   "2000年5月〜 AS200 Z EDITION　前から"
  ],
  [
   "10_front34",
   "2000年5月〜 AS200 L EDITION　前から"
  ],
  [
   "11_front34",
   "2000年8月 AS200 i EDITION　前から"
  ],
  [
   "11_nose",
   "2000年8月 AS200 i EDITION　グリルとライト"
  ],
  [
   "11_rear34",
   "2000年8月 AS200 i EDITION　後ろから"
  ],
  [
   "11_wheel",
   "2000年8月 AS200 i EDITION　ホイール"
  ],
  [
   "11_dash",
   "2000年8月 AS200 i EDITION　車内全体"
  ],
  [
   "11_seat",
   "2000年8月 AS200 i EDITION　前席"
  ],
  [
   "12_front34",
   "2001年1月 AS200 ヨーロピアン エレガント　前から"
  ],
  [
   "12_dash",
   "2001年1月 AS200 ヨーロピアン エレガント　車内全体"
  ],
  [
   "12_meter",
   "2001年1月 AS200 ヨーロピアン エレガント　メーター"
  ],
  [
   "13_front34",
   "2001年5月〜 RS200　前から"
  ],
  [
   "2_front34",
   "2001年5月〜 RS200 Z EDITION　前から"
  ],
  [
   "2_nose",
   "2001年5月〜 RS200 Z EDITION　グリルとライト"
  ],
  [
   "2_rear34",
   "2001年5月〜 RS200 Z EDITION　後ろから"
  ],
  [
   "2_dash",
   "2001年5月〜 RS200 Z EDITION　車内全体"
  ],
  [
   "2_driver",
   "2001年5月〜 RS200 Z EDITION　運転席"
  ],
  [
   "2_meter",
   "2001年5月〜 RS200 Z EDITION　メーター"
  ],
  [
   "2_center",
   "2001年5月〜 RS200 Z EDITION　中央パネル"
  ],
  [
   "2_shift",
   "2001年5月〜 RS200 Z EDITION　シフトまわり"
  ],
  [
   "2_seat",
   "2001年5月〜 RS200 Z EDITION　前席"
  ],
  [
   "2_rearseat",
   "2001年5月〜 RS200 Z EDITION　後席"
  ],
  [
   "2_pedal",
   "2001年5月〜 RS200 Z EDITION　足元"
  ],
  [
   "14_front34",
   "2001年5月〜 RS200 L EDITION　前から"
  ],
  [
   "15_front34",
   "2001年5月〜 AS200　前から"
  ],
  [
   "15_nose",
   "2001年5月〜 AS200　グリルとライト"
  ],
  [
   "15_meter",
   "2001年5月〜 AS200　メーター"
  ],
  [
   "16_front34",
   "2001年5月〜 AS200 Z EDITION　前から"
  ],
  [
   "17_front34",
   "2001年5月〜 AS200 L EDITION　前から"
  ],
  [
   "18_front34",
   "2002年8月〜 RS200 Z EDITION　前から"
  ],
  [
   "18_nose",
   "2002年8月〜 RS200 Z EDITION　グリルとライト"
  ],
  [
   "19_front34",
   "2002年8月〜 RS200 L EDITION　前から"
  ],
  [
   "19_rear34",
   "2002年8月〜 RS200 L EDITION　後ろから"
  ],
  [
   "19_wheel",
   "2002年8月〜 RS200 L EDITION　ホイール"
  ],
  [
   "19_dash",
   "2002年8月〜 RS200 L EDITION　車内全体"
  ],
  [
   "19_seat",
   "2002年8月〜 RS200 L EDITION　前席"
  ],
  [
   "3_front34",
   "2002年8月 RS200 LIMITED　前から"
  ],
  [
   "3_nose",
   "2002年8月 RS200 LIMITED　グリルとライト"
  ],
  [
   "3_rear34",
   "2002年8月 RS200 LIMITED　後ろから"
  ],
  [
   "3_side",
   "2002年8月 RS200 LIMITED　真横"
  ],
  [
   "3_wheel",
   "2002年8月 RS200 LIMITED　ホイール"
  ],
  [
   "3_shift",
   "2002年8月 RS200 LIMITED　シフトまわり"
  ],
  [
   "20_front34",
   "2002年8月〜 AS200　前から"
  ],
  [
   "21_front34",
   "2002年8月〜 AS200 Z EDITION　前から"
  ],
  [
   "22_front34",
   "2002年8月〜 AS200 L EDITION　前から"
  ],
  [
   "4_front34",
   "2003年8月〜 RS200 Z EDITION　前から"
  ],
  [
   "4_nose",
   "2003年8月〜 RS200 Z EDITION　グリルとライト"
  ],
  [
   "4_rear34",
   "2003年8月〜 RS200 Z EDITION　後ろから"
  ],
  [
   "4_tail",
   "2003年8月〜 RS200 Z EDITION　テールランプ"
  ],
  [
   "4_studio_front",
   "2003年8月〜 RS200 Z EDITION　スタジオ・前"
  ],
  [
   "23_front34",
   "2003年8月〜 RS200 L EDITION　前から"
  ],
  [
   "5_front34",
   "2003年8月 RS200 LIMITED II　前から"
  ],
  [
   "5_nose",
   "2003年8月 RS200 LIMITED II　グリルとライト"
  ],
  [
   "5_rear34",
   "2003年8月 RS200 LIMITED II　後ろから"
  ],
  [
   "5_driver",
   "2003年8月 RS200 LIMITED II　運転席"
  ],
  [
   "5_meter",
   "2003年8月 RS200 LIMITED II　メーター"
  ],
  [
   "5_studio_front",
   "2003年8月 RS200 LIMITED II　スタジオ・前"
  ],
  [
   "5_studio_rear",
   "2003年8月 RS200 LIMITED II　スタジオ・後ろ"
  ],
  [
   "24_front34",
   "2003年8月〜 AS200　前から"
  ],
  [
   "25_front34",
   "2003年8月〜 AS200 Z EDITION　前から"
  ],
  [
   "26_front34",
   "2003年8月〜 AS200 L EDITION　前から"
  ]
 ],
 "model": [
  "data/car_0.txt",
  "data/car_1.txt",
  "data/car_2.txt"
 ],
 "bytes": 12604716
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
  0.24,
  0.235,
  0.22
 ]
};
for(const d of CFG.parts)if(d[4])d[4]=new RegExp(d[4]);
