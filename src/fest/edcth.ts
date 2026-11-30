// EDC THAILAND 2026 · Rhythm Park, Phuket · 2026-12-18(금) – 12-20(일) (태국 현지 시각, UTC+7)
// 출처: 주최측 공식 라인업 포스터(전체) + 무대별 포스터 6장 (2026-11-28 대표 전달). 대표가 준 엑셀(EDC_Thailand_2026_Lineup.xlsx)로 대조했다.
//  - 이름은 포스터 원문 표기 그대로 (예: SUNDAYSUNDAE — 엑셀은 SUNDAYSUNDÆ 였지만 포스터를 따름)
//  - 공연 시간은 아직 발표 전이라 모든 칸이 tba (화면에 시간 대신 TBA). 시간표가 나오면 s/e 를 채우고 시간표 화면으로 바꾼다
//  - 무대 진행(HOSTED BY …)은 공연 칸이 아니라 무대 이름 옆에 적는다 (EDCTH_HOSTS)
//  - 무대 포스터에 없는 ALLEYCVT 는 "무대 미정"(tba) 무대에 둔다. BOOMBOX STAGE 24팀과 PEEKABOO 는 전체 포스터에는 없고 무대 포스터에만 있다
import type { FDay, FItem, FStage } from "./types";

export const EDCTH_DAYS: FDay[] = [
  { id: "fri", date: "2026-12-18", short: "12/18 FRI", utc: 7, label: { ko: "12.18 금", en: "Fri 12/18", ja: "12/18 金", zh: "12/18 周五", zht: "12/18 週五", es: "vie 18 dic", vi: "T6 18/12", th: "ศ. 18 ธ.ค.", id: "Jum 18 Des" } },
  { id: "sat", date: "2026-12-19", short: "12/19 SAT", utc: 7, label: { ko: "12.19 토", en: "Sat 12/19", ja: "12/19 土", zh: "12/19 周六", zht: "12/19 週六", es: "sáb 19 dic", vi: "T7 19/12", th: "ส. 19 ธ.ค.", id: "Sab 19 Des" } },
  { id: "sun", date: "2026-12-20", short: "12/20 SUN", utc: 7, label: { ko: "12.20 일", en: "Sun 12/20", ja: "12/20 日", zh: "12/20 周日", zht: "12/20 週日", es: "dom 20 dic", vi: "CN 20/12", th: "อา. 20 ธ.ค.", id: "Min 20 Des" } },
];

/** 무대 순서·색은 무대 포스터 분위기에 맞춰 FestLock 이 정한 구분용 색 (공식 색 아님) */
export const EDCTH_STAGES: FStage[] = [
  { key: "kinetic", name: "KINETIC FIELD", color: "#ff9f2e", ink: "#2a1300" },
  { key: "circuit", name: "CIRCUIT GROUNDS", color: "#4d8dff", ink: "#ffffff" },
  { key: "neon", name: "NEON GARDEN", color: "#a06bff", ink: "#ffffff" },
  { key: "stereo", name: "STEREOBLOOM", color: "#e64fd2", ink: "#ffffff" },
  { key: "bionic", name: "BIONIC JUNGLE", color: "#2fd08f", ink: "#032016" },
  { key: "boombox", name: "BOOMBOX STAGE", color: "#ff5a6e", ink: "#ffffff" },
  { key: "tba", name: "STAGE TBA", color: "#9a98b8", ink: "#14121f" },
];

/** 무대 진행 (무대 포스터의 HOSTED BY) */
export const EDCTH_HOSTS: Record<string, Record<string, string>> = {
  fri: { circuit: "BASSRUSH", neon: "FACTORY 93 [EXPERIENCE]", stereo: "INSOMNIAC RECORDS" },
  sat: { neon: "FACTORY 93 [EXPERIENCE]", stereo: "DREAMSTATE" },
  sun: { neon: "FACTORY 93 [EXPERIENCE]", stereo: "BASSCON" },
};

