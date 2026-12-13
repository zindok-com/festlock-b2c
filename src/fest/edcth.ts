// EDC THAILAND 2026 · Rhythm Park, Phuket · 2026-12-18(금) – 12-20(일) (태국 현지 시각, UTC+7)
// 출처: 날짜별 타임테이블 이미지 3장 (Day 1–3 Schedule, "Created on Festival Dust" — 2026-12-13 대표 전달). 시각은 표에 적힌 그대로다.
//  - 자정을 넘는 공연은 24:xx 로 적는다 (화면에는 00:xx)
//  - 이름은 주최측 라인업 포스터 표기를 따른다 (표의 BAIVIA → BAIYIA, SWEETHEART → SWEETHEATT, GIUSEPPE → GIUSEPPE OTTAVIANI, GREEN VELVET B2B STEVE → … STEVE ANGELLO, BELLA CLAXTON B2B KYLE → … KYLE STARKEY)
//  - 라인업 포스터에 있었지만 표에 없는 ALLEYCVT · YANAMASTE 는 뺐고, 표에만 있는 LISITSYN(토 BOOMBOX) · NOISE MAFIA B2B SUPERGLOSS(일 BIONIC) 를 넣었다
//  - 무대 진행(HOSTED BY …)은 무대 이름 아래 작은 글씨 (EDCTH_GENRE)
// 사진: faces-src/edcth → Blob artists/edcth/<id>.webp (ownPhotos.ts) + 다른 페스티벌 사진(faceAlias.ts). 사진이 없는 칸은 이니셜. 영상은 drops.json
import { rows, type FDay, type FItem, type FStage } from "./types";
import { EDCTH_GENRES } from "./edcthGenres";

export const EDCTH_DAYS: FDay[] = [
  { id: "fri", date: "2026-12-18", short: "12/18 FRI", utc: 7, label: { ko: "12.18 금", en: "Fri 12/18", ja: "12/18 金", zh: "12/18 周五", zht: "12/18 週五", es: "vie 18 dic", vi: "T6 18/12", th: "ศ. 18 ธ.ค.", id: "Jum 18 Des" } },
  { id: "sat", date: "2026-12-19", short: "12/19 SAT", utc: 7, label: { ko: "12.19 토", en: "Sat 12/19", ja: "12/19 土", zh: "12/19 周六", zht: "12/19 週六", es: "sáb 19 dic", vi: "T7 19/12", th: "ส. 19 ธ.ค.", id: "Sab 19 Des" } },
  { id: "sun", date: "2026-12-20", short: "12/20 SUN", utc: 7, label: { ko: "12.20 일", en: "Sun 12/20", ja: "12/20 日", zh: "12/20 周日", zht: "12/20 週日", es: "dom 20 dic", vi: "CN 20/12", th: "อา. 20 ธ.ค.", id: "Min 20 Des" } },
];

/** 무대 순서는 타임테이블 이미지 순서. 색은 FestLock이 정한 구분용 색 (공식 색 아님) */
export const EDCTH_STAGES: FStage[] = [
  { key: "kinetic", name: "KINETIC FIELD", color: "#ff9f2e", ink: "#2a1300" },
  { key: "circuit", name: "CIRCUIT GROUNDS", color: "#4d8dff", ink: "#ffffff" },
  { key: "neon", name: "NEON GARDEN", color: "#a06bff", ink: "#ffffff" },
  { key: "stereo", name: "STEREO BLOOM", color: "#e64fd2", ink: "#ffffff" },
  { key: "bionic", name: "BIONIC JUNGLE", color: "#2fd08f", ink: "#032016" },
  { key: "boombox", name: "BOOMBOX STAGE", color: "#ff5a6e", ink: "#ffffff" },
];

/** 무대 이름 아래 작은 글씨: 그날 무대를 진행하는 곳 (무대 포스터의 HOSTED BY) */
export const EDCTH_GENRE: Record<string, Record<string, string>> = {
  fri: { circuit: "BASSRUSH", neon: "FACTORY 93", stereo: "INSOMNIAC REC." },
  sat: { neon: "FACTORY 93", stereo: "DREAMSTATE" },
  sun: { neon: "FACTORY 93", stereo: "BASSCON" },
};