// [id, 포스터 이름, 꼬리표(포스터의 괄호·셋 설명)]
type Row = [string, string, string?];
const LINEUP: Record<string, Record<string, Row[]>> = {
  fri: {
    kinetic: [["above-and-beyond", "ABOVE & BEYOND"], ["charlotte-de-witte", "CHARLOTTE DE WITTE"], ["dom-dolla", "DOM DOLLA"], ["funk-tribu", "FUNK TRIBU"], ["hanky", "HANKY"], ["sabai", "SABAI"], ["wujackers", "WUJACKERS"]],
    circuit: [["andy-c", "ANDY C"], ["atliens", "ATLIENS"], ["basstripper", "BASSTRIPPER"], ["dennett", "DENNETT"], ["kamiko", "KAMIKO"], ["leveltronics", "LEVELTRONICS", "SUBTRONICS B2B LEVEL UP"], ["nghtshift", "NGHTSHIFT"], ["peekaboo", "PEEKABOO"]],
    neon: [["and-friends", "&FRIENDS"], ["ana-rova", "ANA ROVA"], ["baggi", "BAGGI"], ["camelphat", "CAMELPHAT"], ["vintage-culture", "VINTAGE CULTURE"], ["whomadewho", "WHOMADEWHO", "HYBRID DJ SET"]],
    stereo: [["coop", "COOP"], ["guide", "GUIDE"], ["jackie-hollander", "JACKIE HOLLANDER"], ["korolova", "KOROLOVA"], ["kream", "KREAM"], ["odd-mob", "ODD MOB"], ["omnom", "OMNOM"]],
    bionic: [["adiel-b2b-anne", "ADIEL B2B ANNĒ"], ["barbara-lago", "BARBARA LAGO"], ["jwp", "JWP."], ["noise-mafia-b2b-afem-syko", "NOISE MAFIA B2B AFEM SYKO"], ["peterblue", "PETERBLUE"], ["pnny-collective", "PNNY COLLECTIVE"]],
    boombox: [["baiyia", "BAIYIA"], ["bazerx", "BAZERX"], ["b-set-b2b-ex-dee", "B-SET B2B EX-DEE"], ["hi3nd", "HI3ND"], ["l33", "L33"], ["sean-fortune", "SEAN FORTUNE"], ["siren", "SIREN"], ["tini-space", "TINI SPACE"]],
    tba: [["alleycvt", "ALLEYCVT"]],
  },
  sat: {
    kinetic: [["am-not-joy", "AM NOT JOY"], ["james-hype", "JAMES HYPE"], ["kaskade", "KASKADE"], ["kikie", "KIKIE"], ["martin-garrix", "MARTIN GARRIX"], ["mau-p", "MAU P"], ["subtronics", "SUBTRONICS", "SUNSET SET"]],
    circuit: [["i-hate-models", "I HATE MODELS"], ["jaidee", "JAIDEE"], ["kaku", "KAKU"], ["kanine-b2b-sota", "KANINE B2B SOTA"], ["restricted", "RESTRICTED"], ["turbulences", "SPACE 92 X POPOF", "PRESENT: TURBULENCES"], ["taiki-nulight", "TAIKI NULIGHT"]],
    neon: [["afem-syko-b2b-funk-tribu", "AFEM SYKO B2B FUNK TRIBU"], ["horsegiirl", "HORSEGIIRL"], ["nakadia", "NAKADIA"], ["noon", "NOON"], ["supergloss", "SUPERGLOSS"], ["vtss", "VTSS"]],
    stereo: [["alpha-9", "ALPHA 9"], ["andrew-rayel", "ANDREW RAYEL"], ["daxson", "DAXSON"], ["giuseppe-ottaviani", "GIUSEPPE OTTAVIANI"], ["hannah-laing", "HANNAH LAING"], ["marlo", "MARLO"], ["paul-van-dyk", "PAUL VAN DYK"], ["thanac", "THANAC"]],
    bionic: [["alex-wann", "ALEX WANN"], ["chasewest", "CHASEWEST"], ["ekanan", "EKANAN"], ["gudfella", "GUDFELLA"], ["omri", "OMRI."], ["rafael", "RAFAEL"]],
    boombox: [["certified", "CERTIFIED"], ["elsss", "ELSSS"], ["fazad", "FAZAD"], ["lee-on", "LEE:ON"], ["no-sense", "NØ SENSE"], ["sam-linden", "SAM LINDEN"], ["xulalit", "XULALIT"], ["yann-lawyer", "YANN LAWYER"]],
  },
  sun: {
    kinetic: [["bravery", "BRAVERY"], ["carta", "CARTA"], ["dj-snake", "DJ SNAKE"], ["green-velvet-b2b-steve-angello", "GREEN VELVET B2B STEVE ANGELLO"], ["juntaro", "JUNTARO"], ["miss-monique", "MISS MONIQUE"], ["worship", "WORSHIP"]],
    circuit: [["hamdi", "HAMDI"], ["max-styler", "MAX STYLER"], ["osmosis-jones", "OSMOSIS JONES"], ["roz", "RØZ"], ["sofi-tukker", "SOFI TUKKER"], ["sundaysundae", "SUNDAYSUNDAE"], ["tiesto", "TIËSTO"]],
    neon: [["dean-turnley", "DEAN TURNLEY"], ["fifi", "FIFI"], ["jamie-jones", "JAMIE JONES"], ["loco-dice", "LOCO DICE"], ["mr-sour-b2b-sacha-muki", "MR. SOUR B2B SACHA MUKI"], ["omar-plus", "OMAR+"]],
    stereo: [["anderex", "ANDEREX"], ["coone", "COONE"], ["da-tweekaz", "DA TWEEKAZ"], ["darren-styles", "DARREN STYLES"], ["lil-texas", "LIL TEXAS"], ["showtek", "SHOWTEK", "HARDSTYLE SET"], ["sickmode", "SICKMODE"], ["sihk", "SIHK"]],
    bionic: [["bella-claxton-b2b-kyle-starkey", "BELLA CLAXTON B2B KYLE STARKEY"], ["clara-cuve", "CLARA CUVÉ"], ["genji", "GENJI"], ["oxyboy", "OXYBOY"], ["quest", "QUEST"], ["yanamaste", "YANAMASTE"]],
    boombox: [["anti-headliner", "ANTI HEADLINER"], ["brenda", "BRENDA"], ["jojoh", "JOJOH"], ["karlie", "KARLIE"], ["nobiblack", "NOBIBLACK"], ["sweetheatt", "SWEETHEATT"], ["thanawisut-yotmek", "THANAWISUT YOTMEK"], ["yao", "YAO"]],
  },
};

/** 공연 칸 (무대 순서 → 포스터 순서). 시간이 없으므로 s/e 는 무대 안 순번(정렬용) */
export const EDCTH_ITEMS: FItem[] = EDCTH_DAYS.flatMap((d) =>
  EDCTH_STAGES.flatMap((st) =>
    (LINEUP[d.id][st.key] ?? []).map(([id, en, tag], k) => ({ id, day: d.id, stage: st.key, ko: en, en, s: k, e: k + 1, kind: "act" as const, tba: true, ...(tag ? { tag } : {}) })),
  ),
);