const EDCTH_BASE: FItem[] = [
  ...rows("fri", "kinetic", [
    ["16:00", "17:09", "hanky", "HANKY", "HANKY"],
    ["17:09", "18:09", "sabai", "SABAI", "SABAI"],
    ["18:09", "19:09", "wujackers", "WUJACKERS", "WUJACKERS"],
    ["19:09", "20:09", "funk-tribu", "FUNK TRIBU", "FUNK TRIBU"],
    ["20:09", "21:24", "above-and-beyond", "ABOVE & BEYOND", "ABOVE & BEYOND"],
    ["21:24", "22:54", "dom-dolla", "DOM DOLLA", "DOM DOLLA"],
    ["23:00", "24:30", "charlotte-de-witte", "CHARLOTTE DE WITTE", "CHARLOTTE DE WITTE"],
  ]),
  ...rows("fri", "circuit", [
    ["16:00", "17:05", "nghtshift", "NGHTSHIFT", "NGHTSHIFT"],
    ["17:05", "18:10", "kamiko", "KAMIKO", "KAMIKO"],
    ["18:10", "19:10", "dennett", "DENNETT", "DENNETT"],
    ["19:10", "20:10", "basstripper", "BASSTRIPPER", "BASSTRIPPER"],
    ["20:10", "21:10", "peekaboo", "PEEKABOO", "PEEKABOO"],
    ["21:10", "22:10", "andy-c", "ANDY C", "ANDY C"],
    ["22:10", "23:10", "atliens", "ATLIENS", "ATLIENS"],
    ["23:15", "24:30", "leveltronics", "LEVELTRONICS", "LEVELTRONICS", "SUBTRONICS B2B LEVEL UP"],
  ]),
  ...rows("fri", "neon", [
    ["16:00", "17:15", "ana-rova", "ANA ROVA", "ANA ROVA"],
    ["17:15", "18:30", "baggi", "BAGGI", "BAGGI"],
    ["18:30", "20:00", "and-friends", "&FRIENDS", "&FRIENDS"],
    ["20:00", "21:30", "whomadewho", "WHOMADEWHO", "WHOMADEWHO", "HYBRID DJ SET"],
    ["21:30", "23:00", "camelphat", "CAMELPHAT", "CAMELPHAT"],
    ["23:00", "24:30", "vintage-culture", "VINTAGE CULTURE", "VINTAGE CULTURE"],
  ]),
  ...rows("fri", "stereo", [
    ["16:00", "17:00", "guide", "GUIDE", "GUIDE"],
    ["17:00", "18:00", "coop", "COOP", "COOP"],
    ["18:00", "19:15", "jackie-hollander", "JACKIE HOLLANDER", "JACKIE HOLLANDER"],
    ["19:15", "20:30", "omnom", "OMNOM", "OMNOM"],
    ["20:30", "21:45", "kream", "KREAM", "KREAM"],
    ["21:45", "23:00", "korolova", "KOROLOVA", "KOROLOVA"],
    ["23:00", "24:30", "odd-mob", "ODD MOB", "ODD MOB"],
  ]),
  ...rows("fri", "bionic", [
    ["16:00", "17:15", "jwp", "JWP.", "JWP."],
    ["17:15", "18:30", "pnny-collective", "PNNY COLLECTIVE", "PNNY COLLECTIVE"],
    ["18:30", "20:00", "peterblue", "PETERBLUE", "PETERBLUE"],
    ["20:00", "21:30", "barbara-lago", "BARBARA LAGO", "BARBARA LAGO"],
    ["21:30", "23:00", "adiel-b2b-anne", "ADIEL B2B ANNĒ", "ADIEL B2B ANNĒ"],
    ["23:00", "24:30", "noise-mafia-b2b-afem-syko", "NOISE MAFIA B2B AFEM SYKO", "NOISE MAFIA B2B AFEM SYKO"],
  ]),
  ...rows("fri", "boombox", [
    ["16:00", "17:15", "b-set-b2b-ex-dee", "B-SET B2B EX-DEE", "B-SET B2B EX-DEE"],
    ["17:15", "18:30", "sean-fortune", "SEAN FORTUNE", "SEAN FORTUNE"],
    ["18:30", "19:30", "bazerx", "BAZERX", "BAZERX"],
    ["19:30", "20:30", "hi3nd", "HI3ND", "HI3ND"],
    ["20:30", "21:30", "baiyia", "BAIYIA", "BAIYIA"],
    ["21:30", "22:30", "l33", "L33", "L33"],
    ["22:30", "23:30", "siren", "SIREN", "SIREN"],
    ["23:30", "24:30", "tini-space", "TINI SPACE", "TINI SPACE"],
  ]),

  ...rows("sat", "kinetic", [
    ["16:00", "17:15", "am-not-joy", "AM NOT JOY", "AM NOT JOY"],
    ["17:15", "18:30", "kikie", "KIKIE", "KIKIE"],
    ["18:30", "19:30", "subtronics", "SUBTRONICS", "SUBTRONICS", "SUNSET SET"],
    ["19:35", "20:39", "kaskade", "KASKADE", "KASKADE"],
    ["20:39", "21:39", "james-hype", "JAMES HYPE", "JAMES HYPE"],
    ["21:44", "23:04", "mau-p", "MAU P", "MAU P"],
    ["23:10", "24:30", "martin-garrix", "MARTIN GARRIX", "MARTIN GARRIX"],
  ]),
  ...rows("sat", "circuit", [
    ["16:00", "17:00", "jaidee", "JAIDEE", "JAIDEE"],
    ["17:00", "18:15", "kaku", "KAKU", "KAKU"],
    ["18:15", "19:15", "taiki-nulight", "TAIKI NULIGHT", "TAIKI NULIGHT"],
    ["19:15", "20:30", "turbulences", "SPACE 92 X POPOF", "SPACE 92 X POPOF", "PRESENT: TURBULENCES"],
    ["20:30", "21:45", "kanine-b2b-sota", "KANINE B2B SOTA", "KANINE B2B SOTA"],
    ["21:45", "23:00", "restricted", "RESTRICTED", "RESTRICTED"],
    ["23:00", "24:30", "i-hate-models", "I HATE MODELS", "I HATE MODELS"],
  ]),
  ...rows("sat", "neon", [
    ["16:00", "17:15", "noon", "NOON", "NOON"],
    ["17:15", "18:30", "nakadia", "NAKADIA", "NAKADIA"],
    ["18:30", "20:00", "supergloss", "SUPERGLOSS", "SUPERGLOSS"],
    ["20:00", "21:30", "horsegiirl", "HORSEGIIRL", "HORSEGIIRL"],
    ["21:30", "23:00", "vtss", "VTSS", "VTSS"],
    ["23:00", "24:30", "afem-syko-b2b-funk-tribu", "AFEM SYKO B2B FUNK TRIBU", "AFEM SYKO B2B FUNK TRIBU"],
  ]),
  ...rows("sat", "stereo", [
    ["16:00", "17:00", "thanac", "THANAC", "THANAC"],
    ["17:00", "18:00", "daxson", "DAXSON", "DAXSON"],
    ["18:00", "19:00", "alpha-9", "ALPHA 9", "ALPHA 9"],
    ["19:00", "20:00", "giuseppe-ottaviani", "GIUSEPPE OTTAVIANI", "GIUSEPPE OTTAVIANI"],
    ["20:00", "21:00", "andrew-rayel", "ANDREW RAYEL", "ANDREW RAYEL"],
    ["21:00", "22:00", "paul-van-dyk", "PAUL VAN DYK", "PAUL VAN DYK"],
    ["22:00", "23:15", "hannah-laing", "HANNAH LAING", "HANNAH LAING"],
    ["23:15", "24:30", "marlo", "MARLO", "MARLO"],
  ]),
  ...rows("sat", "bionic", [
    ["16:00", "17:15", "ekanan", "EKANAN", "EKANAN"],
    ["17:15", "18:30", "gudfella", "GUDFELLA", "GUDFELLA"],
    ["18:30", "20:00", "omri", "OMRI.", "OMRI."],
    ["20:00", "21:30", "alex-wann", "ALEX WANN", "ALEX WANN"],
    ["21:30", "23:00", "rafael", "RAFAEL", "RAFAEL"],
    ["23:00", "24:30", "chasewest", "CHASEWEST", "CHASEWEST"],
  ]),
  ...rows("sat", "boombox", [
    ["16:00", "17:10", "lee-on", "LEE:ON", "LEE:ON"],
    ["17:10", "18:05", "no-sense", "NØ SENSE", "NØ SENSE"],
    ["18:05", "19:00", "certified", "CERTIFIED", "CERTIFIED"],
    ["19:00", "19:55", "xulalit", "XULALIT", "XULALIT"],
    ["19:55", "20:50", "elsss", "ELSSS", "ELSSS"],
    ["20:50", "21:45", "fazad", "FAZAD", "FAZAD"],
    ["21:45", "22:40", "lisitsyn", "LISITSYN", "LISITSYN"],
    ["22:40", "23:35", "yann-lawyer", "YANN LAWYER", "YANN LAWYER"],
    ["23:35", "24:30", "sam-linden", "SAM LINDEN", "SAM LINDEN"],
  ]),

  ...rows("sun", "kinetic", [
    ["16:00", "17:10", "bravery", "BRAVERY", "BRAVERY"],
    ["17:10", "18:24", "juntaro", "JUNTARO", "JUNTARO"],
    ["18:24", "19:24", "carta", "CARTA", "CARTA"],
    ["19:24", "20:24", "miss-monique", "MISS MONIQUE", "MISS MONIQUE"],
    ["20:24", "21:39", "worship", "WORSHIP", "WORSHIP"],
    ["21:39", "23:09", "green-velvet-b2b-steve-angello", "GREEN VELVET B2B STEVE ANGELLO", "GREEN VELVET B2B STEVE ANGELLO"],
    ["23:15", "24:30", "dj-snake", "DJ SNAKE", "DJ SNAKE"],
  ]),
  ...rows("sun", "circuit", [
    ["16:00", "17:00", "sundaysundae", "SUNDAYSUNDAE", "SUNDAYSUNDAE"],
    ["17:00", "18:15", "osmosis-jones", "OSMOSIS JONES", "OSMOSIS JONES"],
    ["18:15", "19:30", "roz", "RØZ", "RØZ"],
    ["19:30", "20:45", "hamdi", "HAMDI", "HAMDI"],
    ["20:45", "22:00", "sofi-tukker", "SOFI TUKKER", "SOFI TUKKER"],
    ["22:00", "23:15", "max-styler", "MAX STYLER", "MAX STYLER"],
    ["23:15", "24:30", "tiesto", "TIËSTO", "TIËSTO"],
  ]),
  ...rows("sun", "neon", [
    ["16:00", "17:15", "mr-sour-b2b-sacha-muki", "MR. SOUR B2B SACHA MUKI", "MR. SOUR B2B SACHA MUKI"],
    ["17:15", "18:30", "fifi", "FIFI", "FIFI"],
    ["18:30", "20:00", "dean-turnley", "DEAN TURNLEY", "DEAN TURNLEY"],
    ["20:00", "21:30", "omar-plus", "OMAR+", "OMAR+"],
    ["21:30", "23:00", "loco-dice", "LOCO DICE", "LOCO DICE"],
    ["23:00", "24:30", "jamie-jones", "JAMIE JONES", "JAMIE JONES"],
  ]),
  ...rows("sun", "stereo", [
    ["16:00", "17:15", "sihk", "SIHK", "SIHK"],
    ["17:15", "18:30", "anderex", "ANDEREX", "ANDEREX"],
    ["18:30", "19:30", "coone", "COONE", "COONE"],
    ["19:30", "20:30", "showtek", "SHOWTEK", "SHOWTEK", "HARDSTYLE SET"],
    ["20:30", "21:30", "darren-styles", "DARREN STYLES", "DARREN STYLES"],
    ["21:30", "22:30", "sickmode", "SICKMODE", "SICKMODE"],
    ["22:30", "23:30", "da-tweekaz", "DA TWEEKAZ", "DA TWEEKAZ"],
    ["23:30", "24:30", "lil-texas", "LIL TEXAS", "LIL TEXAS"],
  ]),
  ...rows("sun", "bionic", [
    ["16:00", "17:15", "oxyboy", "OXYBOY", "OXYBOY"],
    ["17:15", "18:30", "genji", "GENJI", "GENJI"],
    ["18:30", "20:00", "bella-claxton-b2b-kyle-starkey", "BELLA CLAXTON B2B KYLE STARKEY", "BELLA CLAXTON B2B KYLE STARKEY"],
    ["20:00", "21:30", "quest", "QUEST", "QUEST"],
    ["21:30", "23:00", "noise-mafia-b2b-supergloss", "NOISE MAFIA B2B SUPERGLOSS", "NOISE MAFIA B2B SUPERGLOSS"],
    ["23:00", "24:30", "clara-cuve", "CLARA CUVÉ", "CLARA CUVÉ"],
  ]),
  ...rows("sun", "boombox", [
    ["16:00", "17:15", "sweetheatt", "SWEETHEATT", "SWEETHEATT"],
    ["17:15", "18:30", "nobiblack", "NOBIBLACK", "NOBIBLACK"],
    ["18:30", "19:30", "jojoh", "JOJOH", "JOJOH"],
    ["19:30", "20:30", "karlie", "KARLIE", "KARLIE"],
    ["20:30", "21:30", "yao", "YAO", "YAO"],
    ["21:30", "22:30", "thanawisut-yotmek", "THANAWISUT YOTMEK", "THANAWISUT YOTMEK"],
    ["22:30", "23:30", "anti-headliner", "ANTI HEADLINER", "ANTI HEADLINER"],
    ["23:30", "24:30", "brenda", "BRENDA", "BRENDA"],
  ]),
];

/** 장르 붙이기 (edcthGenres.ts — 확인 못 한 아티스트는 비어 있고, 추정은 genreConf "inferred" → 화면에 "~") */
export const EDCTH_ITEMS: FItem[] = EDCTH_BASE.map((i) => {
  const g = EDCTH_GENRES[i.id];
  return g ? { ...i, genre: g.g, ...(g.conf === "inferred" ? { genreConf: "inferred" as const } : {}) } : i;
});
