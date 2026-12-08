// =====================================================================
//  LOVE BOOTH — 정아의 소개팅  (p5.js · sketch.js 하나로 동작)
//  Y2K 미니홈피 안에서 정아 1인칭 시점으로 소개팅을 하는 몸 게임
//   · 눈싸움(눈 깜빡임/시선) · 아~ 해봐요(입 벌리기) · 참참참 텔레파시(고개 좌우)
//   · 성공하면 고백 → 애프터 성공 → 커플 인생네컷 → 미니홈피 앨범/일기에 기록
//  - index.html 은 그대로 두고, 이 파일을 sketch.js 로 쓰면 돼.
//  - phone.png (포토부스 폰), jeonga.png (정아 도트)를 index.html 과 같은 폴더에 둬.
//  - 카메라는 localhost / https 에서만 켜져 (Live Server 가능).
// =====================================================================

/* ===== 설정 : 여기만 바꾸면 내용이 바뀜 ===== */
// 인서(너)의 응원 — 메모장 첫 글 / 소개팅 성공 후 편지. 직접 쓴 말로 바꿔 끼워줘!
const FRIEND_MSG =
  "정아야, 오늘 소개팅 잘하고 와!! 시선 피하지 말고, 할 말 없으면 질문하기! — 인서";
const FRIEND_LETTER = [
  "정아야, 게임에서라도 연애 성공했네! 축하해 ♥",
  "현실에서도 분명 좋은 사람 만날 거야.",
  "넌 눈빛도 웃음도 충분히 예쁜 사람이니까.",
  "— 인서가",
];
// 참참참 텔레파시 문제 (왼쪽/오른쪽 보기). 정아의 진짜 취향으로 바꿔도 좋아.
const QUESTIONS = [
  {
    q: "카페 고르면 뭐부터 봐요?",
    L: "분위기",
    R: "디저트",
    Li: "cup",
    Ri: "cake",
  },
  {
    q: "옷 고를 때 더 중요한 건?",
    L: "편한 옷",
    R: "포인트 액세서리",
    Li: "couch",
    Ri: "sparkle",
  },
  {
    q: "선물 받는다면?",
    L: "엔틱 반지",
    R: "새 향수",
    Li: "crown",
    Ri: "flower",
  },
  {
    q: "쉬는 날 같이 간다면?",
    L: "카페 투어",
    R: "빈티지샵",
    Li: "cup",
    Ri: "camera",
  },
];
const CLEAR_SCORE = 50; // 이 호감도 이상이면 고백 성공
const HAIRS = [
  "#3b2a2a",
  "#6b4a2b",
  "#222233",
  "#a0522d",
  "#4a3b8f",
  "#7a4a2a",
];

/* ===== 소개팅 상대 4명 (타입마다 규칙·대사가 달라) ===== */
const BASE_PARTNERS = [
  {
    id: "play",
    type: "장난꾸러기",
    name: "시우",
    style: 2,
    hair: "#4a3426",
    shirt: "#cfc9dc",
    pants: "#3d4157",
    acc: 2,
    seed: 1.3,
    hold: 9,
    provoke: true,
    pref: [1, 0, 1, 0],
    intro: "장난기 폭발.\n표정 부자",
    tip: "웃기려고 해도 참아야 해요!",
    L: {
      intro: [
        "어, 정아 씨죠? 사진보다 훨씬 귀여우시네요.",
        "저 시우예요! 오늘 재밌게 놀아요, 약속!",
      ],
      stareAsk: "우리 눈싸움 한 판 할래요? 먼저 웃으면 지는 거예요ㅎㅎ",
      stareWin: [
        "아 잠깐, 이건 반칙이에요… 눈이 너무 예뻐서 못 보겠어요.",
        "(시우의 귀가 새빨개졌다)",
      ],
      stareLose: ["제가 이겼어요! 벌칙은… 저한테 웃어주기?ㅎㅎ"],
      stareRe: "한 판 더! 이번엔 봐주지 않아요.",
      stareDraw: "무승부! 우리 둘 다 대단해요 ㅋㅋ",
      cakeAsk: [
        "배고프죠? 케이크 시켰어요. 제가 먹여줄게요!",
        "자, 아~ 해봐요.",
      ],
      fake: "앗, 제가 먹었네요ㅋㅋ 속았죠?",
      mess: "어어, 크림 묻었어요. 가만히 있어봐요.",
      clue: [
        "여기 디저트 맛집이라길래 골랐어요. 카페는 무조건 디저트 맛이죠ㅋㅋ",
        "저 오늘 뭐 입을지 고민하다가 그냥 편하게 입고 왔어요ㅋㅋ 꾸미면 불편해서요.",
        "아 맞다, 저 지난주에 친구 생일 선물로 향수 샀어요. 선물은 역시 새 거 뜯는 맛이죠ㅋㅋ",
        "저는 주말마다 친구들이랑 카페 찾아다니는 게 일이에요ㅋㅋ",
      ],
      teleAsk: "우리 취향 맞나 테스트해봐요! 참참참 하면 동시에 고르는 거예요.",
      confess: [
        "…오늘 진짜 재밌었어요.",
        "장난 아니고요. 정아 씨, 저랑 애프터 해줄래요?",
      ],
      ilchon: "정아님은 눈이 반짝이는 사람 ✨",
      fail: "오늘은 아쉽네요. 다음에 또 놀아요!",
    },
  },
  {
    id: "sweet",
    type: "다정",
    name: "은우",
    style: 1,
    hair: "#2e2420",
    shirt: "#cdb89a",
    pants: "#5a6a8a",
    acc: 0,
    seed: 2.1,
    hold: 8,
    provoke: false,
    pref: [0, 1, 0, 0],
    intro: "다정다감.\n웃음에 약해",
    tip: "웃으면서 천천히 하면 돼요!",
    L: {
      intro: [
        "안녕하세요, 정아 씨. 와주셔서 고마워요.",
        "저 은우예요. 편하게 천천히 얘기해요.",
      ],
      stareAsk: "혹시… 눈싸움 해볼래요? 어색할 때 하면 좋대요.",
      stareWin: [
        "…졌어요. 정아 씨 눈 보고 있으면 자꾸 웃음이 나요.",
        "(은우가 부끄러운 듯 고개를 숙였다)",
      ],
      stareLose: ["제가 이겼네요. 근데… 정아 씨 깜빡이는 것도 귀여워요."],
      stareRe: "한 번만 더 해볼까요? 이번엔 천천히.",
      stareDraw: "둘 다 대단하네요. 무승부로 해요.",
      cakeAsk: [
        "이 케이크, 정아 씨 생각나서 시켰어요.",
        "아~ 해봐요. 천천히 줄게요.",
      ],
      fake: "",
      mess: "크림이 묻었네요. 잠깐만요, 닦아줄게요.",
      clue: [
        "여기 창가 자리 예쁘죠? 저는 카페 고를 때 분위기를 제일 많이 봐요.",
        "정아 씨 액세서리 예쁘네요. 저도 옷은 단순하게, 작은 포인트 주는 거 좋아해요.",
        "저는 누가 오래 아끼던 물건을 선물받으면 그렇게 좋더라고요.",
        "저는 쉬는 날엔 조용한 카페 찾아다니는 게 낙이에요.",
      ],
      teleAsk: "취향 맞춰보기 어때요? 참참참 하면 같이 골라요.",
      confess: [
        "오늘 정말 즐거웠어요. 시간이 이렇게 빨리 갈 줄 몰랐어요.",
        "정아 씨, 저랑 애프터 약속 잡아도 될까요?",
      ],
      ilchon: "정아님이 웃으면 제 하루가 환해져요 ☀",
      fail: "아쉽지만 정아 씨랑 얘기해서 좋았어요. 다음에 또 봐요.",
    },
  },
  {
    id: "stoic",
    type: "무뚝뚝",
    name: "태오",
    style: 0,
    hair: "#17161d",
    shirt: "#25242c",
    pants: "#9aa6bf",
    acc: 1,
    seed: 3.4,
    hold: 13,
    provoke: false,
    pref: [0, 0, 0, 1],
    intro: "말수가 적음.\n눈을 오래 맞춰야 해요",
    tip: "눈을 오래 맞춰야 이겨요!",
    L: {
      intro: ["…안녕하세요. 태오예요.", "(말없이 컵을 만지작거린다)"],
      stareAsk: "…눈싸움 할래요? 저 잘해요.",
      stareWin: [
        "…졌네요.",
        "…반칙이에요. 눈이 너무 예뻐서. (귀를 만지며 시선을 피한다)",
      ],
      stareLose: ["…제가 이겼네요. (살짝 웃는다)"],
      stareRe: "…한 번 더 해요.",
      stareDraw: "…무승부. 다음에 승부 내요.",
      cakeAsk: ["…이거 먹어봐요.", "아~ 해봐요. (포크를 불쑥 내민다)"],
      fake: "",
      mess: "…크림. (말없이 휴지로 닦아준다)",
      clue: [
        "…여기, 조용하고 분위기 좋아서 골랐어요.",
        "…옷은 편한 게 좋아요. 이 코트도 몇 년째 입어요.",
        "…(손목시계를 만지며) 이거 아버지가 쓰시던 거예요. 오래된 물건이 좋아요.",
        "…주말엔 빈티지샵 구경 다녀요. 사지는 않고.",
      ],
      teleAsk: "…참참참 해요. 같이 고르는 거예요.",
      confess: [
        "…오늘 말은 별로 못 했는데.",
        "같이 있는 게 편했어요. 애프터… 해줄래요?",
      ],
      ilchon: "정아님 옆은 이상하게 편해요.",
      fail: "…다음엔 제가 먼저 말 걸게요.",
    },
  },
  {
    id: "cool",
    type: "쿨",
    name: "도현",
    style: 3,
    hair: "#3a2f45",
    shirt: "#e9e7f0",
    pants: "#2a2a34",
    acc: 0,
    seed: 4.2,
    hold: 11,
    provoke: false,
    away: true,
    pref: [1, 1, 1, 1],
    intro: "쿨한 척.\n시선을 잘 피해",
    tip: "시선을 놓치지 말고 쫓아가요!",
    L: {
      intro: [
        "안녕하세요. 도현이에요.",
        "소개팅은 처음이라 안 떨리는 척하는 중이에요.",
      ],
      stareAsk: "눈싸움? 좋아요. 근데 저 눈 잘 피해요, 쫓아와봐요.",
      stareWin: [
        "…아 졌어요. 눈 피한 게 아니라 눈이 부셔서요.",
        "(도현이 시선을 돌리며 얼굴을 가렸다)",
      ],
      stareLose: ["내가 이겼네요. 이번엔 안 피했죠?"],
      stareRe: "다시 해요. 이번엔 안 피할게요.",
      stareDraw: "…무승부로 하죠. 자존심은 지켰어요.",
      cakeAsk: [
        "디저트 시켰어요. 한 입 먹어봐요.",
        "자, 아~ (쿨한 척 포크를 내민다)",
      ],
      fake: "",
      mess: "…크림 묻었어요. 가만있어요. (닦아준다)",
      clue: [
        "카페는 디저트 보고 골라요. 분위기는 덤이고.",
        "옷은 하나만 힘주면 된다 주의예요. 오늘은 이 반지.",
        "선물은 새 거요. 처음 뜯는 사람이 나라는 게 좋아서.",
        "주말엔 빈티지샵 돌아요. 의외죠?",
      ],
      teleAsk: "참참참 해볼래요? 취향 맞는지 궁금해요.",
      confess: [
        "솔직히 오늘 계속 신경 쓰였어요.",
        "…애프터 할래요? 거절해도 괜찮아요.",
      ],
      ilchon: "정아님은 쿨한 척하는 저를 무너뜨려요.",
      fail: "오늘은 졌네요. 다음엔 안 피할게요.",
    },
  },
];

/* ===== 소개팅 상대는 들어올 때마다 새로 뽑혀요 : 이름 · 머리 모양/색 · 옷 · 피부 · 안경 ===== */
let PARTNERS = [];
const pickAv = {};
const NAME_POOL = [
  "시우",
  "은우",
  "태오",
  "도현",
  "민재",
  "준서",
  "하준",
  "지호",
  "서진",
  "현우",
  "도윤",
  "이안",
  "선우",
  "재윤",
  "유찬",
  "건우",
  "시헌",
  "라온",
  "해성",
  "정우",
  "승민",
  "우진",
  "로운",
  "찬영",
  "다온",
  "현서",
  "규민",
  "태윤",
];
const HAIR_POOL = [
  "#17161d",
  "#2e2420",
  "#3b2a2a",
  "#4a3426",
  "#6b4a2b",
  "#3a2f45",
  "#7a4a2a",
  "#a0522d",
  "#8a6a45",
  "#b08a5a",
  "#2a3a55",
  "#5a2a30",
  "#1f2a24",
];
const SKIN_POOL = ["#f7cdb0", "#f2c09f", "#ebb894", "#e0a982", "#f9d8c2"];
const OUTFIT = [
  {
    s: ["#25242c", "#3a3a46", "#5a4a3a", "#7a6a5a", "#2f3b52"],
    p: ["#9aa6bf", "#7d8ba8", "#b5bdd0", "#6b7a99"],
  }, // 0 하이넥 코트
  {
    s: ["#cdb89a", "#b9a88a", "#c9d8c0", "#d8c9d8", "#a8b9cf", "#e8d9a8"],
    p: ["#5a6a8a", "#3d4157", "#6b5b4b", "#4a5a48"],
  }, // 1 가디건
  {
    s: [
      "#cfc9dc",
      "#c9d8e8",
      "#e8c9c9",
      "#b9c9a8",
      "#e8d9a8",
      "#2f3b52",
      "#8a7aa8",
    ],
    p: ["#3d4157", "#2a2a34", "#5a6a8a", "#a89b8a"],
  }, // 2 후드
  {
    s: ["#e9e7f0", "#f2e3b8", "#d8e3f0", "#c9d8c0", "#3a4a6a", "#e8c9d0"],
    p: ["#2a2a34", "#3d4157", "#4a3b4a", "#6b5b4b"],
  }, // 3 셔츠+베스트
];
const FNAME_POOL = [
  "서윤",
  "하린",
  "지안",
  "예린",
  "수아",
  "다은",
  "민서",
  "채원",
  "유나",
  "지우",
  "소율",
  "하윤",
  "나연",
  "세아",
  "은서",
  "도연",
  "아린",
  "시은",
  "보라",
  "가은",
];

const LOOKS = {
  // 한 번에 뽑힐 4명은 서로 다른 룩이에요 (머리 모양 · 어깨 · 눈매 · 표정 · 소품이 각각 달라요)
  F: [
    {
      id: "wave",
      girl: true,
      hs2: "wave",
      cuff: true,
      top: "hoodie",
      bottom: "pants",
      smile: "grin",
      sh: 0.95,
      idleRoll: 0.07,
      sway: 1.5,
      hair: ["#8a6a45", "#6b4a2b", "#a0522d", "#b08a5a"],
      shirt: ["#cfc9dc", "#c9d8e8", "#f2d9e6", "#d8e3f0"],
      skirt: ["#5a6a8a", "#3d4157", "#6b7a99"],
    }, // 짧은 웨이브 + 이어커프
    {
      id: "bob",
      girl: true,
      hs2: "bob",
      gl: true,
      top: "blouse",
      bottom: "skirt",
      smile: "closed",
      sh: 0.9,
      idleRoll: -0.05,
      sway: 0.7,
      hair: ["#17161d", "#2e2420", "#2a3a55", "#3a2f45"],
      shirt: ["#fff6fa", "#e8f0ff", "#fff3d8"],
      skirt: ["#3d4157", "#6b4a6a", "#2a3a55"],
      sock: ["#ffffff", "#e8e0f0"],
    }, // 턱선 단발 + 얇은 안경
    {
      id: "curl",
      girl: true,
      hs2: "curl",
      eye: "round",
      top: "cardigan",
      bottom: "mini",
      smile: "grin",
      sh: 0.92,
      idleRoll: 0,
      sway: 1.9,
      hair: ["#3b2a2a", "#5a2a30", "#7a4a2a", "#2e2420"],
      shirt: ["#f2e3b8", "#e8c9d0", "#c9d8c0"],
      skirt: ["#f19bc0", "#a8b9cf", "#e8d9a8"],
      sock: ["#ffffff"],
    }, // 곱슬머리 + 둥근 눈매
    {
      id: "long",
      girl: true,
      hs2: "long",
      noPin: true,
      top: "knit",
      bottom: "long",
      smile: "soft",
      sh: 0.8,
      idleRoll: 0.03,
      sway: 1,
      hair: ["#3b2a2a", "#6b4a2b", "#222233"],
      shirt: ["#f2d9e6", "#e6e0f5", "#fff1d0"],
      skirt: ["#a8b9cf", "#c9d8c0", "#d8c9d8"],
      sock: ["#ffffff"],
    }, // 긴 생머리 + 좁은 어깨
  ],
  M: [
    {
      id: "bang",
      hv: 7,
      style: 1,
      eye: "sleepy",
      smile: "closed",
      sh: 0.8,
      idleRoll: 0.06,
      sway: 0.8,
      hair: ["#17161d", "#2e2420", "#3a2f45", "#1f2a24"],
    }, // 긴 앞머리 + 좁은 어깨
    {
      id: "curlm",
      hv: 6,
      style: 2,
      eye: "round",
      smile: "grin",
      sh: 0.95,
      idleRoll: -0.06,
      sway: 1.7,
      hair: ["#4a3426", "#6b4a2b", "#2e2420", "#7a4a2a"],
    }, // 곱슬머리 + 둥근 눈매
    {
      id: "glass",
      hv: 0,
      style: 3,
      gl: true,
      smile: "soft",
      sh: 0.88,
      idleRoll: 0.02,
      sway: 0.9,
      hair: ["#2e2420", "#17161d", "#5a2a30", "#2a3a55"],
    }, // 짧은 컷 + 안경
    {
      id: "coat",
      hv: 4,
      style: 0,
      smile: "closed",
      sh: 1.02,
      idleRoll: 0,
      sway: 0.6,
      hair: ["#17161d", "#3b2a2a", "#1f2a24", "#8a6a45"],
    }, // 하이넥 코트 + 사이드 앞머리
  ],
};
const josaFix = (n, j) => {
  const c = n.charCodeAt(n.length - 1) - 0xac00,
    b = c >= 0 && c % 28 > 0;
  const T = {
    이에요: ["이에요", "예요"],
    예요: ["이에요", "예요"],
    이랑: ["이랑", "랑"],
    랑: ["이랑", "랑"],
    이: ["이", "가"],
    가: ["이", "가"],
    은: ["은", "는"],
    는: ["은", "는"],
    을: ["을", "를"],
    를: ["을", "를"],
    과: ["과", "와"],
    와: ["과", "와"],
  };
  return T[j][b ? 0 : 1];
};
const renameText = (str, a, b) =>
  !a || a === b
    ? str
    : str.replace(
        new RegExp(a + "(이에요|예요|이랑|랑|이|가|은|는|을|를|과|와)?", "g"),
        (m, j) => b + (j ? josaFix(b, j) : ""),
      );
const renameDeep = (o, a, b) =>
  typeof o === "string"
    ? renameText(o, a, b)
    : Array.isArray(o)
      ? o.map((v) => renameDeep(v, a, b))
      : o && typeof o === "object"
        ? Object.fromEntries(
            Object.entries(o).map(([k, v]) => [k, renameDeep(v, a, b)]),
          )
        : o;
const LOOKK = [
  "style",
  "hair",
  "shirt",
  "pants",
  "acc",
  "seed",
  "skin",
  "hv",
  "gl",
  "girl",
  "hs2",
  "top",
  "bottom",
  "cuff",
  "eye",
  "smile",
  "sh",
  "fsc",
  "sock",
  "skirt",
  "idleRoll",
  "sway",
  "noPin",
  "fit",
];
const lookOf = (p) => {
  const o = {};
  LOOKK.forEach((k) => {
    if (p[k] != null) o[k] = p[k];
  });
  return o;
};
const lookKey = (p) => LOOKK.map((k) => (p[k] == null ? "" : p[k])).join("|");
function rollPartners() {
  const pk = (a) => a[Math.floor(Math.random() * a.length)],
    sh = (a) =>
      a
        .map((v) => [Math.random(), v])
        .sort((x, y) => x[0] - y[0])
        .map((q) => q[1]);
  const nF = Math.random() < 0.7 ? 2 : Math.random() < 0.5 ? 1 : 3; // 여성 · 남성이 항상 함께 나와요 (2:2 가 가장 많고, 1:3 · 3:1 도 가끔)
  const order = sh([
    ...sh(LOOKS.F)
      .slice(0, nF)
      .map((l) => ["F", l]),
    ...sh(LOOKS.M)
      .slice(0, 4 - nF)
      .map((l) => ["M", l]),
  ]);
  const bases = sh(BASE_PARTNERS.slice()),
    mn = sh(NAME_POOL),
    fn = sh(FNAME_POOL),
    used = [];
  PARTNERS = order.map(([g, l], i) => {
    const b = bases[i],
      nm = g === "F" ? fn.pop() : mn.pop();
    let hair = pk(l.hair),
      tries = 0;
    while (used.includes(hair) && tries++ < 8) hair = pk(l.hair);
    used.push(hair);
    const o = {
      girl: !!l.girl,
      hs2: l.hs2,
      top: l.top,
      bottom: l.bottom,
      cuff: l.cuff,
      eye: l.eye,
      smile: l.smile,
      sh: l.sh,
      idleRoll: l.idleRoll,
      sway: l.sway,
      gl: !!l.gl,
      hv: l.hv,
      noPin: l.noPin,
      style: g === "F" ? 4 : l.style,
      acc: 0,
      hair,
    };
    if (g === "F") {
      o.shirt = pk(l.shirt);
      o.skirt = pk(l.skirt);
      if (l.sock) o.sock = pk(l.sock);
      o.pants = "#4d4d78";
    } else {
      const pal = OUTFIT[l.style];
      o.shirt = pk(pal.s);
      o.pants = pk(pal.p);
    }
    return Object.assign(
      {},
      b,
      {
        base: b.name,
        name: nm,
        L: renameDeep(b.L, b.name, nm),
        gender: g,
        seed: 1 + Math.random() * 6,
        skin: pk(SKIN_POOL),
      },
      o,
    );
  });
  for (const k in pickAv) delete pickAv[k];
}
rollPartners();

/* ===== 기본 ===== */
const W = 1000,
  H = 600,
  BASE = 452,
  FLOOR_Y = 312;
const FONT =
  "Galmuri11, DotGothic16, 'Apple SD Gothic Neo', 'Malgun Gothic', sans-serif"; // 옛날 폰 같은 도트 비트맵 글씨체
const GAIN = 3.5;
let ctx,
  S = 1,
  OX = 0,
  OY = 0,
  mx = -999,
  my = -999;
let hits = [];
let phoneImg = null,
  roomBg = null,
  cafeBg = null;
let boothImg = null,
  boothCut = null; // 포토부스 아이콘 그림 (598.jpg) : 바깥 흰 배경만 지워서 써요
function boothIcon() {
  if (boothCut) return boothCut;
  if (!imgOk(boothImg)) return null;
  const f = boothImg.naturalWidth / 736,
    sx = Math.round(266 * f),
    sy = Math.round(70 * f),
    sw = Math.round(210 * f),
    sh = Math.round(614 * f);
  const c = document.createElement("canvas");
  c.width = sw;
  c.height = sh;
  const x = c.getContext("2d");
  x.drawImage(boothImg, sx, sy, sw, sh, 0, 0, sw, sh);
  try {
    const d = x.getImageData(0, 0, sw, sh),
      p = d.data,
      seen = new Uint8Array(sw * sh),
      st = [],
      white = (i) => p[i * 4] > 225 && p[i * 4 + 1] > 225 && p[i * 4 + 2] > 225;
    const push = (i) => {
      if (!seen[i] && white(i)) {
        seen[i] = 1;
        st.push(i);
      }
    };
    for (let q = 0; q < sw; q++) {
      push(q);
      push((sh - 1) * sw + q);
    }
    for (let q = 0; q < sh; q++) {
      push(q * sw);
      push(q * sw + sw - 1);
    }
    while (st.length) {
      const i = st.pop(),
        px = i % sw,
        py = (i / sw) | 0;
      p[i * 4 + 3] = 0;
      if (px > 0) push(i - 1);
      if (px < sw - 1) push(i + 1);
      if (py > 0) push(i - sw);
      if (py < sh - 1) push(i + sw);
    }
    x.putImageData(d, 0, 0);
  } catch (e) {} // (파일로 직접 열면 지우기가 막혀서 그림 그대로 나와요)
  return (boothCut = c);
}
let cap = null,
  vid = null,
  landmarker = null,
  lastVT = -1,
  lastCamT = 0;
let scene = "entry",
  gstate = "idle",
  modal = null;
let entryNote = "",
  entryBusy = false,
  toastMsg = "",
  toastT = 0,
  calib = null;
const input = {
  aim: 0.5,
  smile: 0,
  cam: false,
  yawRaw: 0,
  center: 0,
  roll: 0,
  rollC: 0,
  blink: 0,
  bl: 0,
  br: 0,
  blinkN: 0,
  blinkT: 0,
  bkLatch: false,
  jaw: 0,
  face: false,
  nx: 0.5,
  ny: 0.5,
  mouthX: 0.5,
  mouthY: 0.62,
  motion: 0,
  closed: 0,
  fw: 0.3,
  keyMode: false,
  keyT: 0,
};
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const rnd = (n) => Math.floor(Math.random() * n),
  pick1 = (a) => a[rnd(a.length)];
const store = {
  get(k, d) {
    try {
      const v = JSON.parse(localStorage.getItem(k));
      return v == null ? d : v;
    } catch (e) {
      return d;
    }
  },
  set(k, v) {
    try {
      localStorage.setItem(k, JSON.stringify(v));
      return true;
    } catch (e) {
      return false;
    }
  },
};
let cards = store.get("crush2_cards", []),
  photos = store.get("crush2_photos", []),
  guest = store.get("crush2_guest", []),
  stats = store.get("crush2_stats", { plays: 0, crush: 0 });
let fails = store.get("crush2_fails", []);
guest = guest.filter((g) => g && g.user); // 메모장은 이 게임을 한 사람이 직접 쓴 글만 남겨요 (상대·친구가 자동으로 남기던 글은 지움)
const toast = (t) => {
  toastMsg = t;
  toastT = 2.2;
};
const spaceDown = () => keyIsDown(32),
  shiftDown = () => keyIsDown(16);
const smiling = () => (input.cam ? input.smile > 0.4 : spaceDown());
const tilting = () =>
  input.cam ? Math.abs(input.roll - input.rollC) > 0.2 : shiftDown();
const heartsOf = (n) => (n == null ? "" : "♥".repeat(n) + "♡".repeat(4 - n)); // 플레이어가 직접 준 평점 (1~4)
const talkLog = () =>
  D.talk
    .map((e) => (e.rec ? { rec: e.rec } : { w: e.w, text: e.text }))
    .slice(-60);

/* ===== 캔버스 그리기 도우미 ===== */
function shade(h, a) {
  if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
  const n = parseInt(h.slice(1), 16),
    r = n >> 16,
    g = (n >> 8) & 255,
    b = n & 255;
  const f = (v) =>
    Math.max(
      0,
      Math.min(255, Math.round(a > 0 ? v + (255 - v) * a : v * (1 + a))),
    );
  return `rgb(${f(r)},${f(g)},${f(b)})`;
}
function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
function lg(c, x0, y0, x1, y1, st) {
  const g = c.createLinearGradient(x0, y0, x1, y1);
  st.forEach(([o, col]) => g.addColorStop(o, col));
  return g;
}
function heartPath(c, x, y, s) {
  c.beginPath();
  c.moveTo(x, y + s * 0.35);
  c.bezierCurveTo(
    x - s * 1.1,
    y - s * 0.5,
    x - s * 0.5,
    y - s * 1.1,
    x,
    y - s * 0.45,
  );
  c.bezierCurveTo(
    x + s * 0.5,
    y - s * 1.1,
    x + s * 1.1,
    y - s * 0.5,
    x,
    y + s * 0.35,
  );
  c.closePath();
}
function heart(c, x, y, s, col) {
  heartPath(c, x, y, s);
  c.fillStyle = col;
  c.fill();
  c.fillStyle = "rgba(255,255,255,.6)";
  c.beginPath();
  c.ellipse(x - s * 0.38, y - s * 0.5, s * 0.22, s * 0.12, -0.6, 0, 7);
  c.fill();
}
function sparkle(c, x, y, s, col) {
  c.save();
  c.translate(x, y);
  c.fillStyle = col;
  c.beginPath();
  for (let i = 0; i < 8; i++) {
    const a = (i * Math.PI) / 4,
      r = i % 2 ? s * 0.28 : s;
    c.lineTo(Math.cos(a) * r, Math.sin(a) * r);
  }
  c.closePath();
  c.fill();
  c.restore();
}

/* ===== 아이콘 : 이모티콘 대신 앱 분위기(글로시 핑크 + 흰 테두리)에 맞춘 벡터 아이콘 ===== */
const EMO_TEST = /[\u{1F000}-\u{1FAFF}✏✌✨☺☀☕✔❓⚫⬇⌨⭐✅❌️‍]/u,
  EMO_ALL = new RegExp(EMO_TEST.source, "gu");
const noEmo = (t) =>
  typeof t === "string" && EMO_TEST.test(t)
    ? t
        .replace(EMO_ALL, "")
        .replace(/\s{2,}/g, " ")
        .trim()
    : t;
(function () {
  const P = CanvasRenderingContext2D.prototype;
  ["fillText", "strokeText", "measureText"].forEach((n) => {
    const o = P[n];
    P[n] = function (t, ...a) {
      return o.call(this, noEmo(t), ...a);
    };
  });
})(); // 글자 속 이모티콘은 그리지 않아요
const ICON_OF = {
  "💌": "letter",
  "🏠": "home",
  "🎯": "target",
  "📷": "camera",
  "📸": "camera",
  "📱": "phone",
  "📒": "book",
  "📖": "book",
  "📔": "book",
  "🔄": "refresh",
  "🔁": "refresh",
  "🏆": "trophy",
  "🎁": "capsule",
  "🔒": "lock",
  "✏": "pencil",
  "💗": "heart",
  "💘": "heart",
  "💔": "heartx",
  "🔊": "speaker",
  "🔇": "speakerOff",
  "🎞": "film",
  "⬇": "down",
  "🌈": "sparkle",
  "😉": "wink",
  "☺": "smile",
  "✔": "check",
  "👑": "crown",
  "✨": "sparkle",
  "✌": "vsign",
  "👋": "hand",
  "👏": "hand",
};
const LEAD_RE = /^([\u{1F000}-\u{1FAFF}✏✌✨☺☀☕✔❓⚫⬇⌨⭐✅❌])️?\s*/u;
const splitIcon = (s) => {
  const m = typeof s === "string" ? LEAD_RE.exec(s) : null;
  return m && ICON_OF[m[1]]
    ? { ic: ICON_OF[m[1]], text: s.slice(m[0].length) }
    : { ic: null, text: s };
};
const icoFill = (c, o, col, lw) => {
  c.lineWidth = lw || 3.4;
  c.strokeStyle = o;
  c.stroke();
  c.fillStyle = col;
  c.fill();
};
const icoLine = (c, o, col, lw) => {
  c.lineCap = "round";
  c.lineJoin = "round";
  c.lineWidth = lw + 2.2;
  c.strokeStyle = o;
  c.stroke();
  c.lineWidth = lw;
  c.strokeStyle = col;
  c.stroke();
};
const IC = {
  shake: (c, m, a, o) => {
    c.beginPath();
    c.arc(0, 0, 5.2, 0, 7);
    icoFill(c, o, m, 2.8);
    [-1, 1].forEach((sg) => {
      c.beginPath();
      c.moveTo(sg * 6.8, -3.4);
      c.lineTo(sg * 10.6, 0);
      c.lineTo(sg * 6.8, 3.4);
      c.closePath();
      icoFill(c, o, m, 2.2);
    });
    c.fillStyle = "#fff";
    c.beginPath();
    c.arc(-1.9, -0.8, 0.95, 0, 7);
    c.arc(1.9, -0.8, 0.95, 0, 7);
    c.fill();
  },
  heart: (c, m, a, o) => {
    heartPath(c, 0, 1.6, 7.4);
    icoFill(c, o, m);
    c.fillStyle = "rgba(255,255,255,.7)";
    c.beginPath();
    c.ellipse(-3.4, -3.2, 1.9, 1.1, -0.6, 0, 7);
    c.fill();
  },
  hand: (c, m, a, o) => {
    [
      [-6.4, -9, 3.2, 9],
      [-2.4, -11.5, 3.2, 11.5],
      [1.6, -10.5, 3.2, 10.5],
      [5.4, -7.5, 3, 8],
    ].forEach(([x, y, w, h]) => {
      rr(c, x, y, w, h, 1.6);
      icoFill(c, o, m, 2.2);
    });
    rr(c, -7.4, -3, 14.8, 12, 5.5);
    icoFill(c, o, m, 2.6);
  },
  heartx: (c, m, a, o) => {
    IC.heart(c, m, a, o);
    c.beginPath();
    c.moveTo(0.8, -4.4);
    c.lineTo(-1.6, -0.6);
    c.lineTo(1.4, 1.2);
    c.lineTo(-1, 5.6);
    icoLine(c, "rgba(0,0,0,0)", "#fff", 1.7);
  },
  sparkle: (c, m, a, o) => {
    c.beginPath();
    [
      [0, -10],
      [2.4, -2.4],
      [10, 0],
      [2.4, 2.4],
      [0, 10],
      [-2.4, 2.4],
      [-10, 0],
      [-2.4, -2.4],
    ].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    icoFill(c, o, m, 2.6);
  },
  speaker: (c, m, a, o, off) => {
    c.beginPath();
    c.moveTo(-9.5, -3.2);
    c.lineTo(-5, -3.2);
    c.lineTo(0, -8);
    c.lineTo(0, 8);
    c.lineTo(-5, 3.2);
    c.lineTo(-9.5, 3.2);
    c.closePath();
    icoFill(c, o, m, 3);
    if (!off)
      [4.8, 8.4].forEach((r) => {
        c.beginPath();
        c.arc(1.2, 0, r, -0.85, 0.85);
        icoLine(c, o, m, 1.9);
      });
    else {
      c.beginPath();
      c.moveTo(4, -4);
      c.lineTo(10, 4);
      c.moveTo(10, -4);
      c.lineTo(4, 4);
      icoLine(c, o, m, 2);
    }
  },
  speakerOff: (c, m, a, o) => IC.speaker(c, m, a, o, true),
  camera: (c, m, a, o) => {
    rr(c, -4.6, -8.6, 9.2, 5, 1.8);
    icoFill(c, o, m, 3);
    rr(c, -9.6, -5.2, 19.2, 14, 3.4);
    icoFill(c, o, m, 3);
    c.beginPath();
    c.arc(0, 1.8, 4.5, 0, 7);
    c.fillStyle = "#fff";
    c.fill();
    c.beginPath();
    c.arc(0, 1.8, 2.6, 0, 7);
    c.fillStyle = a;
    c.fill();
    c.fillStyle = "#fff";
    c.beginPath();
    c.arc(6.6, -2.4, 1.1, 0, 7);
    c.fill();
  },
  target: (c, m, a, o) => {
    c.beginPath();
    c.arc(0, 0, 7, 0, 7);
    icoLine(c, o, m, 2.2);
    c.beginPath();
    c.arc(0, 0, 2.2, 0, 7);
    icoFill(c, o, m, 2.4);
    [
      [0, -10.2, 0, -5],
      [0, 10.2, 0, 5],
      [-10.2, 0, -5, 0],
      [10.2, 0, 5, 0],
    ].forEach(([x1, y1, x2, y2]) => {
      c.beginPath();
      c.moveTo(x1, y1);
      c.lineTo(x2, y2);
      icoLine(c, o, m, 1.8);
    });
  },
  home: (c, m, a, o) => {
    rr(c, -7.2, -0.5, 14.4, 10, 2);
    icoFill(c, o, m, 3);
    c.beginPath();
    c.moveTo(-10.5, 0.6);
    c.lineTo(0, -9.2);
    c.lineTo(10.5, 0.6);
    c.closePath();
    icoFill(c, o, m, 3);
    rr(c, -2.2, 3.6, 4.4, 6, 1.1);
    c.fillStyle = a;
    c.fill();
  },
  book: (c, m, a, o) => {
    rr(c, -8, -9.6, 16, 19.2, 2.6);
    icoFill(c, o, m, 3);
    rr(c, -8, -9.6, 4.2, 19.2, 2);
    c.fillStyle = a;
    c.fill();
    heartPath(c, 2, 0.6, 3.4);
    c.fillStyle = "#fff";
    c.fill();
  },
  phone: (c, m, a, o) => {
    rr(c, -5.8, -9.6, 11.6, 19.2, 3.2);
    icoFill(c, o, m, 3);
    rr(c, -3.6, -6.9, 7.2, 10.6, 1.2);
    c.fillStyle = "#fff";
    c.fill();
    c.beginPath();
    c.arc(0, 6.4, 1.2, 0, 7);
    c.fillStyle = a;
    c.fill();
  },
  letter: (c, m, a, o) => {
    rr(c, -9.6, -6.6, 19.2, 13.2, 2.4);
    icoFill(c, o, m, 3);
    c.beginPath();
    c.moveTo(-9, -5.6);
    c.lineTo(0, 1.6);
    c.lineTo(9, -5.6);
    c.lineWidth = 1.8;
    c.strokeStyle = a;
    c.lineJoin = "round";
    c.stroke();
    heartPath(c, 0, 3.4, 2.6);
    c.fillStyle = "#fff";
    c.fill();
  },
  capsule: (c, m, a, o) => {
    c.save();
    c.rotate(-0.6);
    rr(c, -10, -5, 10.4, 10, 5);
    icoFill(c, o, m, 3);
    rr(c, -0.4, -5, 10.4, 10, 5);
    icoFill(c, o, "#fff", 3);
    c.fillStyle = "rgba(255,255,255,.7)";
    rr(c, -8, -3.2, 5.6, 2.2, 1.1);
    c.fill();
    c.restore();
  },
  trophy: (c, m, a, o) => {
    [-1, 1].forEach((s) => {
      c.beginPath();
      c.arc(s * 6.6, -4.4, 2.8, s > 0 ? -1.5 : 1.6, s > 0 ? 1.5 : 4.7);
      icoLine(c, o, m, 1.8);
    });
    c.beginPath();
    c.moveTo(-6, -8.4);
    c.lineTo(6, -8.4);
    c.lineTo(5, -1.4);
    c.bezierCurveTo(4.2, 2.6, 1.8, 3.8, 0, 3.8);
    c.bezierCurveTo(-1.8, 3.8, -4.2, 2.6, -5, -1.4);
    c.closePath();
    icoFill(c, o, m, 3);
    rr(c, -1.2, 3.6, 2.4, 3.4, 0.6);
    icoFill(c, o, m, 2.4);
    rr(c, -4.4, 6.8, 8.8, 3, 1.2);
    icoFill(c, o, m, 2.6);
  },
  refresh: (c, m, a, o) => {
    c.beginPath();
    c.arc(0, 0, 6.6, 0.9, 5.6);
    icoLine(c, o, m, 2.4);
    const px = 6.6 * Math.cos(5.6),
      py = 6.6 * Math.sin(5.6),
      tx = -Math.sin(5.6),
      ty = Math.cos(5.6),
      nx = Math.cos(5.6),
      ny = Math.sin(5.6);
    c.beginPath();
    c.moveTo(px + tx * 4.4, py + ty * 4.4);
    c.lineTo(px + nx * 4, py + ny * 4);
    c.lineTo(px - nx * 4, py - ny * 4);
    c.closePath();
    icoFill(c, o, m, 2.2);
  },
  pencil: (c, m, a, o) => {
    c.save();
    c.rotate(0.78);
    rr(c, -2.8, -10, 5.6, 14, 1.2);
    icoFill(c, o, m, 2.8);
    c.beginPath();
    c.moveTo(-2.8, 4);
    c.lineTo(2.8, 4);
    c.lineTo(0, 9.4);
    c.closePath();
    icoFill(c, o, "#ffe3bd", 2.6);
    rr(c, -2.8, -10, 5.6, 3.2, 1);
    c.fillStyle = a;
    c.fill();
    c.restore();
  },
  lock: (c, m, a, o) => {
    c.beginPath();
    c.arc(0, -2.4, 4.4, Math.PI, 0);
    icoLine(c, o, m, 2.2);
    rr(c, -6.6, -1, 13.2, 10.2, 2.6);
    icoFill(c, o, m, 3);
    c.beginPath();
    c.arc(0, 3.8, 1.5, 0, 7);
    c.fillStyle = a;
    c.fill();
  },
  smile: (c, m, a, o, kind) => {
    c.beginPath();
    c.arc(0, 0, 9, 0, 7);
    icoFill(c, o, m, 3);
    c.fillStyle = o;
    c.strokeStyle = o;
    c.beginPath();
    c.arc(-3.2, -2.2, 1.5, 0, 7);
    c.fill();
    if (kind === "wink") {
      c.beginPath();
      c.moveTo(1.6, -2);
      c.quadraticCurveTo(3.4, -4.2, 5.2, -2);
      c.lineWidth = 1.9;
      c.stroke();
    } else {
      c.beginPath();
      c.arc(3.2, -2.2, 1.5, 0, 7);
      c.fill();
    }
    c.beginPath();
    c.arc(0, 1.2, 4.6, 0.25, Math.PI - 0.25);
    c.lineWidth = 1.9;
    c.stroke();
  },
  wink: (c, m, a, o) => IC.smile(c, m, a, o, "wink"),
  laugh: (c, m, a, o) => {
    c.beginPath();
    c.arc(0, 0, 9, 0, 7);
    icoFill(c, o, m, 3);
    c.fillStyle = o;
    c.beginPath();
    c.arc(-3.2, -2.6, 1.5, 0, 7);
    c.arc(3.2, -2.6, 1.5, 0, 7);
    c.fill();
    c.beginPath();
    c.moveTo(-5, 1);
    c.lineTo(5, 1);
    c.quadraticCurveTo(4, 7.4, 0, 7.4);
    c.quadraticCurveTo(-4, 7.4, -5, 1);
    c.closePath();
    c.fill();
  },
  down: (c, m, a, o) => {
    c.beginPath();
    c.moveTo(-8, 2);
    c.lineTo(-8, 8);
    c.lineTo(8, 8);
    c.lineTo(8, 2);
    icoLine(c, o, m, 2.4);
    c.beginPath();
    [
      [-2.8, -9.4],
      [2.8, -9.4],
      [2.8, -2.4],
      [6.4, -2.4],
      [0, 4.6],
      [-6.4, -2.4],
      [-2.8, -2.4],
    ].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    icoFill(c, o, m, 2.6);
  },
  film: (c, m, a, o) => {
    rr(c, -9.4, -7.4, 18.8, 14.8, 2.2);
    icoFill(c, o, m, 3);
    [-6.4, -2.1, 2.2, 6.5].forEach((x) => {
      rr(c, x - 1, -6.4, 2, 2, 0.6);
      c.fillStyle = "#fff";
      c.fill();
      rr(c, x - 1, 4.4, 2, 2, 0.6);
      c.fill();
    });
    rr(c, -6, -3, 12, 6, 1.2);
    c.fillStyle = "#fff";
    c.fill();
  },
  check: (c, m, a, o) => {
    c.beginPath();
    c.moveTo(-6.4, 0.2);
    c.lineTo(-2, 5);
    c.lineTo(7, -6);
    icoLine(c, o, m, 3);
  },
  crown: (c, m, a, o) => {
    c.beginPath();
    [
      [-8, 6],
      [-9.4, -5],
      [-4.4, 0.2],
      [0, -8],
      [4.4, 0.2],
      [9.4, -5],
      [8, 6],
    ].forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
    c.closePath();
    icoFill(c, o, m, 3);
  },
  vsign: (c, m, a, o) => {
    [-0.28, 0.28].forEach((r) => {
      c.save();
      c.rotate(r);
      rr(c, -1.7, -9.6, 3.4, 11, 1.7);
      icoFill(c, o, m, 2.6);
      c.restore();
    });
    rr(c, -5, 0, 10, 8.6, 3.6);
    icoFill(c, o, m, 2.8);
  },
  cup: (c, m, a, o) => {
    c.beginPath();
    c.arc(7, 1, 3.2, -1.4, 1.4);
    icoLine(c, o, m, 2);
    c.beginPath();
    c.moveTo(-7, -3.4);
    c.lineTo(7, -3.4);
    c.lineTo(5.6, 4.8);
    c.quadraticCurveTo(0, 8.6, -5.6, 4.8);
    c.closePath();
    icoFill(c, o, m, 3);
    [-2.6, 2.6].forEach((x) => {
      c.beginPath();
      c.moveTo(x, -5);
      c.quadraticCurveTo(x + 2, -7, x, -9);
      icoLine(c, "rgba(0,0,0,0)", a, 1.6);
    });
  },
  wave: (c, m, a, o) => {
    [-3, 3.4].forEach((y) => {
      c.beginPath();
      c.moveTo(-10, y);
      c.quadraticCurveTo(-7.5, y - 4.4, -5, y);
      c.quadraticCurveTo(-2.5, y + 4.4, 0, y);
      c.quadraticCurveTo(2.5, y - 4.4, 5, y);
      c.quadraticCurveTo(7.5, y + 4.4, 10, y);
      icoLine(c, o, m, 2.4);
    });
  },
  cake: (c, m, a, o) => {
    rr(c, -9, -1, 18, 9.4, 2.4);
    icoFill(c, o, m, 3);
    rr(c, -9, -1, 18, 3.6, 1.8);
    c.fillStyle = "#fff";
    c.fill();
    rr(c, -6.6, -5, 13.2, 4.6, 2);
    icoFill(c, o, "#fff", 2.6);
    c.beginPath();
    c.arc(0, -6.6, 2.4, 0, 7);
    icoFill(c, o, "#ff3f6c", 2.4);
  },
  macaron: (c, m, a, o) => {
    c.beginPath();
    c.ellipse(0, 3.6, 9, 4.6, 0, 0, 7);
    icoFill(c, o, m, 3);
    rr(c, -8, -1.8, 16, 3.6, 1.8);
    icoFill(c, o, "#fff", 2.4);
    c.beginPath();
    c.ellipse(0, -3.6, 9, 4.8, 0, 0, 7);
    icoFill(c, o, m, 3);
  },
  couch: (c, m, a, o) => {
    rr(c, -8, -8, 16, 10, 3.6);
    icoFill(c, o, m, 3);
    rr(c, -10.4, -2.6, 20.8, 8.4, 3);
    icoFill(c, o, m, 3);
    [-1, 1].forEach((s) => {
      rr(c, s * 8.6 - 2.2, -4.4, 4.4, 11, 2.2);
      icoFill(c, o, m, 2.6);
    });
    [-1, 1].forEach((s) => {
      rr(c, s * 6.6 - 1, 6.4, 2, 2.6, 0.8);
      c.fillStyle = a;
      c.fill();
    });
  },
  flower: (c, m, a, o) => {
    for (let i = 0; i < 5; i++) {
      const t = (i / 5) * Math.PI * 2 - Math.PI / 2;
      c.beginPath();
      c.arc(Math.cos(t) * 5, Math.sin(t) * 5, 3.9, 0, 7);
      icoFill(c, o, m, 2.6);
    }
    c.beginPath();
    c.arc(0, 0, 3.2, 0, 7);
    icoFill(c, o, "#ffd27a", 2.4);
  },
};
function drawIcon(name, cx, cy, size, main, outline, accent) {
  const f = IC[name];
  if (!f) return;
  const hex = typeof main === "string" && /^#[0-9a-f]{6}$/i.test(main),
    a =
      accent ||
      (main === "#fff" || main === "#ffffff"
        ? "#ff86bd"
        : hex
          ? shade(main, 0.55)
          : "#fff");
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(size / 20, size / 20);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  f(ctx, main, a, outline || "#fff");
  ctx.restore();
}
function medal(cx, cy, i) {
  // 🥇🥈🥉 대신 : 숫자가 들어간 메달
  const col = ["#ffc83d", "#c9d1e0", "#e0a070"][i];
  ctx.save();
  ctx.translate(cx, cy);
  ctx.fillStyle = "#ff7fb8";
  ctx.beginPath();
  ctx.moveTo(-6, -11);
  ctx.lineTo(-1, -2);
  ctx.lineTo(3, -2);
  ctx.lineTo(-2, -11);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(6, -11);
  ctx.lineTo(1, -2);
  ctx.lineTo(-3, -2);
  ctx.lineTo(2, -11);
  ctx.closePath();
  ctx.fillStyle = "#b9a6f0";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 3, 9, 0, 7);
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.beginPath();
  ctx.arc(0, 3, 7.4, 0, 7);
  ctx.fillStyle = col;
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.55)";
  ctx.beginPath();
  ctx.ellipse(-2.6, 0.4, 3, 1.6, -0.6, 0, 7);
  ctx.fill();
  ctx.font = `12px ${FONT}`;
  ctx.textAlign = "center";
  ctx.textBaseline = "alphabetic";
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "rgba(120,40,80,.55)";
  ctx.lineWidth = 3;
  ctx.strokeText(String(i + 1), 0, 7.4);
  ctx.fillText(String(i + 1), 0, 7.4);
  ctx.restore();
}
function txt(s, x, y, px, col, align) {
  const L = splitIcon(s);
  ctx.font = `${px}px ${FONT}`;
  ctx.fillStyle = col;
  ctx.textBaseline = "alphabetic";
  if (L.ic) {
    const isz = px * 1.12,
      tw = ctx.measureText(L.text).width,
      tot = isz + 6 + tw,
      x0 = align === "center" ? x - tot / 2 : align === "right" ? x - tot : x;
    drawIcon(L.ic, x0 + isz / 2, y - px * 0.34, isz, col, "#fff");
    ctx.font = `${px}px ${FONT}`;
    ctx.fillStyle = col;
    ctx.textAlign = "left";
    ctx.fillText(L.text, x0 + isz + 6, y);
  } else {
    ctx.textAlign = align || "left";
    ctx.fillText(s, x, y);
  }
  ctx.textAlign = "left";
}
function txtStroke(s, x, y, px, fill, stroke, lw, align) {
  const L = splitIcon(s);
  ctx.font = `${px}px ${FONT}`;
  ctx.lineJoin = "round";
  ctx.lineWidth = lw;
  ctx.strokeStyle = stroke;
  if (L.ic) {
    const isz = px * 1.12,
      tw = ctx.measureText(L.text).width,
      tot = isz + 6 + tw,
      x0 = align === "center" ? x - tot / 2 : align === "right" ? x - tot : x;
    drawIcon(L.ic, x0 + isz / 2, y - px * 0.34, isz, fill, stroke);
    ctx.font = `${px}px ${FONT}`;
    ctx.lineJoin = "round";
    ctx.lineWidth = lw;
    ctx.strokeStyle = stroke;
    ctx.textAlign = "left";
    ctx.strokeText(L.text, x0 + isz + 6, y);
    ctx.fillStyle = fill;
    ctx.fillText(L.text, x0 + isz + 6, y);
  } else {
    ctx.textAlign = align || "left";
    ctx.strokeText(s, x, y);
    ctx.fillStyle = fill;
    ctx.fillText(s, x, y);
  }
  ctx.textAlign = "left";
}

function wrapLines(s, maxW, px) {
  ctx.font = `${px}px ${FONT}`;
  const out = [];
  let line = "";
  for (const ch of s) {
    if (ch === "\n") {
      out.push(line);
      line = "";
      continue;
    }
    if (ctx.measureText(line + ch).width > maxW) {
      out.push(line);
      line = ch;
    } else line += ch;
  }
  out.push(line);
  return out;
}
function wrapTxt(s, x, y, maxW, lh, px, col, align) {
  const ls = wrapLines(s, maxW, px);
  ls.forEach((l, i) => txt(l, x, y + i * lh, px, col, align));
  return ls.length;
}
function ellip(s, maxW, px) {
  ctx.font = `${px}px ${FONT}`;
  if (ctx.measureText(s).width <= maxW) return s;
  while (s.length && ctx.measureText(s + "…").width > maxW) s = s.slice(0, -1);
  return s + "…";
}
function dots(c, x, y, w, h, gap, r, col) {
  c.fillStyle = col;
  for (let yy = 0; yy < h + gap; yy += gap)
    for (let xx = (yy / gap) % 2 ? 0 : gap / 2; xx < w + gap; xx += gap) {
      c.beginPath();
      c.arc(x + xx, y + yy, r, 0, 7);
      c.fill();
    }
}

/* ===== 즉석 UI (버튼 / 히트영역) ===== */
const hov = (x, y, w, h) => mx >= x && mx <= x + w && my >= y && my <= y + h;
const addHit = (x, y, w, h, fn) => hits.push({ x, y, w, h, fn });
const BTN = {
  pk: ["#ffd0e8", "#ff86bd", "#f0509b", "#ff92c6", "#b83479", "#fff"],
};
const WBTN = { si: ["#f0509b", "#d6307c"], lv: ["#8f7fe0", "#5b4bb0"] }; // 흰 알약 + 테두리 (Fool's Helper 느낌)
function gbtn(label, x, y, w, h, fn, kind, px) {
  const hv = hov(x, y, w, h),
    pr = hv && mouseIsPressed,
    dy = pr ? 3 : 0,
    pkB = !kind || kind === "pk",
    k = BTN.pk,
    wk = WBTN[kind] || WBTN.si;
  ctx.save();
  ctx.translate(0, dy);
  if (pkB) {
    ctx.fillStyle = k[4];
    rr(ctx, x, y + 4 - dy * 0.5, w, h, h / 2);
    ctx.fill();
    ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [
      [0, k[0]],
      [0.48, k[1]],
      [0.52, k[2]],
      [1, k[3]],
    ]);
    rr(ctx, x, y, w, h, h / 2);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.45)";
    rr(ctx, x + 5, y + 3, w - 10, h * 0.42, h / 2);
    ctx.fill();
  } else {
    ctx.fillStyle = "rgba(150,40,100,.25)";
    rr(ctx, x, y + 4 - dy * 0.5, w, h, h / 2);
    ctx.fill();
    ctx.fillStyle = hv ? "#fff0f7" : "#fff";
    rr(ctx, x, y, w, h, h / 2);
    ctx.fill();
    ctx.strokeStyle = wk[0];
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  if (hv && pkB) {
    ctx.fillStyle = "rgba(255,255,255,.22)";
    rr(ctx, x, y, w, h, h / 2);
    ctx.fill();
  }
  const L = splitIcon(label),
    fpx = px || 16;
  ctx.font = `${fpx}px ${FONT}`;
  ctx.textBaseline = "middle";
  const tw = L.text ? ctx.measureText(L.text).width : 0,
    isz = fpx * 1.2,
    gap = L.ic && L.text ? 7 : 0,
    tot = (L.ic ? isz : 0) + gap + tw,
    x0 = x + w / 2 - tot / 2,
    tx = x0 + (L.ic ? isz + gap : 0);
  if (L.ic)
    drawIcon(
      L.ic,
      x0 + isz / 2,
      y + h / 2 + 1,
      isz,
      pkB ? "#fff" : wk[1],
      pkB ? "#b83479" : "#fff",
    );
  ctx.font = `${fpx}px ${FONT}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  if (pkB) {
    ctx.fillStyle = "rgba(120,20,80,.55)";
    ctx.fillText(L.text, tx, y + h / 2 + 1.5);
    ctx.fillStyle = k[5];
  } else ctx.fillStyle = wk[1];
  ctx.fillText(L.text, tx, y + h / 2 + 0.5);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
  ctx.restore();
  addHit(x, y, w, h, fn);
}
function iconBtn(ic, x, y, w, h, fn, tip, kind, live) {
  // 상단 바 : 글자 없이 아이콘만 (반짝이는 핑크 젤리 버튼, 올려두면 이름이 떠요)
  const cx0 = x + w / 2;
  w = 34;
  h = 32;
  x = cx0 - 17;
  y = 3;
  const hv = hov(x, y, w, h),
    pr = hv && mouseIsPressed,
    dy = pr ? 2 : 0;
  ctx.save();
  ctx.translate(0, dy);
  ctx.fillStyle = "rgba(110,10,60,.38)";
  rr(ctx, x, y + 3, w, h, 11);
  ctx.fill();
  ctx.fillStyle = "#b8235f";
  rr(ctx, x, y, w, h, 11);
  ctx.fill(); // 진한 테두리
  ctx.fillStyle = lg(
    ctx,
    0,
    y,
    0,
    y + h,
    hv
      ? [
          [0, "#ffb3cd"],
          [0.55, "#ff6b9d"],
          [1, "#e8457e"],
        ]
      : [
          [0, "#ff9dbb"],
          [0.55, "#f45c92"],
          [1, "#e03a76"],
        ],
  );
  rr(ctx, x + 2, y + 2, w - 4, h - 4, 9);
  ctx.fill();
  ctx.fillStyle = lg(ctx, 0, y, 0, y + h * 0.5, [
    [0, "rgba(255,255,255,.62)"],
    [1, "rgba(255,255,255,.12)"],
  ]);
  rr(ctx, x + 4, y + 3, w - 8, h * 0.46, 7);
  ctx.fill(); // 유리 같은 윗면 반짝임
  ctx.strokeStyle = "rgba(255,255,255,.55)";
  ctx.lineWidth = 1.4;
  rr(ctx, x + 2.5, y + 2.5, w - 5, h - 5, 8.5);
  ctx.stroke();
  ctx.save();
  ctx.shadowColor = "rgba(150,20,80,.55)";
  ctx.shadowBlur = 3;
  ctx.shadowOffsetY = 1.5;
  drawIcon(ic, x + w / 2, y + h / 2 + 0.5, 19, "#fff", "#c2306f");
  ctx.restore();
  if (live) {
    ctx.fillStyle = "#35c46b";
    ctx.beginPath();
    ctx.arc(x + w - 4, y + 5, 4.6, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  ctx.restore();
  addHit(x, y, w, h, fn);
  if (hv && tip) {
    ctx.font = `12px ${FONT}`;
    const tw = ctx.measureText(tip).width + 20,
      tx = clamp(x + w / 2 - tw / 2, 4, W - tw - 4);
    ctx.fillStyle = "#b83479";
    rr(ctx, tx, y + h + 7, tw, 22, 11);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    txt(tip, tx + tw / 2, y + h + 22, 12, "#fff", "center");
  }
}
function pill(label, cx, cy, kind) {
  const L = splitIcon(label);
  ctx.font = `13px ${FONT}`;
  const tw = ctx.measureText(L.text).width,
    isz = 15,
    gap = L.ic ? 5 : 0,
    w = tw + (L.ic ? isz + gap : 0) + 26,
    h = 24,
    x = cx - w / 2,
    y = cy - h / 2,
    pkB = kind === "pk",
    k = BTN.pk,
    wk = WBTN[kind] || WBTN.si;
  if (pkB) {
    ctx.fillStyle = k[4];
    rr(ctx, x, y + 3, w, h, 12);
    ctx.fill();
    ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [
      [0, k[0]],
      [0.48, k[1]],
      [0.52, k[2]],
      [1, k[3]],
    ]);
    rr(ctx, x, y, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
  } else {
    ctx.fillStyle = "rgba(150,40,100,.25)";
    rr(ctx, x, y + 3, w, h, 12);
    ctx.fill();
    ctx.fillStyle = "#fff";
    rr(ctx, x, y, w, h, 12);
    ctx.fill();
    ctx.strokeStyle = wk[0];
    ctx.lineWidth = 2;
    ctx.stroke();
  }
  const x0 = cx - (tw + (L.ic ? isz + gap : 0)) / 2;
  if (L.ic)
    drawIcon(
      L.ic,
      x0 + isz / 2,
      cy + 0.5,
      isz,
      pkB ? "#fff" : wk[1],
      pkB ? "#b83479" : "#fff",
    );
  ctx.font = `13px ${FONT}`;
  ctx.textAlign = "left";
  ctx.textBaseline = "middle";
  ctx.fillStyle = pkB ? "#fff" : wk[1];
  ctx.fillText(L.text, x0 + (L.ic ? isz + gap : 0), cy + 0.5);
  ctx.textAlign = "left";
  ctx.textBaseline = "alphabetic";
}

/* ===== 픽셀 패션돌 (Y2K 도미네이터 스타일, 남/여 공용) ===== */
const PXS = 2.8; // 도트 1칸 = 화면 2.8px (s=1 기준)
let dollCv = null,
  dollX = null;
function drawChar(c, sp, x, y, s, st) {
  if (drawChar3D(c, sp, x, y, s, st)) return; // 소개팅 상대도 정아도 3D 모델로
  st = st || {};
  const t = st.t || 0,
    rev = st.revN || 0,
    foc = !!st.focus,
    k = PXS * s;
  if (!dollCv) {
    dollCv = document.createElement("canvas");
    dollCv.width = 84;
    dollCv.height = 122;
    dollX = dollCv.getContext("2d", { willReadFrequently: true });
  }
  const a = dollX;
  a.clearRect(0, 0, 84, 122);
  a.save();
  a.translate(42, 116);
  const bob = foc ? 0 : Math.round(Math.sin(t * 2 + (sp.seed || 0)) * 1.2);
  a.translate(0, bob);
  const P = (px, py, w, h, col) => {
    a.fillStyle = col;
    a.fillRect(px, py, w, h);
  };
  const skin = sp.skin || "#f7cdb0",
    skinSh = shade(skin, -0.14),
    hair = sp.hair || "#444",
    hiH = shade(hair, 0.4),
    shH = shade(hair, -0.32);
  const shirt = sp.shirt || "#88aaaa",
    shirtSh = shade(shirt, -0.22),
    shirtHi = shade(shirt, 0.35),
    pants = sp.pants || "#4d4d78",
    pantsSh = shade(pants, -0.28),
    boot = "#1d1d28";
  const hs = sp.style | 0,
    girl = !!sp.girl;
  if (hs === 4) {
    P(-13, -106, 26, 42, hair);
    P(-12, -64, 24, 3, hair);
    for (let i = -10; i <= 10; i += 5) P(i, -100, 1, 34, hiH);
  }
  // 다리
  if (girl) {
    P(-10, -56, 20, 12, "#8197b3");
    P(-10, -56, 20, 2, "#a9bcd4");
    P(6, -56, 4, 12, "#66789a");
    P(-8, -44, 6, 36, skin);
    P(2, -44, 6, 36, skin);
    P(-8, -44, 2, 36, shade(skin, 0.15));
    if (sp.sock) {
      P(2, -34, 6, 26, sp.sock);
      P(2, -34, 6, 3, shade(sp.sock, -0.25));
    }
  } else {
    P(-10, -56, 20, 8, pants);
    P(-9, -48, 8, 40, pants);
    P(1, -48, 8, 40, pants);
    P(5, -48, 4, 40, pantsSh);
    P(-9, -48, 2, 40, shade(pants, 0.2));
    P(-1, -56, 2, 10, pantsSh);
  }
  P(-11, -10, 10, 10, boot);
  P(1, -10, 10, 10, boot);
  P(-12, -3, 11, 3, "#0b0b10");
  P(1, -3, 11, 3, "#0b0b10");
  P(-10, -9, 2, 4, "#4a4a60");
  P(3, -9, 2, 4, "#4a4a60");
  P(-9, -6, 6, 1, "#8f94aa");
  P(3, -6, 6, 1, "#8f94aa");
  // 상체
  if (girl) {
    P(-10, -80, 20, 17, shirt);
    P(-8, -63, 16, 7, skin);
    P(-8, -63, 16, 1, skinSh);
  } else {
    P(-10, -80, 20, 27, shirt);
    P(5, -80, 5, 27, shirtSh);
    P(-10, -80, 3, 27, shirtHi);
  }
  P(-3, -70, 6, 4, shirtHi);
  P(-2, -69, 4, 2, shirtSh);
  P(-14, -79, 4, 10, shirt);
  P(10, -79, 4, 10, shirtSh);
  P(-14, -69, 4, 15, skin);
  P(10, -69, 4, 15, skinSh);
  P(-14, -54, 4, 4, skin);
  P(10, -54, 4, 4, skinSh);
  if (girl) {
    P(-4, -82, 8, 1, "#22222c");
  }
  P(-2, -85, 4, 5, skinSh);
  // 머리
  a.fillStyle = skin;
  a.beginPath();
  a.ellipse(0, -95, 10.5, 11.5, 0, 0, 7);
  a.fill();
  P(-11, -96, 2, 4, skin);
  P(9, -96, 2, 4, skinSh);
  a.fillStyle = skinSh;
  a.beginPath();
  a.ellipse(0, -90, 8, 5, 0, 0.1, Math.PI - 0.1);
  a.fill();
  a.fillStyle = skin;
  a.beginPath();
  a.ellipse(0, -91, 8.6, 4.6, 0, 0.1, Math.PI - 0.1);
  a.fill();
  // 앞머리
  a.fillStyle = hair;
  a.beginPath();
  a.ellipse(0, -98, 11.5, 11, 0, Math.PI, 0);
  a.fill();
  if (hs === 0) {
    P(-11, -99, 22, 3, hair);
    P(-11, -96, 5, 5, hair);
    P(7, -96, 4, 3, hair);
    P(-4, -97, 6, 2, hair);
    P(-8, -106, 5, 1, hiH);
  } else if (hs === 1) {
    for (const i of [-8, -4, 0, 4, 8]) {
      a.beginPath();
      a.arc(i, -106 + Math.abs(i) * 0.25, 4.2, 0, 7);
      a.fill();
    }
    P(-11, -99, 22, 3, hair);
    P(-3, -110, 3, 1, hiH);
  } else if (hs === 2) {
    for (let q = -3; q <= 3; q++) {
      a.beginPath();
      a.moveTo(q * 3.4 - 2.2, -106);
      a.lineTo(q * 3.4, -114 + Math.abs(q) * 1.2);
      a.lineTo(q * 3.4 + 2.2, -106);
      a.fill();
    }
    P(-11, -99, 22, 2, hair);
    P(-11, -97, 4, 4, hair);
    P(7, -97, 4, 4, hair);
    P(-2, -110, 2, 1, hiH);
  } else if (hs === 3) {
    P(-11, -100, 22, 4, hair);
    P(-11, -97, 8, 3, hair);
    P(-11, -103, 22, 2, "#ff7fb8");
    P(-11, -103, 22, 1, "#ffc2dc");
    P(2, -106, 6, 1, hiH);
  } else {
    P(-12, -104, 8, 42, hair);
    P(4, -104, 8, 42, hair);
    P(-12, -104, 24, 6, hair);
    P(-12, -98, 6, 5, hair);
    P(5, -98, 7, 5, hair);
    P(0, -108, 1, 9, shH);
    for (const i of [-10, -7, 5, 8, 10]) P(i, -96, 1, 30, hiH);
    P(-8, -106, 4, 1, hiH);
  }
  // 눈
  const blink = !st.noBlink && (t * 0.8) % 4 < 0.12,
    lk =
      st.look != null
        ? st.look
        : foc
          ? 0
          : Math.round(Math.sin(t * 1.3 + (sp.seed || 0)));
  for (const sg of [-1, 1]) {
    const ex = sg * 5 - 2;
    if (blink || st.wink === sg) {
      P(ex, -95, 4, 1, "#2a1a24");
      P(ex + (sg > 0 ? 3 : 0), -96, 1, 1, "#2a1a24");
    } else if (st.mood === "happy") {
      P(ex, -94, 1, 1, "#2a1a24");
      P(ex + 1, -95, 2, 1, "#2a1a24");
      P(ex + 3, -94, 1, 1, "#2a1a24");
    } else {
      const ix = ex + 1 + (lk > 0 ? 1 : lk < 0 ? -1 : 0);
      P(ex + (lk < 0 ? -1 : 0), -97, lk ? 5 : 4, 5, "#fff");
      P(ix, -97, 3, 5, "#6b3f2a");
      P(ix, -96, 2, 3, "#1c0f12");
      P(ix, -97, 1, 1, "#fff");
      P(ix + 1, -94, 1, 1, "#b88a6a");
    }
    P(ex - 1, -98, 6, 1, "#2a1a24");
    P(sg > 0 ? ex + 5 : ex - 2, -99, 1, 1, "#2a1a24");
    P(ex, rev >= 1 ? -103 : -102, 4, 1, shH);
    if (st.mood === "upset") {
      const inn = sg < 0 ? ex + 3 : ex;
      P(inn, -104, 1, 1, shH);
      P(inn, -103, 1, 1, shH);
      P(inn + sg, -103, 1, 1, shH);
      P(ex + (sg < 0 ? 0 : 3), -92, 1, 2, "#8fd3ff");
    }
    const bl =
      st.blush != null
        ? st.blush
        : Math.min(0.75, rev * 0.2 + (foc ? 0.15 : 0) + 0.1);
    a.fillStyle = `rgba(255,95,140,${bl})`;
    a.fillRect(sg * 7 - 2, -91, 4, 2);
  }
  P(0, -92, 1, 1, skinSh);
  if (st.mood === "upset") {
    P(-3, -87, 6, 1, "#b8305f");
    P(-4, -86, 1, 1, "#b8305f");
    P(3, -86, 1, 1, "#b8305f");
    P(12, -102, 2, 3, "#8fd3ff");
    P(12, -103, 1, 1, "#8fd3ff");
  } else if (st.mood === "kiss") {
    P(-1, -89, 3, 2, "#e8517f");
    P(0, -88, 1, 1, "#9a1f4a");
    P(-1, -90, 1, 1, "#ff9bc0");
  } else if (st.mood === "funny") {
    P(-4, -89, 8, 1, "#c93a6e");
    P(-3, -88, 6, 2, "#8a1f45");
    P(-1, -86, 3, 3, "#ff7a9a");
  } else if (st.mood === "shy") {
    P(-2, -88, 4, 1, "#c93a6e");
    P(-3, -89, 1, 1, "#c93a6e");
    P(2, -89, 1, 1, "#c93a6e");
  } else if (st.mood === "happy") {
    P(-3, -89, 6, 1, "#c93a6e");
    P(-2, -88, 4, 2, "#e8517f");
    P(-1, -88, 2, 1, "#fff");
  } else if (rev >= 3) {
    P(-1, -90, 3, 4, "#9a1f4a");
    P(-1, -90, 1, 1, "#ff8fb0");
  } else if (rev >= 2) {
    P(-2, -88, 4, 1, "#d94a7e");
    P(-1, -87, 2, 1, "#f06a9a");
  } else {
    P(-2, -88, 4, 2, "#e8517f");
    P(-1, -89, 2, 1, "#f27aa3");
    P(-1, -88, 1, 1, "#ffd0e0");
  }
  if (sp.acc === 1) {
    a.strokeStyle = "#3a2a58";
    a.lineWidth = 1;
    a.strokeRect(-8.5, -98.5, 7, 6);
    a.strokeRect(1.5, -98.5, 7, 6);
    P(-2, -96, 4, 1, "#3a2a58");
  }
  if (sp.acc === 2 || girl) {
    P(7, -105, 3, 3, "#ff5fa2");
    P(8, -106, 1, 1, "#ff5fa2");
  }
  if (girl) {
    a.strokeStyle = "#cfd8e8";
    a.lineWidth = 1;
    a.beginPath();
    a.arc(-11, -90, 2.4, 0, 7);
    a.stroke();
    a.beginPath();
    a.arc(11, -90, 2.4, 0, 7);
    a.stroke();
  }
  a.restore();
  const id = a.getImageData(0, 0, 84, 122),
    d = id.data;
  for (let i = 3; i < d.length; i += 4) d[i] = d[i] > 110 ? 255 : 0;
  a.putImageData(id, 0, 0);
  c.save();
  const g = c.createRadialGradient(x, y, 4, x, y, 60 * s);
  g.addColorStop(0, "rgba(120,20,80,.45)");
  g.addColorStop(1, "rgba(120,20,80,0)");
  c.fillStyle = g;
  c.beginPath();
  c.ellipse(x, y + 2, 60 * s, 14 * s, 0, 0, 7);
  c.fill();
  c.imageSmoothingEnabled = false;
  c.drawImage(dollCv, x - 42 * k, y - 116 * k, 84 * k, 122 * k);
  c.restore();
  const hy = y - 95 * k;
  if (st.cup) {
    const tilt = rev >= 3 && foc ? 1.0 : 0.1;
    c.save();
    c.translate(x + 13 * k, y - 54 * k);
    c.rotate(tilt);
    c.scale(s * 0.9, s * 0.9);
    c.fillStyle = "#fff";
    c.beginPath();
    c.moveTo(-11, -28);
    c.lineTo(11, -28);
    c.lineTo(8, 0);
    c.lineTo(-8, 0);
    c.closePath();
    c.fill();
    c.strokeStyle = "#e0589a";
    c.lineWidth = 2;
    c.stroke();
    c.fillStyle = "#ff9bc9";
    c.fillRect(-9, -18, 18, 10);
    c.restore();
    if (rev >= 3 && foc) {
      for (let i = 0; i < 3; i++) {
        const ph = (t * 1.6 + i * 0.33) % 1;
        c.fillStyle = "rgba(255,140,190," + (1 - ph) + ")";
        c.beginPath();
        c.ellipse(x + 15 * k + i * 4, y - 40 * k + ph * 60, 3, 5, 0, 0, 7);
        c.fill();
      }
    }
  }
  if (rev >= 2) {
    c.fillStyle = "#6cb8ff";
    c.beginPath();
    c.moveTo(x + 13 * k, hy - 8 * k);
    c.quadraticCurveTo(x + 17 * k, hy - 2 * k, x + 13 * k, hy + 1 * k);
    c.quadraticCurveTo(x + 9 * k, hy - 2 * k, x + 13 * k, hy - 8 * k);
    c.fill();
  }
  if (rev >= 4 || st.heartFloat) {
    heart(c, x, hy - 17 * k + Math.sin(t * 5) * 4, 13 * s, "#ff4f8f");
    heart(
      c,
      x + 11 * k,
      hy - 12 * k + Math.sin(t * 4 + 1) * 4,
      8 * s,
      "#ff8fc4",
    );
  }
}
let jeongaImg = null;
function drawJeonga(c, cx, by, h, t, withHeart, live) {
  // 정아도 파트너와 같은 3D 인형 스타일
  const ppu = h / 15.2,
    hy = by - (HCR + YPIV) * ppu;
  drawChar3D(
    c,
    JEONGA,
    cx,
    0,
    1,
    Object.assign(
      { t: t || 0, mood: withHeart ? "happy" : "idle", ppu, hy },
      live || {},
    ),
  );
  if (withHeart) {
    heart(
      c,
      cx - ppu * 0.9,
      hy - ppu * 2.3 + Math.sin((t || 0) * 5) * 4,
      12,
      "#ff4f8f",
    );
    heart(c, cx + ppu * 1.2, hy - ppu * 1.8, 8, "#ff8fc4");
  }
  return true;
}

/* ===== 핑크 시퀸(스팽글) 패턴 ===== */
let seqTile = null;
function makeSeq() {
  const n = 390,
    o = document.createElement("canvas");
  o.width = n;
  o.height = n;
  const c = o.getContext("2d");
  c.fillStyle = "#9d0f5c";
  c.fillRect(0, 0, n, n);
  const pal = [
    "#ff4fa3",
    "#ff7fc0",
    "#ff2f93",
    "#ff9fd0",
    "#e6217e",
    "#ff5fb0",
  ];
  let seed = 7;
  const rd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
  for (let r = 0; r < 30; r++)
    for (let q = 0; q < 26; q++) {
      const cx = q * 15 + (r % 2 ? 7.5 : 0) + 7.5,
        cy = r * 13 + 6.5,
        col = pal[Math.floor(rd() * pal.length)],
        lift = rd();
      for (const ox of [0, n]) {
        const xx = cx - ox;
        if (xx < -10 || xx > n + 10) continue;
        const g = c.createRadialGradient(xx - 2, cy - 2, 0.5, xx, cy, 8);
        g.addColorStop(0, lift > 0.75 ? "#fff6fb" : "#ffd0e8");
        g.addColorStop(0.35, col);
        g.addColorStop(1, "#b40e66");
        c.fillStyle = g;
        c.beginPath();
        c.arc(xx, cy, 7.2, 0, 7);
        c.fill();
      }
    }
  for (let i = 0; i < 9; i++) {
    const sx = rd() * n,
      sy = rd() * n,
      r = 5 + rd() * 8;
    c.save();
    c.shadowColor = "#fff";
    c.shadowBlur = 8;
    sparkle(c, sx, sy, r, "rgba(255,255,255,.95)");
    c.restore();
  }
  return o;
}
function fillSeq(c, x, y, w, h) {
  c.fillStyle = c.createPattern(seqTile, "repeat");
  c.fillRect(x, y, w, h);
}

/* ===== 방 배경 (시퀸 벽 + 네온 그리드 바닥) ===== */
function makeRoom() {
  // 홈 배경 : 아주 단순하고 연하게 (장식은 모두 뺐어요)
  const o = document.createElement("canvas");
  o.width = W;
  o.height = H;
  const c = o.getContext("2d");
  fillTile(c, polkaTile, 0, 0, W, FLOOR_Y);
  c.fillStyle = "rgba(255,255,255,.68)";
  c.fillRect(0, 0, W, FLOOR_Y);
  c.fillStyle = lg(c, 0, 0, 0, FLOOR_Y, [
    [0, "rgba(255,205,228,.35)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  c.fillRect(0, 0, W, FLOOR_Y);
  c.fillStyle = lg(c, 0, FLOOR_Y - 24, 0, FLOOR_Y, [
    [0, "#fff"],
    [1, "#ffe0ee"],
  ]);
  c.fillRect(0, FLOOR_Y - 24, W, 24);
  c.fillStyle = lg(c, 0, FLOOR_Y, 0, H, [
    [0, "#fff3f9"],
    [1, "#ffd9ea"],
  ]);
  c.fillRect(0, FLOOR_Y, W, H - FLOOR_Y);
  c.save();
  c.strokeStyle = "rgba(255,255,255,.95)";
  c.lineWidth = 2;
  for (let k = -9; k <= 9; k++) {
    c.beginPath();
    c.moveTo(500, FLOOR_Y);
    c.lineTo(500 + k * 150, H);
    c.stroke();
  }
  for (let j = 1; j <= 8; j++) {
    const yy = FLOOR_Y + (H - FLOOR_Y) * Math.pow(j / 8, 1.8);
    c.beginPath();
    c.moveTo(0, yy);
    c.lineTo(W, yy);
    c.stroke();
  }
  c.restore();
  return o;
}

/* ===== 배경 무늬 (폴카 도트 · 하트) ===== */
let polkaTile = null,
  heartTile = null;
function makePolka() {
  const n = 112,
    o = document.createElement("canvas");
  o.width = n;
  o.height = n;
  const c = o.getContext("2d");
  c.fillStyle = "#ffe9b3";
  c.fillRect(0, 0, n, n);
  for (const dx of [-n, 0, n])
    for (const dy of [-n, 0, n]) {
      c.fillStyle = "rgba(255,255,255,.88)";
      c.beginPath();
      c.arc(28 + dx, 28 + dy, 16, 0, 7);
      c.fill();
      c.beginPath();
      c.arc(84 + dx, 84 + dy, 16, 0, 7);
      c.fill();
      c.fillStyle = "rgba(255,170,200,.35)";
      c.beginPath();
      c.arc(84 + dx, 28 + dy, 5, 0, 7);
      c.fill();
      c.beginPath();
      c.arc(28 + dx, 84 + dy, 5, 0, 7);
      c.fill();
    }
  return o;
}
function makeHeartBg() {
  const n = 200,
    o = document.createElement("canvas");
  o.width = n;
  o.height = n;
  const c = o.getContext("2d");
  c.fillStyle = "#f4609f";
  c.fillRect(0, 0, n, n);
  const H1 = [
    [50, 54, 64, "#f98fbb", -0.2],
    [150, 154, 64, "#e84a8c", 0.2],
    [152, 44, 24, "#ffd0e2", 0.3],
    [44, 152, 24, "#f7c46a", -0.3],
    [100, 100, 18, "#ffb3d1", 0],
  ];
  for (const dx of [-n, 0, n])
    for (const dy of [-n, 0, n])
      for (const [x, y, s, col, r] of H1) {
        c.save();
        c.translate(x + dx, y + dy);
        c.rotate(r);
        heartPath(c, 0, 0, s);
        c.fillStyle = col;
        c.fill();
        c.restore();
      }
  return o;
}
function fillTile(c, tile, x, y, w, h) {
  c.fillStyle = c.createPattern(tile, "repeat");
  c.fillRect(x, y, w, h);
}

/* ===== 카페 배경 ===== */
function makeCafe() {
  const o = document.createElement("canvas");
  o.width = W;
  o.height = H;
  const c = o.getContext("2d");
  fillSeq(c, 0, 0, W, H);
  c.fillStyle = "rgba(255,243,236,.66)";
  c.fillRect(0, 0, W, H);
  c.fillStyle = lg(c, 0, 0, 0, 330, [
    [0, "rgba(255,170,200,.35)"],
    [1, "rgba(255,255,255,0)"],
  ]);
  c.fillRect(0, 0, W, 330);
  // 창문
  [
    [70, 56],
    [710, 56],
  ].forEach(([x, y]) => {
    c.fillStyle = "#fff";
    rr(c, x - 10, y - 10, 240, 250, 16);
    c.fill();
    c.fillStyle = lg(c, 0, y, 0, y + 230, [
      [0, "#bfe6ff"],
      [0.7, "#e8f6ff"],
      [1, "#fff3e0"],
    ]);
    rr(c, x, y, 220, 230, 10);
    c.fill();
    c.fillStyle = "rgba(255,255,255,.8)";
    [
      [x + 60, y + 60, 26],
      [x + 90, y + 56, 20],
      [x + 150, y + 90, 22],
    ].forEach(([a, b, r]) => {
      c.beginPath();
      c.arc(a, b, r, 0, 7);
      c.fill();
    });
    c.fillStyle = "#9bd5a3";
    for (let i = 0; i < 6; i++) {
      c.beginPath();
      c.arc(x + 20 + i * 36, y + 214, 26, 0, 7);
      c.fill();
    }
    c.strokeStyle = "#fff";
    c.lineWidth = 8;
    c.beginPath();
    c.moveTo(x + 110, y);
    c.lineTo(x + 110, y + 230);
    c.moveTo(x, y + 115);
    c.lineTo(x + 220, y + 115);
    c.stroke();
    c.fillStyle = "rgba(255,150,190,.9)";
    c.beginPath();
    c.moveTo(x - 10, y - 10);
    c.quadraticCurveTo(x + 40, y + 120, x - 10, y + 240);
    c.lineTo(x - 22, y + 240);
    c.lineTo(x - 22, y - 10);
    c.closePath();
    c.fill();
    c.beginPath();
    c.moveTo(x + 230, y - 10);
    c.quadraticCurveTo(x + 180, y + 120, x + 230, y + 240);
    c.lineTo(x + 242, y + 240);
    c.lineTo(x + 242, y - 10);
    c.closePath();
    c.fill();
  });
  // 펜던트 조명
  [380, 500, 620].forEach((x) => {
    c.strokeStyle = "#fff";
    c.lineWidth = 2;
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x, 70);
    c.stroke();
    const g = c.createRadialGradient(x, 100, 4, x, 110, 70);
    g.addColorStop(0, "rgba(255,240,180,.8)");
    g.addColorStop(1, "rgba(255,240,180,0)");
    c.fillStyle = g;
    c.fillRect(x - 80, 40, 160, 150);
    c.fillStyle = "#ff9bc9";
    c.beginPath();
    c.moveTo(x - 30, 96);
    c.quadraticCurveTo(x, 50, x + 30, 96);
    c.closePath();
    c.fill();
    c.fillStyle = "#fff3b0";
    c.beginPath();
    c.ellipse(x, 96, 26, 6, 0, 0, 7);
    c.fill();
  });
  // 네온 사인 + 선반
  c.save();
  c.font = `46px ${FONT}`;
  c.textAlign = "center";
  c.shadowColor = "#ff4fa3";
  c.shadowBlur = 20;
  c.fillStyle = "#fff";
  c.strokeStyle = "#ff4fa3";
  c.lineWidth = 3;
  c.strokeText("sweet café ♥", 500, 190);
  c.fillText("sweet café ♥", 500, 190);
  c.restore();
  c.fillStyle = "#fff";
  rr(c, 350, 238, 300, 10, 5);
  c.fill();
  [
    [390, "#ff9bc9"],
    [430, "#c6f0ff"],
    [470, "#fff3b0"],
  ].forEach(([x, col]) => {
    c.fillStyle = col;
    rr(c, x, 218, 26, 22, 6);
    c.fill();
    c.strokeStyle = "#fff";
    c.lineWidth = 2;
    c.stroke();
  });
  c.fillStyle = "#7fcf9b";
  for (const [x, y, r] of [
    [580, 214, 12],
    [566, 222, 9],
    [594, 222, 9],
  ]) {
    c.beginPath();
    c.arc(x, y, r, 0, 7);
    c.fill();
  }
  c.fillStyle = "#fff";
  rr(c, 568, 228, 24, 12, 4);
  c.fill();
  // 바닥
  c.fillStyle = "#fff";
  c.fillRect(0, 322, W, 12);
  c.fillStyle = lg(c, 0, 334, 0, H, [
    [0, "#f4cfbd"],
    [1, "#d99d86"],
  ]);
  c.fillRect(0, 334, W, H - 334);
  c.strokeStyle = "rgba(150,80,60,.25)";
  c.lineWidth = 2;
  for (let k = -10; k <= 10; k++) {
    c.beginPath();
    c.moveTo(500 + k * 60, 334);
    c.lineTo(500 + k * 160, H);
    c.stroke();
  }
  for (let j = 1; j < 6; j++) {
    const yy = 334 + (H - 334) * Math.pow(j / 6, 1.5);
    c.beginPath();
    c.moveTo(0, yy);
    c.lineTo(W, yy);
    c.stroke();
  }
  c.strokeStyle = "#fff";
  c.lineWidth = 2;
  c.beginPath();
  c.moveTo(0, 22);
  c.quadraticCurveTo(250, 62, 500, 24);
  c.quadraticCurveTo(750, 62, 1000, 22);
  c.stroke();
  for (let i = 0; i < 10; i++)
    heart(
      c,
      40 + i * 100,
      40 + (i % 2 ? 8 : 0),
      9,
      ["#fff", "#ffd27a", "#8fd8e8", "#ff9bc9"][i % 4],
    );
  return o;
}

const JEONGA = {
  girl: true,
  style: 4,
  hair: "#5a4033",
  shirt: "#1c1c24",
  skirt: "#7f8b98",
  skin: "#f7cdb0",
  sock: "#ffffff",
  acc: 0,
  seed: 0,
  hs2: "long",
  top: "tee",
  bottom: "shorts",
  fit: "rock",
  noPin: true,
  sh: 0.88,
  fsc: 0.88,
  smile: "soft",
}; // 정아 : 검은 오프숄더 크롭티 · 데님 반바지 · 한쪽만 보라 니삭스 · 워커

/* ===== 카메라 / 얼굴 인식 (MediaPipe) ===== */
/* ===== 손 인식 (브이 · 손하트) ===== */
let handLM = null,
  handBusy = false,
  handFail = false,
  MPV = null,
  lastHT = -1;
async function loadHands() {
  if (handLM || handBusy || handFail || !MPV) return;
  handBusy = true;
  try {
    const mk = (d) =>
      MPV.mod.HandLandmarker.createFromOptions(MPV.fs, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task",
          delegate: d,
        },
        runningMode: "VIDEO",
        numHands: 2,
      });
    try {
      handLM = await mk("GPU");
    } catch (e) {
      handLM = await mk("CPU");
    }
  } catch (e) {
    console.warn(e);
    handFail = true;
  }
  handBusy = false;
}
function classifyHands(hands) {
  // → 'V' | 'heart' | null
  const d = (a, b) => Math.hypot(a.x - b.x, a.y - b.y, (a.z - b.z) * 0.5);
  const ext = (h, t, p) => d(h[t], h[0]) > d(h[p], h[0]) * 1.12;
  let v = false,
    hr = false;
  for (const h of hands) {
    const palm = d(h[0], h[9]) || 0.1,
      i = ext(h, 8, 6),
      m = ext(h, 12, 10),
      r = ext(h, 16, 14),
      p = ext(h, 20, 18);
    if (i && m && !r && !p && d(h[8], h[12]) > palm * 0.35) v = true; // ✌ 검지·중지만 펴고 벌림
    if (
      d(h[4], h[8]) < palm * 0.4 &&
      d(h[8], h[0]) > d(h[6], h[0]) * 0.95 &&
      !m &&
      !r &&
      !p
    )
      hr = true; // 🫰 엄지+검지 모으기 (손가락 하트)
  }
  if (hands.length === 2) {
    const a = hands[0],
      b = hands[1],
      palm = (d(a[0], a[9]) + d(b[0], b[9])) / 2;
    if (d(a[8], b[8]) < palm * 0.6 && d(a[4], b[4]) < palm * 0.7) hr = true;
  } // 두 손 하트
  return v ? "V" : hr ? "heart" : null;
}
function readHands(b) {
  if (!vid || vid.readyState < 2 || vid.currentTime === lastHT) return;
  lastHT = vid.currentTime;
  let r;
  try {
    r = handLM.detectForVideo(vid, performance.now());
  } catch (e) {
    return;
  }
  const k = classifyHands(r.landmarks || []);
  if (k) {
    b.poseKind = k;
    b.poseSeen = millis() / 1000;
  }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function startCam() {
  try {
    const st = await navigator.mediaDevices.getUserMedia({ video: true });
    st.getTracks().forEach((tr) => tr.stop());
    cap = createCapture(VIDEO);
    cap.size(640, 480);
    cap.hide();
    vid = cap.elt;
    entryNote = "얼굴 인식 모델 불러오는 중…";
    for (let i = 0; i < 80 && !(vid.readyState >= 2); i++) await sleep(100);
    if (vid.readyState < 2) throw new Error("video not ready");
    const mod =
      await import("https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/vision_bundle.mjs");
    const fs = await mod.FilesetResolver.forVisionTasks(
      "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.14/wasm",
    );
    MPV = { mod, fs };
    const mk = (d) =>
      mod.FaceLandmarker.createFromOptions(fs, {
        baseOptions: {
          modelAssetPath:
            "https://storage.googleapis.com/mediapipe-models/face_landmarker/face_landmarker/float16/1/face_landmarker.task",
          delegate: d,
        },
        runningMode: "VIDEO",
        numFaces: 2,
        outputFaceBlendshapes: true,
      });
    try {
      landmarker = await mk("GPU");
    } catch (e) {
      landmarker = await mk("CPU");
    }
    input.cam = true;
    entryNote = "";
    return true;
  } catch (e) {
    console.warn(e);
    input.cam = false;
    entryNote =
      "카메라를 못 켰어요. 마우스 · 스페이스 · Shift · 방향키로 대신 해요.";
    toast("카메라 없이 진행해요");
    return false;
  }
}
function readCam() {
  if (
    !input.cam ||
    !landmarker ||
    !vid ||
    vid.readyState < 2 ||
    vid.currentTime === lastVT
  )
    return;
  const vdt = Math.max(0.01, Math.min(0.2, vid.currentTime - lastVT));
  lastVT = vid.currentTime;
  let r;
  try {
    r = landmarker.detectForVideo(vid, performance.now());
  } catch (e) {
    return;
  }
  const lm = r.faceLandmarks && r.faceLandmarks[0];
  if (!lm) {
    input.face = false;
    input.lm = null;
    input.blink = 0;
    input.bkLatch = true;
    return;
  }
  input.lm = lm;
  input.face = true;
  lastCamT = performance.now();
  const l = lm[234],
    rt = lm[454],
    n = lm[1],
    fw = Math.max(0.02, Math.abs(rt.x - l.x));
  const ratio = (n.x - (l.x + rt.x) / 2) / fw;
  input.yawRaw = input.yawRaw * 0.6 + ratio * 0.4;
  const roll = Math.atan2(lm[263].y - lm[33].y, lm[263].x - lm[33].x);
  input.roll = input.roll * 0.6 + roll * 0.4;
  const sp = Math.hypot(n.x - input.nx, n.y - input.ny) / fw / vdt; // 얼굴 너비 / 초
  input.motion = input.motion * 0.7 + Math.min(4, sp) * 0.3;
  input.nx = n.x;
  input.ny = n.y;
  input.fw = fw;
  input.mouthX = (lm[13].x + lm[14].x) / 2;
  input.mouthY = (lm[13].y + lm[14].y) / 2;
  const bs = r.faceBlendshapes && r.faceBlendshapes[0];
  if (bs) {
    let s = 0,
      c = 0,
      bk = 0,
      bc = 0,
      ebl = 0,
      ebr = 0;
    for (const b of bs.categories) {
      const nm = b.categoryName;
      if (nm === "mouthSmileLeft" || nm === "mouthSmileRight") {
        s += b.score;
        c++;
      } else if (nm === "eyeBlinkLeft" || nm === "eyeBlinkRight") {
        bk += b.score;
        bc++;
        if (nm === "eyeBlinkLeft") ebl = b.score;
        else ebr = b.score;
      } else if (nm === "jawOpen") input.jaw = input.jaw * 0.5 + b.score * 0.5;
    }
    input.smile = c ? s / c : 0;
    input.blink = bc ? bk / bc : 0;
    input.bl = ebl;
    input.br = ebr;
    // 양쪽 눈 깜빡임 '사건' : 두 눈이 함께 감기는 순간 1회 (한쪽만 감기는 윙크는 제외, 눈을 다시 떠야 다음 깜빡임이 잡혀요)
    if (Math.min(ebl, ebr) > 0.35 && Math.abs(ebl - ebr) < 0.5) {
      if (!input.bkLatch) {
        input.bkLatch = true;
        input.blinkN++;
        input.blinkT = performance.now();
      }
    } else if (Math.max(ebl, ebr) < 0.25) input.bkLatch = false;
  }
}
function updateAim(dt) {
  if (input.cam) {
    const target = clamp(0.5 - (input.yawRaw - input.center) * GAIN, 0, 1);
    input.aim += (target - input.aim) * Math.min(1, dt * 12);
  } else {
    if (keyIsDown(LEFT_ARROW)) input.aim = clamp(input.aim - dt * 0.7, 0, 1);
    if (keyIsDown(RIGHT_ARROW)) input.aim = clamp(input.aim + dt * 0.7, 0, 1);
    if (
      input.keyMode &&
      millis() - input.keyT > 450 &&
      !keyIsDown(LEFT_ARROW) &&
      !keyIsDown(RIGHT_ARROW)
    )
      input.aim += (0.5 - input.aim) * Math.min(1, dt * 6);
  }
}
function calibrate(cb) {
  if (!input.cam) {
    cb && cb();
    return;
  }
  calib = { t: 3, s: 0, r: 0, n: 0, wait: 0, cb };
}
function updateCalib(dt) {
  if (!calib) return;
  if (!input.face) {
    calib.wait += dt;
    calib.t = 3;
    calib.s = 0;
    calib.r = 0;
    calib.n = 0;
    if (calib.wait > 20) {
      const cb = calib.cb;
      calib = null;
      cb && cb();
      toast("얼굴이 안 보여서 건너뛰었어요");
    }
    return;
  } // 얼굴이 보일 때만 3초를 세요
  calib.wait = 0;
  calib.t -= dt;
  calib.s += input.yawRaw;
  calib.r += input.roll;
  calib.n++;
  if (calib.t <= 0) {
    input.center = calib.s / Math.max(1, calib.n);
    input.rollC = calib.r / Math.max(1, calib.n);
    const cb = calib.cb;
    calib = null;
    cb && cb();
    toast("정면 맞추기 완료!");
  }
}

/* ===== 장면 전환 ===== */
let letterPage = 0,
  autoLetter = true,
  autoT = 0; // 시작하자마자 편지가 와서 자동으로 열려요 (조작법도 편지에 적혀 있어요)
function openLetter() {
  letterPage = 0;
  modal = "letter";
  modalT0 = millis();
  sfx("pop");
}
function setScene(n) {
  scene = n;
  modal = null;
  if (n !== "date") {
    gstate = "idle";
    dgame = null;
  }
  if (n === "album") {
    albumTab = "cards";
    albumScroll = 0;
  }
  if (n === "pick") rollPartners();
  if (n === "wink") beginWink();
  if (n === "slap") beginSlap();
  else if (SL) stopMic();
  if (n !== "wink" && RI && RI.on) rankInput(false);
}
async function enterWithCam() {
  if (entryBusy) return;
  entryBusy = true;
  const ok = await startCam();
  entryBusy = false;
  if (ok) {
    setScene("home");
    calibrate();
  } else
    setTimeout(() => {
      if (scene === "entry") setScene("home");
    }, 1300);
}
async function camFromBar() {
  if (input.cam) {
    toast("카메라가 이미 켜져 있어요");
    return;
  }
  if (entryBusy) return;
  entryBusy = true;
  const ok = await startCam();
  entryBusy = false;
  if (ok) calibrate();
}

/* ===== 효과음 : 파일 없이 브라우저가 직접 만들어요 ===== */
let AC = null,
  MASTER = null,
  sfxOn = store.get("crush2_sfx", true);
function acx() {
  if (!AC) {
    try {
      AC = new (window.AudioContext || window.webkitAudioContext)();
      MASTER = AC.createGain();
      MASTER.gain.value = 0.55;
      MASTER.connect(AC.destination);
    } catch (e) {
      return null;
    }
  }
  if (AC.state === "suspended") AC.resume();
  return AC;
}
function tone(f, d, o) {
  o = o || {};
  const a = acx();
  if (!a) return;
  const t = a.currentTime + (o.at || 0),
    os = a.createOscillator(),
    g = a.createGain();
  os.type = o.type || "sine";
  os.frequency.setValueAtTime(f, t);
  if (o.to) os.frequency.exponentialRampToValueAtTime(o.to, t + d);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(o.v || 0.3, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + d);
  os.connect(g);
  g.connect(MASTER);
  os.start(t);
  os.stop(t + d + 0.03);
}
function noiseHit(d, o) {
  o = o || {};
  const a = acx();
  if (!a) return;
  const n = Math.floor(a.sampleRate * d),
    buf = a.createBuffer(1, n, a.sampleRate),
    ch = buf.getChannelData(0);
  for (let i = 0; i < n; i++) ch[i] = (Math.random() * 2 - 1) * (1 - i / n);
  const src = a.createBufferSource(),
    f = a.createBiquadFilter(),
    g = a.createGain(),
    t = a.currentTime + (o.at || 0);
  src.buffer = buf;
  f.type = o.type || "bandpass";
  f.frequency.setValueAtTime(o.f || 1500, t);
  if (o.to) f.frequency.exponentialRampToValueAtTime(o.to, t + d);
  f.Q.value = o.q || 1;
  g.gain.value = o.v || 0.4;
  src.connect(f);
  f.connect(g);
  g.connect(MASTER);
  src.start(t);
}
const SFX = {
  click: () => {
    tone(1000, 0.05, { type: "triangle", v: 0.2 });
    tone(1500, 0.07, { at: 0.035, v: 0.13 });
  },
  pop: () => tone(500, 0.12, { to: 950, v: 0.22 }),
  tick: () => tone(900, 0.06, { type: "square", v: 0.08 }),
  go: () => {
    tone(660, 0.1, { type: "triangle", v: 0.25 });
    tone(990, 0.22, { at: 0.09, type: "triangle", v: 0.25 });
  },
  chant: () => tone(330, 0.14, { type: "triangle", v: 0.22 }),
  chantGo: () => {
    tone(660, 0.22, { type: "triangle", v: 0.3 });
    noiseHit(0.12, { f: 3000, v: 0.18 });
  },
  good: () => {
    tone(784, 0.12, { v: 0.2 });
    tone(1047, 0.2, { at: 0.08, v: 0.2 });
  },
  great: () =>
    [659, 784, 1047, 1319].forEach((f, i) =>
      tone(f, 0.22, { at: i * 0.07, type: "triangle", v: 0.2 }),
    ),
  bad: () => tone(260, 0.3, { to: 120, type: "sawtooth", v: 0.12 }),
  win: () =>
    [523, 659, 784, 1047, 784, 1047].forEach((f, i) =>
      tone(f, 0.24, { at: i * 0.1, type: "triangle", v: 0.22 }),
    ),
  fanfare: () => {
    [523, 659, 784, 1047].forEach((f, i) =>
      tone(f, 0.3, { at: i * 0.12, type: "triangle", v: 0.24 }),
    );
    [784, 988, 1175, 1568].forEach((f, i) =>
      tone(f, 0.5, { at: 0.5 + i * 0.02, type: "sine", v: 0.16 }),
    );
  },
  fail: () =>
    [392, 330, 262, 196].forEach((f, i) =>
      tone(f, 0.3, { at: i * 0.16, v: 0.22 }),
    ),
  sad: () =>
    [330, 262, 196].forEach((f, i) => tone(f, 0.35, { at: i * 0.2, v: 0.2 })),
  rise: () => tone(300, 1.5, { to: 1200, v: 0.1 }),
  munch: () => {
    for (let i = 0; i < 3; i++)
      noiseHit(0.09, { at: i * 0.14, f: 900 + i * 200, q: 2, v: 0.5 });
    tone(220, 0.1, { at: 0.02, v: 0.1 });
  },
  swipe: () => {
    noiseHit(0.34, { f: 3400, to: 800, q: 0.6, v: 0.6 });
    noiseHit(0.22, { at: 0.05, type: "highpass", f: 2400, v: 0.26 });
  },
  splat: () => {
    noiseHit(0.35, { f: 2500, to: 300, q: 0.8, v: 0.6 });
    tone(180, 0.2, { to: 70, v: 0.22 });
  },
  shutter: () => {
    noiseHit(0.05, { type: "highpass", f: 2500, v: 0.5 });
    noiseHit(0.07, { at: 0.09, type: "highpass", f: 1800, v: 0.4 });
  },
  wink: () => {
    tone(1200, 0.09, { to: 1900, v: 0.2 });
    tone(1900, 0.12, { at: 0.07, v: 0.13, type: "triangle" });
  },
  clap: () => {
    [0, 0.16].forEach((at) => {
      noiseHit(0.09, { at, type: "highpass", f: 1800, q: 0.8, v: 0.9 });
      noiseHit(0.12, { at, f: 1200, q: 0.6, v: 0.6 });
    });
  },
  slap: () => {
    noiseHit(0.14, { f: 2800, q: 0.7, v: 0.9 });
    noiseHit(0.2, { at: 0.01, type: "highpass", f: 1800, v: 0.4 });
    tone(150, 0.2, { to: 55, v: 0.55 });
    tone(520, 0.22, { at: 0.1, to: 300, type: "triangle", v: 0.12 });
  },
};
function sfx(n) {
  if (!sfxOn) return;
  try {
    SFX[n] && SFX[n]();
  } catch (e) {}
}

/* ===== 마우스 커서 : 핑크 하트 포인터 ===== */
const curSvg = (svg, x, y, fb) =>
  `url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}") ${x} ${y}, ${fb}`;
const CUR_ARROW = curSvg(
  "<svg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'><path d='M5 3 L5 25 L10.6 19.8 L14.6 28 L18.6 26.2 L14.6 18 L22 18 Z' fill='#ff6fae' stroke='#fff' stroke-width='2.4' stroke-linejoin='round'/><path d='M7.6 8 L7.6 16.6 L10 14.4' fill='none' stroke='#fff' stroke-opacity='.65' stroke-width='1.6' stroke-linecap='round' stroke-linejoin='round'/></svg>",
  5,
  3,
  "default",
); // 평소엔 핑크 화살표, 누르는 동안엔 하트
const CUR_HAND = curSvg(
  "<svg xmlns='http://www.w3.org/2000/svg' width='34' height='34' viewBox='0 0 34 34'><path d='M17 30 C5 21 3 14 3 10.5 C3 6.5 6 4 9.5 4 C12.5 4 15 5.8 17 8.8 C19 5.8 21.5 4 24.5 4 C28 4 31 6.5 31 10.5 C31 14 29 21 17 30 Z' fill='#ff3f86' stroke='#fff' stroke-width='2.4' stroke-linejoin='round'/><ellipse cx='11' cy='11' rx='3' ry='2' fill='#fff' opacity='.75' transform='rotate(-30 11 11)'/></svg>",
  17,
  15,
  "pointer",
);
let curNow = "";

/* ===== 소개팅 진행 상태 ===== */
let D = null; // 오늘의 소개팅 { p, gauge, res, ... }
let dgame = null; // 'stare' | 'cake' | 'tele' | 'confess' | 'ilchon' | 'letter' | 'fail'
let ST = null,
  CK = null,
  TL = null,
  CF = null; // 미니게임 상태
let script = [],
  si = 0,
  onScriptDone = null,
  dlgT0 = 0,
  dlgDone = false;
let JAWREF = 0.5,
  shake = 0,
  pops = [],
  bursts = [];
const fr = (t) => ({ text: t, who: "인서" }),
  pl = (t) => ({ text: t });
const JAWBASE = 0.04; // 입을 다문 상태(0%)
const jawN = () =>
  !input.cam
    ? shiftDown()
      ? 1
      : spaceDown()
        ? 0.5
        : 0
    : Math.pow(clamp((input.jaw - JAWBASE) / (JAWREF - JAWBASE), 0, 1), 1.4); // 0(다묾) ~ 1(최대로 벌림) = 0~100%
const tiltDir = () => {
  // 화면 오른쪽으로 갸우뚱 = 1, 왼쪽 = -1
  if (input.cam) {
    if (!input.face) return 0;
    const d = input.roll - input.rollC;
    return d < -0.16 ? 1 : d > 0.16 ? -1 : 0;
  }
  return keyIsDown(RIGHT_ARROW) ? 1 : keyIsDown(LEFT_ARROW) ? -1 : 0;
};
const eyesShut = () => (input.cam ? input.blink > 0.5 : !spaceDown());
function updateEyes(dt) {
  input.closed = eyesShut() ? input.closed + dt : 0;
}

function runScript(steps, done) {
  script = steps;
  si = 0;
  onScriptDone = done;
  showStep();
}
function showStep() {
  if (si >= script.length) {
    gstate = "idle";
    const f = onScriptDone;
    onScriptDone = null;
    f && f();
    return;
  }
  gstate = "say";
  dlgT0 = millis();
}
function advance() {
  si++;
  showStep();
}
function dlgClick() {
  if (gstate !== "say") return;
  if (!dlgDone) dlgT0 = -1e9;
  else advance();
}

function addGauge(n, quiet) {
  sfx(n >= 9 ? "great" : n > 0 ? "good" : n < 0 ? "bad" : "pop");
  D.gauge = clamp(D.gauge + n, 0, 100);
  if (!quiet)
    pops.push({ t: n < 0 ? `호감 ${n} 💔` : `호감 +${n} ♥`, life: 1.6 });
}
function burst(x, y, n) {
  for (let i = 0; i < (n || 14); i++)
    bursts.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 360,
      vy: -80 - Math.random() * 260,
      life: 1.3 + Math.random() * 0.6,
      s: 9 + Math.random() * 11,
      c: pick1(["#ff4f8f", "#ff8fc4", "#ffd27a", "#fff"]),
    });
}

/* ----- 시작 ----- */
function startDate(p) {
  setScene("date");
  D = {
    p,
    gauge: 10,
    gShow: 10,
    stareTry: 0,
    mood: "idle",
    blush: null,
    res: { stare: "-", cake: [], tele: [], talk: [] },
    mem: {},
    card: null,
    talk: [],
    sg0: null,
    leave: 0,
    memo: "",
  };
  dgame = null;
  ST = CK = TL = CF = null;
  GZ = PK = null;
  pops = [];
  bursts = [];
  runScript(
    [
      fr("정아야, 오늘 소개팅 잘하고 와!!"),
      fr("시선 자꾸 피하면 안 되는 거 알지?"),
      fr("할 말 없을 땐 질문하면 되는 거 알지? '근데 있잖아....'도 챙겼잖아!"),
      fr("눈 깜빡이는 것도 조심! 파이팅이야 ♥"),
      ...p.L.intro.map(pl),
      pl(p.L.clue[1]),
      pl(p.L.clue[3]),
      pl(p.L.stareAsk),
    ],
    () => beginStare(),
  );
}

/* ===== 게임 1 : 눈싸움 ===== */
const EV_POOL = {
  play: ["friend", "zoom", "wink", "flash"],
  sweet: ["wink", "kiss", "zoom", "friend"],
  stoic: ["zoom", "friend", "kiss", "flash"],
  cool: ["wink", "flash", "zoom", "kiss"],
};
function beginStare() {
  const p = D.p;
  D.mood = "idle";
  D.blush = null;
  if (!D.stareTry) D.sg0 = D.gauge;
  const hold = p.hold * (D.stareTry ? 0.6 : 0.75);
  let ld = Math.random() < 0.5 ? 1 : -1;
  const evs = [0.2, 0.48, 0.76].map((f) => ({
    at: hold * 0.9 * f,
    type: "tilt",
    dir: (ld = -ld),
    dur: Math.min(2.1, hold * 0.9 * 0.25),
  }));
  ST = {
    phase: "count",
    t: 3.2,
    run: 0,
    pg: 1,
    jg: 1,
    hold,
    strikes: 0,
    grace: 0,
    flash: 0,
    camflash: 0,
    msg: "",
    provoking: false,
    provokeHit: false,
    lookT: 0,
    endT: 0,
    result: null,
    evs,
    evIdx: 0,
    ev: null,
    lid: 0,
    armed: false,
    bn0: input.blinkN,
    why: "",
    blinkAt: 0,
    lostT: 0,
    note: "",
    nT: 0,
  };
  dgame = "stare";
  gstate = "play";
}
function coolLook(run) {
  const c = run % 2.2;
  return c > 1.3 ? (Math.floor(run / 2.2) % 2 ? 1 : -1) : 0;
} // 쿨 타입: 가끔 시선을 피함
function updateStare(dt) {
  const s = ST,
    p = D.p;
  if (s.flash > 0) s.flash -= dt;
  if (s.grace > 0) s.grace -= dt;
  if (s.camflash > 0) s.camflash -= dt;
  if (s.nT > 0) s.nT -= dt;
  if (s.phase === "count") {
    if (input.blinkN !== s.bn0) {
      s.bn0 = input.blinkN;
      s.note = "카운트다운 중 깜빡임은 괜찮아요 😉";
      s.nT = 1.6;
    }
    s.t -= dt;
    const cn = Math.ceil(s.t);
    if (cn !== s.lcn) {
      s.lcn = cn;
      if (cn >= 1 && cn <= 3) sfx("tick");
    }
    if (s.t <= 0) {
      s.phase = "run";
      s.run = 0;
      s.bn0 = input.blinkN;
      s.armed = input.cam ? !input.bkLatch && input.face : spaceDown();
      sfx("go");
    }
    return;
  }
  if (s.phase === "end") {
    s.endT -= dt;
    if (s.endT <= 0) finishStare();
    return;
  }
  s.run += dt;
  // 깜짝 등장 이벤트 (눈을 깜빡이게 만드는 방해 공작)
  if (!s.ev && s.evIdx < s.evs.length && s.run >= s.evs[s.evIdx].at) {
    const e = s.evs[s.evIdx++];
    s.ev = {
      type: e.type,
      age: 0,
      dur: e.dur || 1.3,
      hit: false,
      dir: e.dir || 0,
      m: 0,
    };
    if (e.type === "zoom") shake = 0.35;
    if (e.type === "flash") s.camflash = 0.55;
  }
  if (s.ev) {
    s.ev.age += dt;
    if (s.ev.type === "tilt" && !s.ev.hit && s.ev.age > 0.3) {
      if (tiltDir() === s.ev.dir) {
        s.ev.m += dt;
        if (s.ev.m > 0.3) {
          s.ev.hit = true;
          s.pg = Math.max(0.02, s.pg - 0.06);
          burst(500, 300, 12);
          sfx("great");
        }
      } else s.ev.m = Math.max(0, s.ev.m - dt);
    }
    if (s.ev.age > s.ev.dur + 0.4) {
      if (s.ev.type === "tilt") {
        D.mem.tiltN = (D.mem.tiltN || 0) + 1;
        if (s.ev.hit) D.mem.tiltHit = (D.mem.tiltHit || 0) + 1;
      }
      s.ev = null;
    }
  }
  if (p.provoke) {
    // 장난꾸러기: 웃긴 표정 도발
    const T = [0.22, 0.5, 0.76].map((f) => s.hold * 0.9 * f),
      on = T.findIndex((tm) => s.run >= tm && s.run < tm + 0.9);
    if (on >= 0 && !s.provoking) {
      s.provoking = true;
      s.provokeHit = false;
    }
    if (on < 0) s.provoking = false;
    if (s.provoking && !s.provokeHit && input.cam && smiling()) {
      s.provokeHit = true;
      s.jg -= 0.4;
      s.flash = 0.5;
      s.msg = "웃음이 터졌다!";
    }
  }
  // ---- 깜빡임 판정 : 눈을 뜬 상태(armed)에서 양쪽 눈이 한 번 감기면 즉시 패배 ----
  if (input.cam && !input.face) {
    // 얼굴이 화면 밖 : 깜빡임으로 치지 않고 시간이 멈춰요
    s.lostT += dt;
    s.msg = "얼굴이 화면 밖이에요! 카메라 안으로~";
    s.flash = Math.max(s.flash, 0.05);
    if (s.lostT > 4) {
      s.why = "away";
      s.phase = "end";
      s.result = "lose";
      s.endT = 2.4;
      s.ev = null;
      sfx("fail");
    }
    return;
  }
  s.lostT = 0;
  if (input.cam) {
    if (!s.armed && !input.bkLatch && Math.max(input.bl, input.br) < 0.3)
      s.armed = true;
    if (input.blinkN !== s.bn0) {
      s.bn0 = input.blinkN;
      if (s.armed) {
        stareBlink();
        return;
      }
    }
    if (winkNow()) {
      s.note = "한쪽 눈만 감는 윙크는 깜빡임이 아니에요 😉";
      s.nT = 0.6;
    }
  } else {
    // 카메라 없이 : Space 누르고 있기 = 눈 뜨기 / 떼기 = 깜빡임 (B 키도 깜빡임)
    if (spaceDown()) s.armed = true;
    else if (s.armed) {
      stareBlink();
      return;
    }
  }
  const away = input.cam && (input.aim < 0.2 || input.aim > 0.8);
  if (away) {
    s.jg -= dt * 0.25;
    s.msg = "시선을 놓쳤어!";
  }
  const eager = input.cam ? Math.abs(input.aim - 0.5) < 0.22 : spaceDown();
  const slow = p.away && coolLook(s.run) !== 0;
  s.pg -= (dt / s.hold) * (eager ? 1.15 : 0.9) * (slow ? 0.4 : 1);
  if (s.pg <= 0) {
    s.pg = 0;
    s.phase = "end";
    s.result = "win";
    sfx("win");
    s.endT = 2.4;
    s.ev = null;
    burst(500, 300, 26);
    shake = 0.25;
  } else if (s.jg <= 0) {
    s.jg = 0;
    s.phase = "end";
    s.result = "lose";
    s.why = "jg";
    sfx("fail");
    s.endT = 2.4;
    s.ev = null;
  }
}
function stareBlink() {
  const s = ST;
  s.blinkAt = s.run;
  s.why = "blink";
  s.phase = "end";
  s.result = "lose";
  s.endT = 2.7;
  s.ev = null;
  s.flash = 0.6;
  shake = 0.25;
  sfx("fail");
}
function finishStare() {
  const p = D.p,
    res = ST.result;
  D.mem.stareWhy = ST.why || D.mem.stareWhy;
  if (res === "lose") {
    D.mem.stareLost = true;
    D.mem.blinkAt = ST.blinkAt || D.mem.blinkAt || 0;
  }
  ST = null;
  dgame = null;
  if (res === "win") {
    D.mem.stareWin = true;
    D.res.stare = D.stareTry ? "rewin" : "win";
    D.mood = "shy";
    D.blush = 0.85;
    addGauge(22);
    stageEnd("stare", STAGE_MIN.stare, () =>
      runScript(p.L.stareWin.map(pl), () => beginCakeIntro()),
    );
  } else if (!D.stareTry) {
    D.stareTry = 1;
    addGauge(3);
    D.mood = "happy";
    runScript([...p.L.stareLose.map(pl), pl(p.L.stareRe)], () => beginStare());
  } else {
    D.res.stare = "lose";
    addGauge(-4);
    D.mood = "idle";
    stageEnd("stare", STAGE_MIN.stare, () =>
      runScript([pl(p.L.stareDraw)], () => beginCakeIntro()),
    );
  }
}

/* ===== 게임 2 : 아~ 해봐요 ===== */
const FOODS = ["딸기 케이크 🍰", "푸딩 🍮", "마카롱 🍬"],
  TRAVEL = [2.6, 2.2, 2.0];
function beginCakeIntro() {
  D.mood = "idle";
  D.blush = null;
  runScript([pl(D.p.L.clue[0]), ...D.p.L.cakeAsk.map(pl)], () => beginCake());
}
function beginCake() {
  D.sg0 = D.gauge;
  CK = {
    phase: input.cam ? "calib" : "approach",
    t: 2.6,
    max: 0,
    bite: 0,
    p: 0,
    peakPre: 0,
    peakPost: 0,
    early: false,
    wobble: false,
    fake: false,
    back: false,
    lateT: 0,
    out: null,
    outT: 0,
    msg: "",
    mess: 0,
  };
  setBite();
  dgame = "cake";
  gstate = "play";
}
function setBite() {
  const k = CK,
    p = D.p;
  k.p = 0;
  k.peakPre = k.peakPost = 0;
  k.early = false;
  k.wobble = false;
  k.back = false;
  k.out = null;
  k.msg = "";
  k.fake = p.id === "play" && k.bite === 1 && !k.fakeDone;
  k.travel = TRAVEL[k.bite];
}
function updateCakeOld(dt) {
  const k = CK,
    p = D.p,
    jn = jawN();
  if (k.phase === "calib") {
    k.t -= dt;
    k.max = Math.max(k.max, input.jaw);
    if (k.t <= 0) {
      if (k.max > 0.2) JAWREF = clamp(k.max * 0.92, 0.22, 0.85);
      k.phase = "approach";
    }
    return;
  }
  if (k.phase === "approach") {
    if (k.fake) {
      if (!k.back) {
        k.p += dt / k.travel;
        if (jn > 0.4 && k.p > 0.25) k.early = true;
        if (k.p >= 0.8) k.back = true;
      } else {
        k.p -= dt / 0.7;
        if (k.p <= 0) {
          k.p = 0;
          k.fakeDone = true;
          k.phase = "fakeEnd";
          k.outT = 2;
          if (k.early) {
            k.msg = p.L.fake || "앗, 속았죠?ㅋㅋ";
            addGaugeSmall(3);
          } else {
            k.msg = "충동 참기 성공! 잘 참았어요 ✨";
            addGauge(8);
          }
        }
      }
      return;
    }
    k.p += dt / k.travel;
    if (jn > 0.4 && k.p < 0.55) k.early = true;
    if (k.p > 0.5 && input.cam && input.face && input.motion > 0.5)
      k.wobble = true;
    if (k.p >= 0.7) k.peakPre = Math.max(k.peakPre, jn);
    if (k.p >= 1) {
      k.p = 1;
      k.phase = "judge";
      k.lateT = 0.7;
    }
    return;
  }
  if (k.phase === "judge") {
    k.peakPost = Math.max(k.peakPost, jn);
    k.lateT -= dt;
    const need = k.bite === 2 ? 0.7 : 0.4;
    if (k.peakPost >= need || k.lateT <= 0) resolveBite();
    return;
  }
  if (k.phase === "fakeEnd") {
    k.outT -= dt;
    if (k.outT <= 0) {
      k.phase = "approach";
      setBite();
    }
    return;
  }
  if (k.phase === "chew" || k.phase === "wipe") {
    k.outT -= dt;
    if (k.outT <= 0) {
      k.bite++;
      if (k.bite >= 3) finishCake();
      else {
        k.phase = "approach";
        setBite();
      }
    }
  }
}
function addGaugeSmall(n) {
  D.gauge = Math.min(100, D.gauge + n);
}
function finishCake() {
  const p = D.p;
  CK = null;
  dgame = null;
  D.mood = "idle";
  D.blush = null;
  stageEnd("cake", STAGE_MIN.cake, () =>
    runScript([pl(p.L.clue[2]), pl(p.L.teleAsk)], () => beginTele()),
  );
}

/* ===== 게임 3 : 참참참 텔레파시 ===== */
const dirNow = () => (input.aim < 0.36 ? -1 : input.aim > 0.64 ? 1 : 0);
function partnerChoice(q) {
  const p = D.p;
  if (q < 4) return p.pref[q];
  return rnd(2);
}

/* ===== 고백 → 애프터 성공 ===== */
function beginConfess() {
  CF = { hold: 0, t: 0, side: 0, sn: 0, sT: 0, sh: 0 };
  dgame = "confess";
  gstate = "play";
}
function updateConfess(dt) {
  const f = CF;
  f.t += dt;
  if (smiling()) f.hold += dt;
  else f.hold = Math.max(0, f.hold - dt * 1.5);
  const sd = input.cam
    ? input.face
      ? input.aim < 0.34
        ? -1
        : input.aim > 0.66
          ? 1
          : 0
      : 0
    : dirNow(); // 고개를 왼쪽 · 오른쪽 · 왼쪽 … 3번 저으면 거절
  if (sd && sd !== f.side) {
    f.side = sd;
    f.sn++;
    f.sT = 0;
  }
  f.sT += dt;
  if (f.sn && f.sT > 1.4) {
    f.sn = 0;
    f.side = 0;
  }
  f.sh += (Math.min(1, f.sn / 3) - f.sh) * Math.min(1, dt * 10);
  if (f.hold >= 1.0) acceptConfess();
  else if (f.sn >= 3) declineConfess();
}
const DECLINE = {
  play: [
    "어… 거절이에요? ㅋㅋ 아쉽지만 솔직해서 좋아요.",
    "오늘 진짜 재밌었어요. 다음엔 친구로라도 봐요!",
    "(시우가 웃으며 손을 흔들고 카페를 나간다)",
  ],
  sweet: [
    "…아, 알겠어요. 말해줘서 고마워요.",
    "오늘 정아 씨랑 얘기해서 정말 좋았어요. 잘 지내요.",
    "(은우가 조용히 인사하고 일어나 카페를 나간다)",
  ],
  stoic: [
    "…알겠어요.",
    "…솔직하게 말해줘서 고마워요. 오늘 즐거웠어요.",
    "(태오가 말없이 코트를 들고 카페를 나간다)",
  ],
  cool: [
    "그렇군요. …쿨하게 받아들일게요.",
    "그래도 오늘 꽤 즐거웠어요. 조심히 가요.",
    "(도현이 뒤돌아 걸어 나간다)",
  ],
};
function declineConfess() {
  CF = null;
  dgame = null;
  gstate = "idle";
  D.refused = true;
  D.failAt = "decline";
  beginLeave("decline");
}

/* ===== 앨범 / 포토부스 상태 ===== */
let albumTab = "cards",
  albumScroll = 0,
  albumMax = 0;
const avCache = {},
  imgCache = {};
function avatarCanvas(card, w, h, sc, mood) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  const x = c.getContext("2d");
  const g = x.createRadialGradient(w / 2, h * 0.3, 5, w / 2, h * 0.4, h);
  g.addColorStop(0, "#fff");
  g.addColorStop(1, "#ffc2e0");
  x.fillStyle = g;
  x.fillRect(0, 0, w, h);
  const q = (h / 134) * 0.5;
  drawChar(x, card, w / 2, h * 0.34 + 97 * PXS * q, q, {
    mood: mood || "idle",
    t: 1,
    hs: 1.7,
  });
  return c;
}
function getAv(card) {
  const k = card.id + "a";
  return avCache[k] || (avCache[k] = avatarCanvas(card, 106, 134));
}
function getImg(url) {
  let im = imgCache[url];
  if (!im) {
    im = new Image();
    im.src = url;
    imgCache[url] = im;
  }
  return im;
}

const STEPS = [
  { txt: "둘이 활짝 웃어요!", need: 0.6, test: () => smiling() },
  { txt: "서로 머리를 살짝 기대요", need: 0.5, test: () => tilting() },
  {
    txt: "서로 마주 보기",
    need: 0.8,
    test: () =>
      Math.abs(input.aim - 0.5) > 0.2 ||
      (input.cam && !input.face && performance.now() - lastCamT < 1500),
  },
  {
    txt: "상대의 포즈 따라 하기",
    need: 0.6,
    test: () => !!(booth && booth.pose && booth.pose === booth.want),
  },
];
const SHOW_T = 2.4; // 상대가 먼저 포즈를 보여주는 시간
let booth = null,
  bcv = null,
  bcx = null,
  strip = null;
function openBooth(card) {
  setScene("booth");
  booth = {
    card,
    step: 0,
    shots: [],
    hold: 0,
    cool: 0.6,
    count: 0,
    flash: 0,
    phase: "shoot",
    pose: null,
    poseKind: null,
    poseSeen: -9,
    want: Math.random() < 0.5 ? "V" : "heart",
    showT: 0,
    wrongT: 0,
    thumb: avatarCanvas(card, 100, 125),
  };
  if (input.cam) loadHands();
  if (input.cam && !input.rollC) input.rollC = input.roll;
}
function boothPose(b) {
  // 단계별 두 사람의 표정 · 고개 · 포즈
  const t = millis() / 1000,
    s = Math.min(3, b.step),
    hold = b.hold || 0,
    ok = hold > 0.3;
  if (s === 0)
    return {
      G: { t, mood: ok ? "happy" : "idle", yaw: 0.16 },
      M: { t, mood: ok ? "happy" : "idle", yaw: -0.16 },
    };
  if (s === 1) {
    const r = ok ? 0.26 : 0.1;
    return {
      G: { t, mood: "happy", yaw: 0.2, roll: -r },
      M: { t, mood: "happy", yaw: -0.2, roll: r },
    };
  }
  if (s === 2) {
    const sh = hold > 0.35;
    return {
      G: {
        t,
        mood: sh ? "shy" : "idle",
        yaw: 0.9,
        blush: sh ? 0.85 : null,
        lx: 0.9,
      },
      M: {
        t,
        mood: sh ? "shy" : "idle",
        yaw: -0.9,
        blush: sh ? 0.85 : null,
        lx: -0.9,
      },
    };
  }
  const pz = b.showT >= SHOW_T ? b.pose || null : null; // 정아(나)는 따라 할 때만 포즈, 상대는 처음부터 포즈를 보여줘요
  return {
    G: {
      t,
      mood: "happy",
      yaw: 0.22,
      roll: -0.07,
      pose: pz,
      poseSx: -1,
      wink: pz === "V" ? 1 : 0,
    },
    M: { t, mood: "happy", yaw: -0.22, roll: 0.07, pose: b.want, poseSx: 1 },
  };
}
function drawBooth(c, w, h, ui) {
  const b = booth;
  if (input.cam && vid && vid.readyState >= 2 && vid.videoWidth) {
    const vw = vid.videoWidth,
      vh = vid.videoHeight,
      sc = Math.max(w / vw, h / vh),
      dw = vw * sc,
      dh = vh * sc;
    c.save();
    c.translate(w, 0);
    c.scale(-1, 1);
    c.drawImage(vid, (w - dw) / 2, (h - dh) / 2, dw, dh);
    c.restore();
  } else {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, "#ffe3f1");
    g.addColorStop(1, "#d9cffa");
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    dots(c, 0, 0, w, h, 70, 16, "rgba(255,255,255,.7)");
  }
  const rg = c.createLinearGradient(0, h * 0.82, 0, h);
  rg.addColorStop(0, "rgba(255,200,230,0)");
  rg.addColorStop(1, "rgba(255,150,200,.45)");
  c.fillStyle = rg;
  c.fillRect(0, h * 0.82, w, h * 0.18);
  sparkle(c, w * 0.1, h * 0.12, 16, "rgba(255,255,255,.95)");
  sparkle(c, w * 0.9, h * 0.2, 12, "rgba(255,230,120,.95)");
  sparkle(c, w * 0.14, h * 0.55, 10, "rgba(255,255,255,.9)");
  heart(c, w * 0.88, h * 0.55, 14, "rgba(255,120,180,.9)");
  {
    // 상반신 샷 : 둘 다 같은 크기로 크게 (허리 위만 보이게)
    const camOn = input.cam && vid && vid.readyState >= 2 && vid.videoWidth,
      st = boothPose(b),
      tg = b.step === 2 ? 0.15 : 0.185;
    b.sep = b.sep == null ? tg : b.sep + (tg - b.sep) * 0.2;
    const ppu = h * (camOn ? 0.088 : 0.1),
      hy = h * (camOn ? 0.47 : 0.37);
    if (!camOn)
      drawChar3D(
        c,
        JEONGA,
        w * (0.5 - b.sep),
        0,
        1,
        Object.assign({ ppu, hy }, st.G),
      );
    drawChar(
      c,
      b.card,
      camOn ? w * 0.75 : w * (0.5 + b.sep),
      0,
      1,
      Object.assign({ ppu, hy }, st.M),
    );
    if (b.step >= 3 || b.phase === "done")
      for (let i = 0; i < 3; i++)
        heart(
          c,
          w * 0.5 + (i - 1) * 30,
          h * 0.27 - ((millis() / 14 + i * 36) % 70) + 30,
          9 + i * 2,
          "rgba(255,70,140,.9)",
        );
  }
  if (b.step === 2 && b.hold > 0.35)
    for (let i = 0; i < 3; i++)
      heart(
        c,
        w * 0.5 + Math.sin(millis() / 300 + i) * 16 + (i - 1) * 26,
        h * 0.5 - ((millis() / 9 + i * 60) % 150),
        10 + i * 2,
        "rgba(255,60,130,.85)",
      );
  if (ui) {
    c.fillStyle = "rgba(255,255,255,.92)";
    rr(c, 16, 14, w - 32, 44, 16);
    c.fill();
    c.strokeStyle = "#ff8fbf";
    c.lineWidth = 3;
    c.stroke();
    c.fillStyle = "#c13b7d";
    c.font = `24px ${FONT}`;
    c.textAlign = "center";
    c.fillText(
      b.phase === "done"
        ? "완성! 현상 중…"
        : b.step === 3
          ? b.showT < SHOW_T
            ? `${b.card.name}님이 포즈를 보여줘요!`
            : `4/4  똑같이 따라 해요!`
          : `${Math.min(b.step + 1, 4)}/4  ${STEPS[b.step].txt}`,
      w / 2,
      46,
    );
    c.textAlign = "left";
    if (b.phase === "shoot" && b.cool <= 0) {
      const st = STEPS[b.step];
      if (st.auto) {
        c.fillStyle = "rgba(255,79,143,.9)";
        c.font = `90px ${FONT}`;
        c.textAlign = "center";
        c.fillText(Math.max(1, Math.ceil(b.count)), w / 2, h * 0.45);
        c.textAlign = "left";
      } else {
        if (b.step === 3 && b.showT < SHOW_T) {
          /* 보여주는 동안엔 링 없음 */
        } else if (b.step === 3 && b.wrongT > 0) {
          c.fillStyle = "rgba(255,255,255,.92)";
          rr(c, w / 2 - 170, h * 0.5 + 70, 340, 44, 22);
          c.fill();
          c.fillStyle = "#c13b7d";
          c.font = `22px ${FONT}`;
          c.textAlign = "center";
          c.fillText("다른 포즈예요! 다시 해요", w / 2, h * 0.5 + 100);
          c.textAlign = "left";
        }
        if (!(b.step === 3 && b.showT < SHOW_T)) {
          c.strokeStyle = "rgba(255,255,255,.9)";
          c.lineWidth = 12;
          c.beginPath();
          c.arc(w / 2, h * 0.5, 50, 0, 7);
          c.stroke();
          c.strokeStyle = "#ff4f8f";
          c.lineWidth = 8;
          c.beginPath();
          c.arc(
            w / 2,
            h * 0.5,
            50,
            -Math.PI / 2,
            -Math.PI / 2 + clamp(b.hold / st.need, 0, 1) * Math.PI * 2,
          );
          c.stroke();
        }
      }
    }
    if (b.flash > 0) {
      c.fillStyle = `rgba(255,255,255,${b.flash})`;
      c.fillRect(0, 0, w, h);
    }
  }
}
function updateBooth(dt) {
  const b = booth;
  if (!b || b.phase !== "shoot") return;
  if (b.flash > 0) b.flash = Math.max(0, b.flash - dt * 2.2);
  if (b.cool > 0) {
    b.cool -= dt;
    if (b.cool <= 0 && STEPS[b.step].auto) b.count = 4;
    return;
  }
  const st = STEPS[b.step];
  if (b.step === 3) {
    b.showT += dt;
    if (b.wrongT > 0) b.wrongT -= dt;
    if (b.showT < SHOW_T) {
      b.hold = 0;
      b.pose = null;
      return;
    } // 상대가 먼저 포즈를 보여주는 중
    if (input.cam && handLM) {
      readHands(b);
      b.pose = millis() / 1000 - b.poseSeen < 0.45 ? b.poseKind : null;
    }
    if (b.pose && b.pose !== b.want) b.wrongT = Math.max(b.wrongT, 0.3);
  }
  if (st.auto) {
    b.count -= dt;
    if (b.count <= 0) shoot();
  } else {
    if (st.test()) b.hold += dt;
    else b.hold = Math.max(0, b.hold - dt * 2);
    if (b.hold >= st.need) shoot();
  }
}
function shoot() {
  const b = booth;
  if (!b || b.phase !== "shoot") return;
  sfx("shutter");
  const o = document.createElement("canvas");
  o.width = 512;
  o.height = 636;
  drawBooth(o.getContext("2d"), 512, 636, false);
  b.shots.push(o);
  b.flash = 1;
  b.cool = 1.0;
  b.hold = 0;
  b.step++;
  if (b.step >= 4) {
    b.phase = "done";
    setTimeout(finishStrip, 900);
  }
}
function manualShot() {
  if (
    scene === "booth" &&
    booth &&
    booth.phase === "shoot" &&
    booth.cool <= 0 &&
    !modal
  ) {
    if (booth.step === 3) {
      if (booth.showT < SHOW_T) return;
      booth.pose = booth.want;
    }
    shoot();
  }
}
function setBoothPose(k) {
  if (
    scene === "booth" &&
    booth &&
    booth.step === 3 &&
    booth.phase === "shoot" &&
    booth.showT >= SHOW_T
  ) {
    booth.pose = k;
    booth.poseKind = k;
    booth.poseSeen = millis() / 1000 + 999;
    if (k !== booth.want) booth.wrongT = 1.2;
  }
}
function toGray(cv) {
  const c = document.createElement("canvas");
  c.width = cv.width;
  c.height = cv.height;
  const x = c.getContext("2d");
  x.drawImage(cv, 0, 0);
  const d = x.getImageData(0, 0, c.width, c.height),
    p = d.data;
  for (let i = 0; i < p.length; i += 4) {
    const v = p[i] * 0.3 + p[i + 1] * 0.59 + p[i + 2] * 0.11;
    p[i] = p[i + 1] = p[i + 2] = v;
  }
  x.putImageData(d, 0, 0);
  return c;
}
const STRIP_L = (() => {
  const fw = 300,
    fh = Math.round((fw * 636) / 512),
    pad = 16,
    tp = 74,
    bt = 92;
  return {
    fw,
    fh,
    pad,
    tp,
    bt,
    Wd: fw * 2 + pad * 3,
    Ht: tp + fh * 2 + pad * 3 + bt,
  };
})();
function paintStrip(x, shots, card, bw, cur) {
  // 인생네컷 프레임 그리기 (cur = 지금 찍을 칸 번호 : 부스 미리보기용)
  const { fw, fh, pad, tp, Wd, Ht } = STRIP_L;
  x.fillStyle = lg(x, 0, 0, Wd, Ht, [
    [0, "#ffd0e8"],
    [0.5, "#e6d9ff"],
    [1, "#ffc2dd"],
  ]);
  x.fillRect(0, 0, Wd, Ht);
  dots(x, 0, 0, Wd, Ht, 40, 7, "rgba(255,255,255,.6)");
  x.textAlign = "center";
  x.font = `34px ${FONT}`;
  x.fillStyle = "#fff";
  x.strokeStyle = "#e0589a";
  x.lineWidth = 5;
  x.lineJoin = "round";
  x.strokeText("♥ LOVE BOOTH ♥", Wd / 2, 48);
  x.fillText("♥ LOVE BOOTH ♥", Wd / 2, 48);
  for (let i = 0; i < 4; i++) {
    const s = shots[i],
      px = pad + (i % 2) * (fw + pad),
      py = tp + Math.floor(i / 2) * (fh + pad);
    x.fillStyle = "#fff";
    rr(x, px - 6, py - 6, fw + 12, fh + 12, 14);
    x.fill();
    if (s) {
      x.save();
      rr(x, px, py, fw, fh, 10);
      x.clip();
      x.drawImage(bw ? toGray(s) : s, px, py, fw, fh);
      x.restore();
    } else {
      x.fillStyle = cur === i ? "#fff3b8" : "#fbf6ff";
      rr(x, px, py, fw, fh, 10);
      x.fill();
      heart(
        x,
        px + fw / 2,
        py + fh / 2 - 4,
        44,
        cur === i ? "#ffb3d6" : "#f1e3f6",
      );
      x.fillStyle = cur === i ? "#e0589a" : "#cdbbe0";
      x.font = `44px ${FONT}`;
      x.textAlign = "center";
      x.fillText(String(i + 1), px + fw / 2, py + fh - 36);
    }
  }
  x.fillStyle = "#c13b7d";
  x.font = `26px ${FONT}`;
  x.textAlign = "center";
  x.fillText(`정아 ♥ ${card.name}  ${heartsOf(card.mine)}`, Wd / 2, Ht - 48);
  x.font = `16px ${FONT}`;
  x.fillStyle = "#7b64c9";
  x.fillText(
    `${new Date().toLocaleDateString("ko-KR")} · 정아의 소개팅 인생네컷`,
    Wd / 2,
    Ht - 22,
  );
}
function composeStrip(shots, card, bw) {
  const { Wd, Ht } = STRIP_L,
    c = document.createElement("canvas");
  c.width = Wd;
  c.height = Ht;
  paintStrip(c.getContext("2d"), shots, card, bw, -1);
  return c;
}
function finishStrip() {
  const b = booth;
  if (!b) return;
  sfx("win");
  const cv = composeStrip(b.shots, b.card, false),
    url = cv.toDataURL("image/jpeg", 0.85);
  photos.unshift({
    id: Date.now(),
    cardId: b.card.id,
    url,
    date: new Date().toLocaleDateString("ko-KR"),
    card: {
      name: b.card.name,
      mine: b.card.mine != null ? b.card.mine : null,
      diary: b.card.diary,
      line: b.card.line,
      date: b.card.date,
      memo: b.card.memo || "",
    },
  });
  photos = photos.slice(0, 10);
  while (!store.set("crush2_photos", photos) && photos.length > 1) photos.pop();
  showStrip(cv, url, b.card, true);
}
function showStrip(src, url, card, fresh) {
  strip = { src, url, card, fresh, flip: false, a: 0, bw: false };
  modal = "strip";
}
function download() {
  if (!strip) return;
  const a = document.createElement("a");
  a.href = strip.url;
  a.download = "jeonga-couple-photo.jpg";
  document.body.appendChild(a);
  a.click();
  a.remove();
}
function toggleBw() {
  if (!strip || !strip.fresh || !booth) return;
  strip.bw = !strip.bw;
  const cv = composeStrip(booth.shots, booth.card, strip.bw);
  strip.src = cv;
  strip.url = cv.toDataURL("image/jpeg", 0.85);
}

/* ===== 장면 그리기 ===== */
function drawTopbar() {
  ctx.fillStyle = lg(ctx, 0, 0, 0, 38, [
    [0, "#ff9fcb"],
    [0.5, "#ff6fae"],
    [1, "#e84a8f"],
  ]);
  ctx.fillRect(0, 0, W, 38);
  ctx.fillStyle = "rgba(255,255,255,.35)";
  ctx.fillRect(0, 0, W, 14);
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 36, W, 2);
  [5, 8, 11, 14].forEach((h, i) => {
    ctx.fillStyle = "#fff";
    ctx.fillRect(16 + i * 5, 26 - h, 3, h);
  });
  txtStroke("LOVE BOOTH", 48, 27, 19, "#fff", "#c93a7e", 4);
  iconBtn(
    sfxOn ? "speaker" : "speakerOff",
    824,
    5,
    38,
    28,
    () => {
      sfxOn = !sfxOn;
      store.set("crush2_sfx", sfxOn);
      if (sfxOn) sfx("pop");
    },
    sfxOn ? "소리 끄기" : "소리 켜기",
    "si",
  );
  if (scene !== "home" && scene !== "entry")
    iconBtn("home", 956, 5, 38, 28, () => setScene("home"), "홈", "si");
  if (scene !== "entry") {
    iconBtn("target", 912, 5, 38, 28, () => calibrate(), "정면 맞추기", "lv");
    iconBtn(
      "camera",
      868,
      5,
      38,
      28,
      camFromBar,
      input.cam ? "카메라 켜짐" : "카메라 켜기",
      "si",
      input.cam,
    );
  }
}
/* ===== 입장 화면 : 장미 + 레이스 그림 위에 제목과 버튼을 오른쪽 아래로 ===== */
let bgImg = null,
  entryImg = null;
function loadFileImg(name, keepInPage) {
  // 이미지 파일 (index.html 옆에 둔 파일) 을 이름으로 불러와요
  const im = new Image();
  im.onerror = () => {
    console.warn(name + " 파일을 못 찾았어요");
  };
  im.src = encodeURI(name);
  if (keepInPage) {
    im.style.cssText =
      "position:fixed;left:0;top:0;width:2px;height:2px;opacity:0;pointer-events:none;z-index:-1";
    document.body.appendChild(im);
  } // 움직이는 gif 가 계속 재생되게
  return im;
}
const imgOk = (im) => im && im.complete && im.naturalWidth > 0;
function drawEntry(t) {
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, W, H);
  const use = imgOk(entryImg) ? entryImg : null;
  if (use)
    ctx.drawImage(use, 0, 38, W, (W * use.naturalHeight) / use.naturalWidth);
  else {
    ctx.fillStyle = lg(ctx, 0, 38, 0, H, [
      [0, "#ffb3d6"],
      [0.6, "#ffe3f1"],
      [1, "#fff"],
    ]);
    ctx.fillRect(0, 38, W, H);
  }
  // 반짝이 (그림 위에 한 겹 더)
  [
    [120, 120],
    [260, 92],
    [420, 150],
    [560, 104],
    [690, 150],
    [900, 90],
    [60, 250],
    [330, 230],
    [820, 240],
    [610, 250],
    [150, 330],
    [470, 300],
  ].forEach(([x, y], i) => {
    const k = Math.max(0, Math.sin(t * 2.4 + i * 1.7));
    if (k > 0.05) sparkle(ctx, x, y, 5 + k * 11, "rgba(255,255,255,.95)");
  });
  // 제목 : 오른쪽 아래
  ctx.save();
  ctx.font = `60px ${FONT}`;
  ctx.textAlign = "center";
  ctx.lineJoin = "round";
  const word = "LOVE BOOTH",
    ws = [...word].map((ch) => ctx.measureText(ch).width),
    tw = ws.reduce((a, b) => a + b, 0) + 2 * (word.length - 1);
  let px = 765 - tw / 2;
  [...word].forEach((ch, i) => {
    const x = px + ws[i] / 2,
      y = 462 + Math.sin(t * 2.4 + i * 0.7) * 4;
    px += ws[i] + 2;
    ctx.save();
    ctx.translate(x, y);
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 20;
    for (let d = 6; d >= 0; d -= 2) ctx.strokeText(ch, 0, d);
    ctx.strokeStyle = "#c42672";
    ctx.lineWidth = 11;
    for (let d = 6; d >= 0; d -= 2) ctx.strokeText(ch, 0, d);
    ctx.fillStyle = lg(ctx, 0, -50, 0, 6, [
      [0, "#ffb3d4"],
      [0.5, "#ff5fa6"],
      [1, "#ff2f86"],
    ]);
    ctx.fillText(ch, 0, 0);
    ctx.restore();
  });
  ctx.restore();
  gbtn(
    entryBusy ? "카메라 켜는 중…" : "입장",
    635,
    508,
    260,
    56,
    () => enterWithCam(),
    "pk",
    25,
  );
  txtStroke(entryNote, 500, 594, 14, "#fff", "#c93a7e", 4, "center");
}
function obj(x, y, w, h, rot, drawFn, click, label, kind) {
  const hv = hov(x, y, w, h);
  ctx.save();
  ctx.translate(x + w / 2, y + h / 2 + (hv ? -8 : 0));
  ctx.rotate((rot * Math.PI) / 180);
  if (hv) {
    ctx.shadowColor = "rgba(255,255,255,.95)";
    ctx.shadowBlur = 18;
    ctx.scale(1.05, 1.05);
  }
  ctx.translate(-w / 2, -h / 2);
  drawFn();
  ctx.restore();
  addHit(x, y, w, h, click);
  pill(label, x + w / 2, y + h + (hv ? -8 : 0) + 16, kind);
}
function drawHome(t) {
  ctx.drawImage(roomBg, 0, 0);
  // 프로필 카드 (Name / Stamp / Mood / Memo — 옛날 미니미 다이어리 스타일)
  ctx.save();
  ctx.translate(18, 56);
  ctx.transform(0.97, -0.035, 0, 1, 0, 0);
  ctx.fillStyle = "rgba(60,0,40,.4)";
  rr(ctx, 7, 10, 236, 372, 18);
  ctx.fill();
  ctx.fillStyle = "#fff";
  rr(ctx, 0, 0, 236, 372, 18);
  ctx.fill();
  ctx.strokeStyle = "#e0287f";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.fillStyle = "#ff4fa3";
  rr(ctx, 0, 0, 92, 24, 12);
  ctx.fill();
  txtStroke(
    (() => {
      const d = new Date();
      return (
        d.getMonth() +
        1 +
        "/" +
        d.getDate() +
        " (" +
        "일월화수목금토"[d.getDay()] +
        ")"
      );
    })(),
    46,
    18,
    14,
    "#fff",
    "#b83479",
    2.5,
    "center",
  );
  drawJeonga(ctx, 134, 310, 272, t, false, jeongaLive(152, 150));
  const lab = (en, ko, y) => {
    txt(en, 12, y, 25, "#ff5fa6");
    txt(ko, 14, y + 12, 9, "#d4207a");
  };
  const mood = cards.length
    ? ["두근두근", "설렘 폭발", "연애 중?", "행복함"][cards.length % 4]
    : "소개팅 앞두고 떨림";
  lab("Name", "이 름", 56);
  txt("정아", 14, 92, 20, "#5a2a45");
  lab("Mood", "기 분", 134);
  txt(ellip(mood, 150, 16), 14, 170, 16, "#5a2a45");
  txt(`애프터 성공 ${cards.length}명`, 14, 198, 12, "#8a5a75");
  txt(`네컷 ${photos.length}장`, 14, 216, 12, "#8a5a75");
  lab("Memo", "메 모", 306);
  ctx.fillStyle = "#fff";
  rr(ctx, 8, 330, 220, 34, 8);
  ctx.fill();
  ctx.strokeStyle = "#ffa0b8";
  ctx.lineWidth = 2;
  ctx.stroke();
  txt("게임에서라도 연애 성공할 거야!", 118, 352, 13, "#5a2a45", "center");
  ctx.restore();
  // 소개팅 초대장
  obj(
    284,
    58,
    236,
    332,
    -3,
    () => {
      ctx.fillStyle = "rgba(120,40,90,.3)";
      rr(ctx, 6, 10, 236, 332, 10);
      ctx.fill();
      ctx.fillStyle = lg(ctx, 0, 0, 236, 332, [
        [0, "#ffe0f0"],
        [0.5, "#ffaed3"],
        [1, "#ff7bb8"],
      ]);
      rr(ctx, 0, 0, 236, 332, 10);
      ctx.fill();
      ctx.strokeStyle = "#d41f78";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.setLineDash([6, 5]);
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2.5;
      rr(ctx, 10, 10, 216, 312, 6);
      ctx.stroke();
      ctx.setLineDash([]);
      txtStroke("♥ INVITATION ♥", 118, 56, 22, "#fff", "#b01662", 5, "center");
      ctx.save();
      rr(ctx, 26, 74, 184, 112, 12);
      ctx.clip();
      ctx.fillStyle = lg(ctx, 0, 74, 0, 186, [
        [0, "#ffe3f1"],
        [1, "#d9cffa"],
      ]);
      ctx.fillRect(26, 74, 184, 112);
      dots(ctx, 26, 74, 184, 112, 24, 5, "rgba(255,255,255,.75)");
      ctx.restore();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      rr(ctx, 26, 74, 184, 112, 12);
      ctx.stroke();
      heart(ctx, 118, 130, 30, "#ff4f8f");
      heart(ctx, 76, 150, 11, "#ff9bc9");
      heart(ctx, 162, 106, 12, "#ffc3dd");
      txt("정아의", 118, 222, 16, "#6a1f4a", "center");
      txtStroke("소개팅", 118, 262, 40, "#e0287f", "#fff", 6, "center");
      txt("sweet café · 오늘 7시", 118, 292, 15, "#4a1236", "center");
      txt("인서가 보냈어요 ♡", 118, 314, 13, "#8a1650", "center");
      ctx.fillStyle = "rgba(255,200,230,.85)";
      ctx.save();
      ctx.translate(118, -2);
      ctx.rotate(-0.05);
      ctx.fillRect(-40, -12, 80, 24);
      ctx.restore();
    },
    () => openLetter(),
    "💌 편지 열어보기",
    "pk",
  );
  // 책상
  ctx.fillStyle = lg(ctx, 0, 392, 0, 452, [
    [0, "#ffeaf5"],
    [1, "#ffb0d6"],
  ]);
  ctx.beginPath();
  ctx.moveTo(520 + 470 * 0.05, 392);
  ctx.lineTo(520 + 470 * 0.95, 392);
  ctx.lineTo(990, 452);
  ctx.lineTo(520, 452);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = "#a02a6a";
  rr(ctx, 520, 460, 470, 128, 14);
  ctx.fill();
  ctx.fillStyle = lg(ctx, 0, 452, 0, 580, [
    [0, "#ff9fcc"],
    [1, "#e0589a"],
  ]);
  rr(ctx, 520, 452, 470, 128, 14);
  ctx.fill();
  {
    const best = winkRank().reduce((m, r) => Math.max(m, r.score), 0);
    obj(
      538,
      486,
      132,
      56,
      0,
      () => {
        ctx.fillStyle = lg(ctx, 0, 0, 0, 56, [
          [0, "#ff9fcb"],
          [1, "#e0287f"],
        ]);
        rr(ctx, 0, 0, 132, 56, 10);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        drawIcon("wink", 26, 26, 24, "#ffd45e", "#a0145a");
        txtStroke("WINK!", 80, 26, 19, "#fff", "#a0145a", 4, "center");
        if (best) txt(`내 최고 ${best}회`, 66, 46, 11.5, "#fff", "center");
      },
      () => setScene("wink"),
      "😉 윙크 랭킹",
      "pk",
    );
    obj(
      692,
      486,
      132,
      56,
      0,
      () => {
        ctx.fillStyle = lg(ctx, 0, 0, 0, 56, [
          [0, "#ff9fd0"],
          [0.5, "#e0589a"],
          [1, "#7d6bd8"],
        ]);
        rr(ctx, 0, 0, 132, 56, 10);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        txtStroke("CLAP or SLAP", 66, 26, 16.5, "#fff", "#8a1f66", 4, "center");
        txt(
          slapCount() ? `만난 상대 ${slapCount()}명` : "박수? 싸대기?",
          66,
          46,
          11.5,
          "#fff",
          "center",
        );
      },
      () => setScene("slap"),
      "👏 CLAP or SLAP",
      "lv",
    );
    obj(
      846,
      486,
      132,
      56,
      0,
      () => {
        ctx.fillStyle = lg(ctx, 0, 0, 0, 56, [
          [0, "#ffe27a"],
          [1, "#ff9f2e"],
        ]);
        rr(ctx, 0, 0, 132, 56, 10);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2.5;
        ctx.stroke();
        txtStroke(
          "근데 있잖아....",
          66,
          28,
          16,
          "#fff",
          "#b8600a",
          4,
          "center",
        );
        txt("정아의 말버릇", 66, 46, 11.5, "#fff", "center");
      },
      () => openAsk(),
      "🎁 근데 있잖아....",
      "si",
    );
  }
  // 폰
  obj(
    580,
    252,
    66,
    150,
    6,
    () => {
      // 포토부스 아이콘 : 인생네컷 프레임 그림 (598.jpg)
      const im = boothIcon();
      if (im) {
        ctx.save();
        ctx.shadowColor = "rgba(120,20,80,.4)";
        ctx.shadowBlur = 8;
        ctx.shadowOffsetY = 4;
        const h = 148,
          w = (h * im.width) / im.height;
        ctx.drawImage(im, (66 - w) / 2, 1, w, h);
        ctx.restore();
      } else {
        ctx.fillStyle = "#ffb3d0";
        rr(ctx, 8, 0, 50, 148, 6);
        ctx.fill();
        ctx.fillStyle = "#fff";
        [8, 54, 100].forEach((y) => {
          rr(ctx, 14, y + 2, 38, 40, 3);
          ctx.fill();
        });
      }
    },
    () => {
      if (!cards.length) toast("먼저 소개팅에 성공해야 사진을 찍을 수 있어요!");
      else openBooth(cards[0]);
    },
    "📸 포토부스",
    "si",
  );
  // 앨범
  obj(
    684,
    328,
    150,
    86,
    0,
    () => {
      ctx.fillStyle = "#8d8bb0";
      rr(ctx, 5, 7, 150, 86, 10);
      ctx.fill();
      ctx.fillStyle = lg(ctx, 0, 0, 150, 86, [
        [0, "#c9c6ee"],
        [1, "#8a86c4"],
      ]);
      rr(ctx, 0, 0, 150, 86, 10);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
      for (let i = 0; i < 5; i++) {
        ctx.fillStyle = "#9a98bb";
        rr(ctx, 12, 6 + i * 16, 14, 8, 4);
        ctx.fill();
      }
      ctx.fillStyle = lg(ctx, 34, 8, 142, 78, [
        [0, "#ff6fae"],
        [1, "#9b7bff"],
      ]);
      rr(ctx, 34, 8, 108, 70, 8);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.stroke();
      txtStroke("♥ ALBUM", 88, 50, 20, "#fff", "#a0306f", 3, "center");
      ctx.fillStyle = "rgba(255,255,255,.4)";
      rr(ctx, 38, 12, 100, 20, 8);
      ctx.fill();
    },
    () => setScene("album"),
    "📒 애프터 앨범",
    "lv",
  );
  ctx.fillStyle = lg(ctx, 0, 316, 0, 342, [
    [0, "#ff9bc9"],
    [1, "#e0287f"],
  ]);
  ctx.beginPath();
  ctx.arc(828, 330, 13, 0, 7);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.stroke();
  txt(String(cards.length), 828, 336, 14, "#fff", "center");
  // 메모장
  obj(
    852,
    342,
    112,
    72,
    -5,
    () => {
      ctx.fillStyle = "rgba(150,60,110,.35)";
      rr(ctx, 4, 6, 112, 72, 6);
      ctx.fill();
      ctx.fillStyle = lg(ctx, 0, 0, 112, 72, [
        [0, "#fff3b8"],
        [1, "#ffc6df"],
      ]);
      rr(ctx, 0, 0, 112, 72, 6);
      ctx.fill();
      ctx.strokeStyle = "#e0589a";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      txt("메모장", 8, 20, 14, "#a0145a");
      ctx.strokeStyle = "rgba(224,88,154,.6)";
      ctx.lineWidth = 1.4;
      for (let i = 0; i < 3; i++) {
        ctx.beginPath();
        ctx.moveTo(8, 38 + i * 14);
        ctx.lineTo(104, 38 + i * 14);
        ctx.stroke();
      }
      if (guest.length && guest[0].locked) padlock(56, 46, 1, "#e0589a");
      else if (guest.length)
        wrapLines(guest[0].text, 96, 11)
          .slice(0, 3)
          .forEach((l, i) => txt(l, 8, 36 + i * 14, 11, "#5a2a45"));
    },
    () => openMemo(),
    "💌 메모장",
    "si",
  );
}
function barUI(x, y, w, h, v, c1, c2, label) {
  ctx.fillStyle = "#fff";
  rr(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.strokeStyle = c1;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [
    [0, c2],
    [1, c1],
  ]);
  rr(ctx, x + 3, y + 3, Math.max(0, (w - 6) * v), h - 6, (h - 6) / 2);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.5)";
  rr(ctx, x + 5, y + 5, Math.max(0, (w - 10) * v), (h - 6) / 3, 4);
  ctx.fill();
  if (label) txt(label, x + 8, y - 5, 15, "#5a2a45");
}
function bubblePath(x, y, w, h, tailX) {
  const r = Math.min(h / 2, 78);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  if (tailX != null) {
    ctx.lineTo(tailX + 26, y + h);
    ctx.lineTo(tailX, y + h + 24);
    ctx.lineTo(tailX - 10, y + h);
  }
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}
function drawDialog() {
  const s = script[si];
  if (!s) return;
  const x = 24,
    y = 424,
    w = 952,
    h = 152,
    friend = s.who === "인서",
    who = s.who || (D && D.p ? D.p.name : "");
  ctx.save();
  ctx.shadowColor = "rgba(120,30,80,.4)";
  ctx.shadowBlur = 22;
  ctx.shadowOffsetY = 8;
  ctx.fillStyle = "#fff";
  bubblePath(x, y, w, h, null);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [
    [0, "#fff"],
    [0.78, "#fff"],
    [1, friend ? "#efe9ff" : "#ffeef6"],
  ]);
  bubblePath(x, y, w, h, null);
  ctx.fill();
  ctx.strokeStyle = friend ? "#b9a6f0" : "#ff8fbf";
  ctx.lineWidth = 4;
  bubblePath(x, y, w, h, null);
  ctx.stroke();
  ctx.save();
  ctx.globalAlpha = 0.45;
  ctx.strokeStyle = friend ? "#d8cdf7" : "#ffd0e4";
  ctx.lineWidth = 2;
  ctx.translate(x + 7, y + 7);
  ctx.scale((w - 14) / w, (h - 14) / h);
  bubblePath(0, 0, w, h, null);
  ctx.stroke();
  ctx.restore();
  ctx.font = `17px ${FONT}`;
  const tgw = ctx.measureText((friend ? "📱 " : "") + who).width + 40;
  ctx.fillStyle = friend ? "#9a8fe0" : "#ff5fa6";
  rr(ctx, x + 40, y - 16, tgw, 32, 16);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.stroke();
  txt(
    (friend ? "📱 " : "") + who,
    x + 40 + tgw / 2,
    y + 6,
    17,
    "#fff",
    "center",
  );
  const full = s.text,
    n = Math.min(full.length, Math.floor((millis() - dlgT0) / 34));
  dlgDone = n >= full.length;
  const ls = wrapLines(full, w - 170, 28);
  let left = n;
  ls.slice(0, 3).forEach((l, i) => {
    const part = l.slice(0, Math.max(0, left));
    left -= l.length;
    txt(
      part,
      x + 70,
      y + 58 + i * 38 + (ls.length < 3 ? 12 : 0),
      28,
      "#3f2436",
    );
  });
  addHit(x, y, w, h, dlgClick);
  txt(
    "Skip ▸",
    x + w - 100,
    y + 30,
    14,
    hov(x + w - 114, y + 12, 80, 26) ? "#e0287f" : "#b79fb0",
  );
  addHit(x + w - 114, y + 12, 80, 26, () => {
    si = script.length;
    showStep();
  });
  if (dlgDone) {
    const by = y + h - 36 + Math.sin(millis() / 180) * 4,
      bx = x + w - 62;
    ctx.fillStyle = "#ff6fae";
    ctx.beginPath();
    ctx.moveTo(bx - 11, by - 7);
    ctx.lineTo(bx + 11, by - 7);
    ctx.lineTo(bx, by + 8);
    ctx.closePath();
    ctx.fill();
  }
}

/* ===== 공통 그리기 도우미 ===== */
const eob = (x) => {
  const c1 = 1.70158;
  return 1 + (c1 + 1) * Math.pow(x - 1, 3) + c1 * Math.pow(x - 1, 2);
};
function cupcake(c, x, y, s) {
  c.save();
  c.translate(x, y);
  c.scale(s, s);
  c.fillStyle = "#ffe0a8";
  c.beginPath();
  c.moveTo(-22, -4);
  c.lineTo(22, -4);
  c.lineTo(16, 24);
  c.lineTo(-16, 24);
  c.closePath();
  c.fill();
  c.strokeStyle = "#e8a860";
  c.lineWidth = 2;
  c.stroke();
  c.strokeStyle = "rgba(232,168,96,.7)";
  c.lineWidth = 2;
  for (const d of [-10, -3, 4, 11]) {
    c.beginPath();
    c.moveTo(d, -2);
    c.lineTo(d * 0.7, 23);
    c.stroke();
  }
  c.fillStyle = "#ff9fc7";
  c.strokeStyle = "#e0589a";
  c.lineWidth = 2;
  for (const [cy, rw] of [
    [-6, 26],
    [-17, 19],
    [-27, 12],
  ]) {
    c.beginPath();
    c.ellipse(0, cy, rw, 9, 0, 0, 7);
    c.fill();
    c.stroke();
  }
  c.fillStyle = "#ff3f6c";
  c.beginPath();
  c.arc(0, -40, 7, 0, 7);
  c.fill();
  c.strokeStyle = "#b8203f";
  c.lineWidth = 1.5;
  c.stroke();
  c.fillStyle = "rgba(255,255,255,.7)";
  c.beginPath();
  c.arc(-2.5, -42, 2, 0, 7);
  c.fill();
  c.restore();
}
function topBubble(tt, y, maxW) {
  y = y || 88;
  ctx.font = `20px ${FONT}`;
  const tw = Math.min(maxW || 820, ctx.measureText(tt).width + 64),
    bx0 = W / 2 - tw / 2;
  ctx.save();
  ctx.shadowColor = "rgba(120,30,80,.3)";
  ctx.shadowBlur = 14;
  ctx.shadowOffsetY = 5;
  ctx.fillStyle = "#fff";
  bubblePath(bx0, y, tw, 48, null);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#fff";
  bubblePath(bx0, y, tw, 48, null);
  ctx.fill();
  ctx.strokeStyle = "#ff9fcb";
  ctx.lineWidth = 3;
  ctx.stroke();
  txt(ellip(tt, tw - 36, 20), W / 2, y + 31, 20, "#4a2a3e", "center");
}
/* 1인칭: 정아가 앉은 자리에서 본 테이블 */
function drawTableFront(t) {
  const ty = 432;
  ctx.fillStyle = lg(ctx, 0, ty, 0, H, [
    [0, "#fffaf4"],
    [0.1, "#f9e4d8"],
    [1, "#e5b39b"],
  ]);
  ctx.beginPath();
  ctx.moveTo(0, ty + 20);
  ctx.quadraticCurveTo(500, ty - 24, 1000, ty + 20);
  ctx.lineTo(1000, H);
  ctx.lineTo(0, H);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, ty + 20);
  ctx.quadraticCurveTo(500, ty - 24, 1000, ty + 20);
  ctx.stroke();
  // 케이크 스탠드
  ctx.fillStyle = "rgba(120,60,40,.18)";
  ctx.beginPath();
  ctx.ellipse(500, ty + 4, 56, 9, 0, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.ellipse(500, ty, 48, 9, 0, 0, 7);
  ctx.fill();
  ctx.fillStyle = "#ffe3f1";
  rr(ctx, 474, ty - 28, 52, 28, 7);
  ctx.fill();
  ctx.fillStyle = "#fff";
  rr(ctx, 478, ty - 34, 44, 12, 5);
  ctx.fill();
  heart(ctx, 500, ty - 40, 7, "#ff4f8f");
  // 상대 컵
  [[690, ty - 4]].forEach(([x, y]) => {
    ctx.fillStyle = "#fff";
    ctx.beginPath();
    ctx.ellipse(x, y + 5, 26, 7, 0, 0, 7);
    ctx.fill();
    ctx.fillStyle = "#ffd2e6";
    rr(ctx, x - 15, y - 17, 30, 22, 7);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
  });
}
function drawStage(t) {
  const p = D.p,
    s = 2.4,
    k = PXS * s,
    lv = D.leave || 0,
    le = ease3(lv);
  if (lv < 1.1) {
    ctx.save();
    ctx.globalAlpha = 1 - clamp((lv - 0.5) / 0.5, 0, 1);
    drawChar(ctx, p, 500 + le * 540, 82 + 114 * k, s, {
      t,
      look: D.mood === "shy" ? (Math.sin(t * 1.5) > 0 ? 1 : -1) : 0,
      mood: D.mood || "idle",
      blush: D.blush,
      pitch: lv > 0 ? 0.22 : D.mood === "shy" ? 0.3 : null,
      yaw: lv > 0 ? Math.min(1.15, lv * 5) : null,
      hs: 1.3,
    });
    ctx.restore();
  }
  drawTableFront(t);
}
let camShownT = -1,
  camFrame = 0;
function selfFrame(F, label) {
  ctx.save();
  rr(ctx, F.x, F.y, F.w, F.h, 20);
  ctx.clip();
  if (input.cam && vid && vid.readyState >= 2 && vid.videoWidth) {
    camShownT = camFrame; // 이미 큰 내 카메라가 나오는 장면 → 작은 카메라는 숨겨요
    const vw = vid.videoWidth,
      vh = vid.videoHeight,
      sc = Math.max(F.w / vw, F.h / vh),
      dw = vw * sc,
      dh = vh * sc;
    ctx.translate(F.x + F.w, F.y);
    ctx.scale(-1, 1);
    ctx.drawImage(vid, (F.w - dw) / 2, (F.h - dh) / 2, dw, dh);
  } else {
    ctx.fillStyle = lg(ctx, 0, F.y, 0, F.y + F.h, [
      [0, "#fff"],
      [1, "#ffd6ea"],
    ]);
    ctx.fillRect(F.x, F.y, F.w, F.h);
    drawChar3D(ctx, JEONGA, F.x + F.w / 2, 0, 1, {
      t: millis() / 1000,
      mood: "happy",
      ppu: F.h * 0.19,
      hy: F.y + F.h * 0.42,
    });
  }
  ctx.restore();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 5;
  rr(ctx, F.x, F.y, F.w, F.h, 20);
  ctx.stroke();
  ctx.strokeStyle = "#ff4fa3";
  ctx.lineWidth = 3;
  rr(ctx, F.x - 4, F.y - 4, F.w + 8, F.h + 8, 23);
  ctx.stroke();
  if (label) {
    ctx.font = `13px ${FONT}`;
    const lw = ctx.measureText(label).width + 22;
    ctx.fillStyle = "#ff4fa3";
    rr(ctx, F.x + 8, F.y + 8, lw, 22, 11);
    ctx.fill();
    txt(label, F.x + 8 + lw / 2, F.y + 24, 13, "#fff", "center");
  }
}
function drawGaugeHud() {
  if (
    [
      "ilchon",
      "letter",
      "fail",
      "gauge",
      "pickline",
      "leave",
      "diary",
    ].includes(dgame)
  )
    return;
  const v = clamp(D.gShow / 100, 0, 1);
  ctx.fillStyle = "#fff";
  rr(ctx, 30, 46, 306, 26, 13);
  ctx.fill();
  ctx.strokeStyle = "#ff8fbf";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = lg(ctx, 0, 50, 0, 70, [
    [0, "#ffc3dd"],
    [1, "#ff4f8f"],
  ]);
  rr(ctx, 34, 50, Math.max(0, 298 * v), 18, 9);
  ctx.fill();
  const cx = 34 + (298 * CLEAR_SCORE) / 100;
  ctx.strokeStyle = "#8a5a75";
  ctx.lineWidth = 2;
  ctx.setLineDash([3, 3]);
  ctx.beginPath();
  ctx.moveTo(cx, 46);
  ctx.lineTo(cx, 72);
  ctx.stroke();
  ctx.setLineDash([]);
  heart(ctx, 30, 60, 15, "#ff3f86");
  txtStroke(`호감도 ${Math.round(D.gShow)}%`, 54, 65, 13, "#fff", "#c93a7e", 3);
  pops.forEach((pp) => {
    ctx.globalAlpha = clamp(pp.life, 0, 1);
    txtStroke(
      pp.t,
      440,
      74 + (1.6 - pp.life) * -14,
      18,
      "#fff",
      "#ff4f8f",
      4,
      "center",
    );
    ctx.globalAlpha = 1;
  });
}
function stepFx(dt) {
  pops.forEach((p) => (p.life -= dt));
  pops = pops.filter((p) => p.life > 0);
  bursts.forEach((b) => {
    b.life -= dt;
    b.x += b.vx * dt;
    b.y += b.vy * dt;
    b.vy += 520 * dt;
    heart(ctx, b.x, b.y, b.s * clamp(b.life, 0, 1), b.c);
  });
  bursts = bursts.filter((b) => b.life > 0);
}
function drawLids(lid) {
  if (lid < 0.02) return;
  const h = lid * (H / 2 + 14);
  ctx.save();
  ctx.fillStyle = "#2a0f1f";
  ctx.beginPath();
  ctx.moveTo(0, 0);
  ctx.lineTo(W, 0);
  ctx.lineTo(W, h);
  ctx.quadraticCurveTo(W / 2, h + 46 * lid, 0, h);
  ctx.closePath();
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, H);
  ctx.lineTo(W, H);
  ctx.lineTo(W, H - h);
  ctx.quadraticCurveTo(W / 2, H - h - 46 * lid, 0, H - h);
  ctx.closePath();
  ctx.fill();
  ctx.strokeStyle = "#ff7fb8";
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(0, h);
  ctx.quadraticCurveTo(W / 2, h + 46 * lid, W, h);
  ctx.moveTo(0, H - h);
  ctx.quadraticCurveTo(W / 2, H - h - 46 * lid, W, H - h);
  ctx.stroke();
  ctx.restore();
}

/* ===== 게임 1 화면 : 눈싸움 (정아 1인칭) ===== */
function drawStare(dt, t) {
  const s = ST,
    p = D.p,
    ev = s.ev,
    runP = s.phase === "run";
  const ent = s.phase === "count" ? clamp((3.2 - s.t) / 0.6, 0, 1) : 1;
  let z = ent < 1 ? lerp(0.25, 1, eob(ent)) : 1;
  let evz = 0;
  if (ev && ev.type === "zoom")
    evz =
      ev.age < 0.15
        ? ev.age / 0.15
        : ev.age < ev.dur
          ? 1
          : Math.max(0, 1 - (ev.age - ev.dur) / 0.4);
  z *= 1 + 0.3 * evz;
  const amp = runP ? Math.min(3, s.run * 0.35) * (1 - s.pg * 0.4) : 0;
  ctx.fillStyle = "rgba(255,238,246,.62)";
  ctx.fillRect(0, 38, W, H);
  ctx.save();
  ctx.globalAlpha = 0.3;
  ctx.strokeStyle = "#ffb3d6";
  ctx.lineWidth = 6;
  for (let i = 0; i < 20; i++) {
    const a = (i / 20) * Math.PI * 2 + t * 0.1;
    ctx.beginPath();
    ctx.moveTo(500 + Math.cos(a) * 160, 320 + Math.sin(a) * 160);
    ctx.lineTo(500 + Math.cos(a) * 900, 320 + Math.sin(a) * 900);
    ctx.stroke();
  }
  ctx.restore();
  // 상대 얼굴 (정아 눈앞에 가득)
  let lx = 0,
    ly = 0,
    pit = 0,
    yw = 0,
    rl = 0; // 상대 눈동자(lx,ly)·고개(pit,yw,rl)
  if (runP) {
    const cyc = s.run % 2.4,
      u = (cyc - 1.45) / 0.95;
    if (u > 0 && u < 1) {
      const a = u * 6.283;
      lx = Math.sin(a) * 0.95;
      ly = (1 - Math.cos(a)) * 0.5;
    } // 눈 굴리기~
    else if (p.away) lx = coolLook(s.run);
    if (s.pg < 0.45) {
      const n = 1 - s.pg / 0.45;
      lx += Math.sin(s.run * 4.1) * 0.55 * n;
      ly += Math.sin(s.run * 3.3 + 1) * 0.3 * n;
    } // 버티다 지치면 눈이 흔들림
    pit = s.pg < 0.3 ? (1 - s.pg / 0.3) * 0.12 : 0;
  }
  if (s.result === "win") {
    const e = eob(clamp((2.4 - s.endT) / 1.1, 0, 1));
    lx = -0.9 * e;
    ly = -0.85 * e;
    pit = 0.6 * e;
    yw = -0.3 * e;
    rl = -0.12 * e;
  }
  if (ev && ev.type === "tilt") {
    const te =
      ev.age < 0.3
        ? eob(ev.age / 0.3)
        : ev.age > ev.dur
          ? Math.max(0, 1 - (ev.age - ev.dur) / 0.4)
          : 1;
    rl += -ev.dir * 0.36 * te;
  }
  const kiss = ev && ev.type === "kiss" && ev.age < ev.dur,
    wink = ev && ev.type === "wink" && ev.age > 0.1 && ev.age < ev.dur ? 1 : 0;
  const pm =
    s.result === "win"
      ? "shy"
      : s.result === "lose"
        ? "happy"
        : s.provoking
          ? "funny"
          : kiss
            ? "kiss"
            : s.pg < 0.3
              ? "shy"
              : "idle";
  const bl =
    s.result === "win"
      ? 0.9
      : s.result === "lose"
        ? 0.35
        : kiss || wink
          ? 0.85
          : clamp(lerp(0.1, 0.85, (0.55 - s.pg) / 0.55), 0.1, 0.85);
  ctx.save();
  if (amp > 0.3)
    ctx.translate((Math.random() - 0.5) * amp, (Math.random() - 0.5) * amp);
  ctx.translate(500, 330);
  ctx.scale(z, z);
  ctx.translate(-500, -330);
  drawChar(ctx, p, 500, 62 + 114 * PXS * 5, 5, {
    t,
    noBlink: true,
    lx,
    ly,
    mood: pm,
    blush: bl,
    wink,
    pitch: pit,
    yaw: yw,
    roll: rl,
  });
  ctx.restore();
  const vg = ctx.createRadialGradient(500, 330, 230, 500, 330, 700);
  vg.addColorStop(0, "rgba(160,30,100,0)");
  vg.addColorStop(1, "rgba(160,30,100,.38)");
  ctx.fillStyle = vg;
  ctx.fillRect(0, 38, W, H);
  // 깜짝 이벤트 연출
  if (ev) {
    const a = ev.age;
    if (ev.type === "wink" && a < ev.dur) {
      sparkle(ctx, 596, 262, 28 + Math.sin(a * 22) * 5, "#fff");
      sparkle(ctx, 640, 226, 15, "#ffd27a");
      heart(ctx, 650, 300 - a * 36, 17, "#ff4f8f");
    }
    if (ev.type === "kiss")
      for (let i = 0; i < 3; i++) {
        const q = clamp((a - i * 0.25) / 0.9, 0, 1);
        if (q > 0 && q < 1)
          heart(
            ctx,
            500 + (i - 1) * 56,
            430 - q * 190,
            14 + q * 52,
            `rgba(255,79,143,${1 - q * 0.7})`,
          );
      }
    if (ev.type === "zoom" && a < ev.dur) {
      txtStroke("!!", 250, 230, 64, "#fff", "#ff4f8f", 9, "center");
      txtStroke("!!", 750, 230, 64, "#fff", "#ff4f8f", 9, "center");
    }
    if (ev.type === "friend") {
      const e =
          a < 0.3
            ? eob(a / 0.3)
            : a > ev.dur - 0.25
              ? clamp((ev.dur - a) / 0.25, 0, 1)
              : 1,
        bx = lerp(1020, 610, e);
      ctx.save();
      ctx.translate(bx, 392 + Math.sin(a * 14) * 2);
      ctx.fillStyle = "rgba(80,40,130,.25)";
      rr(ctx, 4, 8, 350, 98, 24);
      ctx.fill();
      ctx.fillStyle = "#fff";
      rr(ctx, 0, 0, 350, 98, 24);
      ctx.fill();
      ctx.strokeStyle = "#b9a6f0";
      ctx.lineWidth = 4;
      ctx.stroke();
      ctx.fillStyle = "#9a8fe0";
      rr(ctx, 16, -13, 92, 26, 13);
      ctx.fill();
      txt("인서", 62, 5, 14, "#fff", "center");
      wrapTxt(
        "ㅋㅋㅋㅋ 정아야 눈 깜빡이면 안 돼!! 참아!!",
        20,
        42,
        316,
        26,
        19,
        "#4a2a3e",
      );
      ctx.restore();
    }
    if (a < 0.9 && ev.type !== "flash" && ev.type !== "tilt") {
      const pp = 1 + Math.max(0, 0.5 - a) * 0.8;
      ctx.save();
      ctx.translate(500, 178);
      ctx.rotate(-0.05);
      ctx.scale(pp, pp);
      txtStroke("깜짝!", 0, 0, 44, "#fff", "#ff4f8f", 9, "center");
      ctx.restore();
    }
  }
  // 눈꺼풀 (정아가 눈을 감으면 화면도 감김)
  const tgt =
    s.why === "blink"
      ? 1
      : runP
        ? input.cam
          ? clamp((input.blink - 0.2) * 2.5, 0, 1)
          : s.armed && !spaceDown()
            ? 1
            : 0
        : 0;
  s.lid = lerp(s.lid, tgt, Math.min(1, dt * 20));
  drawLids(s.lid);
  if (s.camflash > 0) {
    ctx.fillStyle = `rgba(255,255,255,${clamp(s.camflash / 0.55, 0, 1)})`;
    ctx.fillRect(0, 0, W, H);
    if (s.camflash > 0.25)
      txtStroke("📸 찰칵!", 500, 300, 60, "#fff", "#ff4f8f", 9, "center");
  }
  if (s.flash > 0) {
    ctx.fillStyle = `rgba(255,70,90,${s.flash * 0.3})`;
    ctx.fillRect(0, 38, W, H);
  }
  // 게이지
  barUI(
    24,
    120,
    300,
    18,
    clamp(s.jg, 0, 1),
    "#ff8fbf",
    "#ffc3dd",
    "정아 버티기",
  );
  barUI(
    676,
    120,
    300,
    18,
    clamp(s.pg, 0, 1),
    "#4fb2d9",
    "#bfe6ff",
    `${p.name} 버티기`,
  );
  txtStroke(
    `${p.name} · ${p.type}`,
    500,
    112,
    16,
    "#fff",
    "#4f8fd9",
    4,
    "center",
  );
  // 정아 셀카 PIP
  const C = { x: 24, y: 396, w: 200, h: 152 };
  selfFrame(C, "나");
  const es =
    s.why === "blink"
      ? "blink"
      : !runP
        ? "wait"
        : input.cam
          ? !input.face
            ? "lost"
            : winkNow()
              ? "wink"
              : input.blink > 0.35
                ? "shut"
                : s.armed
                  ? "open"
                  : "wait"
          : spaceDown()
            ? "open"
            : s.armed
              ? "shut"
              : "press";
  const EL = {
    blink: ["😑 깜빡!", "#e0452f"],
    wait: ["👁 준비~", "#8a7fc9"],
    lost: ["❓ 얼굴이 없어요", "#8a7fc9"],
    wink: ["😉 윙크(OK)", "#e08a2f"],
    shut: ["😑 눈 감는 중", "#e0452f"],
    open: ["👁 눈 뜨는 중", "#2c9b5b"],
    press: ["⌨ Space 누르기", "#8a7fc9"],
  }[es];
  ctx.fillStyle = EL[1];
  rr(ctx, C.x + 10, C.y + C.h - 32, 140, 22, 11);
  ctx.fill();
  txt(EL[0], C.x + 80, C.y + C.h - 16, 13, "#fff", "center");
  // 안내
  let tt = "";
  if (s.phase === "count")
    tt = input.cam
      ? "눈을 뜨고 버텨요! 양쪽 눈을 한 번만 깜빡여도 바로 패배 (윙크는 OK)"
      : "Space 를 누르고 있으면 눈 뜨기 · 떼면 깜빡임(바로 패배)";
  else if (runP)
    tt = !s.armed
      ? input.cam
        ? "눈을 뜨고 시작해요!"
        : "Space 를 눌러서 눈을 떠요!"
      : s.provoking
        ? "😂 웃으면 안 돼요! 참아!"
        : s.flash > 0 && s.msg
          ? s.msg
          : "깜빡 금지!";
  else
    tt =
      s.result === "win"
        ? "승리! 눈을 못 맞추고 고개를 푹 숙였어요 ♥"
        : s.why === "blink"
          ? "앗, 깜빡… 이번 라운드는 졌어요!"
          : s.why === "away"
            ? "얼굴이 사라져서 라운드 종료!"
            : "정아 버티기 바닥… 이번 라운드는 졌다!";
  topBubble(tt, 548, 540);
  if (s.phase === "count") {
    const e = 3.2 - s.t;
    if (e < 1.5) {
      const k2 = eob(clamp(e / 0.45, 0, 1));
      ctx.save();
      ctx.translate(500, 250);
      ctx.rotate(-0.06);
      ctx.scale(k2, k2);
      txtStroke("눈싸움 대결!", 0, 0, 78, "#fff", "#ff4f8f", 13, "center");
      ctx.restore();
    }
    if (e < 0.22) {
      ctx.fillStyle = `rgba(255,255,255,${1 - e / 0.22})`;
      ctx.fillRect(0, 0, W, H);
    }
    if (e > 1.0)
      txtStroke(
        String(Math.max(1, Math.ceil(s.t))),
        500,
        410,
        110 + (s.t % 1) * 34,
        "#fff",
        "#ff4f8f",
        11,
        "center",
      );
  }
  if (s.nT > 0 && s.note && (runP || s.phase === "count")) {
    ctx.globalAlpha = clamp(s.nT / 0.3, 0, 1);
    ctx.font = `15px ${FONT}`;
    const nw = ctx.measureText(s.note).width + 36;
    ctx.fillStyle = "#8a7fc9";
    rr(ctx, 500 - nw / 2, 470, nw, 30, 15);
    ctx.fill();
    txt(s.note, 500, 491, 15, "#fff", "center");
    ctx.globalAlpha = 1;
  }
  if (s.result === "lose") {
    const e = eob(clamp((2.7 - s.endT) / 0.3, 0, 1));
    ctx.save();
    ctx.translate(500, 262);
    ctx.scale(e, e);
    ctx.rotate(-0.03);
    if (s.why === "blink") {
      txtStroke("정아 먼저 깜빡!", 0, 0, 64, "#fff", "#e0452f", 12, "center");
      txtStroke(
        `· ${s.blinkAt.toFixed(1)}초 ·`,
        0,
        66,
        46,
        "#fff",
        "#ff4f8f",
        9,
        "center",
      );
    } else
      txtStroke(
        s.why === "away" ? "얼굴이 사라졌어요" : "정아 버티기 바닥!",
        0,
        0,
        52,
        "#fff",
        "#7b64c9",
        10,
        "center",
      );
    ctx.restore();
  }
  if (s.result === "win") {
    const e = clamp((2.4 - s.endT) / 0.35, 0, 1),
      k2 = eob(e);
    ctx.save();
    ctx.translate(500, 270);
    ctx.scale(k2, k2);
    txtStroke("WIN!", 0, 0, 88, "#fff", "#ff4f8f", 12, "center");
    ctx.restore();
  }
}

/* ===== 게임 2 화면 : 아~ 해봐요 (정아 1인칭 — 포크가 눈앞으로 다가옴) ===== */

/* ===== 게임 3 화면 : 참참참 텔레파시 ===== */

/* ===== 고백 · 애프터 성공 · 실패 화면 ===== */
function drawConfess(dt, t) {
  const f = CF;
  drawStage(t);
  topBubble(
    input.cam
      ? "웃으면 좋아요 · 고개를 절레절레 저으면 거절"
      : "Space 웃기 = 좋아요 · ← → ← 로 절레절레 = 거절",
    548,
    560,
  );
  const cy = 478,
    r = 38;
  [
    [400, f.hold, "#ff4f8f", "smile", "좋아요"],
    [600, f.sh, "#8a7fc9", "shake", "거절"],
  ].forEach(([cx, v, col, ic, lab]) => {
    ctx.fillStyle = "rgba(255,255,255,.9)";
    ctx.beginPath();
    ctx.arc(cx, cy, r + 8, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "rgba(255,255,255,.95)";
    ctx.lineWidth = 12;
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, 7);
    ctx.stroke();
    ctx.strokeStyle = col;
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(
      cx,
      cy,
      r,
      -Math.PI / 2,
      -Math.PI / 2 + clamp(v, 0, 1) * Math.PI * 2,
    );
    ctx.stroke();
    drawIcon(ic, cx, cy, 34, col, "#fff");
    txtStroke(lab, cx, cy + r + 26, 17, "#fff", col, 5, "center");
  });
  for (let i = 0; i < 5; i++)
    heart(ctx, 620 + i * 40, 330 - ((t * 40 + i * 34) % 120), 11, "#ff8fc4");
  selfFrame({ x: 24, y: 396, w: 200, h: 152 }, "나");
  gbtn("💗 좋아요", 740, 452, 200, 46, () => acceptConfess(), "pk", 19);
  gbtn("거절", 740, 508, 200, 40, () => declineConfess(), "lv", 17);
}
function winBox(x, y, w, h, title) {
  ctx.fillStyle = "rgba(70,30,60,.5)";
  ctx.fillRect(0, 0, W, H);
  addHit(0, 0, W, H, () => {});
  ctx.fillStyle = "rgba(60,0,40,.35)";
  rr(ctx, x + 6, y + 14, w, h, 22);
  ctx.fill();
  ctx.fillStyle = lg(ctx, 0, y - 9, 0, y + h + 9, [
    [0, "#ff8fc4"],
    [0.5, "#f0509b"],
    [1, "#d93a85"],
  ]);
  rr(ctx, x - 9, y - 9, w + 18, h + 18, 28);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.lineWidth = 2;
  rr(ctx, x - 6, y - 6, w + 12, h + 12, 25);
  ctx.stroke();
  ctx.fillStyle = "#fff7f1";
  rr(ctx, x, y, w, h, 20);
  ctx.fill();
  ctx.save();
  rr(ctx, x, y, w, h, 20);
  ctx.clip();
  dots(ctx, x, y + 50, w, h, 34, 5, "rgba(255,214,230,.55)");
  ctx.fillStyle = "#ff5fa6";
  ctx.fillRect(x, y, w, 40);
  for (let i = 0; i * 30 < w + 30; i++) {
    ctx.beginPath();
    ctx.arc(x + i * 30 + 15, y + 40, 15, 0, 7);
    ctx.fill();
  }
  ctx.fillStyle = "rgba(255,255,255,.28)";
  ctx.fillRect(x, y, w, 16);
  ctx.restore();
  txtStroke(title, x + 24, y + 29, 20, "#fff", "#c93a7e", 4);
  cupcake(ctx, x + w - 60, y + 2, 0.85);
}
function drawIlchon(dt, t) {
  const c = D.card;
  D.ilT += dt;
  drawStage(t);
  winBox(150, 70, 700, 470, "♥ 애프터 성공!");
  drawJeonga(ctx, 340, 348, 214, t, false);
  drawChar(ctx, D.p, 660, 340, 0.7, { t, mood: "happy" });
  heart(ctx, 500, 250 + Math.sin(t * 4) * 6, 34, "#ff4f8f");
  heart(ctx, 470, 285, 14, "#ff8fc4");
  heart(ctx, 535, 280, 11, "#ffc3dd");
  txtStroke(`정아 ♥ ${c.name}`, 500, 150, 32, "#ff4f8f", "#fff", 6, "center");
  txt("애프터 성공! ♥", 500, 186, 22, "#5a2a45", "center");
  ctx.fillStyle = "#fff7d9";
  rr(ctx, 200, 362, 600, 48, 14);
  ctx.fill();
  ctx.strokeStyle = "#f3d36b";
  ctx.lineWidth = 2;
  ctx.stroke();
  txt(
    ellip(`그 사람의 한마디  “${c.line}”`, 570, 18),
    500,
    393,
    18,
    "#5a2a45",
    "center",
  );
  if (c.memo)
    txt(
      ellip(`✏ 오늘의 한 줄  “${c.memo}”`, 600, 16),
      500,
      429,
      16,
      "#7b64c9",
      "center",
    );
  txt(
    `상대 호감도 ${c.score}%   ·   내 평점 ${heartsOf(c.mine) || "미평가"}   ·   ${c.type} 타입`,
    500,
    450,
    15,
    "#c13b7d",
    "center",
  );
  gbtn(
    "💌 인서의 편지",
    190,
    460,
    190,
    46,
    () => {
      dgame = "letter";
    },
    "lv",
    17,
  );
  gbtn("📸 커플 인생네컷", 395, 460, 220, 46, () => openBooth(c), "pk", 18);
  gbtn("🏠 홈으로", 630, 460, 170, 46, () => setScene("home"), "si", 17);
}
function drawLetter(dt, t) {
  drawStage(t);
  winBox(200, 80, 600, 440, "💌 인서의 편지");
  ctx.fillStyle = "#fffdf4";
  rr(ctx, 224, 136, 552, 290, 12);
  ctx.fill();
  ctx.strokeStyle = "#ffd0e0";
  ctx.lineWidth = 2;
  ctx.stroke();
  FRIEND_LETTER.forEach((l, i) =>
    txt(
      l,
      250,
      186 + i * 54,
      22,
      i === FRIEND_LETTER.length - 1 ? "#c13b7d" : "#5a2a45",
    ),
  );
  heart(ctx, 730, 166, 14, "#ff8fc4");
  heart(ctx, 700, 410, 10, "#ffc3dd");
  gbtn(
    "닫기",
    450,
    450,
    100,
    40,
    () => {
      dgame = "ilchon";
    },
    "si",
    16,
  );
}
function drawFail(dt, t) {
  const p = D.p;
  drawStage(t);
  winBox(
    170,
    90,
    660,
    420,
    D.refused ? "정아가 애프터를 거절했어요" : "오늘은 아쉽게 헤어졌어요",
  );
  txt(
    ellip(`${p.name}: “${p.L.fail}”`, 620, 19),
    500,
    182,
    19,
    "#5a2a45",
    "center",
  );
  ctx.fillStyle = "#efe7ff";
  rr(ctx, 210, 210, 580, 146, 14);
  ctx.fill();
  ctx.strokeStyle = "#b9a6f0";
  ctx.lineWidth = 2;
  ctx.stroke();
  txt("💌 인서의 쪽지", 230, 240, 18, "#7b64c9");
  wrapTxt(
    D.refused
      ? "마음이 안 가면 솔직하게 말하는 것도 멋진 선택이야. 오늘도 수고했어, 정아!"
      : `아쉽다 ㅠㅠ 다음엔 꼭 돼! 힌트: ${D.hint}`,
    232,
    276,
    540,
    28,
    18,
    "#5a2a45",
  );
  if (D.memo)
    txt(
      ellip(`✏ 오늘의 한 줄  “${D.memo}”  (소개팅 일기에 남았어요)`, 600, 15),
      500,
      380,
      15,
      "#7b64c9",
      "center",
    );
  txt(
    `상대 호감도 ${Math.round(D.gauge)}% ${D.refused ? "(정아가 거절)" : `(애프터 라인 ${CLEAR_SCORE}%)`}   ·   내 평점 ${heartsOf(D.mine) || "미평가"}`,
    500,
    406,
    16,
    "#c13b7d",
    "center",
  );
  gbtn("🔁 같은 사람 다시", 200, 426, 200, 46, () => startDate(D.p), "pk", 16);
  gbtn(
    "👥 다른 사람 만나기",
    415,
    426,
    210,
    46,
    () => setScene("pick"),
    "lv",
    16,
  );
  gbtn("🏠 홈으로", 640, 426, 170, 46, () => setScene("home"), "si", 16);
}

/* ===== 소개팅 장면 (진행 총괄) ===== */
function drawDate(dt, t) {
  if (!D) {
    setScene("home");
    return;
  }
  ctx.drawImage(cafeBg, 0, 0);
  D.gShow += (D.gauge - D.gShow) * Math.min(1, dt * 4);
  ctx.save();
  if (shake > 0) {
    ctx.translate((Math.random() - 0.5) * 8, (Math.random() - 0.5) * 8);
    shake -= dt;
  }
  if (dgame === "stare") {
    updateStare(dt);
    if (dgame === "stare") drawStare(dt, t);
    else drawStage(t);
  } else if (dgame === "cake") {
    updateCake(dt);
    if (dgame === "cake") drawCake(dt, t);
    else drawStage(t);
  } else if (dgame === "tele") {
    updateTele(dt);
    if (dgame === "tele") drawTele(dt, t);
    else drawStage(t);
  } else if (dgame === "gauge") drawGaugeFx(dt, t);
  else if (dgame === "leave") {
    D.leave += dt / 3;
    drawStage(t);
    if (D.leave > 0.55)
      txtStroke(
        `${eunneun(D.p.name)} 떠났어요…`,
        500,
        330,
        32,
        "#fff",
        "#7b64c9",
        8,
        "center",
      );
    if (D.leave >= 1.25) afterLeave();
  } else if (dgame === "pickline") drawPickline(dt, t);
  else if (dgame === "diary") drawDiary(dt, t);
  else if (dgame === "confess") {
    updateConfess(dt);
    if (dgame === "confess") drawConfess(dt, t);
    else drawStage(t);
  } else if (dgame === "ilchon") drawIlchon(dt, t);
  else if (dgame === "letter") drawLetter(dt, t);
  else if (dgame === "fail") drawFail(dt, t);
  else drawStage(t);
  ctx.restore();
  drawGaugeHud();
  stepFx(dt);
  if (gstate === "say") drawDialog();
}

/* ===== 소개팅 상대 고르기 ===== */
function drawPick(t) {
  fillTile(ctx, polkaTile, 0, 0, W, H);
  txtStroke(
    "♥ 오늘의 소개팅 상대 ♥",
    500,
    100,
    34,
    "#fff",
    "#e0407f",
    8,
    "center",
  );
  txt(
    "마음에 드는 사람을 골라요 (클릭 · 숫자 1~4)",
    500,
    130,
    17,
    "#a35a7a",
    "center",
  );
  gbtn("🔄 다른 사람 보기", 780, 62, 196, 34, () => rollPartners(), "si", 15);
  PARTNERS.forEach((p, i) => {
    const x = 28 + i * 241,
      y = 150,
      w = 226,
      h = 410,
      hv = hov(x, y, w, h),
      yy = y + (hv ? -8 : 0);
    ctx.fillStyle = "rgba(120,40,70,.25)";
    rr(ctx, x + 4, yy + 10, w, h, 22);
    ctx.fill();
    ctx.fillStyle = "#fff";
    rr(ctx, x, yy, w, h, 22);
    ctx.fill();
    ctx.strokeStyle = hv ? "#ff3f86" : "#ff86bd";
    ctx.lineWidth = 4;
    ctx.stroke();
    txtStroke(`NO.${i + 1}`, x + 16, yy + 32, 20, "#ff4f8f", "#fff", 4);
    ctx.fillStyle = "#ffb3d6";
    rr(ctx, x + w - 98, yy + 12, 84, 26, 13);
    ctx.fill();
    txt(p.type, x + w - 56, yy + 30, 14, "#b02a68", "center");
    const pk = lookKey(p);
    if (!pickAv[pk]) pickAv[pk] = avatarCanvas(p, 200, 230);
    ctx.save();
    rr(ctx, x + 12, yy + 48, w - 24, 230, 16);
    ctx.clip();
    ctx.drawImage(pickAv[pk], x + 13, yy + 48);
    ctx.restore();
    ctx.strokeStyle = "#ffc2dd";
    ctx.lineWidth = 3;
    rr(ctx, x + 12, yy + 48, w - 24, 230, 16);
    ctx.stroke();
    txt(p.name, x + w / 2, yy + 314, 28, "#c13b7d", "center");
    wrapTxt(p.intro, x + w / 2, yy + 338, w - 32, 21, 14, "#7a4a62", "center");
    gbtn(
      hv ? "💗 만나기!" : "만나기",
      x + 36,
      yy + 366,
      w - 72,
      34,
      () => startDate(p),
      "pk",
      16,
    );
    addHit(x, yy, w, h, () => startDate(p));
  });
}

function albumLayout() {
  const out = [];
  if (albumTab === "cards") {
    const cw = 292,
      ch = 208,
      gap = 18;
    diaryList().forEach((c, i) =>
      out.push({
        item: c,
        x: 36 + (i % 3) * (cw + gap),
        y: 110 + Math.floor(i / 3) * (ch + gap),
        w: cw,
        h: ch,
      }),
    );
  } else if (albumTab === "photos") {
    const cw = 172,
      ch = Math.round(172 / 0.675),
      gap = 14;
    photos.forEach((p, i) =>
      out.push({
        item: p,
        x: 36 + (i % 5) * (cw + gap),
        y: 110 + Math.floor(i / 5) * (ch + gap),
        w: cw,
        h: ch,
      }),
    );
  } else {
    diaryList().forEach((c, i) =>
      out.push({ item: c, x: 36, y: 110 + i * 178, w: 928, h: 164 }),
    );
  }
  return out;
}
function drawAlbum(t) {
  fillTile(ctx, heartTile, 0, 0, W, H);
  txtStroke("♥ MY ALBUM ♥", 34, 90, 32, "#fff", "#c01070", 6);
  [
    ["cards", "내가 만난 사람들", 500, 168],
    ["photos", "네컷 사진", 676, 120],
    ["diary", "소개팅 일기", 804, 130],
  ].forEach(([k, lb, bx, bw]) =>
    gbtn(
      lb,
      bx,
      60,
      bw,
      34,
      () => {
        albumTab = k;
        albumScroll = 0;
      },
      albumTab === k ? "pk" : "lv",
      15,
    ),
  );
  const L = albumLayout(),
    cy0 = 104,
    ch0 = 480;
  const bottom = L.length ? Math.max(...L.map((o) => o.y + o.h)) : 0;
  albumMax = Math.max(0, bottom - (cy0 + ch0) + 16);
  albumScroll = clamp(albumScroll, 0, albumMax);
  ctx.save();
  ctx.beginPath();
  ctx.rect(0, cy0, W, ch0);
  ctx.clip();
  if (!L.length) {
    wrapTxt(
      albumTab === "cards"
        ? "아직 만난 사람이 없어요.\n홈에서 소개팅 초대장을 열어봐요 ♥"
        : albumTab === "photos"
          ? "아직 찍은 사진이 없어요.\n애프터 성공 카드를 눌러 포토부스로 가봐요 📸"
          : "소개팅 일기는 소개팅이 끝나면\n자동으로 써져요 ✏",
      500,
      280,
      600,
      36,
      24,
      "#fff",
      "center",
    );
  }
  L.forEach((o) => {
    const x = o.x,
      y = o.y - albumScroll,
      w = o.w,
      h = o.h;
    if (y + h < cy0 || y > cy0 + ch0) return;
    const vis = Math.max(cy0, y),
      vh = Math.min(cy0 + ch0, y + h) - vis,
      hv = hov(x, vis, w, vh);
    ctx.save();
    if (hv && albumTab !== "diary") ctx.translate(0, -5);
    if (albumTab === "cards") {
      const c = o.item,
        bad = !!c.fail,
        mine = c.mine != null ? c.mine : null;
      ctx.fillStyle = "rgba(140,90,190,.45)";
      rr(ctx, x + 6, y + 9, w, h, 16);
      ctx.fill();
      let fillS;
      if (bad)
        fillS = lg(ctx, x, y, x + w, y + h, [
          [0, "#ece9f7"],
          [0.5, "#dcd7ef"],
          [1, "#cbc5e3"],
        ]);
      else if (ctx.createConicGradient) {
        fillS = ctx.createConicGradient(3.5, x + w / 2, y + h / 2);
        [
          [0, "#ffd0ea"],
          [0.2, "#d9d0ff"],
          [0.4, "#c6f0ff"],
          [0.6, "#d6ffe9"],
          [0.8, "#fff3c9"],
          [1, "#ffd0ea"],
        ].forEach(([a, b]) => fillS.addColorStop(a, b));
      } else
        fillS = lg(ctx, x, y, x + w, y + h, [
          [0, "#ffd0ea"],
          [0.5, "#d9d0ff"],
          [1, "#c6f0ff"],
        ]);
      ctx.fillStyle = fillS;
      rr(ctx, x, y, w, h, 16);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.strokeStyle = bad ? "#a79bdd" : "#ff9bc9";
      ctx.lineWidth = 2;
      rr(ctx, x - 3, y - 3, w + 6, h + 6, 18);
      ctx.stroke();
      txtStroke(
        bad
          ? c.refused
            ? "💔 애프터 거절"
            : "💔 애프터 실패"
          : "♥ 애프터 성공!",
        x + 12,
        y + 26,
        16,
        "#fff",
        bad ? "#6a5fb8" : "#c13b7d",
        3,
      );
      ctx.fillStyle = "#fff";
      rr(ctx, x + 12, y + 38, 112, 140, 12);
      ctx.fill();
      ctx.save();
      rr(ctx, x + 15, y + 41, 106, 134, 10);
      ctx.clip();
      ctx.drawImage(getAv(c), x + 15, y + 41);
      ctx.restore();
      ctx.strokeStyle = bad ? "#a79bdd" : "#ff9bc9";
      ctx.lineWidth = 3;
      rr(ctx, x + 12, y + 38, 112, 140, 12);
      ctx.stroke();
      txt(c.name, x + 136, y + 64, 24, bad ? "#6a5fb8" : "#c13b7d");
      txt(c.type, x + 136, y + 84, 12.5, "#5a2a45");
      txt(c.date, x + w - 14, y + 26, 11, "#6a5a8a", "right");
      txt("상대 호감도", x + 136, y + 108, 12, "#5a2a45");
      ctx.fillStyle = "rgba(255,255,255,.8)";
      rr(ctx, x + 136, y + 114, 100, 9, 4.5);
      ctx.fill();
      ctx.fillStyle = bad ? "#8a7fc9" : "#ff6fae";
      rr(
        ctx,
        x + 136,
        y + 114,
        Math.max(6, 100 * clamp(c.score / 100, 0, 1)),
        9,
        4.5,
      );
      ctx.fill();
      txt(`${c.score}%`, x + 242, y + 123, 12, "#5a2a45");
      txt("내 평점", x + 136, y + 146, 12, "#5a2a45");
      if (mine == null) txt("미평가", x + 186, y + 147, 13, "#a58aa0");
      else txt(heartsOf(mine), x + 186, y + 148, 17, "#e0287f");
      txt(
        ellip(
          "“" + (c.memo || c.line || (bad ? "다음엔 꼭!" : "")) + "”",
          w - 150,
          12,
        ),
        x + 136,
        y + 170,
        12,
        "#8a5a75",
      );
      ctx.save();
      ctx.translate(x + w - 46, y + 62);
      ctx.rotate(-0.25);
      ctx.fillStyle = "rgba(255,255,255,.6)";
      ctx.beginPath();
      ctx.arc(0, 0, 26, 0, 7);
      ctx.fill();
      ctx.strokeStyle = bad ? "#6a5fb8" : "#e0287f";
      ctx.lineWidth = 3;
      ctx.stroke();
      txt("애프터", 0, -2, 12.5, ctx.strokeStyle, "center");
      txt(
        bad ? (c.refused ? "거절" : "실패") : "성공♥",
        0,
        13,
        12.5,
        ctx.strokeStyle,
        "center",
      );
      ctx.restore();
      ctx.restore();
      if (!bad) gbtnLite("📸 커플 사진", x + 14, y + h - 12, 100, 24, hv);
      gbtnLite("💌 대화 쪽지", x + (bad ? 14 : 122), y + h - 12, 100, 24, hv);
    } else if (albumTab === "photos") {
      const p = o.item,
        im = getImg(p.url);
      ctx.fillStyle = "rgba(140,90,190,.4)";
      rr(ctx, x + 4, y + 6, w, h, 10);
      ctx.fill();
      ctx.fillStyle = "#fff";
      rr(ctx, x, y, w, h, 10);
      ctx.fill();
      ctx.strokeStyle = "#ff9bc9";
      ctx.lineWidth = 3;
      ctx.stroke();
      if (im.complete && im.naturalWidth) {
        ctx.save();
        rr(ctx, x + 3, y + 3, w - 6, h - 6, 8);
        ctx.clip();
        ctx.drawImage(im, x + 3, y + 3, w - 6, h - 6);
        ctx.restore();
      }
      ctx.restore();
    } else {
      const c = o.item;
      ctx.fillStyle = "rgba(140,90,190,.35)";
      rr(ctx, x + 4, y + 6, w, h, 14);
      ctx.fill();
      ctx.fillStyle = lg(ctx, x, y, x, y + h, [
        [0, "#fffdf4"],
        [1, "#ffeaf4"],
      ]);
      rr(ctx, x, y, w, h, 14);
      ctx.fill();
      ctx.strokeStyle = "#ff9bc9";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.save();
      rr(ctx, x, y, w, h, 14);
      ctx.clip();
      ctx.strokeStyle = "rgba(180,150,210,.22)";
      ctx.lineWidth = 1;
      for (let yy = y + 43; yy < y + h; yy += 21) {
        ctx.beginPath();
        ctx.moveTo(x, yy);
        ctx.lineTo(x + w, yy);
        ctx.stroke();
      }
      ctx.restore();
      txtStroke(
        `📖 ${c.date} · 소개팅 일기 (${c.name}${c.fail ? " · 아쉽게 이별" : " · 애프터 성공 ♥"})`,
        x + 18,
        y + 30,
        20,
        "#e0589a",
        "#fff",
        4,
      );
      (c.memo
        ? ["✏ 오늘의 한 줄: “" + c.memo + "”", ...(c.diary || []).slice(1)]
        : c.diary || []
      )
        .slice(0, 5)
        .forEach((l, i) =>
          txt(
            ellip(l, w - 190, 16),
            x + 22,
            y + 60 + i * 21,
            16,
            i === 0 && c.memo ? "#c13b7d" : "#5a2a45",
          ),
        );
      ctx.fillStyle = "#fff";
      rr(ctx, x + w - 128, y + 20, 112, 128, 10);
      ctx.fill();
      ctx.save();
      rr(ctx, x + w - 126, y + 22, 108, 124, 8);
      ctx.clip();
      ctx.drawImage(getAv(c), x + w - 126 - 1, y + 22 - 4, 108, 136);
      ctx.restore();
      ctx.strokeStyle = "#ff9bc9";
      ctx.lineWidth = 2;
      rr(ctx, x + w - 128, y + 20, 112, 128, 10);
      ctx.stroke();
      ctx.restore();
    }
    const fn =
      albumTab === "cards"
        ? o.item.fail
          ? () => openNote(o.item)
          : () => openBooth(o.item)
        : albumTab === "photos"
          ? () => showStrip(getImg(o.item.url), o.item.url, o.item.card, false)
          : null;
    if (fn) addHit(x, vis, w, vh, fn);
    if (albumTab === "cards" && y + h - 12 < cy0 + ch0 && y + h > cy0)
      addHit(x + (o.item.fail ? 14 : 122), y + h - 12, 100, 24, () =>
        openNote(o.item),
      );
  });
  ctx.restore();
  if (albumMax > 0) {
    const tx = 984,
      th = (ch0 * ch0) / (ch0 + albumMax);
    ctx.fillStyle = "rgba(185,170,230,.5)";
    rr(ctx, tx, cy0, 6, ch0, 3);
    ctx.fill();
    ctx.fillStyle = "#ff8fbf";
    rr(ctx, tx, cy0 + ((ch0 - th) * albumScroll) / albumMax, 6, th, 3);
    ctx.fill();
  }
}

function gbtnLite(label, x, y, w, h, hv) {
  ctx.fillStyle = "#b83479";
  rr(ctx, x, y + 3, w, h, h / 2);
  ctx.fill();
  ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [
    [0, "#ffd0e8"],
    [0.5, "#ff86bd"],
    [0.52, "#f0509b"],
    [1, "#ff92c6"],
  ]);
  rr(ctx, x, y, w, h, h / 2);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 2;
  ctx.stroke();
  txt(label, x + w / 2, y + h / 2 + 5, 12.5, "#fff", "center");
}
const SCR = {
  x: 343 + 313 * 0.1087,
  y: 42 + 556 * 0.1613,
  w: 313 * 0.7853,
  h: 556 * 0.5489,
};
function panel(x, y, w, h) {
  ctx.fillStyle = "rgba(60,0,40,.4)";
  rr(ctx, x + 8, y + 12, w, h, 24);
  ctx.fill();
  ctx.fillStyle = lg(ctx, 0, y - 5, 0, y + h + 5, [
    [0, "#ff8fc4"],
    [0.5, "#f0509b"],
    [1, "#d93a85"],
  ]);
  rr(ctx, x - 6, y - 6, w + 12, h + 12, 26);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.75)";
  ctx.lineWidth = 2;
  rr(ctx, x - 3, y - 3, w + 6, h + 6, 23);
  ctx.stroke();
  ctx.fillStyle = "#fff8f3";
  rr(ctx, x, y, w, h, 20);
  ctx.fill();
  ctx.save();
  rr(ctx, x, y, w, h, 20);
  ctx.clip();
  dots(ctx, x, y, w, h, 34, 5, "rgba(255,214,230,.5)");
  ctx.restore();
}

/* ===== 미니게임 : 10초 윙크 챌린지 (윙크 랭킹) ===== */
let WK = null,
  RI = null;
const winkRank = () => store.get("crush2_rank_wink", []);
const WINK_SEC = 10;
const RANK_T = [
  [20, "윙크 대장 👑"],
  [15, "윙크 인기 폭발 💘"],
  [10, "윙크 상승 중 🌸"],
  [5, "윙크 입문 🌱"],
  [0, "윙크 연습생 🧊"],
];
const rankTitle = (n) => RANK_T.find((r) => n >= r[0])[1];
function beginWink() {
  WK = {
    phase: "ready",
    t: 0,
    score: 0,
    left: WINK_SEC,
    wasW: false,
    lastW: -9,
    fx: 0,
    saved: false,
    mine: -1,
    lcn: 0,
  };
}
const winkNow = () =>
  input.cam &&
  input.face &&
  ((input.bl > 0.55 && (input.br || 0) < 0.4) ||
    ((input.br || 0) > 0.55 && (input.bl || 0) < 0.4));
function winkCount() {
  const w = WK;
  if (!w || w.phase !== "run") return;
  w.score++;
  w.fx = 0.3;
  w.side = -w.side || 1;
  sfx("wink");
  burst(500, 250, 5);
}
function updateWink(dt) {
  const w = WK;
  if (!w) return;
  if (w.fx > 0) w.fx -= dt;
  if (w.phase === "count") {
    w.t -= dt;
    const cn = Math.ceil(w.t);
    if (cn !== w.lcn) {
      w.lcn = cn;
      if (cn >= 1) sfx("tick");
    }
    if (w.t <= 0) {
      w.phase = "run";
      w.left = WINK_SEC;
      w.wasW = false;
      sfx("go");
    }
  } else if (w.phase === "run") {
    w.left -= dt;
    const now = winkNow(),
      ts = millis() / 1000;
    if (now && !w.wasW && ts - w.lastW > 0.15) {
      winkCount();
      w.lastW = ts;
    }
    w.wasW = now;
    if (w.left <= 0) {
      w.left = 0;
      w.phase = "done";
      sfx(w.score >= 10 ? "win" : "pop");
    }
  }
}

/* 글 입력칸 공통 처리 : 클릭 → 포커스 / 한글 조합 중 Enter 무시 / 게임 키 입력 차단 */
function fieldFix(e, onEnter) {
  Object.assign(e.style, {
    userSelect: "text",
    webkitUserSelect: "text",
    pointerEvents: "auto",
    cursor: "text",
    touchAction: "manipulation",
  });
  e.setAttribute("autocapitalize", "off");
  e.setAttribute("autocorrect", "off");
  e.setAttribute("enterkeyhint", "done");
  e.spellcheck = false;
  e.lang = "ko";
  ["mousedown", "touchstart", "pointerdown", "click", "dblclick"].forEach((n) =>
    e.addEventListener(n, (ev) => ev.stopPropagation()),
  );
  let ce = 0;
  e.addEventListener("compositionend", () => {
    ce = performance.now();
  });
  ["keydown", "keypress"].forEach((n) =>
    e.addEventListener(n, (ev) => {
      ev.stopPropagation();
      if (n === "keydown" && ev.key === "Enter" && onEnter) {
        if (ev.isComposing || ev.keyCode === 229 || performance.now() - ce < 80)
          return;
        ev.preventDefault();
        onEnter();
      }
    }),
  );
}
function rankInput(show, x, y, w, h, fs) {
  if (!RI) {
    const e = document.createElement("input");
    e.type = "text";
    e.placeholder = "닉네임 (최대 8자)";
    e.maxLength = 8;
    e.autocomplete = "off";
    Object.assign(e.style, {
      position: "fixed",
      zIndex: 20,
      display: "none",
      boxSizing: "border-box",
      border: "3px solid #ff9fcb",
      borderRadius: "12px",
      background: "#fffdf4",
      color: "#4a2a3e",
      padding: "0 10px",
      outline: "none",
      fontFamily: FONT,
      textAlign: "center",
    });
    fieldFix(e, () => winkSave());
    document.body.appendChild(e);
    RI = { e, on: false, focused: false };
  }
  RI.on = show;
  RI.e.style.display = show ? "block" : "none";
  if (!show) {
    RI.focused = false;
    return;
  }
  if (!RI.focused) {
    RI.focused = true;
    setTimeout(() => {
      try {
        RI.e.focus();
      } catch (err) {}
    }, 60);
  }
  const cr = ctx.canvas.getBoundingClientRect();
  Object.assign(RI.e.style, {
    left: cr.left + OX + x * S + "px",
    top: cr.top + OY + y * S + "px",
    width: w * S + "px",
    height: h * S + "px",
    fontSize: fs * S + "px",
  });
}
function winkSave() {
  const w = WK;
  if (!w || w.saved || w.phase !== "done") return;
  const name = ((RI && RI.e.value.trim()) || "익명").slice(0, 8),
    list = winkRank();
  list.push({
    name,
    score: w.score,
    date: new Date().toLocaleDateString("ko-KR"),
    id: Date.now(),
  });
  list.sort((a, b) => b.score - a.score || a.id - b.id);
  const top = list.slice(0, 30);
  store.set("crush2_rank_wink", top);
  w.saved = true;
  w.mine = top.findIndex((r) => r.name === name && r.score === w.score);
  sfx("great");
  toast(
    w.mine >= 0 && w.mine < 10
      ? `랭킹 ${w.mine + 1}위 등록! 🏆`
      : "랭킹에 등록했어요 ♥",
  );
}
function startWinkRun() {
  if (!WK || WK.phase !== "ready") return;
  WK.phase = "count";
  WK.t = 3.2;
  WK.lcn = 0;
  WK.score = 0;
}
function drawWink(dt, t) {
  fillTile(ctx, polkaTile, 0, 0, W, H);
  ctx.fillStyle = "rgba(255,200,225,.35)";
  ctx.fillRect(0, 38, W, H);
  if (!WK) beginWink();
  const w = WK;
  updateWink(dt);
  // 랭킹 패널
  panel(20, 56, 280, 524);
  txt("🏆 윙크 랭킹 TOP 10", 36, 90, 19, "#e0589a");
  const L = winkRank().slice(0, 10);
  for (let i = 0; i < 10; i++) {
    const r = L[i],
      yy = 104 + i * 41,
      me = w.saved && i === w.mine;
    ctx.fillStyle = me ? "#ffd6ea" : i % 2 ? "#fff" : "#fff5fa";
    rr(ctx, 32, yy, 256, 36, 10);
    ctx.fill();
    if (me) {
      ctx.strokeStyle = "#ff4f8f";
      ctx.lineWidth = 3;
      ctx.stroke();
    }
    if (i < 3) medal(52, yy + 14, i);
    else txt(String(i + 1), 52, yy + 25, 16, "#c13b7d", "center");
    if (r) {
      txt(ellip(r.name, 120, 16), 76, yy + 24, 16, "#4a2a3e");
      txt(`${r.score}회`, 276, yy + 24, 16, "#e0287f", "right");
    } else txt("—", 76, yy + 24, 15, "#d3b9c9");
  }

  // 가운데 : 정아 (윙크할 때마다 찡긋)
  const blushing = w.fx > 0 ? 0.8 : 0.25;
  drawChar3D(ctx, JEONGA, 500, 0, 1, {
    t,
    mood: w.fx > 0 ? "happy" : "idle",
    wink: w.fx > 0 ? w.side || 1 : 0,
    blush: blushing,
    ppu: 64,
    hy: 318,
  });
  if (w.fx > 0) {
    sparkle(
      ctx,
      500 + (w.side || 1) * 118,
      292,
      30 + Math.sin(t * 40) * 4,
      "#fff",
    );
    heart(
      ctx,
      500 + (w.side || 1) * 160,
      250 - (0.3 - w.fx) * 120,
      20,
      "#ff4f8f",
    );
  }
  // 셀카 프레임
  selfFrame({ x: 720, y: 120, w: 260, h: 200 }, "나");
  // 상단 : 시간 + 점수
  barUI(
    330,
    76,
    340,
    20,
    clamp(w.left / WINK_SEC, 0, 1),
    "#ff8fbf",
    "#ffc3dd",
    "",
  );
  txtStroke(
    `${w.left.toFixed(1)}s`,
    500,
    70,
    18,
    "#fff",
    "#c13b7d",
    4,
    "center",
  );
  txtStroke(`윙크 ${w.score}회`, 500, 138, 46, "#ff4f8f", "#fff", 8, "center");
  if (w.phase === "ready") {
    ctx.fillStyle = "rgba(255,255,255,.93)";
    rr(ctx, 330, 340, 340, 150, 22);
    ctx.fill();
    ctx.strokeStyle = "#ff9fcb";
    ctx.lineWidth = 4;
    ctx.stroke();
    txt("윙크하세요!", 500, 380, 26, "#c13b7d", "center");
    if (!input.cam)
      txt("Space · Enter · 클릭", 500, 406, 14, "#7a4a62", "center");
    gbtn("▶ 시작!", 410, 436, 180, 40, startWinkRun, "pk", 20);
  } else if (w.phase === "count") {
    txtStroke(
      String(Math.max(1, Math.ceil(w.t))),
      500,
      460,
      110,
      "#fff",
      "#ff4f8f",
      12,
      "center",
    );
  } else if (w.phase === "run") {
    if (!input.cam) addHit(0, 38, W, H, () => winkCount());
    txtStroke("윙크하세요!", 500, 566, 36, "#fff", "#ff4f8f", 8, "center");
  } else if (w.phase === "done") {
    ctx.fillStyle = "rgba(60,10,45,.5)";
    ctx.fillRect(0, 38, W, H);
    const x = 310,
      y = 100,
      ww = 380,
      hh = 420;
    winBox(x, y, ww, hh, "결과!");
    txtStroke(
      `${w.score}회`,
      500,
      y + 130,
      70,
      "#ff4f8f",
      "#fff",
      10,
      "center",
    );
    txt(rankTitle(w.score), 500, y + 170, 24, "#c13b7d", "center");
    txt(
      w.saved ? "랭킹에 등록했어요 ♥" : "닉네임을 적고 랭킹에 등록해요!",
      500,
      y + 214,
      16,
      "#8a5a75",
      "center",
    );
    if (!w.saved) {
      rankInput(true, x + 70, y + 232, ww - 140, 40, 17);
      gbtn("🏆 랭킹 등록", x + 100, y + 288, ww - 200, 40, winkSave, "pk", 17);
    } else rankInput(false);
    gbtn(
      "🔄 다시 하기",
      x + 30,
      y + hh - 62,
      150,
      40,
      () => {
        rankInput(false);
        beginWink();
      },
      "lv",
      16,
    );
    gbtn(
      "🏠 홈으로",
      x + ww - 180,
      y + hh - 62,
      150,
      40,
      () => {
        rankInput(false);
        setScene("home");
      },
      "si",
      16,
    );
  }
  if (w.phase !== "done") rankInput(false);
  stepFx(dt);
}

function drawBoothScene(dt, t) {
  fillTile(ctx, heartTile, 0, 0, W, H);
  if (!booth) return;
  updateBooth(dt);
  if (!bcv) {
    bcv = document.createElement("canvas");
    bcv.width = 512;
    bcv.height = 636;
    bcx = bcv.getContext("2d");
  }
  bcx.clearRect(0, 0, 512, 636);
  drawBooth(bcx, 512, 636, true);
  const b = booth;
  // 왼쪽 패널
  panel(20, 56, 300, 524);
  txt("📸 커플 인생네컷", 36, 90, 18, "#e0589a");
  ctx.fillStyle = "#fff";
  rr(ctx, 34, 102, 104, 129, 12);
  ctx.fill();
  ctx.save();
  rr(ctx, 36, 104, 100, 125, 10);
  ctx.clip();
  ctx.drawImage(b.thumb, 36, 104);
  ctx.restore();
  ctx.strokeStyle = "#ff9bc9";
  ctx.lineWidth = 2;
  rr(ctx, 34, 102, 104, 129, 12);
  ctx.stroke();
  txt(b.card.name, 150, 138, 24, "#c13b7d");
  txt(
    b.card.mine != null ? "내 평점 " + heartsOf(b.card.mine) : "",
    150,
    166,
    15,
    "#e0287f",
  );
  txt(b.card.date, 150, 188, 12.5, "#5a2a45");
  txt("포즈 미션", 36, 262, 18, "#e0589a");
  STEPS.forEach((s, i) => {
    const sy = 274 + i * 40,
      now = i === b.step && b.phase === "shoot",
      done = i < b.step;
    ctx.fillStyle = now ? "#fff3b8" : done ? "#ffe0ef" : "#f5f0ff";
    rr(ctx, 34, sy, 272, 32, 12);
    ctx.fill();
    ctx.setLineDash(now || done ? [] : [4, 3]);
    ctx.strokeStyle = now ? "#f3d36b" : done ? "#ff9bc9" : "#d3c9ee";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    txt(`${done ? "♥" : i + 1}. ${s.txt}`, 46, sy + 21, 14.5, "#5a2a45");
  });
  wrapTxt(
    input.cam
      ? handFail
        ? "손 인식을 못 불러왔어요. V / H 키나 버튼을 눌러요."
        : "카메라로 웃음 · 고개 · 손을 읽어 자동으로 찍어요."
      : "카메라 없음\nSpace 웃기 · Shift 기대기\n마우스 좌우 마주 보기\nV 브이 · H 손하트 · Enter 찍기",
    36,
    490,
    260,
    20,
    13,
    "#8a5a75",
  );
  if (
    b.step === 3 &&
    b.phase === "shoot" &&
    b.showT >= SHOW_T &&
    (!input.cam || handFail || !handLM)
  ) {
    gbtn(
      "브이",
      34,
      438,
      130,
      36,
      () => setBoothPose("V"),
      b.pose === "V" ? "pk" : "si",
      15,
    );
    gbtn(
      "손하트",
      176,
      438,
      130,
      36,
      () => setBoothPose("heart"),
      b.pose === "heart" ? "pk" : "si",
      15,
    );
  }
  // 폰
  ctx.save();
  ctx.shadowColor = "rgba(70,40,110,.45)";
  ctx.shadowBlur = 18;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = "#fff";
  ctx.fillRect(SCR.x, SCR.y, SCR.w, SCR.h);
  ctx.restore();
  ctx.drawImage(bcv, SCR.x, SCR.y, SCR.w, SCR.h);
  if (phoneImg && phoneImg.complete && phoneImg.naturalWidth)
    ctx.drawImage(phoneImg, 343, 42, 313, 556);
  else {
    ctx.strokeStyle = "#aaa";
    ctx.lineWidth = 12;
    rr(ctx, 343, 42, 313, 556, 30);
    ctx.stroke();
  }
  const hs = [
    [602.4, 567.8, 34, manualShot, "셔터"],
    [385.5, 567.8, 25, () => setScene("album"), "앨범"],
    [518.6, 567.8, 28, () => setScene("home"), "홈"],
  ];
  hs.forEach(([cx, cy, r, fn]) => {
    if (hov(cx - r, cy - r, r * 2, r * 2)) {
      ctx.strokeStyle = "rgba(255,127,184,.9)";
      ctx.lineWidth = 4;
      ctx.shadowColor = "#ff7fb8";
      ctx.shadowBlur = 14;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, 7);
      ctx.stroke();
      ctx.shadowBlur = 0;
    }
    addHit(cx - r, cy - r, r * 2, r * 2, fn);
  });
  // 오른쪽 패널
  panel(680, 56, 300, 524);
  txt("🎞 찍은 컷", 696, 90, 18, "#e0589a");
  {
    const k = 336 / STRIP_L.Ht,
      sw = STRIP_L.Wd * k,
      sx0 = 830 - sw / 2; // 완성될 인생네컷 프레임을 줄여서 보여줘요
    ctx.save();
    ctx.shadowColor = "rgba(150,60,110,.35)";
    ctx.shadowBlur = 10;
    ctx.shadowOffsetY = 4;
    ctx.fillStyle = "#fff";
    rr(ctx, sx0 - 3, 101, sw + 6, 342, 8);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.translate(sx0, 104);
    ctx.scale(k, k);
    paintStrip(ctx, b.shots, b.card, false, b.phase === "shoot" ? b.step : -1);
    ctx.restore();
  }
  gbtn("📸 셔터 (Enter)", 696, 450, 268, 44, manualShot, "pk", 18);
  gbtn("처음부터 다시", 696, 504, 130, 30, () => openBooth(b.card), "lv", 13);
  gbtn("애프터 앨범", 836, 504, 128, 30, () => setScene("album"), "si", 13);
}
function drawStripModal(dt) {
  hits = [];
  ctx.fillStyle = "rgba(80,40,110,.6)";
  ctx.fillRect(0, 0, W, H);
  addHit(0, 0, W, H, () => {});
  const st = strip;
  if (!st) return;
  st.a += ((st.flip ? 1 : 0) - st.a) * Math.min(1, dt * 7);
  const cx = 360,
    cy = 316,
    cw = 380,
    ch = 540,
    ang = st.a * Math.PI,
    sc = Math.cos(ang);
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(Math.max(0.02, Math.abs(sc)), 1);
  ctx.translate(-cw / 2, -ch / 2);
  rr(ctx, 0, 0, cw, ch, 14);
  ctx.save();
  ctx.shadowColor = "rgba(0,0,0,.4)";
  ctx.shadowBlur = 24;
  ctx.shadowOffsetY = 12;
  ctx.fillStyle = "#fff";
  ctx.fill();
  ctx.restore();
  ctx.save();
  rr(ctx, 0, 0, cw, ch, 14);
  ctx.clip();
  if (sc >= 0) {
    ctx.fillStyle = "#ffd0e8";
    ctx.fillRect(0, 0, cw, ch);
    const s = st.src,
      iw = s.width || s.naturalWidth,
      ih = s.height || s.naturalHeight,
      k = Math.min(cw / iw, ch / ih);
    ctx.drawImage(s, (cw - iw * k) / 2, (ch - ih * k) / 2, iw * k, ih * k);
  } else {
    ctx.fillStyle = lg(ctx, 0, 0, cw, ch, [
      [0, "#fffdf4"],
      [1, "#ffe3f1"],
    ]);
    ctx.fillRect(0, 0, cw, ch);
    txt(`📖 소개팅 일기 — ${st.card.name}`, 20, 44, 21, "#e0589a");
    let yy = 62;
    if (st.card.memo) {
      const ls = wrapLines(st.card.memo, cw - 76, 19).slice(0, 4),
        rh = 54 + ls.length * 26;
      ctx.fillStyle = "#fff0f7";
      rr(ctx, 14, yy, cw - 28, rh, 12);
      ctx.fill();
      ctx.setLineDash([5, 4]);
      ctx.strokeStyle = "#ff8fbf";
      ctx.lineWidth = 2;
      ctx.stroke();
      ctx.setLineDash([]);
      txt("✏ 오늘 내가 한 말 중 마음에 드는 한 줄", 26, yy + 26, 13, "#c13b7d");
      ls.forEach((q, i) => txt(q, 28, yy + 56 + i * 26, 19, "#3f2436"));
      heart(ctx, cw - 34, yy + 22, 9, "#ff4f8f");
      yy += rh + 10;
    }
    (st.card.diary || []).forEach((l) => {
      const ls = wrapLines(l, cw - 64, 14),
        rh = 14 + ls.length * 19;
      if (yy + rh > ch - 74) return;
      ctx.fillStyle = "#fff";
      rr(ctx, 16, yy, cw - 32, rh, 9);
      ctx.fill();
      ctx.strokeStyle = "#ffd0e4";
      ctx.lineWidth = 2;
      ctx.stroke();
      ls.forEach((q, i) => txt(q, 28, yy + 22 + i * 19, 14, "#5a2a45"));
      yy += rh + 7;
    });
    if (st.card.line && yy < ch - 110)
      wrapTxt(
        `그 사람의 한마디 “${st.card.line}”`,
        20,
        yy + 20,
        cw - 40,
        20,
        14,
        "#8a5a75",
      );
    txt("— 사진 뒷면 메모, 정아 ♥", 20, ch - 22, 14, "#8a5a75");
  }
  ctx.restore();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 5;
  rr(ctx, 0, 0, cw, ch, 14);
  ctx.stroke();
  ctx.restore();
  addHit(cx - cw / 2, cy - ch / 2, cw, ch, () => {
    st.flip = !st.flip;
  });
  gbtn(
    "🔄 뒤집어보기",
    620,
    130,
    200,
    42,
    () => {
      st.flip = !st.flip;
    },
    "pk",
    18,
  );
  if (st.fresh)
    gbtn(
      st.bw ? "🌈 컬러로" : "⚫ 흑백으로",
      620,
      184,
      200,
      42,
      toggleBw,
      "lv",
      18,
    );
  gbtn("⬇ 저장", 620, 238, 200, 42, download, "si", 18);
  gbtn(
    "📸 또 찍기",
    620,
    292,
    200,
    42,
    () => {
      const real =
        cards.find((k) => k.name === st.card.name && k.date === st.card.date) ||
        cards.find((k) => k.name === st.card.name);
      if (real) openBooth(real);
      else setScene("album");
    },
    "si",
    18,
  );
  gbtn(
    "📒 앨범",
    620,
    346,
    200,
    42,
    () => {
      setScene("album");
      albumTab = "photos";
    },
    "si",
    18,
  );
  gbtn(
    "닫기",
    620,
    400,
    200,
    42,
    () => {
      modal = null;
    },
    "si",
    18,
  );
}
let GI = null,
  guestScroll = 0,
  modalT0 = 0;
/* ===== 메모장 : 메모마다 암호를 걸 수도, 안 걸 수도 있어요 (암호 = 정아 생일 0629) ===== */
const MEMO_PIN = "0629";
let memoNewLock = false,
  memoAsk = null,
  memoRev = {},
  memoPin = "",
  memoShake = 0;
function openMemo() {
  modal = "guest";
  memoPin = "";
  memoAsk = null;
  memoRev = {};
  memoNewLock = false;
  guestScroll = 0;
}
function memoKey(d) {
  if (!memoAsk || memoPin.length >= 4) return;
  memoPin += d;
  sfx("click");
  if (memoPin.length === 4) {
    if (memoPin === MEMO_PIN) {
      memoRev[memoAsk.ts] = true;
      memoAsk = null;
      memoPin = "";
      sfx("good");
    } else {
      memoShake = millis();
      memoPin = "";
      sfx("bad");
      toast("암호가 달라요 · 힌트: 정아 생일 (월일 4자리)");
    }
  }
}
function padlock(cx, cy, sc, col) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.scale(sc, sc);
  ctx.strokeStyle = col;
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(0, -2, 8, Math.PI, 0);
  ctx.stroke();
  ctx.fillStyle = col;
  rr(ctx, -12, -2, 24, 19, 5);
  ctx.fill();
  ctx.fillStyle = "#fff";
  ctx.beginPath();
  ctx.arc(0, 7, 3, 0, 7);
  ctx.fill();
  ctx.restore();
}
function memoLockUI(x, y, w, h) {
  const sh =
      Math.max(0, 1 - (millis() - memoShake) / 400) *
      Math.sin((millis() - memoShake) / 25) *
      10,
    cx = x + w / 2;
  txt(
    "이 메모는 잠겨 있어요 · 암호를 눌러요",
    cx,
    y + 76,
    18,
    "#c0236f",
    "center",
  );
  for (let i = 0; i < 4; i++) {
    const px = cx - 63 + i * 42 + sh;
    ctx.fillStyle = i < memoPin.length ? "#ff2f93" : "#fff";
    ctx.beginPath();
    ctx.arc(px, y + 108, 12, 0, 7);
    ctx.fill();
    ctx.strokeStyle = "#e0589a";
    ctx.lineWidth = 2.5;
    ctx.stroke();
  }
  [
    ["1", "2", "3"],
    ["4", "5", "6"],
    ["7", "8", "9"],
    ["지움", "0", "뒤로"],
  ].forEach((row, r) =>
    row.forEach((k, c) => {
      const bx = cx - 141 + c * 96,
        by = y + 140 + r * 54;
      gbtn(
        k,
        bx,
        by,
        90,
        46,
        () => {
          if (k === "지움") memoPin = memoPin.slice(0, -1);
          else if (k === "뒤로") {
            memoAsk = null;
            memoPin = "";
          } else memoKey(k);
        },
        k.length > 1 ? "si" : "pk",
        20,
      );
    }),
  );
  txt("힌트 : 정아 생일 (월일 4자리)", cx, y + h - 24, 13, "#b0568a", "center");
}
function guestInputs(show, x, y, w, h, fs) {
  if (!GI) {
    const mk = (ph, ml) => {
      const e = document.createElement("input");
      e.type = "text";
      e.placeholder = ph;
      e.maxLength = ml;
      e.autocomplete = "off";
      Object.assign(e.style, {
        position: "fixed",
        zIndex: 20,
        display: "none",
        boxSizing: "border-box",
        border: "3px solid #ff9fcb",
        borderRadius: "12px",
        background: "#fffdf4",
        color: "#4a2a3e",
        padding: "0 10px",
        outline: "none",
        fontFamily: FONT,
      });
      document.body.appendChild(e);
      return e;
    };
    GI = {
      name: mk("닉네임", 8),
      msg: mk("정아에게 한마디 (최대 60자)", 60),
      on: false,
    };
    fieldFix(GI.msg, () => guestPost());
    fieldFix(GI.name, () => GI.msg.focus());
  }
  GI.on = show;
  GI.name.style.display = GI.msg.style.display = show ? "block" : "none";
  if (!show) return;
  const cr = ctx.canvas.getBoundingClientRect(),
    L = cr.left + OX + x * S,
    T = cr.top + OY + y * S;
  [
    [GI.name, 0, 110],
    [GI.msg, 118, w - 118],
  ].forEach(([e, dx, ww]) => {
    Object.assign(e.style, {
      left: L + dx * S + "px",
      top: T + "px",
      width: ww * S + "px",
      height: h * S + "px",
      fontSize: fs * S + "px",
    });
  });
}
function guestPost() {
  const m = GI.msg.value.trim().replace(/\s+/g, " "),
    n = (GI.name.value.trim() || "익명").slice(0, 8);
  if (!m) {
    toast("한마디를 적어요 ✏");
    GI.msg.focus();
    return;
  }
  const lk = memoNewLock;
  guest.unshift({
    date: new Date().toLocaleDateString("ko-KR"),
    from: n,
    text: m.slice(0, 60),
    user: true,
    locked: lk,
    ts: Date.now(),
  });
  guest = guest.slice(0, 80);
  store.set("crush2_guest", guest);
  GI.msg.value = "";
  guestScroll = 0;
  memoNewLock = false;
  sfx("good");
  toast(lk ? "암호를 걸어서 남겼어요 ♥" : "메모장에 남겼어요 ♥");
}

/* ===== 할 말 뽑기 : 대화가 끊겼을 때 정아가 꺼내는 질문 (한 바퀴 돌 때까지 같은 질문 반복 없음) ===== */
const ASKQ = [
  "카페 가시면 맨날 먹던 거 시키세요, 신메뉴 시키세요?",
  "요즘 친구한테 제일 많이 보낸 짤 뭐예요? 보여주세요ㅋㅋ",
  "우리 지금 한 시간 비면 뭐 하고 싶어요?",
  "아까 메뉴 고를 때 끝까지 고민한 거 뭐였어요?",
  "쉬는 날 아침에 눈 뜨면 제일 먼저 뭐 하세요?",
  "요즘 자꾸 듣게 되는 노래 있어요?",
  "어릴 때 꿈이 뭐였어요? 지금이랑 얼마나 달라요?",
  "여행 간다면 바다예요, 산이에요, 도시예요?",
  "지금까지 먹은 것 중에 제일 맛있었던 거 뭐예요?",
  "약속 시간에 먼저 도착하세요, 딱 맞춰 가세요?",
  "요즘 제일 빠져 있는 게 뭐예요?",
  "최근에 제일 크게 웃었던 일 뭐였어요?",
  "비 오는 날 좋아하세요, 싫어하세요?",
  "인생 영화 하나만 꼽으면 뭐예요?",
  "폰 사진첩에 제일 많은 사진이 뭐예요?",
  "갑자기 한 달 휴가 생기면 뭐 하실 거예요?",
  "친구들은 어떤 사람이라고들 해요?",
  "아침형이세요, 새벽형이세요?",
  "못 먹는 음식 있어요? 의외로 좋아하는 건요?",
  "스트레스 받으면 뭐 해서 푸세요?",
  "집에서 제일 좋아하는 자리가 어디예요?",
  "최근에 산 것 중에 제일 잘 샀다 싶은 거 뭐예요?",
  "어릴 때 제일 좋아했던 만화 뭐였어요?",
  "저 처음 봤을 때 첫인상 어땠어요? 솔직하게요ㅋㅋ",
  "초능력 하나 가질 수 있으면 뭐 고르실래요?",
  "무인도에 딱 하나만 들고 간다면요?",
  "요즘 제일 가고 싶은 곳 어디예요?",
  "라면에 꼭 넣는 거 있어요?",
  "민트초코 찬성이세요, 반대세요?",
  "부먹이세요, 찍먹이세요?",
  "제일 좋아하는 계절이 뭐예요? 왜요?",
  "오늘 하루 중에 제일 좋았던 순간이 언제예요?",
  "요즘 잠은 잘 주무세요? 기억나는 꿈 있어요?",
  "처음으로 혼자 해본 게 뭐예요? 혼밥, 혼영, 혼여…",
  "친구랑 싸우면 먼저 연락하는 편이세요?",
  "가장 최근에 본 영상이 뭐예요? 알고리즘 공개해주세요ㅋㅋ",
  "좋아하는 향기나 냄새 있어요?",
  "지금 당장 먹고 싶은 거 하나만 말해주세요!",
  "가장 편한 장소는 어디예요?",
  "어릴 때 제일 기억에 남는 생일이 뭐예요?",
  "하루만 다른 사람이 될 수 있다면 누구 하고 싶으세요?",
  "요즘 제일 자주 쓰는 말버릇이 뭐예요?",
  "올해 목표 하나라도 지키셨어요?",
  "쇼핑할 때 바로 지르세요, 오래 고민하세요?",
  "친구들 사이에서 맡는 역할이 뭐예요? 리더, 분위기메이커, 총무?",
  "이상하게 자꾸 웃음 나는 포인트 있어요?",
  "크리스마스엔 집콕이세요, 외출이세요?",
  "오늘 입은 옷 고르는 데 얼마나 걸리셨어요?ㅋㅋ",
  "지금 갑자기 노래방 가면 첫 곡 뭐 부르실 거예요?",
  "인생에서 제일 잘한 선택 하나 꼽으면요?",
  "소소하게 행복해지는 순간이 언제예요?",
  "버킷리스트 하나만 말해주세요!",
  "최근에 새로 배운 거 있어요?",
  "고양이세요, 강아지세요?",
  "책이세요, 영화세요, 드라마세요?",
  "사진 찍는 건 좋아하세요? 찍히는 건요?",
  "하루 종일 아무것도 안 하면 뭐 하고 싶어요?",
  "제일 좋아하는 편의점 간식이 뭐예요?",
  "지금까지 가본 곳 중에 또 가고 싶은 데 어디예요?",
  "올해 제일 잘한 일이 뭐예요?",
];
let ASK = {
  deck: store.get("crush2_askdeck2", []),
  last: store.get("crush2_asklast2", -1),
  q: "",
  t0: 0,
  n: 0,
};
function pullAsk() {
  if (!ASK.deck.length || ASK.deck.some((i) => i >= ASKQ.length)) {
    // 한 바퀴를 다 돌면 새로 섞어요 (바로 앞 질문이 다시 나오지 않게)
    ASK.deck = ASKQ.map((_, i) => [Math.random(), i])
      .sort((a, b) => a[0] - b[0])
      .map((v) => v[1]);
    if (ASK.deck[ASK.deck.length - 1] === ASK.last && ASK.deck.length > 1)
      ASK.deck.unshift(ASK.deck.pop());
  }
  const i = ASK.deck.pop();
  ASK.last = i;
  ASK.q = ASKQ[i];
  ASK.t0 = millis();
  ASK.n++;
  store.set("crush2_askdeck2", ASK.deck);
  store.set("crush2_asklast2", i);
  sfx("pop");
}
function openAsk() {
  pullAsk();
  modal = "ask";
  modalT0 = millis();
}
function drawAskModal() {
  hits = [];
  ctx.fillStyle = "rgba(80,20,60,.5)";
  ctx.fillRect(0, 38, W, H - 38);
  addHit(0, 0, W, H, () => {});
  const a = (millis() - ASK.t0) / 1000,
    e = eob(clamp(a / 0.4, 0, 1)),
    x = 120,
    y = 70,
    w = 760,
    h = 470;
  ctx.save();
  ctx.translate(500, 305);
  ctx.scale(0.9 + 0.1 * e, 0.9 + 0.1 * e);
  ctx.translate(-500, -305);
  ctx.fillStyle = "rgba(80,20,60,.35)";
  rr(ctx, x + 8, y + 12, w, h, 30);
  ctx.fill();
  ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [
    [0, "#fffbe8"],
    [1, "#ffe6f2"],
  ]);
  rr(ctx, x, y, w, h, 30);
  ctx.fill();
  ctx.strokeStyle = "#ff9fcb";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.save();
  rr(ctx, x, y, w, h, 30);
  ctx.clip();
  dots(ctx, x, y, w, h, 34, 5, "rgba(255,214,230,.6)");
  ctx.restore();
  // 열린 캡슐 (위 반쪽이 팡 하고 열려요)
  const cx = 500,
    cy = y + 62,
    op = eob(clamp(a / 0.45, 0, 1));
  ctx.save();
  ctx.translate(cx, cy);
  ctx.save();
  ctx.translate(-30 * op, -26 * op);
  ctx.rotate(-0.7 * op);
  ctx.fillStyle = "#ff7fb8";
  rr(ctx, -36, -22, 72, 30, 15);
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.6)";
  rr(ctx, -26, -16, 28, 7, 3.5);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#fff";
  rr(ctx, -36, -4, 72, 30, 15);
  ctx.fill();
  ctx.strokeStyle = "#ff7fb8";
  ctx.lineWidth = 3;
  rr(ctx, -36, -4, 72, 30, 15);
  ctx.stroke();
  ctx.restore();
  for (let i = 0; i < 6; i++) {
    const ph = clamp(a * 1.4 - i * 0.05, 0, 1);
    if (ph > 0 && ph < 1) {
      ctx.globalAlpha = 1 - ph;
      heart(
        ctx,
        cx + Math.cos(i * 1.05) * (30 + ph * 90),
        cy - 10 - Math.sin(i * 1.05 + 0.6) * ph * 70,
        9 + (i % 3) * 3,
        i % 2 ? "#ff8fc4" : "#ff4f8f",
      );
      ctx.globalAlpha = 1;
    }
  }
  txtStroke(
    "근데 있잖아....",
    500,
    y + 132,
    28,
    "#fff",
    "#e0589a",
    6,
    "center",
  );
  const size = ASK.q.length > 28 ? 40 : 46,
    ls = wrapLines(ASK.q, w - 120, size),
    lh = size * 1.42,
    y0 = y + 196 + (3 - Math.min(3, ls.length)) * lh * 0.35;
  ls.slice(0, 3).forEach((l, i) =>
    txt(l, 500, y0 + i * lh, size, "#3f2436", "center"),
  );
  gbtn(
    "다른 거 뽑기 ↻",
    500 - 250,
    y + h - 84,
    280,
    56,
    () => pullAsk(),
    "pk",
    22,
  );
  gbtn(
    "닫기",
    500 + 60,
    y + h - 78,
    180,
    48,
    () => {
      modal = null;
    },
    "si",
    20,
  );
  ctx.restore();
}

/* ===== 소개팅 초대장 → 인서의 편지 (글은 여기서 마음대로 고쳐도 돼요) ===== */
const INVITE_LETTER = [
  "살면서 처음으로 소개팅을 나가는 우리 정아, 벌써 심장 두근거리지?",
  "잘 보이려고 애쓰지 않아도 돼. 있는 그대로의 너는 이미 충분히 예쁘고, 같이 있으면 제일 편한 사람이니까.",
  "말이 꼬이거나 눈을 못 마주쳐도 괜찮아. 그것도 다 귀여운 거야.",
  "오늘은 시험 보는 날이 아니라, 예쁜 카페에서 맛있는 거 먹고 오는 날이라고 생각하자.",
  "잘 되면 내가 제일 먼저 축하해줄게. 안 돼도 괜찮아, 재밌는 얘깃거리 하나 생기는 거니까.",
  "마음 편하게 먹고, 즐겁게 다녀와! (눈은 깜빡여도 돼 ㅋㅋ)",
];

/* ===== 대화 쪽지 : 성공 · 실패 모두 그날 주고받은 말이 남아요 ===== */
let NOTE = null,
  noteScroll = 0,
  noteMax = 0;
function openNote(c) {
  NOTE = c;
  noteScroll = 0;
  modal = "note";
  modalT0 = millis();
  sfx("pop");
}
function drawNoteModal() {
  hits = [];
  const c = NOTE;
  if (!c) {
    modal = null;
    return;
  }
  const x = 150,
    y = 46,
    w = 700,
    h = 520;
  winBox(x, y, w, h, `💌 ${c.name}와의 대화 쪽지`);
  txt(
    `${c.date}  ·  ${c.fail ? (c.refused ? "애프터 거절" : "애프터 실패") : "애프터 성공"}  ·  상대 호감도 ${c.score}%  ·  내 평점 ${c.mine != null ? heartsOf(c.mine) : "미평가"}`,
    x + 26,
    y + 70,
    14,
    "#8a5a75",
  );
  if (c.memo)
    txt(
      ellip(`✏ 오늘의 한 줄  “${c.memo}”`, w - 60, 15),
      x + 26,
      y + 92,
      15,
      "#7b64c9",
    );
  const ax = x + 22,
    ay = y + 106,
    aw = w - 44,
    ah = h - 106 - 64;
  ctx.fillStyle = "#fffdf4";
  rr(ctx, ax, ay, aw, ah, 12);
  ctx.fill();
  ctx.strokeStyle = "#ffd0e0";
  ctx.lineWidth = 2;
  ctx.stroke();
  const rows =
      c.talk && c.talk.length
        ? c.talk
        : (c.diary || []).map((l) => ({ rec: l })),
    bw = 430;
  const L = rows.map((r) =>
    r.rec
      ? { k: "rec", ls: [r.rec], hh: 28 }
      : (() => {
          const ls = wrapLines(r.text, bw - 28, 15);
          return { k: r.w, ls, hh: ls.length * 21 + 18 };
        })(),
  );
  const total = L.reduce((a, r) => a + r.hh + 8, 0) + 10;
  noteMax = Math.max(0, total - ah);
  noteScroll = clamp(noteScroll, 0, noteMax);
  ctx.save();
  rr(ctx, ax, ay, aw, ah, 12);
  ctx.clip();
  let yy = ay + 8 - noteScroll;
  L.forEach((r) => {
    if (yy + r.hh > ay && yy < ay + ah) {
      if (r.k === "rec") {
        ctx.fillStyle = "#ffe0ef";
        rr(ctx, ax + 40, yy, aw - 80, 24, 12);
        ctx.fill();
        txt(
          ellip(r.ls[0], aw - 100, 13),
          ax + aw / 2,
          yy + 17,
          13,
          "#c13b7d",
          "center",
        );
      } else {
        const me = r.k === "me",
          bx = me ? ax + aw - bw - 14 : ax + 14;
        ctx.fillStyle = me ? "#efe9ff" : "#fff0f7";
        rr(ctx, bx, yy, bw, r.hh, 14);
        ctx.fill();
        ctx.strokeStyle = me ? "#b9a6f0" : "#ffb3d6";
        ctx.lineWidth = 2;
        ctx.stroke();
        r.ls.forEach((l, i) =>
          txt(l, bx + 14, yy + 25 + i * 21, 15, me ? "#4b3a8a" : "#3f2436"),
        );
      }
    }
    yy += r.hh + 8;
  });
  ctx.restore();
  if (!(c.talk && c.talk.length))
    txt(
      "(이 기록은 대화 쪽지가 남기 전에 저장됐어요)",
      500,
      ay + ah - 12,
      12,
      "#b79fb0",
      "center",
    );
  if (noteMax > 0) {
    gbtn(
      "▲",
      x + w - 56,
      ay + 4,
      32,
      32,
      () => {
        noteScroll = Math.max(0, noteScroll - 90);
      },
      "si",
      14,
    );
    gbtn(
      "▼",
      x + w - 56,
      ay + ah - 40,
      32,
      32,
      () => {
        noteScroll = Math.min(noteMax, noteScroll + 90);
      },
      "si",
      14,
    );
  }
  gbtn(
    "닫기",
    500 - 55,
    y + h - 52,
    110,
    38,
    () => {
      modal = null;
    },
    "si",
    16,
  );
}
function drawMailModal() {
  // "편지가 왔어요" 알림 → 확인하기를 눌러야 편지가 열려요
  hits = [];
  ctx.fillStyle = "rgba(80,20,60,.42)";
  ctx.fillRect(0, 38, W, H - 38);
  addHit(0, 0, W, H, () => {});
  const a = clamp((millis() - (modalT0 || 0)) / 380, 0, 1),
    e = eob(a),
    x = 290,
    y = 170,
    w = 420,
    h = 250;
  ctx.save();
  ctx.translate(500, 295);
  ctx.scale(0.85 + 0.15 * e, 0.85 + 0.15 * e);
  ctx.translate(-500, -295);
  ctx.globalAlpha = a;
  ctx.fillStyle = "rgba(80,20,60,.4)";
  rr(ctx, x + 7, y + 12, w, h, 26);
  ctx.fill();
  ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [
    [0, "#fffbe8"],
    [1, "#ffe6f2"],
  ]);
  rr(ctx, x, y, w, h, 26);
  ctx.fill();
  ctx.strokeStyle = "#ff7fb8";
  ctx.lineWidth = 6;
  ctx.stroke();
  ctx.save();
  ctx.translate(500, y + 66 + Math.sin(millis() / 260) * 4);
  ctx.fillStyle = "#fff";
  rr(ctx, -42, -28, 84, 56, 8);
  ctx.fill();
  ctx.strokeStyle = "#ff7fb8";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(-42, -26);
  ctx.lineTo(0, 6);
  ctx.lineTo(42, -26);
  ctx.stroke();
  heart(ctx, 0, 12, 10, "#ff4f8f");
  ctx.restore();
  txtStroke(
    "인서에게 편지가 왔어요!",
    500,
    y + 138,
    26,
    "#ff4f8f",
    "#fff",
    7,
    "center",
  );
  gbtn(
    "확인하기",
    500 - 100,
    y + 168,
    200,
    52,
    () => {
      openLetter();
    },
    "pk",
    22,
  );
  ctx.restore();
}
function drawLetterModal() {
  hits = [];
  ctx.fillStyle = "rgba(80,20,60,.5)";
  ctx.fillRect(0, 38, W, H - 38);
  addHit(0, 0, W, H, () => {});
  const x = 150,
    y = 56,
    w = 700,
    h = 520,
    a = clamp((millis() - (modalT0 || 0)) / 400, 0, 1);
  ctx.save();
  ctx.translate(500, 316);
  ctx.scale(0.92 + 0.08 * eob(a), 0.92 + 0.08 * eob(a));
  ctx.rotate(-0.012 * (1 - a));
  ctx.translate(-500, -316);
  ctx.globalAlpha = a;
  ctx.fillStyle = "rgba(80,20,60,.35)";
  rr(ctx, x + 8, y + 12, w, h, 18);
  ctx.fill();
  ctx.fillStyle = "#fffdf2";
  rr(ctx, x, y, w, h, 18);
  ctx.fill();
  ctx.strokeStyle = "#ff9fcb";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.save();
  rr(ctx, x, y, w, h, 18);
  ctx.clip();
  ctx.strokeStyle = "rgba(255,160,200,.35)";
  ctx.lineWidth = 1.5;
  for (let ly = y + 96; ly < y + h - 80; ly += 30) {
    ctx.beginPath();
    ctx.moveTo(x + 30, ly);
    ctx.lineTo(x + w - 30, ly);
    ctx.stroke();
  }
  ctx.restore();
  ctx.fillStyle = "rgba(255,200,230,.85)";
  ctx.save();
  ctx.translate(500, y - 2);
  ctx.rotate(-0.04);
  ctx.fillRect(-60, -14, 120, 28);
  ctx.restore();
  txtStroke("To. 정아에게 💌", x + 44, y + 62, 30, "#ff4f8f", "#fff", 6);
  heart(ctx, x + w - 60, y + 50, 22, "#ff8fc4");
  heart(ctx, x + w - 96, y + 74, 11, "#ffc3dd");
  if (letterPage === 0) {
    let yy = y + 106;
    const px = 18,
      lh = 30;
    INVITE_LETTER.forEach((p) => {
      wrapLines(p, w - 90, px).forEach((l) => {
        txt(l, x + 44, yy, px, "#4a2a3e");
        yy += lh;
      });
      yy += 8;
    });
    txt("— 인서가 ♥", x + w - 44, yy + 12, 20, "#c13b7d", "right");
    gbtn(
      "소개팅 하러 가기",
      x + w / 2 - 250,
      y + h - 72,
      280,
      50,
      () => {
        modal = null;
        setScene("pick");
      },
      "pk",
      20,
    );
  } else {
    letterPage = 0;
  }
  gbtn(
    "닫기",
    x + w / 2 + 50,
    y + h - 66,
    120,
    38,
    () => {
      modal = null;
    },
    "si",
    16,
  );
  ctx.restore();
}

function drawGuestModal() {
  hits = [];
  const x = 220,
    y = 74,
    w = 560,
    h = 480,
    vis = 4,
    rowH = 66;
  winBox(x, y, w, h, memoAsk ? "🔒 잠긴 메모" : "💌 정아의 메모장");
  if (memoAsk) {
    memoLockUI(x, y, w, h);
    return;
  }
  guestScroll = clamp(guestScroll, 0, Math.max(0, guest.length - vis));
  guest.slice(guestScroll, guestScroll + vis).forEach((g, i) => {
    const yy = y + 56 + i * rowH,
      shut = g.locked && !memoRev[g.ts];
    ctx.fillStyle = g.user ? "#fff7fb" : "#fff";
    rr(ctx, x + 20, yy, w - 76, rowH - 6, 12);
    ctx.fill();
    ctx.setLineDash(g.user ? [] : [4, 3]);
    ctx.strokeStyle = g.user ? "#ff9fcb" : "#f0b8d4";
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.setLineDash([]);
    if (shut) {
      padlock(x + 46, yy + 24, 0.9, "#e0589a");
      txt("잠긴 메모 · 눌러서 열기", x + 70, yy + 28, 14, "#a0145a");
      txt(
        `${g.from ? g.from + " · " : ""}${g.date || ""}`,
        x + 32,
        yy + 52,
        11,
        "#b08aa8",
      );
      if (hov(x + 20, yy, w - 76, rowH - 6)) {
        ctx.strokeStyle = "#ff2f93";
        ctx.lineWidth = 3;
        rr(ctx, x + 20, yy, w - 76, rowH - 6, 12);
        ctx.stroke();
      }
      addHit(x + 20, yy, w - 76, rowH - 6, () => {
        memoAsk = g;
        memoPin = "";
      });
    } else {
      wrapLines(g.text, w - 126, 14)
        .slice(0, 2)
        .forEach((l, k) => txt(l, x + 32, yy + 22 + k * 18, 14, "#4a2a3e"));
      txt(
        `${g.from ? g.from + " · " : ""}${g.date || ""}`,
        x + 32,
        yy + 52,
        11,
        "#b08aa8",
      );
      if (g.locked) padlock(x + w - 90, yy + 30, 0.7, "#c9a0b8");
    }
  });
  gbtn(
    "▲",
    x + w - 48,
    y + 60,
    32,
    32,
    () => {
      guestScroll = Math.max(0, guestScroll - 1);
    },
    "si",
    14,
  );
  gbtn(
    "▼",
    x + w - 48,
    y + 60 + vis * rowH - 40,
    32,
    32,
    () => {
      guestScroll = Math.min(Math.max(0, guest.length - vis), guestScroll + 1);
    },
    "si",
    14,
  );
  txt(
    `${guest.length > vis ? `${guestScroll + 1}~${Math.min(guest.length, guestScroll + vis)} / ${guest.length}` : ""}`,
    x + w - 32,
    y + 60 + 36 + 40,
    11,
    "#b08aa8",
    "center",
  );
  guestInputs(true, x + 20, y + 352, w - 40 - 92, 40, 16);
  gbtn("남기기", x + w - 20 - 84, y + 352, 84, 40, guestPost, "pk", 16);
  gbtn(
    memoNewLock ? "암호 걸림 ✓" : "암호 걸기",
    x + 20,
    y + h - 46,
    130,
    32,
    () => {
      memoNewLock = !memoNewLock;
      if (memoNewLock) toast("이 메모에만 암호(정아 생일)가 걸려요");
    },
    memoNewLock ? "lv" : "si",
    14,
  );
  gbtn(
    "닫기",
    x + w / 2 + 20,
    y + h - 46,
    100,
    32,
    () => {
      modal = null;
    },
    "si",
    15,
  );
}
function drawCalib() {
  hits = [];
  ctx.fillStyle = lg(ctx, 0, 0, 0, H, [
    [0, "#ffe3f1"],
    [1, "#ffc2de"],
  ]);
  ctx.fillRect(0, 0, W, H);
  addHit(0, 0, W, H, () => {});
  dots(ctx, 0, 0, W, H, 34, 5, "rgba(255,255,255,.55)");
  txtStroke("정면을 봐주세요", 500, 92, 36, "#fff", "#c93a7e", 7, "center");
  const F = { x: 290, y: 142, w: 420, h: 315 },
    ok = input.face,
    vv = input.cam && vid && vid.readyState >= 2 && vid.videoWidth;
  ctx.fillStyle = "rgba(120,30,80,.35)";
  rr(ctx, F.x + 6, F.y + 10, F.w, F.h, 26);
  ctx.fill();
  ctx.fillStyle = "#ff5fa6";
  rr(ctx, F.x - 8, F.y - 8, F.w + 16, F.h + 16, 32);
  ctx.fill();
  ctx.save();
  rr(ctx, F.x, F.y, F.w, F.h, 24);
  ctx.clip();
  ctx.fillStyle = "#2a1a2f";
  ctx.fillRect(F.x, F.y, F.w, F.h);
  let dw = F.w,
    dh = F.h;
  if (vv) {
    const vw = vid.videoWidth,
      vh = vid.videoHeight,
      sc = Math.max(F.w / vw, F.h / vh);
    dw = vw * sc;
    dh = vh * sc;
    ctx.save();
    ctx.translate(F.x + F.w, F.y);
    ctx.scale(-1, 1);
    ctx.drawImage(vid, (F.w - dw) / 2, (F.h - dh) / 2, dw, dh);
    ctx.restore(); // 거울처럼 좌우 뒤집어서 보여줘요
  } else
    txt(
      "카메라 화면을 불러오는 중…",
      F.x + F.w / 2,
      F.y + F.h / 2,
      16,
      "#ffd0e8",
      "center",
    );
  ctx.restore();
  if (!ok)
    txt("카메라를 봐주세요", 500, F.y + F.h + 40, 17, "#8a3a64", "center");
  txtStroke(
    String(Math.max(1, Math.ceil(calib.t))),
    850,
    340,
    120,
    "#e0589a",
    "#fff",
    9,
    "center",
  );
  wrapTxt(
    "화면 가운데를\n똑바로 봐주세요\n3초만 가만히!",
    140,
    270,
    200,
    26,
    17,
    "#8a3a64",
    "center",
  );
  gbtn(
    "건너뛰기",
    430,
    560,
    140,
    32,
    () => {
      const cb = calib && calib.cb;
      calib = null;
      cb && cb();
    },
    "si",
    14,
  );
}

/* ===== p5 메인 ===== */
function setup() {
  createCanvas(windowWidth, windowHeight);
  ctx = drawingContext;
  frameRate(60);
  [
    ["https://cdn.jsdelivr.net/npm/galmuri/dist/galmuri.css"],
    ["https://fonts.googleapis.com/css2?family=DotGothic16&display=swap"],
  ].forEach(([u]) => {
    const l = document.createElement("link");
    l.rel = "stylesheet";
    l.href = u;
    document.head.appendChild(l);
  });
  bgImg = loadFileImg("background.jpg");
  kissImg = loadFileImg("kiss or slap.png");
  entryImg = loadFileImg("start.gif", true);
  boothImg = new Image();
  boothImg.src = "598.jpg";
  phoneImg = new Image();
  phoneImg.onerror = () => {
    phoneImg = null;
  };
  phoneImg.src = "phone.png";
  seqTile = makeSeq();
  polkaTile = makePolka();
  heartTile = makeHeartBg();
  roomBg = makeRoom();
  cafeBg = makeCafe();
  jeongaImg = new Image();
  jeongaImg.onerror = () => {
    jeongaImg = null;
  };
  jeongaImg.src = "jeonga.png";
  if (document.fonts && document.fonts.load)
    Promise.all([
      document.fonts.load("56px Galmuri11"),
      document.fonts.load("16px DotGothic16"),
    ])
      .then(() => {
        roomBg = makeRoom();
        cafeBg = makeCafe();
      })
      .catch(() => {});
}
function drawBezel() {
  ctx.save();
  ctx.shadowColor = "rgba(60,0,40,.7)";
  ctx.shadowBlur = 34;
  ctx.shadowOffsetY = 16;
  ctx.fillStyle = lg(ctx, 0, -30, 0, H + 30, [
    [0, "#ffc9e4"],
    [0.3, "#ff86c2"],
    [0.7, "#f0509b"],
    [1, "#c92a78"],
  ]);
  rr(ctx, -34, -28, W + 68, H + 56, 70);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "rgba(255,255,255,.5)";
  rr(ctx, -24, -22, W + 48, 22, 30);
  ctx.fill();
  ctx.strokeStyle = "rgba(255,255,255,.65)";
  ctx.lineWidth = 3;
  rr(ctx, -34, -28, W + 68, H + 56, 70);
  ctx.stroke();
  ctx.fillStyle = "#14060f";
  rr(ctx, -10, -10, W + 20, H + 20, 38);
  ctx.fill();
  ctx.strokeStyle = "#ff4fa3";
  ctx.lineWidth = 3;
  ctx.stroke();
}
function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
function draw() {
  camFrame++;
  const dt = Math.min(0.05, deltaTime / 1000),
    t = millis() / 1000;
  if (imgOk(bgImg)) {
    const k = Math.max(
        width / bgImg.naturalWidth,
        height / bgImg.naturalHeight,
      ),
      iw = bgImg.naturalWidth * k,
      ih = bgImg.naturalHeight * k;
    ctx.drawImage(bgImg, (width - iw) / 2, (height - ih) / 2, iw, ih);
  } else fillSeq(ctx, 0, 0, width, height); // 바깥 배경 = 핑크 스팽글 사진
  ctx.fillStyle = (() => {
    const g = ctx.createRadialGradient(
      width / 2,
      height / 2,
      Math.min(width, height) * 0.3,
      width / 2,
      height / 2,
      Math.max(width, height) * 0.75,
    );
    g.addColorStop(0, "rgba(60,0,40,0)");
    g.addColorStop(1, "rgba(60,0,40,.55)");
    return g;
  })();
  ctx.fillRect(0, 0, width, height);
  S = Math.min((width - 96) / W, (height - 84) / H);
  OX = (width - W * S) / 2;
  OY = (height - H * S) / 2;
  mx = (mouseX - OX) / S;
  my = (mouseY - OY) / S;
  hits = [];
  readCam();
  updateAim(dt);
  updateEyes(dt);
  updateCalib(dt);
  if (toastT > 0) toastT -= dt;
  if (
    !input.cam &&
    scene === "booth" &&
    booth &&
    hov(SCR.x, SCR.y, SCR.w, SCR.h)
  )
    input.aim = clamp((mx - SCR.x) / SCR.w, 0, 1);
  if (
    !input.cam &&
    scene === "date" &&
    (dgame === "tele" || dgame === "confess") &&
    mouseX !== pmouseX &&
    hov(0, 0, W, H)
  ) {
    input.aim = clamp(mx / W, 0, 1);
    input.keyMode = false;
  }
  ctx.save();
  ctx.translate(OX, OY);
  ctx.scale(S, S);
  const bare = scene === "slap"; // CLAP or SLAP : 앱 틀 없이 반짝이 배경 위에 기계만
  if (!bare) drawBezel();
  ctx.save();
  if (!bare) {
    rr(ctx, 0, 0, W, H, 26);
    ctx.clip();
  }
  if (scene === "entry") drawEntry(t);
  else if (scene === "home") drawHome(t);
  else if (scene === "pick") drawPick(t);
  else if (scene === "date") drawDate(dt, t);
  else if (scene === "album") drawAlbum(t);
  else if (scene === "booth") drawBoothScene(dt, t);
  else if (scene === "wink") drawWink(dt, t);
  else if (scene === "slap") drawSlap(dt, t);
  if (autoLetter && scene === "home") {
    if (!autoT) autoT = millis();
    if (!modal && !calib && millis() - autoT > 900) {
      autoLetter = false;
      modal = "mail";
      modalT0 = millis();
      sfx("pop");
    }
  } // 시작하자마자 편지 자동으로 열기
  slapCamPip(bare);
  if (!bare) drawTopbar();
  if (modal === "strip") drawStripModal(dt);
  else if (modal === "guest") drawGuestModal();
  else if (modal === "letter") drawLetterModal();
  else if (modal === "mail") drawMailModal();
  else if (modal === "note") drawNoteModal();
  else if (modal === "ask") drawAskModal();
  if ((modal !== "guest" || memoAsk) && GI && GI.on) guestInputs(false);
  if (calib) drawCalib();
  if (toastT > 0) {
    const a = clamp(toastT / 0.4, 0, 1);
    ctx.globalAlpha = a;
    ctx.font = `17px ${FONT}`;
    const tw = ctx.measureText(toastMsg).width + 44;
    ctx.fillStyle = "#b83479";
    rr(ctx, 500 - tw / 2, 54, tw, 34, 17);
    ctx.fill();
    ctx.fillStyle = lg(ctx, 0, 50, 0, 84, [
      [0, "#ff9fc7"],
      [1, "#f0589f"],
    ]);
    rr(ctx, 500 - tw / 2, 50, tw, 34, 17);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 2;
    ctx.stroke();
    txt(toastMsg, 500, 73, 17, "#fff", "center");
    ctx.globalAlpha = 1;
  }
  ctx.restore();
  ctx.restore();
  const typing =
    document.activeElement && document.activeElement.tagName === "INPUT";
  const want = mouseIsPressed && !typing ? CUR_HAND : CUR_ARROW;
  if (want !== curNow) {
    curNow = want;
    ctx.canvas.style.cursor = want;
  }
}
function mousePressed(ev) {
  if (ev && ev.target && ev.target.tagName === "INPUT") return true; // 글 입력칸 클릭은 p5 가 건드리지 않게
  const lx = (mouseX - OX) / S,
    ly = (mouseY - OY) / S;
  for (let i = hits.length - 1; i >= 0; i--) {
    const h = hits[i];
    if (lx >= h.x && lx <= h.x + h.w && ly >= h.y && ly <= h.y + h.h) {
      if (h.fn) {
        sfx("click");
        h.fn();
      }
      return false;
    }
  }
}
function keyPressed() {
  if (document.activeElement && document.activeElement.tagName === "INPUT")
    return;
  if (modal === "guest" && memoAsk) {
    if (/^[0-9]$/.test(key)) {
      memoKey(key);
      return false;
    }
    if (keyCode === BACKSPACE) {
      memoPin = memoPin.slice(0, -1);
      return false;
    }
    if (keyCode === ESCAPE) {
      memoAsk = null;
      memoPin = "";
      return false;
    }
  }
  if (scene === "date" && !modal) {
    if (gstate === "say" && (keyCode === 32 || keyCode === ENTER)) {
      dlgClick();
      return false;
    }
    if (dgame === "gauge" && (keyCode === 32 || keyCode === ENTER)) {
      gaugeGo();
      return false;
    }
    if (dgame === "diary" && DR) {
      if (/^[1-4]$/.test(key)) {
        DR.sel = +key;
        return false;
      }
      if (keyCode === LEFT_ARROW) {
        DR.sel = Math.max(1, (DR.sel || 2) - 1);
        return false;
      }
      if (keyCode === RIGHT_ARROW) {
        DR.sel = Math.min(4, (DR.sel || 0) + 1);
        return false;
      }
      if (keyCode === ENTER && DR.sel > 0) {
        commitDiary();
        return false;
      }
    }
    if (dgame === "pickline" && PK) {
      const mineN = D.talk.filter((r) => r.w === "me").length;
      if (/^[1-4]$/.test(key) && +key <= mineN) {
        PK.sel = +key - 1;
        return false;
      }
      if (keyCode === ENTER && PK.sel >= 0) {
        commitPick(D.talk.filter((r) => r.w === "me")[PK.sel].text);
        return false;
      }
    }
    if (dgame === "tele" && TL) {
      if (TL.phase === "reply" && (key === "1" || key === "2")) {
        chooseReply(+key - 1);
        return false;
      }
      if (
        (TL.phase === "talk" || TL.phase === "react") &&
        (keyCode === 32 || keyCode === ENTER)
      ) {
        nextTalk();
        return false;
      }
    }
    if (dgame === "confess" && keyCode === ENTER) {
      acceptConfess();
      return false;
    }
    if (dgame === "confess" && (key === "n" || key === "N")) {
      declineConfess();
      return false;
    }
    if (
      (dgame === "tele" || dgame === "confess") &&
      !input.cam &&
      [LEFT_ARROW, RIGHT_ARROW, UP_ARROW, DOWN_ARROW].includes(keyCode)
    ) {
      const d = keyCode === LEFT_ARROW ? -1 : keyCode === RIGHT_ARROW ? 1 : 0;
      input.aim = d < 0 ? 0.08 : d > 0 ? 0.92 : 0.5;
      input.keyMode = true;
      input.keyT = millis();
      if (d && TL && TL.phase === "chant" && TL.t >= TL.iv * 2 && TL.my == null)
        TL.my = d;
      return false;
    }
  }
  if (
    scene === "date" &&
    dgame === "stare" &&
    ST &&
    ST.phase === "run" &&
    !input.cam &&
    ST.armed &&
    (key === "b" || key === "B")
  ) {
    stareBlink();
    return false;
  }
  if (scene === "slap" && SL) {
    if (SL.phase === "wait" && (key === "c" || key === "C")) {
      sfx("clap");
      slapChoose("clap");
      return false;
    }
    if (SL.phase === "wait" && (key === "s" || key === "S")) {
      slapChoose("slap");
      return false;
    }
    if (SL.phase === "pick") {
      if (keyCode === LEFT_ARROW) {
        SL.page = Math.max(0, SL.page - 1);
        return false;
      }
      if (keyCode === RIGHT_ARROW) {
        SL.page++;
        return false;
      }
    }
  }
  if (
    scene === "wink" &&
    WK &&
    WK.phase === "run" &&
    !input.cam &&
    (keyCode === 32 || keyCode === ENTER)
  ) {
    winkCount();
    return false;
  }
  if (scene === "wink" && WK && WK.phase === "ready" && keyCode === ENTER) {
    startWinkRun();
    return false;
  }
  if (
    scene === "booth" &&
    booth &&
    booth.step === 3 &&
    (key === "v" || key === "V")
  ) {
    setBoothPose("V");
    return false;
  }
  if (
    scene === "booth" &&
    booth &&
    booth.step === 3 &&
    (key === "h" || key === "H")
  ) {
    setBoothPose("heart");
    return false;
  }
  if (scene === "pick" && /^[1-4]$/.test(key)) {
    startDate(PARTNERS[+key - 1]);
    return false;
  }
  if (keyCode === 32) return false;
  if (keyCode === ENTER) {
    manualShot();
    return false;
  }
}
function mouseWheel(e) {
  if (modal === "note") {
    noteScroll = clamp(noteScroll + e.delta * 0.6, 0, noteMax);
    return false;
  }
  if (modal === "guest") {
    guestScroll += e.delta > 0 ? 1 : -1;
    return false;
  }
  if (scene === "album" && !modal) {
    albumScroll = clamp(albumScroll + e.delta, 0, albumMax);
    return false;
  }
}

/* ===== 미니 3D 엔진 : 3D 모델(폴리곤 메시)을 조명 계산해서 캔버스에 그려 ===== */
const F3 = 760,
  CX3 = 500,
  CY3 = 300;
const LIGHT3 = (() => {
  const l = [-0.42, 0.82, -0.5],
    n = Math.hypot(l[0], l[1], l[2]);
  return l.map((v) => v / n);
})();
const hexRGB = (h) => {
  if (h[0] === "r") {
    const q = h.match(/\d+/g);
    return [+q[0], +q[1], +q[2]];
  }
  if (h.length === 4) h = "#" + h[1] + h[1] + h[2] + h[2] + h[3] + h[3];
  const n = parseInt(h.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};
const newMesh = () => ({ v: [], f: [] });
function mFace(m, ids, col, sp) {
  m.f.push({ i: ids, c: hexRGB(col), sp: sp || 0 });
}
// 회전체(lathe): prof = [[반지름, 높이], ...]. o.axz=true 면 z축이 회전축.
function mLathe(m, prof, col, o) {
  o = o || {};
  const segs = o.segs || 28,
    a0 = o.a0 != null ? o.a0 : 0,
    a1 = o.a1 != null ? o.a1 : Math.PI * 2,
    p = o.p || [0, 0, 0],
    sc = o.s || [1, 1, 1],
    sp = o.sp || 0,
    axz = !!o.axz,
    base = m.v.length,
    cols = Array.isArray(col) ? col : null;
  for (let r = 0; r < prof.length; r++)
    for (let s = 0; s <= segs; s++) {
      const a = a0 + ((a1 - a0) * s) / segs,
        R = prof[r][0],
        Y = prof[r][1],
        cx = Math.cos(a) * R,
        cz = Math.sin(a) * R;
      m.v.push(
        axz
          ? [cx * sc[0] + p[0], cz * sc[1] + p[1], Y * sc[2] + p[2]]
          : [cx * sc[0] + p[0], Y * sc[1] + p[1], cz * sc[2] + p[2]],
      );
    }
  for (let r = 0; r < prof.length - 1; r++)
    for (let s = 0; s < segs; s++) {
      const i0 = base + r * (segs + 1) + s,
        i1 = i0 + 1,
        i2 = i1 + segs + 1,
        i3 = i0 + segs + 1;
      mFace(m, [i0, i1, i2, i3], cols ? cols[r] : col, sp);
    }
}
const sphereProf = (R, n) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const t = (Math.PI * i) / n;
    return [Math.sin(t) * R, -Math.cos(t) * R];
  });
// 방사형 벽(케이크 단면): 각도 a, 반지름 r0→r1, 높이 y0→y1
function mWall(m, a, r0, r1, y0, y1, col, sp, n) {
  n = n || 5;
  const base = m.v.length,
    ca = Math.cos(a),
    sa = Math.sin(a);
  for (let i = 0; i <= n; i++) {
    const r = r0 + ((r1 - r0) * i) / n;
    m.v.push([r * ca, y0, r * sa]);
    m.v.push([r * ca, y1, r * sa]);
  }
  for (let i = 0; i < n; i++) {
    const b = base + i * 2;
    mFace(m, [b, b + 2, b + 3, b + 1], col, sp);
  }
}
function mBox(m, x0, x1, y0, y1, z0, z1, col, sp) {
  const b = m.v.length;
  for (const x of [x0, x1])
    for (const y of [y0, y1]) for (const z of [z0, z1]) m.v.push([x, y, z]);
  [
    [0, 1, 3, 2],
    [4, 6, 7, 5],
    [0, 4, 5, 1],
    [2, 3, 7, 6],
    [0, 2, 6, 4],
    [1, 5, 7, 3],
  ].forEach((f) =>
    mFace(
      m,
      f.map((i) => b + i),
      col,
      sp,
    ),
  );
}
function mShift(m, dx, dy, dz) {
  m.v.forEach((v) => {
    v[0] += dx;
    v[1] += dy;
    v[2] += dz;
  });
  return m;
}

/* 3x3 회전행렬 */
const mRx = (a) => {
  const c = Math.cos(a),
    s = Math.sin(a);
  return [1, 0, 0, 0, c, -s, 0, s, c];
};
const mRy = (a) => {
  const c = Math.cos(a),
    s = Math.sin(a);
  return [c, 0, s, 0, 1, 0, -s, 0, c];
};
const mRz = (a) => {
  const c = Math.cos(a),
    s = Math.sin(a);
  return [c, -s, 0, s, c, 0, 0, 0, 1];
};
const mMul = (A, B) => {
  const R = [];
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++)
      R.push(
        A[i * 3] * B[j] + A[i * 3 + 1] * B[3 + j] + A[i * 3 + 2] * B[6 + j],
      );
  return R;
};
const mVec = (A, v) => [
  A[0] * v[0] + A[1] * v[1] + A[2] * v[2],
  A[3] * v[0] + A[4] * v[1] + A[5] * v[2],
  A[6] * v[0] + A[7] * v[1] + A[8] * v[2],
];

/* objs = [{ m: mesh, R: 3x3, p: [x,y,z] }] → 한꺼번에 깊이 정렬해서 그림 (카메라는 원점에서 +z를 봄, y는 위) */
function render3(c, objs, alpha, cam) {
  const K = cam || { cx: CX3, cy: CY3, f: F3 },
    list = [];
  for (const o of objs) {
    const wv = o.m.v.map((v) => {
      const r = mVec(o.R, v);
      return [r[0] + o.p[0], r[1] + o.p[1], r[2] + o.p[2]];
    });
    for (const f of o.m.f) {
      const a = wv[f.i[0]],
        b = wv[f.i[1]],
        d = wv[f.i[2]];
      let zs = 0,
        zmin = 1e9;
      for (const i of f.i) {
        const z = wv[i][2];
        zs += z;
        if (z < zmin) zmin = z;
      }
      if (zmin < 0.25) continue;
      let ux = b[0] - a[0],
        uy = b[1] - a[1],
        uz = b[2] - a[2],
        vx = d[0] - a[0],
        vy = d[1] - a[1],
        vz = d[2] - a[2];
      let nx = uy * vz - uz * vy,
        ny = uz * vx - ux * vz,
        nz = ux * vy - uy * vx;
      const nl = Math.hypot(nx, ny, nz) || 1;
      nx /= nl;
      ny /= nl;
      nz /= nl;
      const mx_ = (a[0] + d[0]) / 2,
        my_ = (a[1] + d[1]) / 2,
        mz_ = (a[2] + d[2]) / 2,
        vl = Math.hypot(mx_, my_, mz_) || 1,
        tx = -mx_ / vl,
        ty = -my_ / vl,
        tz = -mz_ / vl;
      if (nx * tx + ny * ty + nz * tz < 0) {
        nx = -nx;
        ny = -ny;
        nz = -nz;
      }
      const df = Math.max(0, nx * LIGHT3[0] + ny * LIGHT3[1] + nz * LIGHT3[2]);
      let hx = LIGHT3[0] + tx,
        hy = LIGHT3[1] + ty,
        hz = LIGHT3[2] + tz;
      const hl = Math.hypot(hx, hy, hz) || 1;
      const spc = f.sp
        ? Math.pow(Math.max(0, (nx * hx + ny * hy + nz * hz) / hl), 40) *
          f.sp *
          0.55
        : 0;
      const rim =
        Math.pow(1 - Math.max(0, nx * tx + ny * ty + nz * tz), 3) * 0.12;
      const sh = 0.66 + 0.46 * df + rim;
      const r = Math.min(255, f.c[0] * sh + 255 * spc),
        g = Math.min(255, f.c[1] * sh + 255 * spc),
        bl = Math.min(255, f.c[2] * sh + 255 * spc + (1 - df) * 14);
      list.push({
        z: zs / f.i.length - (f.b || 0),
        pts: f.i.map((i) => wv[i]),
        col: `rgb(${r | 0},${g | 0},${bl | 0})`,
      });
    }
  }
  list.sort((p, q) => q.z - p.z);
  c.save();
  c.globalAlpha = alpha == null ? 1 : alpha;
  c.lineJoin = "round";
  c.lineWidth = 1;
  for (const f of list) {
    c.beginPath();
    f.pts.forEach((q, i) => {
      const sx = K.cx + (K.f * q[0]) / q[2],
        sy = K.cy - (K.f * q[1]) / q[2];
      if (i) c.lineTo(sx, sy);
      else c.moveTo(sx, sy);
    });
    c.closePath();
    c.fillStyle = f.col;
    c.strokeStyle = f.col;
    c.fill();
    c.stroke();
  }
  c.restore();
}
const proj3 = (p) => [
  CX3 + (F3 * p[0]) / p[2],
  CY3 - (F3 * p[1]) / p[2],
  F3 / p[2],
];

/* ----- 3D 모델 만들기 (한 번만) ----- */
const MODEL3 = {};
function buildFork() {
  const m = newMesh(),
    steel = "#d9deea",
    steelD = "#b9c0d2";
  for (const x of [-0.52, -0.17, 0.17, 0.52])
    mBox(m, x - 0.055, x + 0.055, -0.07, 0.03, -0.5, 1.05, steel, 0.9);
  mBox(m, -0.62, 0.62, -0.07, 0.03, 1.0, 1.35, steel, 0.9);
  mBox(m, -0.3, 0.3, -0.07, 0.035, 1.35, 2.3, steelD, 0.9);
  mLathe(
    m,
    [
      [0.1, 2.2],
      [0.13, 2.6],
      [0.2, 4.2],
      [0.27, 8.5],
      [0.2, 9],
      [0, 9.1],
    ],
    steel,
    { axz: true, segs: 14, sp: 0.95, p: [0, -0.02, 0] },
  );
  return m;
}
function buildCake() {
  const m = newMesh(),
    R = 2.2,
    A = 0.5,
    a0 = Math.PI / 2 - A,
    a1 = Math.PI / 2 + A;
  const layers = [
    [0.06, 0.36, "#f8d898", 0.05],
    [0.36, 0.47, "#ffb6cc", 0.3],
    [0.47, 0.77, "#f8d898", 0.05],
    [0.77, 0.9, "#fffaf6", 0.3],
  ];
  for (const [y0, y1, col, sp] of layers) {
    mLathe(
      m,
      [
        [R, y0],
        [R, y1],
      ],
      col,
      { a0, a1, segs: 14, sp },
    );
    mWall(m, a0, 0.02, R, y0, y1, col, sp, 6);
    mWall(m, a1, 0.02, R, y0, y1, col, sp, 6);
  }
  mLathe(
    m,
    [
      [0, 0.905],
      [R * 0.34, 0.905],
      [R * 0.67, 0.905],
      [R, 0.905],
    ],
    "#fffaf6",
    { a0, a1, segs: 14, sp: 0.35 },
  );
  // 딸기
  const SB = [
      [0, 0],
      [0.34, 0.02],
      [0.55, 0.3],
      [0.56, 0.62],
      [0.42, 0.98],
      [0.18, 1.24],
      [0, 1.32],
    ],
    SS = 0.78,
    sx0 = 0,
    sz0 = 1.55;
  mLathe(m, SB, "#ff2f50", {
    segs: 16,
    sp: 0.85,
    p: [sx0, 0.88, sz0],
    s: [SS, SS, SS],
  });
  for (let i = 0; i < 16; i++) {
    const t = 0.12 + 0.72 * ((i * 0.618) % 1),
      k = Math.min(SB.length - 2, Math.floor(t * (SB.length - 1))),
      f = t * (SB.length - 1) - k,
      r = (SB[k][0] + (SB[k + 1][0] - SB[k][0]) * f) * SS * 1.02,
      y = (SB[k][1] + (SB[k + 1][1] - SB[k][1]) * f) * SS,
      an = i * 2.4;
    mBox(
      m,
      sx0 + r * Math.cos(an) - 0.025,
      sx0 + r * Math.cos(an) + 0.025,
      0.88 + y - 0.025,
      0.88 + y + 0.025,
      sz0 + r * Math.sin(an) - 0.025,
      sz0 + r * Math.sin(an) + 0.025,
      "#ffe9a0",
      0.2,
    );
  }
  mLathe(
    m,
    [
      [0.12, 1.3],
      [0.4, 1.2],
      [0.52, 1.1],
    ],
    "#3fb85a",
    { segs: 8, sp: 0.3, p: [sx0, 0.88, sz0], s: [SS, SS, SS] },
  );
  mLathe(
    m,
    [
      [0.03, 1.3],
      [0.03, 1.55],
    ],
    "#3a8f46",
    { segs: 6, p: [sx0, 0.88, sz0], s: [SS, SS, SS] },
  );
  // 생크림 장식
  const RO = [
    [0.3, 0],
    [0.27, 0.1],
    [0.2, 0.22],
    [0.12, 0.32],
    [0.05, 0.4],
    [0, 0.46],
  ];
  [
    [0, 0.7, 0.75],
    [-0.32, 1.0, 0.9],
    [0.32, 1.0, 0.9],
  ].forEach(([x, z, s]) =>
    mLathe(m, RO, "#fffdfb", {
      segs: 14,
      sp: 0.5,
      p: [x, 0.9, z],
      s: [s, s, s],
    }),
  );
  return mShift(m, 0, 0, -1.1);
}
function buildPudding() {
  const m = newMesh(),
    R = 1;
  mLathe(
    m,
    [
      [0.9, 0.06],
      [1, 0.2],
      [0.98, 0.72],
      [0.88, 0.94],
    ],
    ["#ffd45c", "#ffe27f", "#ffe9a0"],
    { segs: 30, sp: 0.25 },
  );
  mLathe(
    m,
    [
      [0.88, 0.94],
      [0.62, 0.985],
      [0.3, 1.01],
      [0, 1.02],
    ],
    "#8f4310",
    { segs: 30, sp: 0.9 },
  );
  [
    [0.2, 0.5, 0.2],
    [1.2, 0.4, 0.3],
    [2.2, 0.55, 0.22],
    [3.1, 0.35, 0.2],
    [4.1, 0.5, 0.25],
    [5.1, 0.42, 0.22],
  ].forEach(([an, len, w]) =>
    mLathe(
      m,
      [
        [0.89, 0.945],
        [0.99, 0.72],
        [1.0, 0.72 - len],
      ],
      "#8f4310",
      { a0: an, a1: an + w, segs: 3, sp: 0.9 },
    ),
  );
  mLathe(
    m,
    [
      [0.26, 0],
      [0.24, 0.1],
      [0.18, 0.22],
      [0.1, 0.32],
      [0.04, 0.4],
      [0, 0.45],
    ],
    "#fffdfb",
    { segs: 14, sp: 0.5, p: [0, 1.0, 0] },
  );
  mLathe(m, sphereProf(0.17, 8), "#e5122f", {
    segs: 12,
    sp: 0.95,
    p: [0, 1.55, 0],
    s: [1, 1, 1],
  });
  mLathe(
    m,
    [
      [0.012, 0],
      [0.012, 0.25],
    ],
    "#3a8f46",
    { segs: 4, p: [0, 1.66, 0] },
  );
  return m;
}
function buildMacaron() {
  const m = newMesh();
  mLathe(
    m,
    [
      [0, 0.06],
      [1.0, 0.06],
      [1.14, 0.12],
      [1.12, 0.22],
      [1.0, 0.3],
      [0.8, 0.35],
      [0, 0.36],
    ],
    ["#ffd6e8", "#ffa7cc", "#ff94c2", "#ff8bbb", "#ff86b6", "#ff82b3"],
    { segs: 32, sp: 0.6 },
  );
  mLathe(
    m,
    [
      [0.99, 0.35],
      [0.99, 0.62],
    ],
    "#fff4ea",
    { segs: 32, sp: 0.35 },
  );
  mLathe(
    m,
    [
      [0.8, 0.62],
      [1.0, 0.67],
      [1.12, 0.75],
      [1.14, 0.85],
      [1.0, 0.92],
      [0.6, 0.98],
      [0, 1.0],
    ],
    ["#ffa7cc", "#ff94c2", "#ff8bbb", "#ff86b6", "#ff7eb0", "#ff9cc8"],
    { segs: 32, sp: 0.85 },
  );
  return m;
}
function model3(id) {
  if (!MODEL3[id])
    MODEL3[id] =
      id === "fork"
        ? buildFork()
        : id === "cake"
          ? buildCake()
          : id === "pudding"
            ? buildPudding()
            : buildMacaron();
  return MODEL3[id];
}
const FOOD_ID = ["cake", "pudding", "macaron"];
const FOOD_TILT = [-0.5, -0.6, -0.95],
  FOOD_Z = [0.95, 0.0, 0.0],
  FOOD_Y = [0.0, 0.0, 0.05];

/* 포크 + 음식 묶음 포즈 : 팁이 월드 (x,y,z)에 오도록. 반환: render3 용 objs */
function forkObjs(tip, t, withFood, foodIdx, wob) {
  const Rf = mMul(
    mRy(0.17 + (wob || 0) * 0.04),
    mRx(-0.12 + Math.sin(t * 3) * 0.015 * (wob || 0)),
  );
  const objs = [{ m: model3("fork"), R: Rf, p: tip }];
  if (withFood) {
    const off = mVec(Rf, [0, FOOD_Y[foodIdx] + 0.07, FOOD_Z[foodIdx] + 0.35]);
    objs.push({
      m: model3(FOOD_ID[foodIdx]),
      R: mMul(Rf, mRx(FOOD_TILT[foodIdx])),
      p: [tip[0] + off[0], tip[1] + off[1], tip[2] + off[2]],
    });
  }
  return objs;
}

/* ===== 게임 2 (3D 버전) : 아~ 해봐요 ===== */
const mix3 = (a, b, t) => a + (b - a) * t,
  ease3 = (x) => {
    x = clamp(x, 0, 1);
    return x * x * (3 - 2 * x);
  };
// 포크 끝 위치 (p: 0=멀리 상대 손 → 1=내 코앞)
function cakeTip(p, t) {
  const e = ease3(p);
  return [
    mix3(1.7, 0, e),
    mix3(-0.3, -0.8, e) + Math.sin(e * Math.PI) * 0.25,
    mix3(11.5, 3.9, e),
  ];
}

function updateCake(dt) {
  const k = CK;
  updateCakeOld(dt);
  if (!CK) return;
  if (k.phase === "chew" || k.phase === "wipe") {
    k.rt = (k.rt || 0) + dt;
    if (k.phase === "wipe" && k.rt >= 2.4) {
      const wi = Math.floor((k.rt - 2.4) / 0.5);
      if (wi < 6 && wi > k.wsn) {
        k.wsn = wi;
        sfx("swipe");
      }
    } // 문지를 때마다 슥~ 슥~
    if (k.phase === "chew" && !k.bit && k.rt >= 0.5) {
      k.bit = 1;
      burst(500, 430, 16);
    }
    const f = k.fd;
    if (f) {
      f.vy -= 15 * dt;
      f.x += f.vx * dt;
      f.y += f.vy * dt;
      f.z += f.vz * dt;
      f.ax += f.wx * dt;
      f.ay += f.wy * dt;
      f.az += f.wz * dt;
    }
  }
}
function makeSplat(cx, cy, idx) {
  let s = (Math.random() * 1e9) | 0;
  const r = () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
  const blobs = [
    { dx: 0, dy: 0, r: 92 },
    { dx: -58, dy: 12, r: 68 },
    { dx: 60, dy: -6, r: 64 },
  ];
  for (let i = 0; i < 22; i++) {
    const a = r() * 6.283,
      d = Math.pow(r(), 0.7);
    blobs.push({
      dx: Math.cos(a) * d * 200,
      dy: Math.sin(a) * d * 130,
      r: 24 + r() * 44 * (1 - d * 0.5),
    });
  }
  const drops = [],
    bits = [],
    drips = [];
  for (let i = 0; i < 14; i++) {
    const a = r() * 6.283,
      d = 230 + r() * 170;
    drops.push({
      dx: Math.cos(a) * d * 1.25,
      dy: Math.sin(a) * d * 0.8,
      r: 5 + r() * 13,
    });
  }
  for (let i = 0; i < 10; i++)
    bits.push({
      dx: (r() - 0.5) * 320,
      dy: (r() - 0.5) * 200,
      w: 12 + r() * 18,
      h: 8 + r() * 10,
      a: r() * 3,
    });
  for (let i = 0; i < 8; i++)
    drips.push({
      dx: (i - 3.5) * 48 + (r() - 0.5) * 22,
      y0: 40 + r() * 40,
      len: 70 + r() * 150,
      w: 14 + r() * 12,
      delay: r() * 0.5,
    });
  return { cx, cy, idx, blobs, drops, bits, drips };
}
const SPLAT_PAL = [
  { main: "#fff7f5", edge: "#f3bfd2", bit: "#ff4d6d", bit2: "#f4d391" },
  { main: "#ffeaa8", edge: "#e9c066", bit: "#8f4310", bit2: "#ffd45c" },
  { main: "#ffd3e6", edge: "#ee93bb", bit: "#ff8fbd", bit2: "#fff4ea" },
];
function drawSplat(sp, rt, wx, fade) {
  const pal = SPLAT_PAL[sp.idx],
    s0 = clamp(rt / 0.12, 0, 1),
    sc =
      0.45 + 0.55 * (1 - Math.pow(1 - s0, 3)) + Math.sin(s0 * Math.PI) * 0.06;
  ctx.save();
  if (wx != null) {
    ctx.beginPath();
    ctx.rect(wx, 0, W - wx, H);
    ctx.clip();
  }
  ctx.globalAlpha = 0.95 * (fade == null ? 1 : fade);
  ctx.translate(sp.cx, sp.cy);
  ctx.scale(sc * 1.05, sc * 1.05);
  // 튄 방울
  ctx.fillStyle = pal.main;
  ctx.strokeStyle = pal.edge;
  ctx.lineWidth = 3;
  sp.drops.forEach((d) => {
    ctx.beginPath();
    ctx.arc(d.dx * s0, d.dy * s0, d.r, 0, 7);
    ctx.fill();
    ctx.stroke();
  });
  // 흘러내리는 크림
  sp.drips.forEach((d) => {
    const L = d.len * ease3((rt - 0.25 - d.delay) / 1.7);
    if (L <= 1) return;
    const x = d.dx,
      y0 = d.y0;
    ctx.fillStyle = pal.edge;
    rr(ctx, x - d.w / 2 - 3, y0 - 3, d.w + 6, L + 6, d.w / 2 + 3);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y0 + L, d.w * 0.75 + 3, 0, 7);
    ctx.fill();
    ctx.fillStyle = pal.main;
    rr(ctx, x - d.w / 2, y0, d.w, L, d.w / 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(x, y0 + L, d.w * 0.75, 0, 7);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.7)";
    ctx.fillRect(x - d.w * 0.28, y0 + 6, 3, Math.max(0, L - 10));
  });
  // 본체 (테두리 → 안쪽)
  ctx.fillStyle = pal.edge;
  sp.blobs.forEach((b) => {
    ctx.beginPath();
    ctx.arc(b.dx, b.dy, b.r + 4, 0, 7);
    ctx.fill();
  });
  ctx.fillStyle = pal.main;
  sp.blobs.forEach((b) => {
    ctx.beginPath();
    ctx.arc(b.dx, b.dy, b.r, 0, 7);
    ctx.fill();
  });
  // 음식 조각
  sp.bits.forEach((b, i) => {
    ctx.save();
    ctx.translate(b.dx, b.dy);
    ctx.rotate(b.a);
    ctx.fillStyle = i % 3 ? pal.bit2 : pal.bit;
    rr(ctx, -b.w / 2, -b.h / 2, b.w, b.h, 4);
    ctx.fill();
    ctx.restore();
  });
  // 반짝 하이라이트 (젖은 느낌)
  ctx.strokeStyle = "rgba(255,255,255,.95)";
  ctx.lineWidth = 6;
  ctx.lineCap = "round";
  sp.blobs.slice(0, 8).forEach((b) => {
    ctx.beginPath();
    ctx.arc(b.dx, b.dy, b.r * 0.62, 3.4, 4.5);
    ctx.stroke();
  });
  ctx.restore();
}
function resolveBite() {
  const k = CK,
    p = D.p,
    need = k.bite === 2 ? 0.7 : 0.4,
    idx = Math.min(2, k.bite);
  let out;
  if (k.wobble) out = "cheek";
  else if (k.early) out = "nose";
  else if (k.peakPre >= need) out = "ok";
  else out = "lip";
  k.out = out;
  k.rt = 0;
  k.bit = 0;
  k.fd = null;
  k.sp = null;
  if (out === "ok") {
    k.phase = "chew";
    k.outT = 2.0;
    k.msg = "냠냠… 맛있어요! ♥";
    D.res.cake.push("ok");
    sfx("munch");
    addGauge(6);
    return;
  }
  k.phase = "wipe";
  sfx("splat");
  k.outT = 6.4;
  k.wsn = -1;
  k.msg = p.L.mess;
  D.res.cake.push("mess");
  k.mess++;
  addGauge(-8);
  shake = 0.35;
  const tip = cakeTip(1, 0),
    fo = forkObjs(tip, 0, true, idx)[1],
    side = Math.random() < 0.5 ? -1 : 1;
  const v =
    out === "nose"
      ? [side * 2.2, 6.5, -1.4]
      : out === "cheek"
        ? [side * 5.4, 3.2, -0.8]
        : [side * 3, 4, -1];
  k.fd = {
    x: fo.p[0],
    y: fo.p[1],
    z: fo.p[2],
    vx: v[0],
    vy: v[1],
    vz: v[2],
    ax: 0,
    ay: 0,
    az: 0,
    wx: (Math.random() - 0.5) * 9,
    wy: (Math.random() - 0.5) * 9,
    wz: side * (2 + Math.random() * 3),
    R0: fo.R,
  };
  k.sp = makeSplat(
    out === "cheek" ? 500 + side * 150 : 500,
    out === "nose" ? 500 : out === "cheek" ? 505 : 515,
    idx,
  );
  k.why =
    out === "nose"
      ? "앗! 너무 일찍 입을 벌렸어요"
      : out === "cheek"
        ? "고개가 흔들렸어요!"
        : "입을 더 크게 벌려요!";
}
function drawCake(dt, t) {
  const k = CK,
    p = D.p,
    jn = jawN(),
    ph = k.phase,
    idx = Math.min(2, k.bite),
    rt = k.rt || 0,
    upset = ph === "wipe" && rt < 2.4;
  ctx.fillStyle = "rgba(255,238,246,.5)";
  ctx.fillRect(0, 38, W, H);
  drawChar(ctx, p, 500, 142 + 114 * PXS * 3.2, 3.2, {
    t,
    look: 0,
    mood:
      ph === "chew"
        ? "happy"
        : ph === "wipe"
          ? upset
            ? "upset"
            : "shy"
          : "idle",
    blush: ph === "wipe" ? (upset ? 0.1 : 0.8) : null,
    pitch: upset ? 0.24 : null,
    roll: upset ? 0.1 : 0,
    hs: 1.25,
  });
  // ---- 오른쪽 "아~ 타이밍" 패널 : 언제, 얼마나 벌려야 하는지 ----
  const need = k.bite === 2 ? 0.7 : 0.4,
    inZone = (ph === "approach" && !k.fake && k.p >= 0.55) || ph === "judge",
    fakeNow = ph === "approach" && k.fake;
  const PX = 858,
    PY = 112,
    PW = 130,
    PH = 352;
  ctx.fillStyle = "rgba(80,0,50,.18)";
  rr(ctx, PX + 4, PY + 6, PW, PH, 22);
  ctx.fill();
  ctx.fillStyle = "#fff";
  rr(ctx, PX, PY, PW, PH, 22);
  ctx.fill();
  ctx.strokeStyle = inZone ? "#2c9b5b" : "#ff8fbf";
  ctx.lineWidth = inZone ? 5 : 3;
  ctx.stroke();
  txt("아~ 타이밍", PX + PW / 2, PY + 26, 16, "#c13b7d", "center");
  const bh = 200,
    by = PY + 62,
    b1 = PX + 18,
    b2 = PX + 78,
    bw = 34;
  // 포크 거리 바 (초록 구간에서 벌리기!)
  ctx.fillStyle = "#f3e4f4";
  rr(ctx, b1, by, bw, bh, 12);
  ctx.fill();
  ctx.fillStyle = "rgba(70,190,110,.5)";
  ctx.fillRect(b1, by, bw, bh * 0.45);
  txt("벌려!", b1 + bw / 2, by + 22, 12, "#1f7a44", "center");
  const pv = ph === "judge" ? 1 : ph === "approach" ? k.p : 0;
  ctx.fillStyle = lg(ctx, 0, by, 0, by + bh, [
    [0, "#ff4f8f"],
    [1, "#ffc3dd"],
  ]);
  rr(
    ctx,
    b1 + 3,
    by + bh - 3 - pv * (bh - 6),
    bw - 6,
    Math.max(2, pv * (bh - 6)),
    9,
  );
  ctx.fill();
  txt("포크", b1 + bw / 2, by + bh + 20, 13, "#5a2a45", "center");
  // 입 벌린 정도 바 (초록 구간까지)
  ctx.fillStyle = "#f3e4f4";
  rr(ctx, b2, by, bw, bh, 12);
  ctx.fill();
  const z0 = need,
    z1 = 1;
  ctx.fillStyle = "rgba(70,190,110,.5)";
  ctx.fillRect(b2, by + bh - z1 * bh, bw, (z1 - z0) * bh);
  txt(
    "이만큼",
    b2 + bw / 2,
    by + bh - ((z0 + z1) / 2) * bh + 4,
    11,
    "#1f7a44",
    "center",
  );
  const fv = clamp(jn, 0, 1);
  ctx.fillStyle = lg(ctx, 0, by, 0, by + bh, [
    [0, "#ff4f8f"],
    [1, "#ffc3dd"],
  ]);
  rr(
    ctx,
    b2 + 3,
    by + bh - 3 - fv * (bh - 6),
    bw - 6,
    Math.max(2, fv * (bh - 6)),
    9,
  );
  ctx.fill();
  const okMouth = jn >= need;
  txtStroke(
    `${Math.round(clamp(jn, 0, 1) * 100)}%`,
    b2 + bw / 2,
    by - 8,
    15,
    okMouth ? "#fff" : "#fff",
    okMouth ? "#2c9b5b" : "#ff4f8f",
    4,
    "center",
  );
  txt("입", b2 + bw / 2, by + bh + 20, 13, "#5a2a45", "center");
  txt(
    `목표 ${Math.round(need * 100)}~100%`,
    PX + PW / 2,
    PY + PH - 14,
    12,
    "#8a5a75",
    "center",
  );
  // ---- 3D 포크 + 음식 ----
  if (ph === "approach" || ph === "judge") {
    render3(
      ctx,
      forkObjs(cakeTip(k.p, t), t, true, idx, ph === "judge" ? 1 : 0),
    );
    if (inZone) {
      const f = Math.floor(t * 6) % 2;
      txtStroke(
        "지금! 아~ 벌려요!",
        500,
        584,
        42 + Math.sin(t * 10) * 3,
        "#fff",
        f ? "#ff4f8f" : "#2c9b5b",
        9,
        "center",
      );
    } else if (fakeNow)
      txtStroke(
        "어? 잠깐… 기다려요",
        500,
        584,
        30,
        "#fff",
        "#8a5a75",
        7,
        "center",
      );
    else
      txtStroke(
        "아직! 포크가 올 때까지 기다려요…",
        500,
        584,
        28,
        "#fff",
        "#8a5a75",
        7,
        "center",
      );
  } else if (ph === "chew") {
    if (rt < 0.5) {
      const u = ease3(rt / 0.5);
      render3(
        ctx,
        forkObjs([0, mix3(-0.8, -0.95, u), mix3(3.9, 1.9, u)], t, true, idx, 0),
      );
    } else {
      const u = ease3((rt - 0.5) / 0.9);
      render3(
        ctx,
        forkObjs(
          [mix3(0, 1.5, u), mix3(-0.95, -0.6, u), mix3(1.9, 8, u)],
          t,
          false,
          idx,
        ),
      );
    }
    if (rt > 0.5 && rt < 0.7) {
      ctx.fillStyle = `rgba(255,255,255,${((0.7 - rt) / 0.2) * 0.6})`;
      ctx.fillRect(0, 0, W, H);
    }
    if (rt > 0.5) {
      for (let i = 0; i < 3; i++)
        heart(ctx, 440 + i * 60, 470 - ((t * 60 + i * 30) % 60), 14, "#ff4f8f");
      txtStroke("맛있다!", 500, 400, 36, "#fff", "#ff4f8f", 7, "center");
    }
  } else if (ph === "wipe") {
    if (rt < 1)
      render3(ctx, forkObjs(cakeTip(1 - ease3(rt / 0.9), t), t, false, idx));
    const f = k.fd;
    if (f && f.y > -14) {
      const R = mMul(mRz(f.az), mMul(mRx(f.ax), mMul(mRy(f.ay), f.R0)));
      render3(ctx, [{ m: model3(FOOD_ID[idx]), R, p: [f.x, f.y, f.z] }]);
    }
    const WS = 2.4,
      wp = clamp((rt - WS) / 3.0, 0, 1);
    if (k.sp && wp < 1)
      drawSplat(k.sp, rt, null, 1 - ease3(clamp(wp * 1.1, 0, 1))); // 문지를수록 크림이 옅어져요
    if (rt >= WS - 0.4 && wp < 1) {
      // 휴지를 든 손이 크림 위를 천천히 슥슥
      const sp = k.sp,
        cx = sp ? sp.cx : 500,
        cy = sp ? sp.cy : 500,
        ent = ease3(clamp((rt - (WS - 0.4)) / 0.4, 0, 1)),
        ext = ease3(clamp((wp - 0.88) / 0.12, 0, 1)),
        ph = (Math.max(0, rt - WS) * Math.PI * 2) / 1.0;
      const px = cx - Math.cos(ph) * 130,
        py = cy - 24 + Math.sin(ph * 2) * 9 + (1 - ent) * 260 + ext * 280,
        ang = Math.sin(ph) * 0.14;
      ctx.save();
      ctx.translate(px, py);
      ctx.rotate(ang);
      ctx.scale(1.25, 1.25);
      const sk = p.skin || "#f7cdb0";
      ctx.fillStyle = shade(p.shirt || "#cfc9dc", -0.05);
      rr(ctx, -26, 52, 58, 120, 24);
      ctx.fill(); // 소매
      ctx.fillStyle = sk;
      ctx.beginPath();
      ctx.ellipse(3, 48, 34, 26, 0, 0, 7);
      ctx.fill();
      ctx.strokeStyle = shade(sk, -0.2);
      ctx.lineWidth = 3;
      ctx.stroke(); // 손
      ctx.fillStyle = "rgba(80,0,50,.22)";
      rr(ctx, -78, -46, 170, 124, 28);
      ctx.fill(); // 그림자
      ctx.fillStyle = "#fff";
      rr(ctx, -84, -54, 170, 124, 28);
      ctx.fill();
      ctx.strokeStyle = "#ffb3d6";
      ctx.lineWidth = 4;
      ctx.setLineDash([10, 8]);
      rr(ctx, -74, -44, 150, 104, 20);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.strokeStyle = "rgba(200,170,200,.55)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-60, -10);
      ctx.lineTo(60, -14);
      ctx.moveTo(-60, 22);
      ctx.lineTo(60, 20);
      ctx.stroke();
      heart(ctx, -34, 4, 9, "#ffc2dd");
      heart(ctx, 6, -22, 7, "#ffd9ea");
      heart(ctx, 38, 12, 10, "#ffc2dd");
      ctx.restore();
      const stroke = Math.floor(Math.max(0, rt - WS) / 0.5),
        bump = 1 + Math.max(0, 0.5 - ((rt - WS) % 0.5)) * 0.6;
      ctx.save();
      ctx.translate(px + (stroke % 2 ? 70 : -70), py - 78);
      ctx.rotate(stroke % 2 ? 0.1 : -0.1);
      ctx.scale(bump, bump);
      txtStroke("슥슥", 0, 0, 30, "#fff", "#ff4f8f", 7, "center");
      ctx.restore();
      if (sp && wp > 0.05)
        for (let i = 0; i < 3; i++)
          sparkle(
            ctx,
            cx + Math.sin(rt * 5 + i * 2.1) * 90,
            cy - 20 + Math.cos(rt * 4 + i) * 40,
            8 + (i % 2) * 5,
            "rgba(255,255,255,.9)",
          );
    }
    // 슬퍼하는 상대 : 말풍선 + 눈물
    if (rt > 0.25 && rt < 2.4) {
      const e = Math.min(1, (rt - 0.25) / 0.2);
      ctx.save();
      ctx.translate(690, 232);
      ctx.scale(0.7 + 0.3 * e, 0.7 + 0.3 * e);
      ctx.fillStyle = "rgba(80,40,130,.2)";
      rr(ctx, -96, -26, 200, 56, 24);
      ctx.fill();
      ctx.fillStyle = "#fff";
      rr(ctx, -100, -30, 200, 56, 24);
      ctx.fill();
      ctx.strokeStyle = "#8fb3e8";
      ctx.lineWidth = 4;
      ctx.stroke();
      txt(`${p.name}: 시무룩… 😢`, 0, 6, 18, "#3a4a7a", "center");
      ctx.restore();
    }
    if (rt > 0.15 && rt < 1.3) {
      const e = Math.min(1, (rt - 0.15) / 0.15);
      ctx.save();
      ctx.translate(300, 215);
      ctx.rotate(-0.1);
      ctx.scale(0.6 + 0.4 * e, 0.6 + 0.4 * e);
      txtStroke("으앗!", 0, 0, 64, "#fff", "#ff4f8f", 11, "center");
      ctx.restore();
    }
    if (rt > 0.5 && rt < 2.4)
      txtStroke(k.why, 500, 584, 26, "#fff", "#c13b7d", 6, "center");
  }
  // PIP + 안내
  selfFrame({ x: 24, y: 396, w: 200, h: 152 }, "나");
  let tt =
    ph === "calib"
      ? '먼저 "아~" 하고 입을 끝까지 크게 벌려봐요! (그게 100% 가 돼요)'
      : ph === "fakeEnd"
        ? k.msg
        : ph === "chew" || ph === "wipe"
          ? k.msg
          : input.cam
            ? '포크가 가까워져 초록 구간이 되면 "아~" 하고 벌려요 · 머리는 가만히!'
            : "초록 구간에서 스페이스(50%) · Shift(100%) 를 눌러요";
  topBubble(tt, 90, 700);
  txtStroke(
    `${Math.min(3, k.bite + 1)}/3  ${FOODS[Math.min(2, k.bite)]}`,
    976,
    70,
    20,
    "#fff",
    "#c13b7d",
    5,
    "right",
  );
  if (ph === "calib")
    txtStroke(
      String(Math.max(1, Math.ceil(k.t))),
      500,
      330,
      110,
      "#fff",
      "#ff4f8f",
      9,
      "center",
    );
}

/* ===== 3D 소개팅 상대 : Y2K 도트 인형 느낌의 현실 비율(8등신) 모델 — 머리가 진짜로 돌아가! ===== */
const CH3 = {},
  HCR = 1.3,
  YPIV = 12.2;
const HEAD_PROF = [
  [0, -1.3],
  [0.3, -1.25],
  [0.55, -1.1],
  [0.72, -0.85],
  [0.84, -0.45],
  [0.91, -0.05],
  [0.92, 0.3],
  [0.88, 0.72],
  [0.78, 0.98],
  [0.58, 1.18],
  [0.3, 1.27],
  [0, 1.3],
]; // 턱선을 조금 각지게
const GIRL_PROF = [
  [0, -1.38],
  [0.16, -1.34],
  [0.3, -1.22],
  [0.45, -1.02],
  [0.6, -0.76],
  [0.74, -0.42],
  [0.85, -0.05],
  [0.89, 0.3],
  [0.85, 0.72],
  [0.7, 1.0],
  [0.42, 1.22],
  [0, 1.3],
]; // 작은 얼굴 · 브이라인
let CUR_PROF = HEAD_PROF;
const rAt = (y) => {
  const PR = CUR_PROF;
  for (let i = 0; i < PR.length - 1; i++) {
    const a = PR[i],
      b = PR[i + 1];
    if (y >= a[1] && y <= b[1])
      return a[0] + ((b[0] - a[0]) * (y - a[1])) / (b[1] - a[1]);
  }
  return 0.3;
};
const sz = (x, y) => -0.93 * Math.sqrt(Math.max(0.02, rAt(y) ** 2 - x * x)); // 얼굴 표면 z
const hexMix = (a, b, t) => {
  const A = hexRGB(a),
    B = hexRGB(b),
    f = (i) => Math.round(A[i] + (B[i] - A[i]) * t);
  return (
    "#" +
    [f(0), f(1), f(2)].map((v) => v.toString(16).padStart(2, "0")).join("")
  );
};
function mScaleAbout(m, cx, cy, cz, k) {
  if (k === 1) return m;
  m.v.forEach((v) => {
    v[0] = cx + (v[0] - cx) * k;
    v[1] = cy + (v[1] - cy) * k;
    v[2] = cz + (v[2] - cz) * k;
  });
  return m;
}
const fscOf = (sp) => (sp.fsc != null ? sp.fsc : sp.girl ? 0.9 : 0.97);
let CUR_SH = 1;
function setBias(m, from, b) {
  for (let i = from; i < m.f.length; i++) m.f[i].b = b;
}
function mSph(m, x, y, z, rx, ry, rz, col, sp, b, seg, rg) {
  const n = m.f.length;
  mLathe(m, sphereProf(1, rg || 7), col, {
    segs: seg || 10,
    sp: sp || 0,
    p: [x, y, z],
    s: [rx, ry, rz],
  });
  if (b) setBias(m, n, b);
}
function mArc(m, cx, cy, z, r, a0, a1, th, col, b, n) {
  n = n || 10;
  const base = m.v.length,
    f0 = m.f.length;
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180,
      c = Math.cos(a),
      s = Math.sin(a);
    m.v.push([cx + (r - th / 2) * c, cy + (r - th / 2) * s, z]);
    m.v.push([cx + (r + th / 2) * c, cy + (r + th / 2) * s, z]);
  }
  for (let i = 0; i < n; i++) {
    const q = base + i * 2;
    mFace(m, [q, q + 2, q + 3, q + 1], col, 0);
  }
  if (b) setBias(m, f0, b);
}
function mPart(m, fn, R, p) {
  const v0 = m.v.length;
  fn(m);
  for (let i = v0; i < m.v.length; i++) {
    const r = mVec(R, m.v[i]);
    m.v[i] = [r[0] + p[0], r[1] + p[1], r[2] + p[2]];
  }
}
function dirR(dx, dy, dz) {
  const l = Math.hypot(dx, dy, dz) || 1;
  return mMul(mRy(Math.atan2(dx, dz)), mRx(Math.acos(clamp(dy / l, -1, 1))));
}

function buildChar3(sp, pose) {
  CUR_SH = sp.sh || 1;
  if (sp.girl) return buildGirl3(sp, pose);
  const skin = sp.skin || "#f7cdb0",
    hair = sp.hair || "#444444",
    shirt = sp.shirt || "#88aaaa",
    pants = sp.pants || "#4d4d78",
    hs = sp.style | 0;
  const body = newMesh(),
    head = newMesh(),
    SH = CUR_SH;
  /* ---- 몸 (발 = y 0, 목 = y 12.2) ---- */
  const wide = hs === 0,
    legP = wide
      ? [
          [1.08, 0.4],
          [1.0, 3.6],
          [0.86, 7.2],
        ]
      : [
          [0.64, 0.45],
          [0.72, 3.6],
          [0.82, 7.2],
        ];
  for (const sx of [-1, 1]) {
    mLathe(body, legP, wide ? [pants, pants] : [pants, pants], {
      segs: 14,
      sp: 0.05,
      p: [sx * 0.8, 0, 0],
    });
    if (wide) {
      mSph(
        body,
        sx * 0.8,
        0.45,
        -0.4,
        1.05,
        0.55,
        1.4,
        "#1c1a21",
        0.55,
        0,
        12,
        8,
      );
      mSph(
        body,
        sx * 0.8,
        0.2,
        -0.35,
        1.12,
        0.22,
        1.48,
        "#2c2a33",
        0.3,
        0,
        12,
        6,
      );
    } else
      mSph(
        body,
        sx * 0.8,
        0.38,
        -0.4,
        0.85,
        0.45,
        1.25,
        hs === 2 ? "#f3f0f6" : "#27242c",
        0.5,
        0,
        12,
        8,
      );
  }
  mLathe(
    body,
    [
      [1.5, 6.8],
      [1.55, 7.4],
    ],
    shade(pants, -0.12),
    { segs: 22, s: [1, 1, 0.55] },
  );
  const tp =
    hs === 0
      ? [
          [1.86, 4.4],
          [1.8, 5.1],
          [1.74, 5.8],
          [1.68, 6.5],
          [1.62, 7.2],
          [1.56, 7.9],
          [1.52, 8.6],
          [1.6, 9.4],
          [1.74, 10.2],
          [2.02, 11.6],
          [1.35, 12.25],
          [0.45, 12.5],
        ]
      : [
          [1.42, 7.0],
          [1.36, 8.6],
          [1.58, 10.2],
          [2.02, 11.6],
          [1.35, 12.25],
          [0.45, 12.5],
        ];
  {
    const tb = body.f.length;
    mLathe(body, tp, shirt, { segs: 26, sp: 0.1, s: [SH, 1, 0.52] });
    setBias(body, tb, hs === 0 ? 0.8 : 0);
  }
  if (hs === 0) {
    // 하이넥 코트 : 칼라 + 속 셔츠 + 대각선 여밈
    mLathe(
      body,
      [
        [0.62, 11.8],
        [0.56, 12.55],
      ],
      shirt,
      { segs: 14, sp: 0.1 },
    );
    mLathe(
      body,
      [
        [0.5, 12.35],
        [0.47, 12.7],
      ],
      "#eeeeee",
      { segs: 14 },
    );
  } else if (hs === 1) {
    // 가디건 + 흰 셔츠
    mBox(body, -0.38, 0.38, 8.0, 12.0, -0.86, -0.8, "#f5f3f0", 0.2);
    setBias(body, body.f.length - 6, 0.25);
    for (let i = 0; i < 4; i++)
      mSph(
        body,
        0.0,
        8.6 + i * 0.8,
        -0.88,
        0.05,
        0.05,
        0.03,
        "#d8d2c8",
        0.6,
        0.3,
        6,
        4,
      );
  } else if (hs === 2) {
    // 후드티 + 헤드폰
    mLathe(
      body,
      [
        [0.72, 11.7],
        [0.98, 12.05],
        [0.85, 12.5],
      ],
      shade(shirt, 0.1),
      { segs: 16, sp: 0.1 },
    );
    mBox(body, -0.3, -0.25, 9.2, 10.8, -0.84, -0.8, "#fff", 0.2);
    mBox(body, 0.25, 0.3, 9.2, 10.8, -0.84, -0.8, "#fff", 0.2);
    setBias(body, body.f.length - 12, 0.25);
    if (sp.acc === 2) {
      mLathe(
        body,
        [
          [0.98, 11.9],
          [1.05, 12.15],
          [0.98, 12.4],
        ],
        "#2b2b36",
        { segs: 18, sp: 0.4 },
      );
    }
  } else {
    // 셔츠 + 오픈 베스트 + 체인
    mLathe(
      body,
      tp.map((q) => [q[0] * 1.04, q[1]]),
      "#38333f",
      {
        segs: 26,
        sp: 0.25,
        s: [SH, 1, 0.55],
        a0: 4.712 + 0.55,
        a1: 4.712 - 0.55 + 6.283,
      },
    );
    mArc(body, 0, 11.0, -0.95, 0.62, 200, 340, 0.06, "#d9dde8", 0.3, 12);
  }
  for (const sx of [-1, 1]) {
    // 팔 (긴 소매)
    mSph(body, sx * 2.0 * SH, 11.5, 0, 0.52, 0.52, 0.5, shirt, 0.1, 0, 10, 7);
    if (pose && pose.sx === sx) {
      posedArm(body, sx, pose.k, skin, shirt, shirt, false);
      continue;
    }
    mPart(
      body,
      (m) => {
        mLathe(
          m,
          [
            [0.5, 0],
            [0.46, -2.1],
          ],
          hs === 3 ? shade(shirt, 0) : shirt,
          { segs: 10, sp: 0.1 },
        );
        mLathe(
          m,
          [
            [0.46, -2.1],
            [0.38, -4.3],
          ],
          shirt,
          { segs: 10, sp: 0.1 },
        );
        mLathe(
          m,
          [
            [0.4, -4.2],
            [0.42, -4.5],
          ],
          shade(shirt, -0.2),
          { segs: 10 },
        );
        if (hs !== 0) mSph(m, 0, -4.95, 0, 0.36, 0.5, 0.3, skin, 0.2, 0, 10, 7);
      },
      mRz(sx * 0.06),
      [sx * 2.04 * SH, 11.5, 0],
    );
  }
  mLathe(
    body,
    [
      [0.34, 11.4],
      [0.3, 12.5],
    ],
    shade(skin, -0.12),
    { segs: 12 },
  );

  /* ---- 머리 (목 위 pivot = 원점, 머리 중심 y = HCR) ---- */
  mLathe(head, HEAD_PROF, skin, {
    segs: 30,
    sp: 0.15,
    s: [1, 1, 0.93],
    p: [0, HCR, 0],
  });
  for (const sx of [-1, 1])
    mSph(
      head,
      sx * 0.94,
      HCR - 0.02,
      0.04,
      0.12,
      0.2,
      0.1,
      shade(skin, -0.04),
      0.1,
      0,
      8,
      6,
    );
  const HRr = 1.12,
    hp = [0, HCR + 0.02, 0.06],
    sph = sphereProf(HRr, 18),
    hsc = [1, 1.25, 1.02];
  const hb0 = head.f.length;
  mLathe(
    head,
    sph.filter((q) => q[1] >= 0.3),
    hair,
    { segs: 28, sp: 0.35, p: hp, s: hsc },
  );
  mLathe(
    head,
    sph.filter((q) => q[1] > -0.75 && q[1] < 0.7),
    hair,
    { segs: 28, sp: 0.35, p: hp, s: hsc, a0: 5.7, a1: 10.0 },
  );
  setBias(head, hb0, 0.3);
  const lock = (bx, by, bz, dx, dy, dz, len, w) =>
    mPart(
      head,
      (m) =>
        mLathe(
          m,
          [
            [w, 0],
            [w * 0.85, len * 0.3],
            [w * 0.5, len * 0.7],
            [0, len],
          ],
          hair,
          { segs: 6, sp: 0.35 },
        ),
      dirR(dx, dy, dz),
      [bx, by, bz],
    );
  const crown = (n, len, w, up) => {
    for (let i = 0; i < n; i++) {
      const pol = Math.acos(clamp(1 - ((i + 0.5) / n) * 0.9, -1, 1)),
        a = i * 2.4,
        dx = Math.sin(pol) * Math.cos(a),
        dy = Math.cos(pol),
        dz = Math.sin(pol) * Math.sin(a);
      if (dz < -0.25 && dy < 0.7) continue;
      lock(
        dx * HRr * 0.95,
        hp[1] + dy * HRr * 1.2,
        hp[2] + dz * HRr * 0.95,
        dx + (up ? 0 : dx * 0.6),
        dy + 0.2,
        dz,
        len * (0.8 + (i % 3) * 0.2),
        w,
      );
    }
  };
  const fringe = (xs, len, w, sweep, lens) =>
    xs.forEach((x, i) => {
      const y = HCR + 0.86 - Math.abs(x) * 0.14;
      lock(
        x,
        y,
        sz(x, 0.8) - 0.1,
        x * 0.1 + sweep,
        -1,
        -0.25,
        (lens ? lens[i % lens.length] : len) * 0.72,
        w * 1.15,
      );
    });
  const hv = sp.hv != null ? sp.hv : hs;
  if (hv === 0) {
    crown(14, 0.3, 0.2, 1);
    fringe(
      [-0.7, -0.45, -0.2, 0.05, 0.3, 0.55, 0.75],
      0.55,
      0.2,
      0.12,
      [0.5, 0.55, 0.45, 0.6, 0.5, 0.55, 0.42],
    );
    lock(-0.92, HCR + 0.3, -0.1, 0, -1, -0.1, 0.6, 0.13);
    lock(0.92, HCR + 0.3, -0.1, 0, -1, -0.1, 0.55, 0.13);
  } else if (hv === 1) {
    crown(10, 0.4, 0.22, 1);
    fringe(
      [-0.8, -0.55, -0.3, -0.08, 0.1, 0.32, 0.55, 0.78],
      0.7,
      0.2,
      0,
      [0.62, 0.74, 0.8, 0.7, 0.72, 0.8, 0.74, 0.62],
    );
    [-1, 1].forEach((sx) => {
      lock(sx * 0.95, HCR + 0.25, -0.15, sx * 0.2, -1, 0, 0.85, 0.2);
      lock(sx * 0.85, HCR + 0.5, -0.5, sx * 0.3, -1, -0.1, 0.7, 0.18);
    });
    lock(0, HCR + 0.1, 0.85, 0, -1, 0.3, 0.9, 0.3);
  } else if (hv === 2) {
    crown(16, 0.38, 0.22, 1);
    fringe(
      [-0.75, -0.5, -0.25, 0, 0.25, 0.5, 0.75],
      0.5,
      0.18,
      0,
      [0.46, 0.52, 0.42, 0.5, 0.46, 0.52, 0.42],
    );
    [-0.5, 0, 0.5].forEach((x) =>
      lock(x, HCR - 0.55, 0.85, 0, -1, 0.4, 0.6, 0.16),
    );
    lock(-0.94, HCR + 0.1, -0.05, 0, -1, -0.1, 0.5, 0.12);
    lock(0.94, HCR + 0.1, -0.05, 0, -1, -0.1, 0.5, 0.12);
  } else if (hv === 4) {
    crown(12, 0.4, 0.22, 1);
    fringe(
      [-0.85, -0.62, -0.4, -0.18, 0.18, 0.4, 0.62, 0.85],
      0.6,
      0.2,
      0,
      [0.7, 0.66, 0.6, 0.5, 0.5, 0.6, 0.66, 0.7],
    );
    [-1, 1].forEach((sx) => {
      lock(sx * 0.97, HCR + 0.25, -0.12, sx * 0.12, -1, 0, 1.5, 0.2);
      lock(sx * 0.9, HCR + 0.5, -0.45, sx * 0.2, -1, -0.1, 1.1, 0.17);
    });
    lock(0, HCR + 0.1, 0.85, 0, -1, 0.3, 1.1, 0.3);
  } else if (hv === 5) {
    crown(18, 0.3, 0.22, 1);
    fringe(
      [-0.6, -0.3, 0, 0.3, 0.6],
      0.42,
      0.2,
      0,
      [0.4, 0.46, 0.36, 0.46, 0.4],
    );
    lock(-0.94, HCR + 0.1, -0.05, 0, -1, -0.1, 0.35, 0.12);
    lock(0.94, HCR + 0.1, -0.05, 0, -1, -0.1, 0.35, 0.12);
  } else if (hv === 6) {
    // 곱슬머리 : 동글동글 컬 뭉치
    for (let i = 0; i < 30; i++) {
      const pol = Math.acos(1 - ((i + 0.5) / 30) * 1.05),
        a = i * 2.4,
        dx = Math.sin(pol) * Math.cos(a),
        dy = Math.cos(pol),
        dz = Math.sin(pol) * Math.sin(a);
      if (dz < -0.15 && dy < 0.6) continue;
      const r = 0.3 + (i % 3) * 0.035;
      mSph(
        head,
        dx * 1.12,
        hp[1] + dy * 1.3,
        hp[2] + dz * 1.08,
        r,
        r * 0.92,
        r,
        hair,
        0.35,
        0,
        8,
        5,
      );
    }
    [-0.72, -0.46, -0.2, 0.08, 0.34, 0.6, 0.8].forEach((x, i) =>
      mSph(
        head,
        x,
        HCR + 0.86 - Math.abs(x) * 0.22,
        sz(x, 0.8) - 0.13,
        0.22 + (i % 2) * 0.03,
        0.2,
        0.19,
        hair,
        0.35,
        0,
        8,
        5,
      ),
    );
    [-1, 1].forEach((sx) => {
      mSph(
        head,
        sx * 1.0,
        HCR + 0.22,
        -0.02,
        0.27,
        0.3,
        0.26,
        hair,
        0.35,
        0,
        8,
        5,
      );
      mSph(
        head,
        sx * 0.96,
        HCR - 0.12,
        0.12,
        0.22,
        0.24,
        0.22,
        hair,
        0.35,
        0,
        8,
        5,
      );
    });
  } else if (hv === 7) {
    // 긴 앞머리 : 뾰족한 끝 없이 눈썹까지 내려오는 사이드 뱅
    fringe(
      [-0.86, -0.66, -0.46, -0.26, -0.06, 0.14, 0.34, 0.54, 0.74],
      0.9,
      0.24,
      0.12,
      [0.78, 0.84, 0.86, 0.8, 0.72, 0.66, 0.62, 0.56, 0.5],
    );
    [-1, 1].forEach((sx) => {
      lock(sx * 0.96, HCR + 0.3, -0.1, sx * 0.05, -1, 0, 1.2, 0.24);
      lock(sx * 0.9, HCR + 0.5, -0.42, sx * 0.1, -1, -0.1, 1.0, 0.2);
    });
    lock(0, HCR + 0.1, 0.85, 0, -1, 0.3, 1.5, 0.34);
  } // 긴 앞머리 (눈썹을 덮어요)
  else {
    crown(10, 0.4, 0.22, 1);
    fringe(
      [-0.8, -0.55, -0.3, -0.05, 0.2, 0.45, 0.7],
      0.55,
      0.22,
      -0.15,
      [0.52, 0.58, 0.62, 0.6, 0.55, 0.5, 0.44],
    );
    lock(-0.94, HCR + 0.2, -0.1, -0.1, -1, 0, 0.7, 0.14);
    lock(0.94, HCR + 0.2, -0.1, 0.1, -1, 0, 0.5, 0.12);
  }
  setBias(head, hb0, 0.22);
  mScaleAbout(head, 0, HCR, 0, fscOf(sp));
  return { body, head };
}

/* 표정이 들어간 얼굴 (매 프레임 새로 만듦) */
function buildFace(sp, st, t) {
  CUR_PROF = sp.girl ? GIRL_PROF : HEAD_PROF;
  const m = newMesh(),
    skin = sp.skin || "#f7cdb0",
    mood = st.mood || "idle",
    rev = st.revN || 0,
    hs = sp.style | 0;
  const blink = !st.noBlink && (t * 0.8) % 4 < 0.12;
  const lx =
      st.lx != null
        ? st.lx
        : st.look != null
          ? st.look
          : Math.round(Math.sin(t * 1.3 + (sp.seed || 0))),
    ly = st.ly || 0;
  const bl = st.blush != null ? st.blush : Math.min(0.75, rev * 0.2 + 0.1),
    ink = "#1f1418",
    brow = shade(sp.hair || "#444444", -0.1),
    hood = shade(skin, -0.2);
  const sad = mood === "upset",
    shy = mood === "shy",
    lidDrop = shy ? 0.05 : sad ? 0.03 : 0.022,
    G = !!sp.girl;
  const ER = sp.eye === "round" ? 1.28 : sp.eye === "sleepy" ? 0.84 : 1,
    LD = sp.eye === "sleepy" ? 0.045 : 0,
    sm = sp.smile || "soft";
  for (const sg of [-1, 1]) {
    const ex = sg * 0.42,
      ey = 0.08,
      ez = sz(ex, ey);
    if (blink || st.wink === sg || (sg < 0 ? st.closeL : st.closeR))
      mArc(m, ex, ey - 0.02, ez - 0.03, 0.22, 205, 335, 0.05, ink, 0.8, 8);
    else if (mood === "happy" && !st.grin)
      mArc(m, ex, ey - 0.05, ez - 0.03, 0.24, 25, 155, 0.055, ink, 0.8, 8);
    else {
      const ox = clamp(lx, -1, 1) * 0.075,
        oy = clamp(ly, -1, 1) * 0.04;
      mSph(
        m,
        ex,
        ey,
        ez + 0.015,
        0.255,
        0.13 * ER,
        0.06,
        "#f2eeee",
        0.4,
        0.45,
        12,
        6,
      );
      mSph(
        m,
        ex + ox,
        ey + oy,
        ez - 0.02,
        0.122 * Math.min(ER, 1.15),
        0.122 * ER,
        0.04,
        sad ? "#4a3026" : "#33201a",
        0.9,
        0.5,
        12,
        6,
      );
      mSph(
        m,
        ex + ox,
        ey + oy,
        ez - 0.045,
        0.066 * Math.min(ER, 1.15),
        0.066 * ER,
        0.02,
        "#0d0709",
        0.6,
        0.51,
        10,
        5,
      );
      mSph(
        m,
        ex + ox + 0.04,
        ey + oy + 0.02,
        ez - 0.06,
        0.03,
        0.03,
        0.015,
        "#ffffff",
        1,
        0.52,
        6,
        4,
      );
      mSph(
        m,
        ex,
        ey + 0.1 + (ER > 1 ? 0.03 : 0),
        ez - 0.02,
        0.28,
        0.055 + lidDrop + LD,
        0.05,
        hood,
        0.2,
        0.53,
        12,
        5,
      );
      mArc(
        m,
        ex,
        ey + 0.035 + (ER > 1 ? 0.02 : 0),
        ez - 0.075,
        0.27,
        18,
        162,
        G ? 0.06 : 0.04,
        ink,
        0.62,
        8,
      );
      if (G)
        mArc(
          m,
          ex + sg * 0.24,
          ey + 0.09,
          ez - 0.08,
          0.07,
          sg > 0 ? -25 : 155,
          sg > 0 ? 45 : 225,
          0.035,
          ink,
          0.63,
          4,
        ); // 속눈썹 꼬리
    }
    const ang = sad
        ? -sg * 0.3
        : shy
          ? -sg * 0.12
          : mood === "funny"
            ? sg > 0
              ? 0.2
              : 0.02
            : sg * 0.08,
      by =
        0.37 +
        (ER > 1 ? 0.05 : 0) -
        (ER < 1 ? 0.04 : 0) +
        (mood === "happy" ? 0.04 : 0) +
        (mood === "funny" && sg > 0 ? 0.07 : 0);
    mPart(
      m,
      (mm) => {
        const n0 = mm.f.length;
        mBox(mm, -0.15, 0.15, -0.013, 0.013, -0.02, 0.02, brow, 0.2);
        setBias(mm, n0, 0.5);
      },
      mMul(mRy(-sg * 0.45), mRz(ang)),
      [sg * 0.44, by, sz(sg * 0.44, 0.37) + 0.005],
    );
    if (sp.gl)
      mArc(
        m,
        ex,
        ey + 0.01,
        ez - 0.085,
        0.33,
        0,
        360,
        0.05,
        "#2b2b36",
        0.66,
        20,
      );
    mSph(
      m,
      sg * 0.62,
      -0.2,
      sz(sg * 0.62, -0.2) + 0.01,
      0.14,
      0.08,
      0.03,
      hexMix(skin, "#ff6f8f", clamp(bl, 0, 1) * (G ? 0.5 : 0.38)),
      0.1,
      0.3,
      10,
      6,
    );
    if (sad)
      mSph(
        m,
        ex,
        ey - 0.17,
        ez - 0.03,
        0.03,
        0.07,
        0.025,
        "#9fd8ff",
        1,
        0.62,
        6,
        4,
      );
    if (!sp.cuff && (hs === 0 || hs === 2 || G))
      mSph(
        m,
        sg * 0.96,
        -0.2,
        0.03,
        G ? 0.06 : 0.045,
        G ? 0.06 : 0.045,
        G ? 0.06 : 0.045,
        G ? "#ffd27a" : "#dfe3ef",
        1,
        0.3,
        6,
        4,
      ); // 귀걸이
    if (sp.cuff) {
      [
        [0.06, 0.03],
        [0.17, 0.0],
        [0.28, -0.02],
      ].forEach(([yy, zz]) =>
        mSph(m, sg * 0.99, yy, zz, 0.06, 0.05, 0.05, "#eef1fa", 1, 0.3, 7, 5),
      );
      mBox(
        m,
        sg * 0.985 - 0.012,
        sg * 0.985 + 0.012,
        0.06,
        0.28,
        -0.03,
        0.03,
        "#cfd5e6",
        0.6,
      );
      mSph(
        m,
        sg * 0.96,
        -0.2,
        0.03,
        0.045,
        0.045,
        0.045,
        "#eef1fa",
        1,
        0.3,
        6,
        4,
      );
    } // 이어커프
  }
  if (sp.gl) {
    mBox(
      m,
      -0.1,
      0.1,
      0.09,
      0.13,
      sz(0, 0.1) - 0.09,
      sz(0, 0.1) - 0.07,
      "#2b2b36",
      0.2,
    );
    setBias(m, m.f.length - 6, 0.66);
  }
  mSph(
    m,
    0,
    -0.3,
    sz(0, -0.3) - 0.03,
    0.075,
    0.11,
    0.09,
    shade(skin, -0.08),
    0.25,
    0.4,
    8,
    6,
  );
  mSph(
    m,
    0,
    -0.2,
    sz(0, -0.2) - 0.012,
    0.025,
    0.1,
    0.02,
    shade(skin, 0.25),
    0.5,
    0.42,
    6,
    4,
  );
  const my = -0.72,
    mz = sz(0, my),
    lipD = G ? "#c9506a" : "#a85560",
    lipL = G ? "#f08a9e" : "#d98a93";
  if (mood === "kiss")
    mSph(m, 0, my, mz - 0.02, 0.1, 0.07, 0.06, "#d9707f", 0.7, 0.6, 8, 6);
  else if (mood === "funny" || st.open) {
    mSph(m, 0, my, mz + 0.01, 0.25, 0.15, 0.04, "#5e1328", 0.3, 0.55, 12, 6);
    mSph(m, 0, my + 0.07, mz, 0.2, 0.04, 0.03, "#f6f0f0", 0.4, 0.57, 8, 4);
    mSph(m, 0, my - 0.07, mz, 0.12, 0.05, 0.03, "#e56a85", 0.4, 0.58, 8, 4);
  } else if (sad)
    mArc(m, 0, my - 0.18, mz - 0.01, 0.17, 30, 150, 0.04, lipD, 0.6, 8);
  else if (shy)
    mArc(m, 0, my + 0.03, mz - 0.01, 0.12, 215, 325, 0.035, lipD, 0.6, 8);
  else if (mood === "happy" || st.grin) {
    if (sm === "closed") {
      mArc(m, 0, my + 0.1, mz - 0.015, 0.22, 205, 335, 0.05, lipD, 0.6, 10);
      [-1, 1].forEach((sg) =>
        mSph(
          m,
          sg * 0.26,
          my + 0.07,
          sz(sg * 0.26, my + 0.07) - 0.01,
          0.03,
          0.03,
          0.02,
          shade(skin, -0.12),
          0.5,
          0.6,
          5,
          4,
        ),
      );
    } else if (sm === "grin") {
      mSph(m, 0, my, mz + 0.01, 0.24, 0.13, 0.04, "#5e1328", 0.3, 0.55, 12, 6);
      mSph(m, 0, my + 0.06, mz, 0.21, 0.045, 0.03, "#f6f0f0", 0.4, 0.57, 10, 4);
      mSph(m, 0, my - 0.07, mz, 0.12, 0.05, 0.03, "#e56a85", 0.4, 0.58, 8, 4);
    } else {
      mSph(m, 0, my, mz + 0.01, 0.17, 0.1, 0.04, "#5e1328", 0.3, 0.55, 10, 6);
      mSph(m, 0, my + 0.045, mz, 0.14, 0.03, 0.03, "#f6f0f0", 0.4, 0.57, 8, 4);
    }
  } else if (rev >= 3)
    mSph(m, 0, my, mz + 0.01, 0.07, 0.09, 0.04, "#6a1a30", 0.3, 0.55, 8, 5);
  else {
    const aw = sm === "grin" ? 0.21 : sm === "closed" ? 0.13 : 0.17;
    mArc(m, 0, my + 0.12, mz - 0.015, aw, 205, 335, 0.035, lipD, 0.6, 8);
    mSph(
      m,
      0,
      my - 0.015,
      mz,
      G ? 0.12 : 0.1,
      G ? 0.05 : 0.035,
      0.03,
      lipL,
      0.35,
      0.55,
      8,
      4,
    );
    if (G)
      mSph(
        m,
        0.03,
        my - 0.02,
        mz - 0.02,
        0.035,
        0.015,
        0.015,
        "#fff",
        1,
        0.62,
        5,
        4,
      );
  }
  if (sad) mSph(m, 0.8, 0.6, -0.4, 0.06, 0.1, 0.06, "#9ad7ff", 1, 0.62, 7, 5); // 식은땀
  CUR_PROF = HEAD_PROF;
  mShift(m, 0, HCR, 0);
  mScaleAbout(m, 0, HCR, 0, fscOf(sp));
  return m;
}

/* 도트 캐릭터 자리에 3D 캐릭터를 그림. st: mood, blush, look/lx/ly(눈), yaw/pitch/roll(머리), hs(크기 배율), wink, noBlink */
function drawChar3D(c, sp, x, y, s, st) {
  st = st || {};
  const t = st.t || 0,
    k = PXS * s,
    ppu = st.ppu || 7.5 * k * (st.hs || 1),
    z0 = 18,
    f = ppu * z0,
    hx = x,
    hy = st.hy != null ? st.hy : y - 97 * k,
    mood = st.mood || "idle";
  const pose = st.pose ? { k: st.pose, sx: st.poseSx || 1 } : null,
    key = lookKey(sp) + (pose ? pose.k + pose.sx : ""),
    C3 = CH3[key] || (CH3[key] = buildChar3(sp, pose));
  const sd = sp.seed || 0,
    bob =
      Math.sin(t * (mood === "happy" ? 3.4 : 2) + sd) *
      0.03 *
      (mood === "happy" ? 1.6 : 1);
  const yaw =
      (st.yaw != null ? st.yaw : 0) +
      Math.sin(t * 0.9 + sd * (sp.sway || 1)) * 0.03 * (sp.sway || 1),
    pitch =
      (st.pitch != null
        ? st.pitch
        : mood === "shy"
          ? 0.12
          : mood === "upset"
            ? 0.14
            : 0) +
      Math.sin(t * 1.3 + sd) * 0.015,
    roll =
      (st.roll || 0) +
      (sp.idleRoll || 0) * (mood === "happy" ? 0.5 : 1) +
      (mood === "happy" ? Math.sin(t * 2.2 + sd) * 0.05 : 0);
  const Rh = mMul(mRy(-yaw), mMul(mRx(-pitch), mRz(roll))),
    cam = { cx: hx, cy: hy, f };
  const fy = hy + (HCR + YPIV) * ppu;
  c.save();
  const g = c.createRadialGradient(hx, fy, 4, hx, fy, 8 * ppu);
  g.addColorStop(0, "rgba(120,20,80,.4)");
  g.addColorStop(1, "rgba(120,20,80,0)");
  c.fillStyle = g;
  c.beginPath();
  c.ellipse(hx, fy + 2, 8 * ppu, 1.9 * ppu, 0, 0, 7);
  c.fill();
  c.restore();
  const face = buildFace(sp, st, t);
  render3(
    c,
    [
      { m: C3.body, R: mRy(yaw * 0.25), p: [0, -HCR - YPIV + bob, z0] },
      { m: C3.head, R: Rh, p: [0, -HCR + bob, z0] },
      { m: face, R: Rh, p: [0, -HCR + bob, z0] },
    ],
    1,
    cam,
  );
  return true;
}

/* ===== 포토부스용 팔 포즈 : 브이 ✌ / 손하트 ===== */
function mLimb(m, A, Bp, r0, r1, col) {
  const d = [Bp[0] - A[0], Bp[1] - A[1], Bp[2] - A[2]],
    L = Math.hypot(d[0], d[1], d[2]);
  mPart(
    m,
    (q) =>
      mLathe(
        q,
        [
          [r0, 0],
          [(r0 + r1) / 2 + 0.02, L * 0.5],
          [r1, L],
        ],
        col,
        { segs: 10, sp: 0.1 },
      ),
    dirR(d[0], d[1], d[2]),
    A,
  );
}
function mAppend(m, src, sc, p) {
  const b = m.v.length;
  src.v.forEach((v) =>
    m.v.push([v[0] * sc + p[0], v[1] * sc + p[1], v[2] * sc + p[2]]),
  );
  src.f.forEach((f) =>
    m.f.push({ i: f.i.map((i) => i + b), c: f.c, sp: f.sp, b: f.b }),
  );
}
function posedArm(body, sx, kind, skin, sleeve, fore, girl) {
  const g = girl ? 0.78 : 1,
    S = [sx * (girl ? 1.46 : 2.0) * (CUR_SH || 1), 11.5, 0],
    E = [sx * 2.6 * g, 9.8, -0.5],
    Wr = [sx * 1.85 * g, 11.9, -1.35],
    Hc = [sx * 1.5 * g, 12.4, -1.55];
  mLimb(body, S, E, 0.52, 0.46, sleeve);
  mSph(body, E[0], E[1], E[2], 0.48, 0.48, 0.48, sleeve, 0.1, 0, 10, 7);
  const n0 = body.f.length;
  mLimb(body, E, Wr, 0.45, 0.36, fore);
  mSph(body, Hc[0], Hc[1], Hc[2], 0.38, 0.42, 0.27, skin, 0.2, 0, 12, 8);
  mSph(
    body,
    Hc[0] + sx * 0.1,
    Hc[1] - 0.08,
    Hc[2] - 0.2,
    0.3,
    0.24,
    0.15,
    skin,
    0.2,
    0,
    10,
    6,
  ); // 접은 손가락
  mSph(
    body,
    Hc[0] - sx * 0.34,
    Hc[1] - 0.02,
    Hc[2] - 0.12,
    0.12,
    0.22,
    0.12,
    skin,
    0.2,
    0,
    8,
    6,
  ); // 엄지
  if (kind === "V") {
    for (const d of [-1, 1]) {
      mPart(
        body,
        (m) =>
          mLathe(
            m,
            [
              [0.12, 0],
              [0.115, 0.45],
              [0.085, 0.9],
              [0, 1.02],
            ],
            skin,
            { segs: 8, sp: 0.2 },
          ),
        dirR(d * 0.3, 1, -0.1),
        [Hc[0] + d * 0.12, Hc[1] + 0.3, Hc[2] - 0.05],
      );
    }
  } else {
    // 손하트
    const H = HOME3.heartP || (HOME3.heartP = buildHeart3("#ff4f8f"));
    mAppend(body, H, 0.5, [Hc[0], Hc[1] + 0.85, Hc[2] - 0.55]);
  }
  setBias(body, n0, 0.6);
}

/* ===== 홈 화면 3D 소품 : 빙글빙글 하트 · 곰인형 · 정아 받침대 ===== */
function buildHeart3(col) {
  const m = newMesh(),
    N = 30,
    R = 12,
    ol = [];
  for (let i = 0; i < N; i++) {
    const a = (i / N) * Math.PI * 2;
    ol.push([
      (16 * Math.pow(Math.sin(a), 3)) / 16,
      (13 * Math.cos(a) -
        5 * Math.cos(2 * a) -
        2 * Math.cos(3 * a) -
        Math.cos(4 * a)) /
        16 +
        0.15,
    ]);
  }
  for (let j = 0; j <= R; j++) {
    const th = (Math.PI * j) / R,
      sc = Math.sin(th),
      z = -Math.cos(th) * 0.5;
    for (let i = 0; i < N; i++) m.v.push([ol[i][0] * sc, ol[i][1] * sc, z]);
  }
  for (let j = 0; j < R; j++)
    for (let i = 0; i < N; i++) {
      const a = j * N + i,
        b = j * N + ((i + 1) % N);
      mFace(m, [a, b, b + N, a + N], col, 0.9);
    }
  return m;
}
function buildBear3() {
  const m = newMesh(),
    br = "#c98f5a",
    brd = "#a8703f",
    cr = "#f6dcb8";
  mSph(m, 0, 0, 0, 1.0, 1.1, 0.9, br, 0.25, 0, 14, 9);
  mSph(m, 0, 0.35, -0.62, 0.62, 0.62, 0.3, cr, 0.15, 0, 10, 7);
  mSph(m, 0, 1.55, 0, 0.9, 0.82, 0.8, br, 0.25, 0, 14, 9);
  for (const sx of [-1, 1]) {
    mSph(m, sx * 0.62, 2.2, 0.05, 0.33, 0.33, 0.22, br, 0.2, 0, 9, 6);
    mSph(m, sx * 0.62, 2.2, -0.12, 0.18, 0.18, 0.1, "#f2a7b8", 0.1, 0, 8, 5);
    mSph(m, sx * 1.05, 0.3, -0.1, 0.32, 0.55, 0.32, br, 0.2, 0, 9, 7);
    mSph(m, sx * 0.5, -0.95, -0.35, 0.42, 0.38, 0.5, brd, 0.2, 0, 9, 7);
    mSph(m, sx * 0.3, 1.7, -0.72, 0.09, 0.11, 0.06, "#2a1a1a", 0.9, 0, 7, 5);
  }
  mSph(m, 0, 1.38, -0.78, 0.36, 0.28, 0.26, cr, 0.2, 0, 10, 7);
  mSph(m, 0, 1.5, -1.0, 0.12, 0.09, 0.08, "#2a1a1a", 0.9, 0, 7, 5);
  mSph(m, -0.3, 0.98, -0.7, 0.28, 0.2, 0.12, "#ff6fa8", 0.5, 0, 8, 5);
  mSph(m, 0.3, 0.98, -0.7, 0.28, 0.2, 0.12, "#ff6fa8", 0.5, 0, 8, 5);
  mSph(m, 0, 0.98, -0.76, 0.12, 0.12, 0.1, "#ff4f8f", 0.6, 0, 7, 5);
  return m;
}
function buildPedestal3() {
  const m = newMesh();
  mLathe(
    m,
    [
      [2.3, 0],
      [2.42, 0.22],
      [2.34, 0.5],
      [2.1, 0.62],
      [0, 0.62],
    ],
    ["#ff9bc9", "#ff7fb8", "#ffb3d6", "#fff0f7"],
    { segs: 34, sp: 0.8 },
  );
  mLathe(
    m,
    [
      [2.36, 0.5],
      [2.4, 0.56],
    ],
    "#ffffff",
    { segs: 34, sp: 0.9 },
  );
  return m;
}
const HOME3 = {};
function drawHome3dFx(t) {
  const H3 = HOME3.heart || (HOME3.heart = buildHeart3("#ff4f8f")),
    H3b = HOME3.heartB || (HOME3.heartB = buildHeart3("#ffc3dd")),
    B3 = HOME3.bear || (HOME3.bear = buildBear3());
  // 빙글빙글 하트 두 개 (LOVE 양옆)
  [
    [690, 104, 1, H3],
    [912, 104, -1, H3b],
  ].forEach(([x, y, d, m], i) => {
    const z0 = 14,
      ppu = 30,
      bob = Math.sin(t * 2 + i * 2) * 0.25;
    render3(
      ctx,
      [{ m, R: mMul(mRy(t * 0.9 * d + i), mRz(d * -0.15)), p: [0, bob, z0] }],
      1,
      { cx: x, cy: y, f: ppu * z0 },
    );
  });
  // 선반 위 곰인형
  const z0 = 16,
    ppu = 15;
  render3(
    ctx,
    [
      {
        m: B3,
        R: mMul(mRy(Math.sin(t * 1.2) * 0.35 + 0.15), mRx(-0.1)),
        p: [0, 0, z0],
      },
    ],
    1,
    { cx: 740, cy: 206, f: ppu * z0 },
  );
}

function drawPedestal3(cx, cy, t) {
  const z0 = 20,
    ppu = 30;
  render3(
    ctx,
    [
      {
        m: HOME3.ped || (HOME3.ped = buildPedestal3()),
        R: mMul(mRy(t * 0.5), mRx(-0.4)),
        p: [0, 0, z0],
      },
    ],
    1,
    { cx, cy, f: ppu * z0 },
  );
}
const diaryList = () => [...cards, ...fails].sort((a, b) => b.id - a.id);

/* =====================================================================
   v5 추가 : 참참참 대화 · 쪽지창 · 한 줄 고르기 · 스테이지 종료 호감도 · 이별
   ===================================================================== */
let GZ = null,
  PK = null; // 호감도 확대 연출 / 한 줄 고르기 상태
const STAGE_MIN = { stare: 20, cake: 30 }; // 눈싸움·케이크 끝에서 호감도가 이보다 낮으면 상대가 떠나요
const TELE_FLOOR = 35; // 참참참 대화 중에도 호감도가 이보다 떨어지면 바로 떠나요
const gn = (g) => (g >= 9 ? 6 : g >= 6 ? 4 : g >= 3 ? 1 : g >= 0 ? -2 : -6); // 대화 반응이 호감도에 주는 실제 값
const STAGE_NAME = { stare: "눈싸움", cake: "아~ 해봐요", tele: "참참참" };
const stripEmoji = (s) => s.replace(/[^가-힣A-Za-z0-9 ]/g, "").trim();
const OPT = QUESTIONS.map((q) => [stripEmoji(q.L), stripEmoji(q.R)]);
const eunneun = (n) => {
  const c = n.charCodeAt(n.length - 1) - 0xac00;
  return n + (c >= 0 && c % 28 ? "은" : "는");
};

/* ----- 참참참 뒤 대화 : 상대 · 질문 · (같은 선택 / 다른 선택) 마다 한 장면씩 -----
   o = 상대 첫마디, a = 정아의 보통 답장 [정아, 상대 반응], b = 앞에서 들은 말을 기억해서 꺼낸 답장 [정아, 상대 반응] */
const TALK = {
  play: [
    {
      same: {
        o: "디저트! 통했다ㅋㅋ 정아 씨는 제일 좋아하는 디저트 뭐예요?",
        a: [
          "저는 딸기 케이크요. 보이면 무조건 시켜요.",
          "딸기 케이크 파구나! 다음엔 제가 맛집 데려갈게요ㅋㅋ",
        ],
        b: [
          "여기 디저트 맛집이라면서요. 뭐가 제일 맛있어요?",
          "헐 그거 기억했어요? 여기 티라미수가 진짜예요. 다음에 같이 먹어요ㅋㅋ",
        ],
      },
      diff: {
        o: "분위기파구나! 저는 맛만 보는데ㅋㅋ 분위기 좋은 카페는 어떤 데예요?",
        a: [
          "빈티지 소품 있고 창 큰 데요. 사진부터 찍어요ㅎㅎ",
          "오 감성파다. 정아 씨 사진 잘 찍을 것 같아요ㅋㅋ",
        ],
        b: [
          "디저트 맛으로 고른다면서요. 맛까지 좋은 데 알아요!",
          "오 제 말 기억했네요?ㅋㅋ 그럼 거기 정아 씨가 데려가줘요. 약속!",
        ],
      },
    },
    {
      same: {
        o: "편한 옷! 역시 우리 잘 맞는다니까ㅋㅋ 정아 씨는 평소에 어떻게 입어요?",
        a: [
          "편한 니트에 액세서리 하나 하는 거 좋아해요.",
          "오 그거 딱 정아 씨 느낌이다. 오늘도 그렇네요ㅋㅋ",
        ],
        b: [
          "아까 꾸미면 불편하다고 하셨죠? 저도 그래요ㅋㅋ",
          "아 제 말 듣고 있었어요?ㅋㅋ 우리 편한 옷 동맹 해요!",
        ],
      },
      diff: {
        o: "포인트 액세서리요? 저는 그런 거 잘 몰라요ㅋㅋ 오늘 한 것도 그런 거예요?",
        a: [
          "네! 이 반지 엔틱샵에서 산 거예요. 제일 아껴요.",
          "엔틱샵이요? 그런 데가 있어요? 완전 신기하다ㅋㅋ",
        ],
        b: [
          "편하게 입고 오셨다면서요. 반지 하나만 해도 달라요!",
          "오 제 말 기억했네요ㅋㅋ 그럼 저도 하나 골라줄래요?",
        ],
      },
    },
    {
      same: {
        o: "새 향수! 통했다ㅋㅋ 정아 씨는 어떤 향 좋아해요?",
        a: [
          "포근한 비누 향이요. 옷에 살짝 뿌려요.",
          "비누 향 좋죠. 왠지 정아 씨랑 잘 어울려요ㅋㅋ",
        ],
        b: [
          "아까 친구 선물로 향수 샀다면서요. 무슨 향이에요?",
          "헐 그것까지 기억해요?ㅋㅋ 시트러스요! 다음에 정아 씨 것도 골라줄게요.",
        ],
      },
      diff: {
        o: "엔틱 반지요? 오래된 거 말하는 거죠? 그게 왜 좋아요?",
        a: [
          "오래된 물건엔 이야기가 있잖아요. 누가 꼈을까 상상해요.",
          "오… 그렇게 생각하니까 좀 멋있네요. 정아 씨 감성 있다ㅋㅋ",
        ],
        b: [
          "새 거 뜯는 맛이라면서요ㅋㅋ 엔틱은 찾아내는 맛이에요!",
          "ㅋㅋㅋ 제 말 받아쳤어요? 찾아내는 맛, 인정. 저도 한번 데려가 줘요.",
        ],
      },
    },
    {
      same: {
        o: "카페 투어! 우리 진짜 잘 맞는다ㅋㅋ 정아 씨는 카페 가면 뭐부터 봐요?",
        a: [
          "저는 인테리어요. 예쁘면 사진부터 찍어요ㅋㅋ",
          "그럼 정아 씨가 사진 담당 하면 되겠다ㅋㅋ",
        ],
        b: [
          "카페 찾아다니신다고 했죠? 제일 좋았던 데 어디예요?",
          "오 제 말 듣고 있었네요? 성수에 진짜 좋은 데 있어요. 같이 가요ㅋㅋ",
        ],
      },
      diff: {
        o: "빈티지샵이요? 오 의외다ㅋㅋ 거기 가면 뭐 봐요?",
        a: [
          "엔틱 액세서리요! 오래된 반지 구경하는 거 좋아해요.",
          "오 그래서 오늘 반지도 그런 느낌이구나. 신기하다ㅋㅋ",
        ],
        b: [
          "카페 찾아다니신다고 했죠? 빈티지샵 근처 카페 예뻐요!",
          "헐 그거 기억했어요? 그럼 빈티지샵 갔다가 카페 코스 어때요ㅋㅋ",
        ],
      },
    },
  ],
  sweet: [
    {
      same: {
        o: "저도 분위기요. 같은 걸 골라서 괜히 기뻐요. 정아 씨는 어떤 분위기 좋아해요?",
        a: [
          "빈티지 소품 있고 햇빛 잘 드는 데요.",
          "그런 데 상상만 해도 편안해져요. 정아 씨랑 잘 어울려요.",
        ],
        b: [
          "아까 창가 자리 예쁘다고 하셨죠? 저도 창가부터 찾아요.",
          "…그 얘기 기억해줬네요. 다음엔 정아 씨가 좋아하는 창가로 가요.",
        ],
      },
      diff: {
        o: "정아 씨는 디저트구나. 어떤 디저트 좋아해요? 궁금해요.",
        a: [
          "딸기 케이크요. 예쁜 접시에 나오면 더 좋아요ㅎㅎ",
          "예쁜 접시까지… 정아 씨는 작은 것도 잘 보는 사람이네요.",
        ],
        b: [
          "분위기 보신다고 했죠? 디저트 예쁜 집은 분위기도 좋아요.",
          "…제 말 기억하고 이어줘서 고마워요. 그런 카페 같이 찾아봐요.",
        ],
      },
    },
    {
      same: {
        o: "포인트 액세서리, 저도요. 정아 씨는 오늘 어떤 거 했어요?",
        a: [
          "이 반지요. 엔틱샵에서 산 건데 제일 아껴요.",
          "그래서 눈에 띄었구나. 정말 정아 씨다운 반지예요.",
        ],
        b: [
          "아까 제 액세서리 예쁘다고 해주셨죠? 사실 엔틱이에요!",
          "…아 그랬구나. 제가 알아봐서 다행이에요. 이야기 더 들려줘요.",
        ],
      },
      diff: {
        o: "정아 씨는 편한 옷이 좋군요. 오늘도 편하게 입고 왔어요?",
        a: [
          "네ㅎㅎ 니트 좋아해요. 대신 반지 하나는 꼭 해요.",
          "편한 옷에 반지 하나… 정아 씨만의 규칙이네요. 좋아요.",
        ],
        b: [
          "작은 포인트 좋아하신다고 했죠? 저는 반지 하나로 끝내요.",
          "…제 말 기억해줬네요. 그 반지, 정아 씨한테 정말 잘 어울려요.",
        ],
      },
    },
    {
      same: {
        o: "엔틱 반지… 저도 같은 걸 골랐어요. 정아 씨는 왜 좋아해요?",
        a: [
          "누가 아끼던 물건이라 이야기가 있는 것 같아서요.",
          "그 말 좋네요. 물건에도 이야기가 있다는 거.",
        ],
        b: [
          "오래 아끼던 물건이 좋다고 하셨죠? 저도 같은 이유예요.",
          "…제 얘기 기억해줬네요. 정아 씨랑은 말이 참 잘 통해요.",
        ],
      },
      diff: {
        o: "정아 씨는 새 향수구나. 어떤 향 좋아해요?",
        a: [
          "포근한 비누 향이요. 옷에 살짝 뿌려요ㅎㅎ",
          "비누 향… 정아 씨한테서 날 것 같아요.",
        ],
        b: [
          "오래된 물건 좋다고 하셨죠? 저도 엔틱 반지는 좋아해요!",
          "…그거 기억해줬어요? 다음엔 엔틱 구경도 같이 가요.",
        ],
      },
    },
    {
      same: {
        o: "카페 투어, 저도요. 같이 가면 정말 좋겠다. 정아 씨 최애 카페는요?",
        a: [
          "골목 안 작은 카페요. 소품이 다 엔틱이에요.",
          "그런 카페 정말 좋아해요. 다음에 꼭 데려가 줘요.",
        ],
        b: [
          "조용한 카페 찾아다니신다고 했죠? 딱 맞는 데 알아요!",
          "…제 말 기억했네요. 그럼 정아 씨 단골 카페로 가요. 기대돼요.",
        ],
      },
      diff: {
        o: "빈티지샵이요? 저는 한 번도 안 가봤어요. 어떤 곳이에요?",
        a: [
          "오래된 옷이랑 액세서리 파는 데요. 보물찾기 같아요ㅎㅎ",
          "보물찾기라니, 정아 씨가 설명하니까 가보고 싶어져요.",
        ],
        b: [
          "카페 다니신다고 했죠? 빈티지샵 옆에 조용한 카페 있어요!",
          "…제 얘기 기억해줬네요. 그럼 둘 다 가요. 정아 씨가 안내해줘요.",
        ],
      },
    },
  ],
  stoic: [
    {
      same: {
        o: "…분위기. 같네요. 정아 씨는 어떤 데가 좋아요?",
        a: [
          "빈티지 소품 있는 조용한 데요. 오래 앉아 있게 돼요.",
          "…그런 데 좋죠. 저도 오래 앉아 있어요.",
        ],
        b: [
          "여기 조용해서 고르셨다고 했죠? 저도 이런 데 좋아요.",
          "…(잠깐 놀란다) 기억했네요. 다음에도 조용한 데 가요.",
        ],
      },
      diff: {
        o: "…디저트. 뭐 좋아해요?",
        a: [
          "딸기 케이크요. 보이면 무조건 시켜요ㅎㅎ",
          "…(피식) 다음엔 딸기 케이크 있는 데로 갈게요.",
        ],
        b: [
          "조용해서 여기 고르셨다면서요. 케이크도 맛있어요!",
          "…제 말 들었네요. (케이크를 정아 쪽으로 민다) 더 먹어요.",
        ],
      },
    },
    {
      same: {
        o: "…편한 옷. 같네요. 정아 씨는 평소에 뭐 입어요?",
        a: [
          "니트요. 대신 반지 하나는 꼭 해요.",
          "…그 반지, 아까부터 봤어요. 잘 어울려요.",
        ],
        b: [
          "그 코트 몇 년째 입는다고 하셨죠? 저도 오래 입어요.",
          "…(코트 소매를 만진다) 기억했네요. 우리 비슷하네요.",
        ],
      },
      diff: {
        o: "…포인트 액세서리. 오늘 한 게 그거예요?",
        a: [
          "네, 이 반지요. 엔틱샵에서 산 거예요.",
          "…엔틱. 저도 오래된 거 좋아해요.",
        ],
        b: [
          "편한 옷 좋다고 하셨죠? 그런 옷엔 반지 하나면 돼요.",
          "…제 말 기억하네요. (자기 손을 본다) 저도 하나 해볼까.",
        ],
      },
    },
    {
      same: {
        o: "…엔틱. 같네요. 오래된 물건, 왜 좋아해요?",
        a: [
          "누가 아끼던 거라 이야기가 있는 것 같아서요.",
          "…맞아요. 그래서 좋은 거예요.",
        ],
        b: [
          "그 시계 아버지 거라고 하셨죠? 그런 게 진짜 좋아요.",
          "…(시계를 만지며 조용히 웃는다) 그거 기억한 사람, 처음이에요.",
        ],
      },
      diff: {
        o: "…새 향수. 어떤 향 좋아해요?",
        a: [
          "포근한 비누 향이요. 옷에 살짝 뿌려요.",
          "…좋네요. 정아 씨랑 어울려요.",
        ],
        b: [
          "아까 아버지 시계 얘기 좋았어요. 저도 엔틱 반지 아껴요.",
          "…그 얘기 기억했어요? (귀가 빨개진다) 고마워요.",
        ],
      },
    },
    {
      same: {
        o: "…빈티지샵. 같네요. 정아 씨도 가요?",
        a: [
          "네! 엔틱 액세서리 구경하는 거 좋아해요.",
          "…다음에 같이 가요. 제가 아는 데 있어요.",
        ],
        b: [
          "사지는 않고 구경만 한다고 하셨죠? 저도 그래요ㅎㅎ",
          "…(작게 웃는다) 제 말 기억했네요. 구경 메이트 해요.",
        ],
      },
      diff: {
        o: "…카페 투어. 어떤 카페 다녀요?",
        a: [
          "예쁜 카페요. 소품 엔틱인 데 찾아다녀요.",
          "…엔틱 소품. 그럼 빈티지샵도 좋아하겠네요.",
        ],
        b: [
          "빈티지샵 다니신다고 했죠? 빈티지샵 옆 카페 어때요?",
          "…제 말 들었네요. 좋아요. 그 코스로 가요.",
        ],
      },
    },
  ],
  cool: [
    {
      same: {
        o: "디저트, 같네요. 정아 씨는 뭐 좋아해요?",
        a: [
          "딸기 케이크요. 보이면 무조건 시켜요ㅎㅎ",
          "딸기 케이크라… 의외로 귀여운 취향이네요.",
        ],
        b: [
          "분위기는 덤이라면서요ㅋㅋ 여기 케이크 점수는요?",
          "…그걸 기억해요? 칠십 점. 정아 씨랑 먹으니까 팔십 점.",
        ],
      },
      diff: {
        o: "분위기파구나. 저랑 반대네요. 어떤 데가 좋아요?",
        a: [
          "빈티지 소품 있는 카페요. 사진 찍기 좋아서요.",
          "사진은 좀 찍을 줄 아나 보네요. 나중에 보여줘요.",
        ],
        b: [
          "디저트 보고 고르신다고 했죠? 디저트도 예쁜 집 알아요!",
          "…제 말 기억했네요. 그럼 거기 데려가요. 평가는 제가 할게요.",
        ],
      },
    },
    {
      same: {
        o: "포인트 액세서리, 같네요. 정아 씨 반지도 그런 거예요?",
        a: [
          "네, 엔틱샵에서 산 거예요. 제일 아껴요.",
          "엔틱이요? 그래서 분위기가 달랐구나.",
        ],
        b: [
          "오늘은 그 반지라고 하셨죠? 저도 오늘 반지예요!",
          "…봤어요? 반지 커플이네요. 아, 농담이에요.",
        ],
      },
      diff: {
        o: "편한 옷파구나. 근데 반지는 했네요?",
        a: [
          "옷은 편하게, 반지 하나만 해요ㅎㅎ",
          "결국 저랑 같은 주의네요. 하나만 힘주기.",
        ],
        b: [
          "하나만 힘주는 주의라면서요. 저도 반지 하나는 꼭 해요!",
          "…기억력 좋네요. 그럼 우리 같은 편이에요.",
        ],
      },
    },
    {
      same: {
        o: "새 향수, 같네요. 어떤 향 좋아해요?",
        a: [
          "포근한 비누 향이요. 옷에 살짝 뿌려요.",
          "비누 향. 깔끔하네요. 맘에 들어요.",
        ],
        b: [
          "처음 뜯는 사람이 나라서 좋다는 말, 좋았어요ㅎㅎ",
          "…그걸 기억해요? 쿨한 척하기 힘들어지네요.",
        ],
      },
      diff: {
        o: "엔틱 반지요? 남이 쓰던 거잖아요. 그게 좋아요?",
        a: [
          "그래서 좋아요. 이야기가 있는 물건 같아서요.",
          "…이야기라. 그렇게 들으니까 좀 궁금해지네요.",
        ],
        b: [
          "처음 뜯는 게 좋다면서요ㅋㅋ 엔틱은 처음 찾는 맛이에요!",
          "…제 말로 받아치네요. 졌어요. 그 논리 인정.",
        ],
      },
    },
    {
      same: {
        o: "빈티지샵, 같네요. 정아 씨는 거기서 뭐 봐요?",
        a: [
          "엔틱 액세서리요. 이 반지도 거기서 샀어요.",
          "그 반지가 거기서 나온 거구나. 안목 있네요.",
        ],
        b: [
          "주말마다 빈티지샵 도신다면서요. 단골 있어요?",
          "…기억했네요. 있어요. 다음에 알려줄게요. 정아 씨한테만.",
        ],
      },
      diff: {
        o: "카페 투어구나. 저는 빈티지샵인데. 어떤 카페 가요?",
        a: [
          "엔틱 소품 있는 예쁜 카페요. 오래 앉아 있어요.",
          "엔틱 소품이면 빈티지샵도 좋아하겠네요?",
        ],
        b: [
          "빈티지샵 도신다고 했죠? 근처에 엔틱 카페 있어요!",
          "…제 말 들었네요. 빈티지샵 갔다가 거기 가요. 콜.",
        ],
      },
    },
  ],
};
const HIT_G = 8, // 앞에서 들은 말을 기억해서 꺼냈을 때
  OK_G = 3, // 보통 답장
  MATCH_G = 3; // 참참참에서 상대와 같은 쪽을 골랐을 때
const gainNote = (p, hit) => ({
  head: hit ? `기억했어요! 호감 +${HIT_G}  💗` : `호감 +${OK_G}  🙂`,
  tip: hit ? "" : "💡 아까 들은 얘기를 꺼내주면 더 좋아해요",
  good: hit,
});

/* ----- 호감도가 모자랄 때 떠나면서 하는 말 ----- */
const LEAVE = {
  play: [
    "아… 정아 씨, 죄송해요.",
    "저희는 인연이 아닌 것 같아요. 오늘 재밌었던 건 진짜예요.",
    "(시우가 가방을 챙겨 카페를 나간다)",
  ],
  sweet: [
    "정아 씨… 죄송해요.",
    "저희는 인연이 아닐 것 같아요. 좋은 분 만나시길 바랄게요.",
    "(은우가 조용히 인사하고 일어나 카페를 나간다)",
  ],
  stoic: [
    "…죄송해요, 정아 씨.",
    "…저희는 인연이 아닌 것 같아요.",
    "(태오가 말없이 코트를 들고 카페를 나간다)",
  ],
  cool: [
    "정아 씨, 미안해요.",
    "인연이 아닌 것 같네요. …잘 지내요.",
    "(도현이 뒤돌아 걸어 나간다)",
  ],
};
const FAIL_HINT = {
  stare: "눈싸움은 눈을 크게 뜨고 시선을 고정하는 게 포인트야!",
  cake: "아~ 해봐요는 포크가 입 앞에 올 때, 노란 칸에서 살짝만 벌려봐!",
  decline: "솔직하게 거절하는 것도 멋진 선택이야!",
  tele: "대화할 때 상대가 앞에서 한 말을 '아까 ~하셨죠?' 하고 꺼내주면 호감이 확 올라!",
};

/* ===== 참참참 진행 ===== */
function beginTele() {
  D.mood = "idle";
  D.blush = null;
  D.sg0 = D.gauge;
  TL = {
    emo: null,
    emoT: 0,
    parts: [],
    pi: 0,
    pushed: false,
    q: 0,
    phase: "wait",
    t: 0,
    cen: 0,
    pc: 0,
    my: null,
    iv: 0.6,
    msg: "",
    res: [],
    talkG: [],
    line: "",
    match: false,
    flinch: 0,
    say: "",
    talkT: 0,
    replies: [],
    sayMe: "",
    gain: 0,
    gained: false,
  };
  dgame = "tele";
  gstate = "play";
}
function updateTele(dt) {
  const s = TL;
  if (s.phase === "wait") {
    if (Math.abs(input.aim - 0.5) < 0.13) s.cen += dt;
    else s.cen = 0;
    if (s.cen > 0.5) {
      s.phase = "chant";
      s.lb = -1;
      s.t = 0;
      s.pc = partnerChoice(s.q);
      s.my = null;
      s.iv = [0.62, 0.56, 0.5, 0.46, 0.5][s.q];
      s.msg = "";
    }
    return;
  }
  if (s.phase === "chant") {
    s.t += dt;
    const iv = s.iv,
      lock = iv * 2;
    {
      const bn = Math.floor(s.t / iv);
      if (bn !== s.lb && bn <= 2) {
        s.lb = bn;
        sfx(bn < 2 ? "chant" : "chantGo");
      }
    }
    if (s.t < lock - 0.08 && dirNow() !== 0) {
      s.flinch++;
      s.phase = "wait";
      s.cen = 0;
      s.msg = "성급해요! 가운데에서 다시 시작~";
      return;
    }
    if (s.t >= lock && s.t < lock + 0.6 && s.my == null && dirNow() !== 0)
      s.my = dirNow();
    if (s.t >= lock + 0.6) {
      if (s.my == null) s.my = input.aim < 0.5 ? -1 : 1;
      revealTele();
    }
    return;
  }
  if (s.phase === "reveal") {
    s.t += dt;
    if (s.q < 4) {
      if (s.t > 1.9) beginTalk();
    } else if (s.t > 2.0) {
      s.q++;
      finishTele();
    }
    return;
  }
  if (s.phase === "talk") {
    if (!s.pushed && (millis() - s.talkT) / 30 >= s.say.length) {
      s.pushed = true;
      D.talk.push({ w: "him", text: s.say });
      if (s.pi >= s.parts.length - 1) {
        s.phase = "reply";
        s.t = 0;
      }
    }
    return;
  }
  if (s.phase === "react") {
    s.t += dt;
    if (!s.gained && (millis() - s.talkT) / 30 >= s.say.length + 6) {
      s.gained = true;
      D.talk.push({ w: "him", text: s.say });
      addGauge(s.gain, true);
      s.talkG.push(s.gain);
      if (s.gain >= 4) burst(500, 200, s.gain >= 6 ? 22 : 12);
      else if (s.gain < 0) shake = 0.3;
    }
  }
}
function revealTele() {
  const s = TL,
    p = D.p,
    pcDir = s.pc ? 1 : -1,
    match = pcDir === s.my;
  s.res.push(match);
  s.match = match;
  s.phase = "reveal";
  s.t = 0;
  if (s.q < 4) {
    // 취향 확인만 — 이 순간엔 호감도를 올리지 않음
    s.line = match
      ? `같은 쪽을 골랐어요! 호감 +${MATCH_G}`
      : "서로 다른 쪽을 골랐어요!";
    if (match) addGauge(MATCH_G);
    const o = OPT[s.q];
    D.talk.push({
      rec: `${eunneun("정아")} ${o[s.my < 0 ? 0 : 1]} / ${eunneun(p.name)} ${o[pcDir < 0 ? 0 : 1]}`,
    });
  } else {
    s.line = match
      ? "걸렸어요! 앗… 얼굴이 가까워졌어요 ♥"
      : "안 걸렸어요! 아쉬워요ㅎㅎ";
    addGauge(match ? 5 : 0);
  }
  sfx(match ? "great" : "pop");
  if (match) burst(500, 220, 18);
  D.mood = match ? "happy" : "idle";
}
function beginTalk() {
  const s = TL,
    p = D.p,
    q = s.q,
    pcDir = s.pc ? 1 : -1,
    mine = s.my < 0 ? 0 : 1,
    his = pcDir < 0 ? 0 : 1,
    match = mine === his,
    o = OPT[q];
  const sc = TALK[p.id][q][match ? "same" : "diff"],
    mm = match ? "happy" : p.id === "play" ? "funny" : "idle",
    parts = [sc.o],
    moods = [mm];
  let rp = [
    { text: sc.a[0], re: sc.a[1], hit: false },
    { text: sc.b[0], re: sc.b[1], hit: true },
  ];
  if (Math.random() < 0.5) rp = rp.reverse();
  Object.assign(s, {
    parts,
    moods,
    pi: 0,
    say: parts[0],
    pushed: false,
    replies: rp,
    phase: "talk",
    talkT: millis(),
    t: 0,
    emo: null,
  });
  D.mood = moods[0];
  D.blush = match ? 0.35 : null;
}
function chooseReply(i) {
  const s = TL;
  if (!s || s.phase !== "reply") return;
  const r = s.replies[i],
    p = D.p,
    hit = r.hit;
  D.talk.push({ w: "me", text: r.text });
  sfx("pop");
  s.phase = "react";
  s.t = 0;
  s.sayMe = r.text;
  s.say = r.re;
  s.gain = hit ? HIT_G : OK_G;
  s.note = gainNote(p, hit);
  s.gained = false;
  s.talkT = millis();
  s.emo = hit ? "hearts" : "note";
  s.emoT = 0;
  D.mood = hit ? "shy" : "happy";
  D.blush = hit ? 0.8 : 0.3; // 상대의 표정이 먼저 바뀌고, 말이 끝나면 호감도 변화가 한 번만 표시돼요
}
function nextTalk() {
  const s = TL;
  if (!s) return;
  if (s.phase === "talk") {
    if ((millis() - s.talkT) / 30 < s.say.length) {
      s.talkT = -1e9;
      return;
    }
    if (s.pushed && s.pi < s.parts.length - 1) {
      s.pi++;
      s.say = s.parts[s.pi];
      s.pushed = false;
      s.talkT = millis();
      D.mood = s.moods[s.pi];
    }
    return;
  }
  if (s.phase === "react") {
    if (!s.gained || (millis() - s.talkT) / 30 < s.say.length) {
      s.talkT = -1e9;
      return;
    }
    s.q++;
    s.phase = "wait";
    s.cen = 0;
    s.msg = "";
    s.emo = null;
    D.mood = "idle";
    D.blush = null;
    if (D.gauge < TELE_FLOOR) {
      D.res.tele = s.res.slice();
      D.res.talk = s.talkG.slice();
      TL = null;
      dgame = null;
      beginLeave("tele");
    } // 호감도가 너무 떨어지면 대화 도중에도 떠나요
  }
}
function finishTele() {
  const p = D.p;
  D.res.tele = TL.res.slice();
  D.res.talk = TL.talkG.slice();
  TL = null;
  dgame = null;
  D.mood = "idle";
  D.blush = null;
  beginDiary(); // 애프터 결과는 일기장(평점 · 한 줄) 다음에 공개돼요
}

/* ===== 스테이지가 끝날 때마다 호감도 게이지가 크게 확대 → 모자라면 상대가 떠남 ===== */
function stageEnd(key, thresh, onPass) {
  const from = D.sg0 != null ? D.sg0 : D.gauge;
  D.gShow = from;
  GZ = {
    key,
    from,
    to: D.gauge,
    thresh,
    pass: D.gauge >= thresh,
    t: 0,
    fx: false,
    onPass,
  };
  dgame = "gauge";
  gstate = "idle";
  pops = [];
}
function gaugeGo() {
  const g = GZ;
  if (!g || g.t < 2.6) return;
  GZ = null;
  dgame = null;
  if (g.pass) g.onPass();
  else beginLeave(g.key);
}
function beginLeave(key) {
  sfx("sad");
  D.failAt = key;
  D.mood = "upset";
  D.blush = null;
  runScript(
    (D.refused ? DECLINE : LEAVE)[D.p.id].map((l) =>
      pl(renameText(l, D.p.base, D.p.name)),
    ),
    () => {
      D.leave = 0.001;
      dgame = "leave";
      gstate = "idle";
    },
  );
}
function afterLeave() {
  dgame = null;
  beginFail();
}
/* ===== 정아의 일기장 : 오늘 이 사람이랑 어땠어? (하트 1~4, 확정 전엔 바꿀 수 있어요) ===== */
let DR = null;
function beginDiary() {
  DR = { sel: 0, t: 0 };
  dgame = "diary";
  gstate = "idle";
  D.mood = "idle";
}
function commitDiary() {
  if (!DR || DR.sel < 1) return;
  D.mine = DR.sel;
  DR = null;
  sfx("great");
  beginPick(() => revealResult());
}
function revealResult() {
  // 애프터 성사 여부는 마지막 대화 · 일기장이 끝난 뒤에 판정
  const p = D.p,
    ok = D.gauge >= CLEAR_SCORE;
  D.verdict = ok;
  dgame = null;
  gstate = "idle";
  if (ok) {
    D.mood = "shy";
    D.blush = 0.7;
    runScript(p.L.confess.map(pl), () => beginConfess());
  } else beginLeave("tele");
}
function drawDiary(dt, t) {
  const s = DR;
  s.t += dt;
  drawStage(t);
  const x = 130,
    y = 52,
    w = 740,
    h = 500;
  winBox(x, y, w, h, "📔 정아의 일기장");
  ctx.fillStyle = "#fffdf4";
  rr(ctx, x + 24, y + 58, w - 48, h - 82, 14);
  ctx.fill();
  ctx.strokeStyle = "#ffd0e0";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.save();
  rr(ctx, x + 24, y + 58, w - 48, h - 82, 14);
  ctx.clip();
  ctx.strokeStyle = "rgba(255,160,200,.3)";
  ctx.lineWidth = 1.2;
  for (let ly = y + 100; ly < y + h; ly += 26) {
    ctx.beginPath();
    ctx.moveTo(x + 24, ly);
    ctx.lineTo(x + w - 24, ly);
    ctx.stroke();
  }
  ctx.restore();
  const d = new Date();
  txt(
    `${d.getMonth() + 1}/${d.getDate()} (${"일월화수목금토"[d.getDay()]})   오늘의 소개팅 상대 · ${D.p.name}`,
    x + 44,
    y + 92,
    15,
    "#a58aa0",
  );
  if (!D.av) D.av = avatarCanvas(D.p, 120, 150);
  ctx.fillStyle = "#fff";
  rr(ctx, x + w - 164, y + 70, 124, 154, 12);
  ctx.fill();
  ctx.save();
  rr(ctx, x + w - 162, y + 72, 120, 150, 10);
  ctx.clip();
  ctx.drawImage(D.av, x + w - 162, y + 72);
  ctx.restore();
  ctx.strokeStyle = "#ff9bc9";
  ctx.lineWidth = 3;
  rr(ctx, x + w - 164, y + 70, 124, 154, 12);
  ctx.stroke();
  txtStroke(
    "정아야, 오늘 이 사람이랑",
    x + 44,
    y + 150,
    30,
    "#ff4f8f",
    "#fff",
    6,
  );
  txtStroke("어땠어?", x + 44, y + 192, 30, "#ff4f8f", "#fff", 6);
  txt(
    "내가 직접 주는 하트예요. 상대의 호감도 · 애프터 결과와는 따로 기록돼요.",
    x + 44,
    y + 232,
    14,
    "#8a5a75",
  );
  const cx0 = 500 - 1.5 * 120,
    cy = y + 318,
    hover = [0, 1, 2, 3].findIndex((i) =>
      hov(cx0 + i * 120 - 54, cy - 50, 108, 100),
    ),
    shown = hover >= 0 ? hover + 1 : s.sel;
  for (let i = 0; i < 4; i++) {
    const on = i < shown,
      bx = cx0 + i * 120,
      pul = s.sel === i + 1 ? 1 + Math.sin(s.t * 6) * 0.05 : 1;
    if (on) {
      heart(ctx, bx, cy, 50 * pul, "#ff3f86");
      heart(ctx, bx - 14, cy - 14, 11, "rgba(255,255,255,.7)");
    } else {
      heart(ctx, bx, cy, 50, "#e4c6d6");
      heart(ctx, bx, cy, 40, "#fffaf6");
    }
    txt(String(i + 1), bx, cy + 62, 15, on ? "#e0287f" : "#c9a8bc", "center");
    addHit(bx - 54, cy - 50, 108, 100, () => {
      DR.sel = i + 1;
    });
  }
  txt(
    shown
      ? [
          "별로였어요… 🥲",
          "그냥 그랬어요 🙂",
          "좋았어요! 😊",
          "최고였어요!! 💗",
        ][shown - 1]
      : "하트를 눌러서 골라요 (1~4)",
    500,
    cy + 96,
    20,
    shown ? "#c13b7d" : "#b79fb0",
    "center",
  );
  gbtn(
    s.sel > 0 ? "✏ 이 마음을 일기에 남길게요" : "하트를 먼저 골라요",
    500 - 160,
    y + h - 76,
    320,
    48,
    commitDiary,
    s.sel > 0 ? "pk" : "si",
    18,
  );
  txt(
    "확정하기 전에는 하트를 다시 눌러 바꿀 수 있어요 · Enter 로 확정",
    500,
    y + h - 8,
    12,
    "#a58aa0",
    "center",
  );
}
function drawGaugeFx(dt, t) {
  const g = GZ;
  g.t += dt;
  if (!g.up && g.t > 0.6) {
    g.up = true;
    sfx("rise");
  }
  drawStage(t);
  ctx.fillStyle = "rgba(60,10,45,.6)";
  ctx.fillRect(0, 38, W, H - 38);
  addHit(0, 0, W, H, gaugeGo);
  const sc = eob(clamp(g.t / 0.5, 0, 1));
  ctx.save();
  ctx.translate(500, 312);
  ctx.scale(sc, sc);
  ctx.translate(-500, -312);
  const x = 100,
    y = 112,
    w = 800,
    h = 400;
  ctx.fillStyle = "rgba(60,0,40,.35)";
  rr(ctx, x + 6, y + 14, w, h, 32);
  ctx.fill();
  ctx.fillStyle = lg(ctx, 0, y - 9, 0, y + h + 9, [
    [0, "#ff8fc4"],
    [0.5, "#f0509b"],
    [1, "#d93a85"],
  ]);
  rr(ctx, x - 9, y - 9, w + 18, h + 18, 38);
  ctx.fill();
  ctx.fillStyle = "#fff7f1";
  rr(ctx, x, y, w, h, 30);
  ctx.fill();
  ctx.save();
  rr(ctx, x, y, w, h, 30);
  ctx.clip();
  dots(ctx, x, y, w, h, 34, 5, "rgba(255,214,230,.55)");
  ctx.restore();
  txtStroke(
    `${STAGE_NAME[g.key]} 끝!`,
    500,
    y + 56,
    34,
    "#fff",
    "#c93a7e",
    8,
    "center",
  );
  const e = ease3(clamp((g.t - 0.6) / 1.7, 0, 1)),
    v = g.from + (g.to - g.from) * e,
    d = Math.round(g.to - g.from);
  txtStroke(
    `호감도 ${Math.round(v)}%`,
    500,
    y + 134,
    62,
    "#ff4f8f",
    "#fff",
    11,
    "center",
  );
  if (e > 0.15) {
    ctx.globalAlpha = clamp((e - 0.15) * 4, 0, 1);
    txtStroke(
      `${d >= 0 ? "+" : ""}${d} ${d >= 0 ? "♥" : "💔"}`,
      770,
      y + 120 - e * 8,
      30,
      d >= 0 ? "#ff4f8f" : "#7b64c9",
      "#fff",
      7,
      "center",
    );
    ctx.globalAlpha = 1;
  }
  const bx = 180,
    by = y + 168,
    bw = 640,
    bh = 58;
  ctx.fillStyle = "#fff";
  rr(ctx, bx, by, bw, bh, bh / 2);
  ctx.fill();
  ctx.strokeStyle = "#ff8fbf";
  ctx.lineWidth = 5;
  ctx.stroke();
  ctx.fillStyle = lg(ctx, 0, by, 0, by + bh, [
    [0, "#ffc3dd"],
    [1, "#ff4f8f"],
  ]);
  rr(
    ctx,
    bx + 5,
    by + 5,
    Math.max(4, (bw - 10) * clamp(v / 100, 0, 1)),
    bh - 10,
    (bh - 10) / 2,
  );
  ctx.fill();
  ctx.fillStyle = "rgba(255,255,255,.55)";
  rr(ctx, bx + 9, by + 9, Math.max(0, (bw - 18) * clamp(v / 100, 0, 1)), 12, 6);
  ctx.fill();

  heart(
    ctx,
    bx - 4,
    by + bh / 2,
    34 + Math.sin(t * 8) * 3 * (g.to >= 30 ? 1 : 0.3),
    g.to >= 30 ? "#ff3f86" : "#9a8fe0",
  );
  if (g.t > 2.4) {
    const gd = g.to >= 30;
    if (!g.fx) {
      g.fx = true;
      sfx(gd ? "win" : "pop");
      if (gd) burst(500, 300, 30);
    }
    txt(
      gd
        ? "좋은 분위기! 다음으로 넘어가요 ▶"
        : "…조금 어색하지만, 이야기는 계속돼요 ▶",
      500,
      y + 322,
      22,
      gd ? "#c13b7d" : "#7b64c9",
      "center",
    );
    gbtn("▶ 계속", 410, y + 340, 180, 44, gaugeGo, "pk", 20);
    if (g.t > 9) gaugeGo();
  }
  ctx.restore();
}

/* ===== 오늘 내가 한 말 중 마음에 드는 한 줄 ===== */
function beginPick(then) {
  const mine = D.talk.filter((x) => x.w === "me");
  if (!mine.length) {
    then();
    return;
  }
  PK = { sel: -1, then, t: 0 };
  dgame = "pickline";
  gstate = "idle";
}
function commitPick(txt) {
  if (!PK) return;
  D.memo = txt;
  if (D.card) {
    D.card.memo = txt;
    store.set("crush2_cards", cards);
  }
  const f = PK.then;
  PK = null;
  f();
}
function pickRows() {
  const out = [],
    tk = D.talk.filter((x) => !x.rec);
  tk.forEach((e, i) => {
    if (e.w === "me") {
      const pv = tk[i - 1];
      if (pv && pv.w === "him" && !out.includes(pv)) out.push(pv);
      out.push(e);
    }
  });
  return out;
}
function drawPickline(dt, t) {
  const x = 110,
    y = 66,
    w = 780,
    h = 490;
  drawStage(t);
  winBox(x, y, w, h, "✏ 오늘 내가 한 말 중 마음에 드는 한 줄");
  txt(
    "오늘 정아가 한 말이에요. 소개팅 일기에 남길 한 줄을 골라줘 (클릭 · 숫자키)",
    500,
    y + 68,
    16,
    "#8a5a75",
    "center",
  );
  let yy = y + 86,
    n = 0;
  const rows = pickRows();
  rows.forEach((r) => {
    if (r.w === "me") {
      const i = n++,
        hv = hov(x + 24, yy, w - 48, 38),
        on = PK.sel === i;
      ctx.fillStyle = on ? "#ffd6ea" : hv ? "#fff0f7" : "#fff";
      rr(ctx, x + 24, yy, w - 48, 38, 14);
      ctx.fill();
      ctx.strokeStyle = on ? "#ff4f8f" : "#f0b8d4";
      ctx.lineWidth = on ? 4 : 2;
      ctx.stroke();
      ctx.fillStyle = on ? "#ff4f8f" : "#ffb3d6";
      ctx.beginPath();
      ctx.arc(x + 50, yy + 19, 13, 0, 7);
      ctx.fill();
      txt(String(i + 1), x + 50, yy + 25, 15, "#fff", "center");
      txt(
        ellip("정아: " + r.text, w - 130, 17),
        x + 76,
        yy + 25,
        17,
        "#3f2436",
      );
      addHit(x + 24, yy, w - 48, 38, () => {
        PK.sel = i;
      });
      yy += 42;
    } else {
      txt(
        ellip(D.p.name + ": " + r.text, w - 110, 13),
        x + 40,
        yy + 13,
        13,
        "#a58aa0",
      );
      yy += 19;
    }
  });
  gbtn(
    PK.sel >= 0 ? "💗 이 한 줄로 정해요" : "한 줄을 골라요",
    500 - 130,
    y + h - 56,
    260,
    44,
    () => {
      if (PK && PK.sel >= 0)
        commitPick(D.talk.filter((q) => q.w === "me")[PK.sel].text);
    },
    PK.sel >= 0 ? "pk" : "si",
    18,
  );
  gbtn(
    "고르지 않고 넘어가기",
    x + w - 232,
    y + h - 50,
    210,
    34,
    () => commitPick(""),
    "si",
    14,
  );
}

/* ===== 판이 끝난 뒤 : 일기 · 실패 ===== */
function buildDiary(ok) {
  const p = D.p,
    r = D.res,
    out = [`오늘의 소개팅 상대는 ${p.name} (${p.type} 타입)!`];
  if (r.stare === "win")
    out.push(
      `눈싸움: 제가 이겼어요. ${p.name}이(가) 눈을 못 맞추고 고개를 숙였어요 ♥`,
    );
  else if (r.stare === "rewin")
    out.push("눈싸움: 한 번 지고 다시 도전해서 이겼다!");
  else if (r.stare === "lose") out.push("눈싸움: 두 번 다 졌다…");
  if (r.cake.length) {
    const k = r.cake.filter((x) => x === "ok").length,
      mess = r.cake.length - k;
    out.push(
      `아~ 해봐요: ${k}/3입 성공${mess ? ` (크림 ${mess}번 묻음)` : ""}`,
    );
  }
  if (r.tele.length) {
    const tm = r.tele.slice(0, 4).filter(Boolean).length,
      tg = (r.talk || []).slice(0, 4).filter((g) => g >= 4).length;
    out.push(`참참참: 취향이 ${tm}/4번 같았고, 상대 말을 ${tg}/4번 기억했다`);
  }
  out.push(
    ok
      ? `상대 호감도 ${Math.round(D.gauge)}% → 애프터 성공!  ·  내 평점 ${heartsOf(D.mine) || "미평가"}`
      : `상대 호감도 ${Math.round(D.gauge)}% → "인연이 아닌 것 같아요"…  ·  내 평점 ${heartsOf(D.mine) || "미평가"}`,
  );
  return out;
}
function acceptConfess() {
  sfx("fanfare");
  CF = null;
  const p = D.p,
    g = Math.round(D.gauge);
  const card = {
    id: Date.now(),
    ok: true,
    name: p.name,
    type: p.type,
    ...lookOf(p),
    score: g,
    mine: D.mine != null ? D.mine : null,
    date: new Date().toLocaleDateString("ko-KR"),
    line: p.L.ilchon,
    diary: buildDiary(true),
    memo: D.memo || "",
    talk: talkLog(),
  };
  cards.unshift(card);
  cards = cards.slice(0, 24);
  store.set("crush2_cards", cards);
  stats.plays++;
  stats.crush++;
  store.set("crush2_stats", stats);
  D.card = card;
  D.ilT = 0;
  burst(500, 200, 30);
  dgame = "ilchon";
  gstate = "idle";
}
function beginFail() {
  stats.plays++;
  store.set("crush2_stats", stats);
  const p = D.p,
    where = D.failAt || "tele";
  D.hint = FAIL_HINT[where];
  const entry = {
    id: Date.now(),
    fail: true,
    refused: !!D.refused,
    name: p.name,
    type: p.type,
    ...lookOf(p),
    score: Math.round(D.gauge),
    mine: D.mine != null ? D.mine : null,
    date: new Date().toLocaleDateString("ko-KR"),
    diary: D.refused
      ? buildDiary(false).map((l) =>
          l.replace(
            '→ "인연이 아닌 것 같아요"…',
            "→ 정아가 애프터를 거절했어요",
          ),
        )
      : buildDiary(false),
    memo: D.memo || "",
    talk: talkLog(),
  };
  fails.unshift(entry);
  fails = fails.slice(0, 24);
  store.set("crush2_fails", fails);
  dgame = "fail";
  gstate = "idle";
}

/* ===== 말풍선 · 쪽지창 · 답장 버튼 ===== */
function speechTop(who, text, t0) {
  const full = wrapLines(text, 780, 22).slice(0, 3),
    n = Math.floor((millis() - t0) / 30);
  let left = n;
  ctx.font = `22px ${FONT}`;
  const tw = Math.min(
      880,
      Math.max(...full.map((l) => ctx.measureText(l).width)) + 80,
    ),
    bh = 28 + full.length * 32,
    bx = W / 2 - tw / 2,
    by = 108;
  ctx.save();
  ctx.shadowColor = "rgba(120,30,80,.35)";
  ctx.shadowBlur = 16;
  ctx.shadowOffsetY = 6;
  ctx.fillStyle = "#fff";
  bubblePath(bx, by, tw, bh, null);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#fff";
  bubblePath(bx, by, tw, bh, null);
  ctx.fill();
  ctx.strokeStyle = "#ff8fbf";
  ctx.lineWidth = 4;
  ctx.stroke();
  ctx.font = `15px ${FONT}`;
  const nw = ctx.measureText(who).width + 34;
  ctx.fillStyle = "#ff5fa6";
  rr(ctx, bx + 30, by - 15, nw, 28, 14);
  ctx.fill();
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  ctx.stroke();
  txt(who, bx + 30 + nw / 2, by + 5, 15, "#fff", "center");
  full.forEach((l, i) => {
    txt(
      l.slice(0, Math.max(0, left)),
      bx + 40,
      by + 42 + i * 32,
      22,
      "#3f2436",
    );
    left -= l.length;
  });
  addHit(0, 38, W, H - 38, nextTalk);
  return n >= text.length;
}
function drawNote(x, y, w, h) {
  ctx.save();
  ctx.shadowColor = "rgba(120,30,80,.3)";
  ctx.shadowBlur = 10;
  ctx.fillStyle = "#fffdf4";
  rr(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.restore();
  ctx.fillStyle = "#fffdf4";
  rr(ctx, x, y, w, h, 14);
  ctx.fill();
  ctx.strokeStyle = "#ff9fcb";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.save();
  rr(ctx, x, y, w, h, 14);
  ctx.clip();
  ctx.fillStyle = "#ff8fc4";
  ctx.fillRect(x, y, w, 25);
  ctx.fillStyle = "rgba(255,255,255,.3)";
  ctx.fillRect(x, y, w, 9);
  txt("💌 쪽지", x + 10, y + 18, 13, "#fff");
  const L = D.talk.map((e) =>
    e.rec
      ? { k: "rec", ls: [e.rec] }
      : {
          k: e.w,
          ls: wrapLines(
            (e.w === "me" ? "정아: " : D.p.name + ": ") + e.text,
            w - 22,
            12,
          ),
        },
  );
  let yy = y + h - 6;
  const out = [];
  for (let i = L.length - 1; i >= 0; i--) {
    const hh = L[i].ls.length * 15 + (L[i].k === "rec" ? 9 : 4);
    if (yy - hh < y + 30 && out.length) break;
    yy -= hh;
    out.push([L[i], yy]);
  }
  out.forEach(([e, y0]) =>
    e.ls.forEach((l, i) => {
      if (e.k === "rec") {
        ctx.font = `11px ${FONT}`;
        const tw = Math.min(w - 16, ctx.measureText(l).width + 14);
        ctx.fillStyle = "#ffe0ef";
        rr(ctx, x + w / 2 - tw / 2, y0 + 1, tw, 16, 8);
        ctx.fill();
        txt(ellip(l, w - 30, 11), x + w / 2, y0 + 13, 11, "#c13b7d", "center");
      } else
        txt(
          l,
          x + 11,
          y0 + 12 + i * 15,
          12,
          e.k === "me" ? "#7b64c9" : "#3f2436",
        );
    }),
  );
  ctx.restore();
}
function replyBtn(i, text, y) {
  const x = 40,
    w = 920,
    h = 58,
    hv = hov(x, y, w, h);
  ctx.save();
  ctx.shadowColor = "rgba(120,30,80,.3)";
  ctx.shadowBlur = 12;
  ctx.shadowOffsetY = 4;
  ctx.fillStyle = hv ? "#ffeaf4" : "#fff";
  rr(ctx, x, y, w, h, 29);
  ctx.fill();
  ctx.restore();
  ctx.strokeStyle = hv ? "#ff3f86" : "#ff9fcb";
  ctx.lineWidth = hv ? 5 : 4;
  rr(ctx, x, y, w, h, 29);
  ctx.stroke();
  ctx.fillStyle = hv ? "#ff3f86" : "#ff7fb8";
  ctx.beginPath();
  ctx.arc(x + 34, y + h / 2, 19, 0, 7);
  ctx.fill();
  txt(String(i + 1), x + 34, y + h / 2 + 7, 20, "#fff", "center");
  txt(ellip(text, w - 120, 22), x + 68, y + h / 2 + 8, 22, "#3f2436");
  addHit(x, y, w, h, () => chooseReply(i));
}

/* ----- 반응 장면 : 말(대사)만이 아니라 표정 · 분위기로 왜 그런 반응인지 보여줘요 ----- */
function drawEmote(kind, a, t) {
  const cx = 500,
    top = 118;
  if (kind === "hearts") {
    for (let i = 0; i < 5; i++) {
      const ph = (a * 0.8 + i * 0.21) % 1;
      ctx.globalAlpha = Math.sin(ph * Math.PI);
      heart(
        ctx,
        575 + Math.sin(i * 2.3 + a * 2) * 40 + i * 10,
        300 - ph * 150,
        11 + (i % 3) * 4,
        i % 2 ? "#ff8fc4" : "#ff4f8f",
      );
    }
    ctx.globalAlpha = 1;
  } else if (kind === "note") {
    sparkle(ctx, 590, 190 + Math.sin(a * 5) * 4, 16, "#ffd27a");
    sparkle(ctx, 620, 228, 9, "#fff");
  } else if (kind === "dots") {
    const e = eob(clamp(a / 0.35, 0, 1));
    ctx.save();
    ctx.translate(612, 196);
    ctx.scale(e, e);
    ctx.fillStyle = "#fff";
    rr(ctx, -52, -26, 104, 52, 26);
    ctx.fill();
    ctx.strokeStyle = "#b9a6f0";
    ctx.lineWidth = 3;
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = "#8a7fc9";
      ctx.beginPath();
      ctx.arc(-22 + i * 22, 0 - (Math.floor(a * 3) % 3 === i ? 4 : 0), 6, 0, 7);
      ctx.fill();
    }
    ctx.restore();
  } else if (kind === "freeze") {
    const e = clamp(a / 0.4, 0, 1);
    ctx.fillStyle = `rgba(120,140,230,${0.16 * e})`;
    ctx.fillRect(0, 38, W, H);
    ctx.strokeStyle = `rgba(70,60,150,${0.7 * e})`;
    ctx.lineWidth = 5;
    ctx.lineCap = "round";
    for (let i = 0; i < 6; i++) {
      const x = 430 + i * 28,
        h = 40 + (i % 3) * 22;
      ctx.beginPath();
      ctx.moveTo(x, 150);
      ctx.lineTo(x + Math.sin(i) * 2, 150 + h * e);
      ctx.stroke();
    }
    ctx.lineCap = "butt";
    ctx.globalAlpha = e;
    txtStroke("…", 640, 214, 52, "#fff", "#6a5fb8", 8, "center");
    ctx.globalAlpha = 1;
    const dp = (a * 0.9) % 1;
    ctx.fillStyle = "#9fd8ff";
    ctx.beginPath();
    ctx.moveTo(590, 172 + dp * 40);
    ctx.quadraticCurveTo(598, 188 + dp * 40, 590, 196 + dp * 40);
    ctx.quadraticCurveTo(582, 188 + dp * 40, 590, 172 + dp * 40);
    ctx.fill();
  }
}

/* ===== 참참참 화면 ===== */
function drawTele(dt, t) {
  const s = TL,
    p = D.p,
    Q = QUESTIONS[Math.min(3, s.q)],
    last = s.q === 4,
    rev = s.phase === "reveal",
    conv = s.phase === "talk" || s.phase === "reply" || s.phase === "react",
    pcDir = s.pc ? 1 : -1,
    iv = s.iv,
    bt = s.phase === "chant" ? s.t : -1;
  ctx.fillStyle = "rgba(255,240,246,.45)";
  ctx.fillRect(0, 38, W, H);
  let yaw = Math.sin(t * 0.8) * 0.04,
    pitch = 0;
  if (s.phase === "chant") {
    yaw = Math.sin(bt * 5) * 0.05;
    for (let i = 0; i < 3; i++) {
      const d = bt - i * iv;
      if (d >= 0 && d < 0.2) pitch = Math.sin((d / 0.2) * Math.PI) * 0.22;
    }
    const d3 = bt - 2 * iv;
    if (d3 >= 0) yaw = pcDir * 0.95 * ease3(d3 / 0.1);
  } else if (rev) yaw = pcDir * 0.95 * (1 - ease3((s.t - 1.2) / 0.6));
  drawChar(ctx, p, 500, 318 + 97 * PXS * 3, 3, {
    t,
    look: 0,
    lx: clamp(yaw * 1.2, -1, 1),
    mood: D.mood,
    blush: conv ? D.blush : rev && s.match ? 0.8 : null,
    yaw,
    pitch,
    hs: 1.45,
  });
  if (conv) {
    const done = speechTop(p.name, s.say, s.talkT);
    if (s.phase === "talk" && done && s.pushed && s.pi < s.parts.length - 1)
      txt("▶", 500 + Math.sin(t * 6) * 4, 590, 16, "#c13b7d", "center");
  } else
    topBubble(
      rev
        ? s.line
        : last
          ? "Q5. 마지막! 진짜 참참참 — 상대와 같은 쪽을 보면 걸려요 ♥"
          : `Q${s.q + 1}. ${Q.q}`,
      90,
    );
  if (!conv) {
    const L = last ? "왼쪽" : Q.L,
      R = last ? "오른쪽" : Q.R,
      myDir = s.my;
    [
      [L, 30, -1],
      [R, 720, 1],
    ].forEach(([lab, x, dir]) => {
      const mine = rev && myDir === dir,
        his = rev && pcDir === dir,
        live = s.phase === "chant" && dirNow() === dir;
      ctx.fillStyle = lg(ctx, 0, 150, 0, 236, [
        [0, "#fff"],
        [1, mine || his ? "#ffe3f1" : "#f9f0ff"],
      ]);
      rr(ctx, x, 150, 250, 86, 24);
      ctx.fill();
      ctx.strokeStyle = mine && his ? "#ff4f8f" : live ? "#ff8fbf" : "#ffc2dd";
      ctx.lineWidth = mine || his || live ? 8 : 4;
      ctx.stroke();
      {
        const ic = last ? null : dir < 0 ? Q.Li : Q.Ri;
        if (ic) {
          drawIcon(
            ic,
            x + 50,
            194,
            44,
            ["#ff7fb8", "#b9a6f0"][dir < 0 ? 0 : 1],
            "#fff",
          );
          txt(lab, x + 160, 204, 25, "#4a2a3e", "center");
        } else txt(lab, x + 125, 204, 26, "#4a2a3e", "center");
      }
      if (mine) {
        ctx.fillStyle = "#ff4fa3";
        rr(ctx, x + 10, 158, 70, 24, 12);
        ctx.fill();
        txt("정아", x + 45, 175, 14, "#fff", "center");
      }
      if (his) {
        ctx.fillStyle = "#4fb2d9";
        rr(ctx, x + 170, 158, 70, 24, 12);
        ctx.fill();
        txt(p.name, x + 205, 175, 14, "#fff", "center");
      }
    });
    if (!rev)
      ["참", "참", "참!"].forEach((w, i) => {
        const on = bt >= i * iv,
          dd = bt - i * iv,
          pop = on && dd < 0.25 ? 1 + (1 - dd / 0.25) * 0.35 : 1,
          big = i === 2;
        ctx.save();
        ctx.translate(310 + i * 190, 566);
        ctx.scale(pop, pop);
        txtStroke(
          w,
          0,
          0,
          big ? 96 : 76,
          on ? "#fff" : "rgba(255,255,255,.6)",
          on ? "#ff4f8f" : "rgba(255,79,143,.35)",
          on ? 12 : 6,
          "center",
        );
        ctx.restore();
      });
    let msg = s.msg;
    if (!msg)
      msg =
        s.phase === "wait"
          ? input.cam
            ? "고개를 가운데로~ 가운데에서 시작해요"
            : "마우스를 가운데로~ (← → 키도 가능)"
          : s.phase === "chant"
            ? '세 번째 "참!"에 고개를 확 돌려요!'
            : "";
    txtStroke(msg, 500, 505, 18, "#c13b7d", "#fff", 5, "center");
  }
  if (rev && s.match)
    for (let i = 0; i < 4; i++)
      heart(ctx, 440 + i * 40, 520 - ((t * 50 + i * 30) % 60), 12, "#ff4f8f");
  if (s.phase === "react" && s.emo) {
    s.emoT += dt;
    drawEmote(s.emo, s.emoT, t);
  }
  if (s.phase === "reply") {
    replyBtn(0, s.replies[0].text, 438);
    replyBtn(1, s.replies[1].text, 506);
  }
  if (s.phase === "react") {
    ctx.font = `19px ${FONT}`;
    const mw = Math.min(900, ctx.measureText("정아: " + s.sayMe).width + 60);
    ctx.save();
    ctx.shadowColor = "rgba(80,60,160,.3)";
    ctx.shadowBlur = 12;
    ctx.fillStyle = "#efe9ff";
    rr(ctx, 500 - mw / 2, 452, mw, 48, 24);
    ctx.fill();
    ctx.restore();
    ctx.strokeStyle = "#b9a6f0";
    ctx.lineWidth = 3;
    rr(ctx, 500 - mw / 2, 452, mw, 48, 24);
    ctx.stroke();
    txt(
      ellip("정아: " + s.sayMe, mw - 36, 19),
      500,
      483,
      19,
      "#4b3a8a",
      "center",
    );
    if (s.gained && (millis() - s.talkT) / 30 >= s.say.length) {
      {
        const n = s.note,
          nw = 330 + 0;
        ctx.font = `17px ${FONT}`;
        const hw = ctx.measureText(n.head).width + 40;
        ctx.fillStyle = n.good ? "#ff4f8f" : "#8a7fc9";
        rr(ctx, 500 - hw / 2, 508, hw, 30, 15);
        ctx.fill();
        txt(n.head, 500, 529, 17, "#fff", "center");
        if (n.tip)
          txtStroke(n.tip, 500, 560, 16, "#7b3a9a", "#fff", 5, "center");
        txt("▶", 500 + Math.sin(t * 6) * 4, 590, 16, "#c13b7d", "center");
        void nw;
      }
    }
  }
  drawNote(20, 246, 246, 172);
  if (rev && last && s.match) {
    ctx.save();
    rr(ctx, 290, 100, 420, 360, 26);
    ctx.clip();
    ctx.fillStyle = lg(ctx, 0, 100, 0, 460, [
      [0, "#fff"],
      [1, "#ffc9e3"],
    ]);
    ctx.fillRect(290, 100, 420, 360);
    drawChar(ctx, p, 500, 100 + 26 + 114 * PXS * 3.4, 3.4, {
      t,
      noBlink: true,
      mood: "shy",
      blush: 0.9,
      hs: 1.9,
    });
    ctx.restore();
    ctx.strokeStyle = "#ff4fa3";
    ctx.lineWidth = 6;
    rr(ctx, 290, 100, 420, 360, 26);
    ctx.stroke();
    txtStroke("걸렸다 ♥", 500, 438, 46, "#fff", "#ff4f8f", 8, "center");
  }
}

/* ===== 정아도 같은 3D 인형 스타일로 (긴 웨이브 머리 · 크롭티 · 데님 숏 · 보라 니삭스 · 부츠 · 초커) ===== */
function mFlute(m, prof, col, col2, o) {
  // 주름 치마 : 반지름이 출렁이는 회전체
  o = o || {};
  const segs = o.segs || 36,
    k = o.k || 12,
    amp = o.amp || 0.07,
    sc = o.s || [1, 1, 1],
    base = m.v.length,
    per = segs / (k * 2);
  for (let r = 0; r < prof.length; r++)
    for (let q = 0; q <= segs; q++) {
      const a = (Math.PI * 2 * q) / segs,
        R = prof[r][0] * (1 + amp * Math.cos(a * k) * (r > 0 ? 1 : 0));
      m.v.push([Math.cos(a) * R * sc[0], prof[r][1], Math.sin(a) * R * sc[2]]);
    }
  for (let r = 0; r < prof.length - 1; r++)
    for (let q = 0; q < segs; q++) {
      const i0 = base + r * (segs + 1) + q;
      mFace(
        m,
        [i0, i0 + 1, i0 + segs + 2, i0 + segs + 1],
        Math.floor(q / per) % 2 ? col2 : col,
        0.05,
      );
    }
}
function buildGirl3(sp, pose) {
  const skin = sp.skin || "#f7cdb0",
    hair = sp.hair || "#b79a74",
    top = sp.shirt || "#fff6fa",
    sock = sp.sock || "#ffffff",
    bot = sp.skirt || "#f19bc0",
    pink = "#ff6fa8",
    shoe = "#4a3446";
  const SH = sp.sh || 1,
    tp = sp.top || "blouse",
    bt = sp.bottom || "skirt",
    hsx = sp.hs2 || "long",
    rock = sp.fit === "rock",
    armSkin = tp === "blouse" || tp === "tee";
  const body = newMesh(),
    head = newMesh();
  for (const sx of [-1, 1]) {
    const px = sx * 0.52;
    if (rock) {
      mLathe(
        body,
        [
          [0.34, 0.95],
          [0.3, 2.2],
          [0.38, 3.5],
          [0.45, 4.6],
          [0.5, 6.0],
          [0.54, 6.9],
        ],
        skin,
        { segs: 14, sp: 0.15, p: [px, 0, 0] },
      ); // 맨다리
      if (sx === 1) {
        mLathe(
          body,
          [
            [0.355, 1.0],
            [0.315, 2.2],
            [0.395, 3.5],
            [0.465, 4.6],
            [0.52, 5.6],
          ],
          "#6b4a8e",
          { segs: 14, sp: 0.2, p: [px, 0, 0] },
        );
        mLathe(
          body,
          [
            [0.51, 5.3],
            [0.535, 6.05],
          ],
          "#8a67ad",
          { segs: 14, sp: 0.2, p: [px, 0, 0] },
        );
      } // 한쪽만 보라 니삭스
      mLathe(
        body,
        [
          [0.6, 6.25],
          [0.62, 7.1],
          [0.6, 8.0],
        ],
        bot,
        { segs: 14, sp: 0.1, p: [px, 0, 0] },
      );
      mLathe(
        body,
        [
          [0.62, 6.2],
          [0.62, 6.42],
        ],
        "#b9c4ce",
        { segs: 14, sp: 0.2, p: [px, 0, 0] },
      ); // 데님 반바지 · 닳은 밑단
      mLathe(
        body,
        [
          [0.5, 0.55],
          [0.55, 1.4],
          [0.52, 2.35],
        ],
        "#1d1d24",
        { segs: 14, sp: 0.35, p: [px, 0, 0] },
      );
      mLathe(
        body,
        [
          [0.53, 2.2],
          [0.56, 2.46],
        ],
        "#34343e",
        { segs: 14, sp: 0.2, p: [px, 0, 0] },
      ); // 워커 목
      mSph(body, px, 0.52, -0.34, 0.6, 0.5, 1.0, "#1d1d24", 0.4, 0, 12, 8);
      mSph(body, px, 0.16, -0.34, 0.66, 0.2, 1.08, "#0e0e13", 0.3, 0, 12, 6); // 발등 · 두꺼운 밑창
      mSph(body, px, 1.5, -0.5, 0.15, 0.1, 0.06, "#d7d9e4", 0.8, 0.5, 6, 4);
      mSph(body, px, 1.0, -0.55, 0.15, 0.1, 0.06, "#d7d9e4", 0.8, 0.5, 6, 4); // 버클
    } else if (bt === "pants") {
      mLathe(
        body,
        [
          [0.56, 0.9],
          [0.52, 3.2],
          [0.58, 5.6],
          [0.66, 8.0],
        ],
        bot,
        { segs: 14, sp: 0.05, p: [px, 0, 0] },
      ); // 와이드 팬츠
      mSph(body, px, 0.42, -0.32, 0.5, 0.4, 0.9, "#f4f1f6", 0.55, 0, 12, 8);
      mSph(body, px, 0.2, -0.3, 0.53, 0.14, 0.92, "#d9d3de", 0.3, 0, 12, 5); // 흰 운동화
    } else {
      mLathe(
        body,
        [
          [0.34, 0.95],
          [0.3, 2.2],
          [0.38, 3.5],
        ],
        sock,
        { segs: 14, sp: 0.1, p: [px, 0, 0] },
      ); // 니삭스
      mLathe(
        body,
        [
          [0.38, 3.4],
          [0.45, 4.6],
          [0.5, 6.0],
        ],
        skin,
        { segs: 14, sp: 0.15, p: [px, 0, 0] },
      ); // 허벅지
      mLathe(
        body,
        [
          [0.4, 3.5],
          [0.43, 3.62],
        ],
        pink,
        { segs: 14, sp: 0.4, p: [px, 0, 0] },
      );
      mSph(body, px, 0.42, -0.32, 0.5, 0.4, 0.9, shoe, 0.55, 0, 12, 8);
      mSph(body, px, 0.78, -0.4, 0.46, 0.09, 0.42, pink, 0.5, 0.2, 8, 5); // 메리제인
    }
  }
  if (rock) {
    mLathe(
      body,
      [
        [1.0, 6.4],
        [1.1, 7.2],
        [1.04, 8.05],
      ],
      bot,
      { segs: 22, sp: 0.1, s: [1, 1, 0.6] },
    );
    mLathe(
      body,
      [
        [1.04, 7.88],
        [1.06, 8.2],
      ],
      "#3a3a44",
      { segs: 22, sp: 0.3, s: [1, 1, 0.6] },
    );
  } else if (bt !== "pants")
    mFlute(
      body,
      bt === "mini"
        ? [
            [1.08, 8.05],
            [1.45, 7.4],
            [1.8, 6.55],
          ]
        : bt === "long"
          ? [
              [1.08, 8.05],
              [1.45, 6.6],
              [1.9, 4.4],
            ]
          : [
              [1.08, 8.05],
              [1.5, 7.0],
              [1.98, 5.75],
            ],
      bot,
      shade(bot, -0.1),
      { segs: 36, k: 12, amp: bt === "long" ? 0.05 : 0.07, s: [1, 1, 0.85] },
    );
  else
    mLathe(
      body,
      [
        [0.95, 8.0],
        [1.12, 8.3],
      ],
      bot,
      { segs: 22, sp: 0.1, s: [1, 1, 0.6] },
    );
  if (!rock)
    mLathe(
      body,
      [
        [1.0, 7.95],
        [1.02, 8.2],
      ],
      tp === "blouse" ? "#ffffff" : shade(bot, -0.15),
      { segs: 22, sp: 0.3, s: [1, 1, 0.6] },
    );
  if (rock) {
    const n0 = body.f.length;
    mLathe(
      body,
      [
        [0.98, 8.0],
        [0.88, 8.9],
        [0.92, 9.5],
      ],
      skin,
      { segs: 24, sp: 0.1, s: [SH, 1, 0.55] },
    );
    mLathe(
      body,
      [
        [0.91, 9.35],
        [0.94, 9.9],
        [1.2, 11.0],
        [1.34, 11.65],
        [1.14, 12.2],
        [0.5, 12.45],
      ],
      top,
      { segs: 24, sp: 0.1, s: [SH, 1, 0.55] },
    );
    setBias(body, n0, 0.3);
  } else {
    const n0 = body.f.length;
    mLathe(
      body,
      [
        [0.98, 8.0],
        [0.88, 8.9],
        [0.94, 9.9],
        [1.2, 11.0],
        [1.34, 11.65],
        [1.14, 12.2],
        [0.5, 12.45],
      ],
      top,
      { segs: 24, sp: 0.1, s: [SH, 1, 0.55] },
    );
    setBias(body, n0, 0.3);
  }
  if (tp === "blouse") {
    mLathe(
      body,
      [
        [0.46, 12.1],
        [0.42, 12.4],
      ],
      "#ffffff",
      { segs: 14, sp: 0.3 },
    );
    mSph(body, -0.3, 11.78, -0.68, 0.28, 0.17, 0.12, pink, 0.5, 0.6, 8, 6);
    mSph(body, 0.3, 11.78, -0.68, 0.28, 0.17, 0.12, pink, 0.5, 0.6, 8, 6);
    mSph(body, 0, 11.78, -0.72, 0.11, 0.11, 0.1, "#ff4f8f", 0.6, 0.65, 7, 5);
  } else if (tp === "tee") {
    mLathe(
      body,
      [
        [0.47, 12.02],
        [0.46, 12.26],
      ],
      "#15151a",
      { segs: 14, sp: 0.3 },
    ); // 초커
    for (let i = 0; i < 7; i++) {
      const a = -Math.PI / 2 + (i - 3) * 0.3;
      mSph(
        body,
        Math.cos(a) * 0.49,
        12.15,
        Math.sin(a) * 0.49,
        0.05,
        0.05,
        0.05,
        "#d9dbe6",
        0.8,
        0.6,
        5,
        4,
      );
    }
    const n4 = body.f.length; // 가슴 프린트
    for (const [y0, y1, R, sw, col] of [
      [11.05, 11.32, 1.24, 0.5, "#e9c55c"],
      [10.62, 10.84, 1.15, 0.42, "#f1f1f4"],
      [10.2, 10.46, 1.03, 0.48, "#e9c55c"],
    ])
      mLathe(
        body,
        [
          [R + 0.03, y0],
          [R + 0.03, y1],
        ],
        col,
        {
          segs: 8,
          sp: 0.3,
          a0: 1.5 * Math.PI - sw,
          a1: 1.5 * Math.PI + sw,
          s: [SH, 1, 0.55],
        },
      );
    setBias(body, n4, 0.5);
    for (let i = 0; i <= 6; i++) {
      const q = i / 6;
      for (const sx of [-1, 1])
        mSph(
          body,
          sx * (0.34 - 0.32 * q),
          12.0 - 1.35 * q,
          -0.55 - 0.09 * q,
          0.035,
          0.035,
          0.035,
          "#dfe2ee",
          0.8,
          0.6,
          4,
          3,
        );
    } // 목걸이
    mSph(body, 0, 10.9, -0.66, 0.13, 0.13, 0.05, "#f4f4fb", 0.8, 0.6, 8, 6);
    mSph(body, -1.12, 12.0, -0.1, 0.5, 0.16, 0.46, skin, 0.2, 0.4, 10, 6); // 한쪽 어깨 노출
  } else if (tp === "knit") {
    mLathe(
      body,
      [
        [0.48, 12.0],
        [0.44, 12.8],
      ],
      top,
      { segs: 14, sp: 0.1 },
    ); // 목폴라
    const n1 = body.f.length;
    mLathe(
      body,
      [
        [1.0, 8.0],
        [0.98, 8.55],
      ],
      shade(top, -0.14),
      { segs: 24, sp: 0.1, s: [SH, 1, 0.57] },
    );
    setBias(body, n1, 0.35); // 니트 밑단
  } else if (tp === "hoodie") {
    mLathe(
      body,
      [
        [0.7, 11.9],
        [0.98, 12.15],
        [0.82, 12.6],
      ],
      shade(top, 0.1),
      { segs: 16, sp: 0.1, s: [1, 1, 0.9] },
    ); // 후드
    for (const sx of [-1, 1]) {
      const n2 = body.f.length;
      mLathe(
        body,
        [
          [0.05, 11.7],
          [0.05, 10.5],
        ],
        "#ffffff",
        { segs: 6, sp: 0.1, p: [sx * 0.26, 0, -0.66] },
      );
      setBias(body, n2, 0.5);
    }
  } else if (tp === "cardigan") {
    const n3 = body.f.length;
    mBox(body, -0.42, 0.42, 8.5, 12.0, -0.76, -0.72, "#fffaf6", 0.2);
    setBias(body, n3, 0.4);
    for (let i = 0; i < 4; i++)
      mSph(
        body,
        0,
        9.0 + i * 0.75,
        -0.78,
        0.06,
        0.06,
        0.04,
        "#d8c9b0",
        0.6,
        0.5,
        6,
        4,
      );
    mLathe(
      body,
      [
        [0.46, 12.1],
        [0.42, 12.35],
      ],
      "#fffaf6",
      { segs: 14, sp: 0.3 },
    );
  }
  for (const sx of [-1, 1]) {
    mSph(
      body,
      sx * 1.42 * SH,
      11.45,
      0,
      armSkin ? 0.52 : 0.45,
      armSkin ? 0.5 : 0.43,
      0.46,
      top,
      0.1,
      0,
      10,
      7,
    );
    if (pose && pose.sx === sx) {
      posedArm(body, sx, pose.k, skin, top, armSkin ? skin : top, true);
      continue;
    }
    mPart(
      body,
      (m) => {
        if (armSkin) {
          mLathe(
            m,
            [
              [0.3, -0.4],
              [0.27, -2.1],
              [0.25, -3.9],
            ],
            skin,
            { segs: 10, sp: 0.15 },
          );
          mLathe(
            m,
            [
              [0.44, 0.1],
              [0.4, -1.0],
            ],
            top,
            { segs: 10, sp: 0.1 },
          );
          mLathe(
            m,
            [
              [0.27, -3.5],
              [0.29, -3.72],
            ],
            rock ? (sx < 0 ? "#52c7c3" : "#2b2b33") : "#ffd27a",
            { segs: 10, sp: 0.6 },
          );
          mSph(m, 0, -4.2, 0, 0.27, 0.4, 0.22, skin, 0.2, 0, 10, 7);
        } else {
          // 긴 소매
          mLathe(
            m,
            [
              [0.4, 0.1],
              [0.34, -2.0],
              [0.3, -3.6],
            ],
            top,
            { segs: 10, sp: 0.1 },
          );
          mLathe(
            m,
            [
              [0.3, -3.5],
              [0.32, -3.75],
            ],
            shade(top, -0.14),
            { segs: 10, sp: 0.1 },
          );
          mSph(m, 0, -4.1, 0, 0.27, 0.4, 0.22, skin, 0.2, 0, 10, 7);
        }
      },
      mRz(sx * 0.06),
      [sx * 1.46 * SH, 11.45, 0],
    );
  }
  if (rock) {
    // 크림색 숄더백
    const n5 = body.f.length;
    mSph(body, -2.02, 8.2, -0.1, 0.74, 0.58, 0.46, "#eadfc9", 0.3, 0.3, 12, 8);
    mSph(body, -2.02, 8.7, -0.1, 0.76, 0.28, 0.48, "#d6c4a0", 0.3, 0.35, 12, 6);
    mSph(body, -2.02, 8.35, -0.54, 0.13, 0.11, 0.05, "#c9a95a", 0.8, 0.5, 6, 4);
    setBias(body, n5, 0.3);
  }
  mLathe(
    body,
    [
      [0.27, 11.4],
      [0.24, 12.5],
    ],
    shade(skin, -0.12),
    { segs: 12 },
  );
  // ---- 머리 ----
  mLathe(head, GIRL_PROF, skin, {
    segs: 30,
    sp: 0.15,
    s: [0.95, 1, 0.9],
    p: [0, HCR, 0],
  });
  for (const sx of [-1, 1])
    mSph(
      head,
      sx * 0.88,
      HCR - 0.02,
      0.04,
      0.11,
      0.19,
      0.1,
      shade(skin, -0.04),
      0.1,
      0,
      8,
      6,
    );
  const hb0 = head.f.length,
    HRr = 1.1,
    hp = [0, HCR + 0.02, 0.06],
    sph = sphereProf(HRr, 18),
    hsc = [1, 1.25, 1.0];
  const lock = (bx, by, bz, dx, dy, dz, len, w) =>
    mPart(
      head,
      (m) =>
        mLathe(
          m,
          [
            [w, 0],
            [w * 0.85, len * 0.3],
            [w * 0.5, len * 0.7],
            [0, len],
          ],
          hair,
          { segs: 6, sp: 0.35 },
        ),
      dirR(dx, dy, dz),
      [bx, by, bz],
    );
  mLathe(
    head,
    sph.filter((q) => q[1] >= 0.3),
    hair,
    { segs: 28, sp: 0.35, p: hp, s: hsc },
  );
  const bang = (xs, lens, sweep, w) =>
    xs.forEach((x, i) => {
      const y = HCR + 0.86 - Math.abs(x) * 0.14;
      lock(
        x,
        y,
        sz(x, 0.8) - 0.1,
        x * 0.55 + sweep,
        -1,
        -0.25,
        lens[i % lens.length],
        w,
      );
    });
  if (hsx === "long") {
    mLathe(
      head,
      [
        [0, 1.5],
        [0.93, 1.34],
        [1.1, 0.8],
        [1.14, 0],
        [1.14, -1.0],
        [1.2, -2.2],
        [1.22, -3.2],
        [1.1, -4.0],
        [0.7, -4.5],
      ],
      hair,
      { segs: 30, sp: 0.35, p: [0, HCR + 0.02, 0.1], a0: 5.55, a1: 10.15 },
    );
    bang(
      [-0.78, -0.55, -0.32, -0.1, 0.1, 0.32, 0.55, 0.78],
      [0.52, 0.6, 0.5, 0.4, 0.4, 0.5, 0.6, 0.52],
      0,
      0.17,
    );
    for (const sx of [-1, 1]) {
      lock(sx * 0.92, HCR + 0.35, -0.22, sx * 0.08, -1, -0.1, 3.1, 0.25);
      lock(sx * 0.94, HCR + 0.1, -0.02, sx * 0.14, -1, 0, 3.4, 0.22);
    }
    if (!sp.noPin) {
      setBias(head, hb0, 0.22);
      const h1 = head.f.length;
      mSph(
        head,
        -0.86,
        HCR + 0.72,
        -0.42,
        0.16,
        0.1,
        0.06,
        pink,
        0.6,
        0.4,
        8,
        5,
      );
      mSph(
        head,
        -0.86,
        HCR + 0.62,
        -0.46,
        0.09,
        0.09,
        0.05,
        "#ffd27a",
        0.8,
        0.45,
        6,
        4,
      );
      setBias(head, h1, 0.6);
    }
  } else if (hsx === "part") {
    // 가운데 가르마 · 얼굴 옆으로 흐르는 긴 레이어드
    mLathe(
      head,
      [
        [0, 1.5],
        [0.93, 1.34],
        [1.1, 0.8],
        [1.14, 0],
        [1.14, -1.0],
        [1.2, -2.2],
        [1.22, -3.2],
        [1.1, -4.0],
        [0.7, -4.5],
      ],
      hair,
      { segs: 30, sp: 0.35, p: [0, HCR + 0.02, 0.1], a0: 5.55, a1: 10.15 },
    );
    [-0.9, -0.76, -0.62, 0.62, 0.76, 0.9].forEach((x, i) =>
      lock(
        x,
        HCR + 0.9 - Math.abs(x) * 0.13,
        sz(x, 0.8) - 0.1,
        x * 0.7,
        -1,
        0.05,
        2.6 + (i % 3) * 0.45,
        0.2,
      ),
    ); // 얼굴선 따라 흐르는 머리 (얼굴은 가리지 않게)
    for (const sx of [-1, 1]) {
      lock(sx * 0.92, HCR + 0.35, -0.22, sx * 0.06, -1, -0.06, 3.4, 0.27);
      lock(sx * 0.94, HCR + 0.1, -0.02, sx * 0.1, -1, 0, 3.7, 0.24);
      lock(sx * 0.86, HCR + 0.55, -0.4, sx * 0.1, -1, -0.1, 3.0, 0.26);
    }
  } else if (hsx === "bob") {
    // 턱선 단발 : 일자 뱅
    mLathe(
      head,
      [
        [0, 1.5],
        [0.93, 1.34],
        [1.1, 0.8],
        [1.16, 0],
        [1.2, -0.8],
        [1.18, -1.5],
        [1.0, -2.0],
        [0.78, -2.25],
      ],
      hair,
      { segs: 30, sp: 0.35, p: [0, HCR + 0.02, 0.1], a0: 5.55, a1: 10.15 },
    );
    bang(
      [-0.82, -0.62, -0.42, -0.22, -0.02, 0.18, 0.38, 0.58, 0.78],
      [0.66, 0.64, 0.62, 0.6, 0.6, 0.6, 0.62, 0.64, 0.66],
      -0.1,
      0.17,
    );
    for (const sx of [-1, 1]) {
      lock(sx * 0.92, HCR + 0.35, -0.22, sx * 0.02, -1, -0.05, 1.95, 0.25);
      lock(sx * 0.94, HCR + 0.1, -0.02, sx * 0.08, -1, 0, 2.1, 0.22);
    }
  } else if (hsx === "wave") {
    // 짧은 웨이브 : 귀 뒤로 넘긴 머리 + 끝이 출렁
    mLathe(
      head,
      [
        [0, 1.5],
        [0.93, 1.34],
        [1.1, 0.8],
        [1.16, 0],
        [1.24, -0.9],
        [1.34, -1.6],
        [1.2, -2.0],
      ],
      hair,
      { segs: 30, sp: 0.35, p: [0, HCR + 0.02, 0.12], a0: -0.2, a1: 3.34 },
    );
    [0.25, 0.8, 1.35, 1.9, 2.45, 2.95].forEach((a, i) =>
      mSph(
        head,
        Math.cos(a) * 1.28,
        HCR - 1.78 + (i % 2) * 0.12,
        0.12 + Math.sin(a) * 1.18,
        0.3,
        0.27,
        0.3,
        hair,
        0.35,
        0,
        8,
        6,
      ),
    );
    for (const sx of [-1, 1])
      lock(sx * 0.98, HCR + 0.6, 0.22, sx * 0.5, -1, 0.2, 1.7, 0.2);
    bang(
      [-0.7, -0.45, -0.2, 0.05, 0.3, 0.55, 0.78],
      [0.5, 0.6, 0.45, 0.55, 0.5, 0.6, 0.42],
      0.2,
      0.15,
    );
  } else if (hsx === "curl") {
    // 곱슬 : 볼륨 컬
    [1.3, 0.9, 0.5, 0.1, -0.3, -0.7, -1.1].forEach((h, ri) => {
      const r = 1.28 * Math.sqrt(Math.max(0.05, 1 - (h / 1.75) ** 2)),
        n = 9;
      for (let i = 0; i < n; i++) {
        const a = ((i + (ri % 2) * 0.5) / n) * Math.PI * 2;
        if (Math.sin(a) < -0.15 && h < 0.8) continue;
        mSph(
          head,
          Math.cos(a) * r,
          HCR + 0.05 + h,
          0.1 + Math.sin(a) * r * 0.95,
          0.34,
          0.32,
          0.34,
          hair,
          0.35,
          0,
          7,
          5,
        );
      }
    });
    [-0.7, -0.4, -0.1, 0.2, 0.5, 0.75].forEach((x, i) =>
      mSph(
        head,
        x,
        HCR + 0.9 - Math.abs(x) * 0.2,
        sz(x, 0.8) - 0.1,
        0.22,
        0.2,
        0.19,
        hair,
        0.35,
        0,
        7,
        5,
      ),
    );
  }
  if (hsx !== "long" || sp.noPin) setBias(head, hb0, 0.22);
  if (rock) {
    const n6 = head.f.length;
    for (const sx of [-1, 1])
      for (let i = 0; i < 14; i++) {
        const a = (i / 14) * Math.PI * 2;
        mSph(
          head,
          sx * 1.0 + Math.cos(a) * 0.3,
          HCR - 0.6 + Math.sin(a) * 0.3,
          -0.1,
          0.05,
          0.05,
          0.05,
          "#d5d8e6",
          0.8,
          0.7,
          5,
          4,
        );
      }
    setBias(head, n6, 0.7);
  } // 큰 링 귀걸이
  mScaleAbout(head, 0, HCR, 0, fscOf(sp));
  return { body, head };
}

/* ===== 홈의 정아가 내 얼굴을 따라 움직여요 (카메라가 없으면 마우스를 쳐다봐요) ===== */
const JF = { look: 0, roll: 0, l: 0, r: 0, sm: 0, jw: 0, ly: 0 };
const YAW_R = 1; // 정아 머리가 화면 오른쪽으로 돌아가는 방향 (+1 / -1)
function jeongaLive(cx, cy) {
  const live = input.cam && input.face;
  let look = 0,
    roll = 0,
    l = 0,
    r = 0,
    sm = 0,
    jw = 0,
    ly = 0;
  if (live) {
    look = clamp((input.yawRaw - input.center) * 2.6, -0.75, 0.75);
    roll = clamp(input.roll - input.rollC, -0.5, 0.5);
    l = input.br;
    r = input.bl;
    sm = input.smile;
    jw = input.jaw;
  } else if (!input.cam) {
    look = clamp((mx - cx) / 420, -0.55, 0.55);
    ly = clamp((my - cy) / 240, -1, 1);
  }
  const k = 0.28;
  JF.look += (look - JF.look) * k;
  JF.roll += (roll - JF.roll) * k;
  JF.l += (l - JF.l) * 0.5;
  JF.r += (r - JF.r) * 0.5;
  JF.sm += (sm - JF.sm) * k;
  JF.jw += (jw - JF.jw) * k;
  JF.ly += (ly - JF.ly) * k;
  return {
    yaw: JF.look * YAW_R,
    roll: JF.roll,
    lx: clamp(JF.look * 1.6, -1, 1),
    ly: JF.ly,
    closeL: JF.l > 0.5,
    closeR: JF.r > 0.5,
    grin: JF.sm > 0.3,
    open: JF.jw > 0.3,
    noBlink: live,
  };
}

/* ===== CLAP or SLAP : 지금까지 소개팅한 상대를 한 명씩 보면서 "박수(마이크)" 아니면 "싸대기(카메라 손)" 중 하나를 골라요 ===== */
let SL = null;
const KSC = store.get("crush2_ks", {}); // 상대별로 골랐던 기록 { 카드id : 'clap' | 'slap' }
const FACE_DY = -0.2; // 상대 얼굴 중심 위치 (머리 중심에서 얼마나 위/아래인지)
function slapList() {
  // 만났던 상대들 (같은 사람은 가장 최근 한 번만, 성공 · 실패 모두)
  const seen = {},
    out = [];
  [...cards, ...fails]
    .sort((a, b) => (b.id || 0) - (a.id || 0))
    .forEach((c) => {
      const k = c.name + "|" + lookKey(c);
      if (!seen[k]) {
        seen[k] = 1;
        out.push(c);
      }
    });
  return out;
}
const slapCount = () => slapList().length;
function slapTraits(c) {
  const out = [c.type],
    d = (c.diary || []).join("\n");
  let m;
  if (/눈싸움: (제가 이겼|한 번 지고)/.test(d)) out.push("눈 마주치면 수줍음");
  else if (/눈싸움: 두 번 다 졌다/.test(d)) out.push("눈싸움 강자");
  if ((m = /취향이 (\d)\/4번/.exec(d))) out.push(`취향 ${m[1]}/4 일치`);
  if ((m = /(\d)\/3입 성공/.exec(d))) out.push(`아~ 해요 ${m[1]}/3입`);
  if (c.mine != null) out.push("내 평점 " + heartsOf(c.mine));
  return out.slice(0, 4);
}
/* --- 마이크 : 박수 소리 (짧고 큰 소리) 를 찾아요 --- */
const MIC = {
  on: false,
  busy: false,
  fail: false,
  an: null,
  buf: null,
  stream: null,
  level: 0,
  floor: 0.01,
  last: 0,
};
async function startMic() {
  if (MIC.on || MIC.busy || MIC.fail) return;
  MIC.busy = true;
  try {
    const st = await navigator.mediaDevices.getUserMedia({
        audio: {
          echoCancellation: false,
          noiseSuppression: false,
          autoGainControl: false,
        },
      }),
      a = acx();
    if (!a) throw new Error("no audio");
    MIC.stream = st;
    MIC.an = a.createAnalyser();
    MIC.an.fftSize = 1024;
    a.createMediaStreamSource(st).connect(MIC.an);
    MIC.buf = new Float32Array(MIC.an.fftSize);
    MIC.on = true;
  } catch (e) {
    console.warn(e);
    MIC.fail = true;
  }
  MIC.busy = false;
}
function stopMic() {
  if (MIC.stream) MIC.stream.getTracks().forEach((t) => t.stop());
  MIC.stream = null;
  MIC.on = false;
  MIC.an = null;
  MIC.level = 0;
}
function micTick() {
  // 박수가 들렸으면 true
  if (!MIC.on || !MIC.an) return false;
  MIC.an.getFloatTimeDomainData(MIC.buf);
  let pk = 0,
    sq = 0;
  for (let i = 0; i < MIC.buf.length; i++) {
    const v = Math.abs(MIC.buf[i]);
    if (v > pk) pk = v;
    sq += v * v;
  }
  const rms = Math.sqrt(sq / MIC.buf.length),
    now = performance.now() / 1000;
  MIC.level = Math.max(pk, MIC.level * 0.9);
  const clap =
    pk > 0.22 &&
    pk > MIC.floor * 9 &&
    pk / (rms + 1e-4) > 3 &&
    now - MIC.last > 0.6;
  if (!clap) MIC.floor += (rms - MIC.floor) * 0.02;
  else MIC.last = now;
  return clap;
}
/* --- 카메라 : 손이 화면을 가로로 휙 지나가면 싸대기 --- */
function handTick() {
  // 휙 지나간 방향 (손이 움직인 화면 방향 +1 오른쪽 / -1 왼쪽), 없으면 0
  if (!input.cam) return 0;
  if (!handLM) {
    loadHands();
    return 0;
  }
  if (!vid || vid.readyState < 2 || vid.currentTime === SL.lastHV) return 0;
  SL.lastHV = vid.currentTime;
  let r;
  try {
    r = handLM.detectForVideo(vid, performance.now());
  } catch (e) {
    return 0;
  }
  const hs = r.landmarks || [],
    now = performance.now() / 1000;
  if (!hs.length) {
    SL.palm = null;
    if (SL.hist.length && now - SL.hist[SL.hist.length - 1].t > 0.5)
      SL.hist = [];
    return 0;
  }
  const h = hs[0],
    px = 1 - (h[0].x + h[5].x + h[9].x + h[13].x + h[17].x) / 5,
    py = (h[0].y + h[5].y + h[9].y + h[13].y + h[17].y) / 5;
  SL.palm = { x: px, y: py };
  SL.hist.push({ x: px, t: now });
  SL.hist = SL.hist.filter((q) => now - q.t < 0.45);
  const xs = SL.hist.map((q) => q.x);
  if (SL.hist.length >= 3 && Math.max(...xs) - Math.min(...xs) > 0.3) {
    const a = SL.hist[0].x,
      b = SL.hist[SL.hist.length - 1].x;
    if (Math.abs(b - a) > 0.22) {
      SL.hist = [];
      return b > a ? 1 : -1;
    }
  }
  return 0;
}
function beginSlap() {
  SL = {
    list: slapList(),
    i: 0,
    phase: "wait",
    choice: null,
    clap: 0,
    slap: 0,
    rt: 0,
    enter: 0,
    lock: 0.8,
    hurt: 0,
    dir: 1,
    parts: [],
    marks: [],
    fx: 500,
    fy: 260,
    hist: [],
    palm: null,
    lastHV: -1,
    page: 0,
  };
  startMic();
  if (input.cam) loadHands();
}
function slapGo(i) {
  SL.i = i;
  SL.phase = "wait";
  SL.choice = null;
  SL.rt = 0;
  SL.enter = 0;
  SL.lock = 0.8;
  SL.hurt = 0;
  SL.parts = [];
  SL.marks = [];
  SL.hist = [];
}
function slapChoose(kind, dir) {
  if (!SL || SL.phase !== "wait" || !SL.list.length) return;
  const c = SL.list[SL.i],
    fx = SL.fx,
    fy = SL.fy;
  SL.choice = kind;
  SL.phase = "react";
  SL.rt = 0;
  SL.lock = 0.5;
  KSC[c.id] = kind;
  store.set("crush2_ks", KSC);
  if (kind === "clap") {
    SL.clap++;
    sfx("great");
    for (let i = 0; i < 20; i++)
      SL.parts.push({
        k: "heart",
        x: fx + (Math.random() - 0.5) * 150,
        y: fy + (Math.random() - 0.5) * 70,
        vx: (Math.random() - 0.5) * 190,
        vy: -120 - Math.random() * 190,
        life: 1.2 + Math.random() * 0.9,
        age: 0,
        s: 9 + Math.random() * 15,
        c: pick1(["#ff2f93", "#ff6fae", "#ff9fcb", "#ff4f8f"]),
        ph: Math.random() * 6,
      });
    SL.parts.push({
      k: "txt",
      text: pick1(["짝짝짝♥", "좋아요♥", "뿅뿅♥"]),
      x: fx,
      y: fy - 110,
      life: 1.3,
      age: 0,
      c: "#ff2f93",
    });
  } else {
    SL.slap++;
    SL.dir = dir || -SL.dir;
    SL.hurt = 1;
    sfx("slap");
    for (let i = 0; i < 9; i++)
      SL.parts.push({
        k: "star",
        x: fx - SL.dir * 20 + (Math.random() - 0.5) * 50,
        y: fy + (Math.random() - 0.5) * 60,
        vx: (Math.random() - 0.5) * 380,
        vy: (Math.random() - 0.5) * 320,
        life: 0.5 + Math.random() * 0.3,
        age: 0,
        s: 10 + Math.random() * 11,
        c: pick1(["#fff", "#ffe27a", "#ff9fcb"]),
      });
    SL.parts.push({
      k: "txt",
      text: pick1(["짝!", "찰싹!", "짝!!"]),
      x: fx - SL.dir * 90,
      y: fy - 90,
      life: 0.9,
      age: 0,
      c: "#e0287f",
      big: 1,
    });
    SL.marks.push({ k: "hand", dx: SL.dir * 12, dy: 12, life: 3.2, age: 0 });
  }
}
function slapHand(c, x, y, rot, sc, fill, line) {
  // 때리는 손 (손바닥 + 손가락 + 엄지)
  c.save();
  c.translate(x, y);
  c.rotate(rot);
  c.scale(sc, sc);
  c.lineWidth = 3;
  c.lineJoin = "round";
  c.fillStyle = fill;
  c.strokeStyle = line;
  [
    [-22, 34],
    [-9, 42],
    [4, 40],
    [17, 33],
  ].forEach(([fx0, h]) => {
    rr(c, fx0, -h - 4, 12, h + 14, 6);
    c.fill();
    if (line) c.stroke();
  });
  c.save();
  c.translate(-24, 14);
  c.rotate(-0.9);
  rr(c, -22, -6, 26, 13, 6.5);
  c.fill();
  if (line) c.stroke();
  c.restore();
  rr(c, -26, -6, 52, 54, 17);
  c.fill();
  if (line) c.stroke();
  c.restore();
}
function slapPartner(c, t, dt) {
  const ov = SL.ov || {},
    e = eob(clamp(SL.enter, 0, 1)),
    fxC = (ov.cx || 500) + (1 - e) * 420,
    ppu = ov.ppu || 33,
    hy = ov.hy || 300;
  SL.fx = fxC;
  SL.fy = hy + ppu * FACE_DY;
  const clapMood = SL.choice === "clap" && SL.phase === "react",
    slapMood = SL.choice === "slap" && SL.rt < 1.4 && SL.phase === "react";
  drawChar3D(ctx, c, fxC - SL.dir * SL.hurt * 15, 0, 1, {
    t,
    mood: slapMood ? "upset" : clapMood ? "shy" : "idle",
    blush: slapMood ? 1 : clapMood ? 0.8 : undefined,
    ppu,
    hy,
    yaw: -SL.dir * SL.hurt * 0.85 * YAW_R,
    roll: -SL.dir * SL.hurt * 0.22,
  });
  SL.marks.forEach((q) => {
    const a = clamp(1 - q.age / q.life, 0, 1);
    ctx.globalAlpha = Math.min(0.5, a * 0.5);
    slapHand(
      ctx,
      SL.fx + q.dx * 2.2,
      SL.fy + q.dy + 14,
      0,
      0.8,
      "#ff2f2f",
      null,
    );
    ctx.globalAlpha = 1;
  });
  SL.parts.forEach((q) => {
    const a = clamp(1 - q.age / q.life, 0, 1);
    ctx.globalAlpha = Math.min(1, a * 1.6);
    if (q.k === "heart") heart(ctx, q.x, q.y, q.s, q.c);
    else if (q.k === "star") sparkle(ctx, q.x, q.y, q.s, q.c);
    else {
      const pop = 1 + Math.max(0, 0.4 - q.age) * 2.2;
      ctx.save();
      ctx.translate(q.x, q.y - q.age * 30);
      ctx.rotate(q.big ? -0.2 : 0);
      ctx.scale(pop, pop);
      txtStroke(q.text, 0, 0, q.big ? 56 : 38, q.c, "#fff", 8, "center");
      ctx.restore();
    }
    ctx.globalAlpha = 1;
  });
  if (SL.choice === "slap" && SL.rt < 0.36) {
    // 손이 슝 날아와서 짝!
    const p = SL.rt / 0.36,
      k = 1 - Math.pow(1 - clamp(p / 0.55, 0, 1), 3),
      x = SL.fx + SL.dir * (320 * (1 - k) + 62),
      y = SL.fy - 60 * (1 - k) + 26;
    ctx.globalAlpha = p < 0.65 ? 1 : 1 - (p - 0.65) / 0.35;
    slapHand(ctx, x, y, SL.dir * (1.15 - k * 0.7), 2.1, "#ffdcc6", "#c9785a");
    ctx.globalAlpha = 1;
  }
}
/* ===== CLAP or SLAP : 오른쪽 위에 항상 있는 작은 카메라 ===== */
function slapCamPip(bare) {
  const camOn = input.cam && vid && vid.readyState >= 2 && vid.videoWidth;
  if (
    !bare &&
    (!camOn ||
      calib ||
      scene === "entry" ||
      scene === "booth" ||
      scene === "wink" ||
      camShownT === camFrame)
  )
    return; // 다른 화면에서는 카메라가 켜져 있을 때만 (맨 위 바 아래)
  const px = bare ? 862 : 884,
    py = bare ? 10 : 46,
    pw = bare ? 128 : 108,
    ph = bare ? 88 : 72;
  ctx.save();
  ctx.shadowColor = "rgba(90,0,60,.45)";
  ctx.shadowBlur = 12;
  ctx.fillStyle = "#14060f";
  rr(ctx, px, py, pw, ph, 14);
  ctx.fill();
  ctx.restore();
  if (camOn) {
    const vw = vid.videoWidth,
      vh = vid.videoHeight,
      sc = Math.max(pw / vw, ph / vh),
      dw = vw * sc,
      dh = vh * sc;
    ctx.save();
    rr(ctx, px, py, pw, ph, 14);
    ctx.clip();
    ctx.translate(px + pw, py);
    ctx.scale(-1, 1);
    ctx.drawImage(vid, (pw - dw) / 2, (ph - dh) / 2, dw, dh);
    ctx.restore();
    if (SL && SL.palm) {
      ctx.fillStyle = "rgba(255,79,163,.85)";
      ctx.beginPath();
      ctx.arc(px + SL.palm.x * pw, py + SL.palm.y * ph, 7, 0, 7);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
  } else {
    txt("카메라 꺼짐", px + pw / 2, py + 70, 12, "#fff", "center");
    iconBtn(
      "camera",
      px + pw / 2 - 19,
      py + 22,
      38,
      30,
      camFromBar,
      "카메라 켜기",
      "si",
    );
  }
  ctx.strokeStyle = "#fff";
  ctx.lineWidth = 3;
  rr(ctx, px, py, pw, ph, 14);
  ctx.stroke();
}
function slapBg() {
  /* 반짝이 배경은 draw() 에서 화면 전체에 이미 깔려 있어요 */
}
function slapTitle(t, sub) {
  txtStroke("CLAP or SLAP", 500, 92, 50, "#fff", "#d4207a", 10, "center");
  [
    [300, 76, 10],
    [708, 62, 12],
    [770, 96, 8],
  ].forEach(([x, y, r], i) => {
    const k = 0.6 + 0.4 * Math.sin(t * 3 + i * 2);
    sparkle(ctx, x, y, r * k + 3, "rgba(255,255,255,.95)");
  });
  if (sub) txtStroke(sub, 500, 124, 17, "#fff", "#c93a7e", 5, "center");
}
function slapNavBtns() {
  gbtn("🏠 홈", 350, 550, 130, 38, () => setScene("home"), "si", 16);
  gbtn(
    "💗 Friends",
    520,
    550,
    130,
    38,
    () => {
      SL.phase = "pick";
      SL.page = Math.floor(SL.i / 8);
      sfx("pop");
    },
    "si",
    16,
  );
}
function drawSlapPick(t) {
  const n = SL.list.length,
    per = 8,
    pages = Math.max(1, Math.ceil(n / per));
  SL.page = clamp(SL.page, 0, pages - 1);
  slapTitle(t, "누구를 볼까요?");
  SL.list.slice(SL.page * per, SL.page * per + per).forEach((c, k) => {
    const idx = SL.page * per + k,
      x = 101 + (k % 4) * 204,
      y = 140 + Math.floor(k / 4) * 204,
      w = 186,
      h = 190,
      hv = hov(x, y, w, h),
      cur = idx === SL.i,
      ch = KSC[c.id],
      bad = !!c.fail;
    ctx.save();
    ctx.translate(0, hv ? -6 : 0);
    ctx.fillStyle = "rgba(120,20,80,.35)";
    rr(ctx, x + 5, y + 8, w, h, 18);
    ctx.fill();
    ctx.fillStyle = bad ? "#ece9f7" : "#fff";
    rr(ctx, x, y, w, h, 18);
    ctx.fill();
    ctx.strokeStyle = cur || hv ? "#ff2f93" : "#ffb3d6";
    ctx.lineWidth = cur || hv ? 5 : 3;
    ctx.stroke();
    ctx.save();
    rr(ctx, x + 12, y + 10, w - 24, 134, 12);
    ctx.clip();
    ctx.drawImage(getAv(c), x + 12, y + 10, w - 24, 134);
    ctx.restore();
    txt(c.name, x + w / 2, y + 168, 20, bad ? "#6a5fb8" : "#c13b7d", "center");
    if (ch) {
      ctx.fillStyle = ch === "clap" ? "#ff4f8f" : "#7d6bd8";
      ctx.beginPath();
      ctx.arc(x + w - 24, y + 28, 18, 0, 7);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      ctx.stroke();
      drawIcon(
        ch === "clap" ? "heart" : "hand",
        x + w - 24,
        y + 28,
        22,
        "#fff",
        ch === "clap" ? "#b01662" : "#4a3aa8",
      );
    }
    ctx.restore();
    addHit(x, y, w, h, () => {
      slapGo(idx);
      sfx("pop");
    });
  });
  if (pages > 1) {
    txt(`${SL.page + 1} / ${pages}`, 500, 573, 15, "#fff", "center");
    [
      [440, -1],
      [560, 1],
    ].forEach(([x, d]) => {
      const hv = hov(x - 16, 556, 32, 32);
      ctx.fillStyle = hv ? "#ff86bd" : "#ff5fa6";
      ctx.beginPath();
      ctx.arc(x, 572, 16, 0, 7);
      ctx.fill();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 2.5;
      ctx.stroke();
      ctx.fillStyle = "#fff";
      ctx.beginPath();
      ctx.moveTo(x + d * 6, 572);
      ctx.lineTo(x - d * 4, 565);
      ctx.lineTo(x - d * 4, 579);
      ctx.closePath();
      ctx.fill();
      addHit(x - 16, 556, 32, 32, () => {
        SL.page = clamp(SL.page + d, 0, pages - 1);
        sfx("pop");
      });
    });
  }
  gbtn(
    "돌아가기",
    40,
    550,
    130,
    38,
    () => {
      SL.phase = "wait";
    },
    "pk",
    16,
  );
}
function drawSlap(dt, t) {
  if (!SL) beginSlap();
  slapBg();
  // 입력 : 박수 · 손
  SL.lock = Math.max(0, SL.lock - dt);
  const clapped = micTick(),
    swing = handTick();
  if (SL.phase === "wait" && SL.lock <= 0) {
    if (clapped) slapChoose("clap");
    else if (swing) slapChoose("slap", -swing);
  }
  if (SL.phase === "pick") {
    drawSlapPick(t);
    return;
  }
  const n = SL.list.length;
  if (!n) {
    slapTitle(t);
    wrapTxt(
      "아직 만난 상대가 없어요\n소개팅을 하고 오면 여기에 나와요 ♥",
      500,
      300,
      700,
      40,
      28,
      "#fff",
      "center",
    );
    gbtn(
      "소개팅 하러 가기",
      380,
      400,
      240,
      50,
      () => setScene("pick"),
      "pk",
      20,
    );
    slapNavBtns();
    return;
  }
  if (SL.phase === "end") {
    // 모두 만난 뒤 결과
    slapTitle(t);
    SL.rt += dt;
    if (Math.random() < 0.25)
      SL.parts.push({
        k: "heart",
        x: 120 + Math.random() * 760,
        y: 600,
        vx: 0,
        vy: -90 - Math.random() * 80,
        life: 4,
        age: 0,
        s: 10 + Math.random() * 12,
        c: pick1(["#ff2f93", "#ff9fcb", "#fff"]),
        ph: Math.random() * 6,
      });
    SL.parts = SL.parts.filter((q) => (q.age += dt) < q.life);
    SL.parts.forEach((q) => {
      q.x += Math.sin(q.age * 4 + q.ph) * 20 * dt;
      q.y += q.vy * dt;
      ctx.globalAlpha = 0.85;
      heart(ctx, q.x, q.y, q.s, q.c);
      ctx.globalAlpha = 1;
    });
    ctx.fillStyle = "rgba(120,20,80,.35)";
    rr(ctx, 258, 160, 500, 340, 26);
    ctx.fill();
    ctx.fillStyle = "#fff";
    rr(ctx, 250, 150, 500, 340, 26);
    ctx.fill();
    ctx.strokeStyle = "#ff4fa3";
    ctx.lineWidth = 6;
    ctx.stroke();
    txtStroke("다 만났어요!", 500, 218, 36, "#ff4f8f", "#fff", 8, "center");
    txt(
      `박수 ${SL.clap}명 · 싸대기 ${SL.slap}명`,
      500,
      278,
      26,
      "#5a2a45",
      "center",
    );
    txt(
      SL.clap >= SL.slap
        ? "다들 마음에 들었나 봐요 ♥"
        : "꽤 까다로운 안목이네요!",
      500,
      322,
      17,
      "#8a5a75",
      "center",
    );
    gbtn(
      "처음부터 다시",
      285,
      392,
      200,
      48,
      () => {
        SL.clap = 0;
        SL.slap = 0;
        slapGo(0);
      },
      "pk",
      18,
    );
    gbtn(
      "Friends 보기",
      515,
      392,
      200,
      48,
      () => {
        SL.phase = "pick";
        SL.page = 0;
      },
      "lv",
      18,
    );
    gbtn("🏠 홈으로", 400, 450, 200, 34, () => setScene("home"), "si", 15);
    return;
  }
  const c = SL.list[SL.i];
  // 시간 흐름
  SL.enter = Math.min(1, SL.enter + dt / 0.55);
  SL.hurt = Math.max(0, SL.hurt - dt * 2.4);
  SL.parts = SL.parts.filter((q) => (q.age += dt) < q.life);
  SL.parts.forEach((q) => {
    q.x +=
      (q.vx || 0) * dt +
      (q.k === "heart" ? Math.sin(q.age * 6 + q.ph) * 24 * dt : 0);
    q.y += (q.vy || 0) * dt;
    if (q.k === "heart") q.vy += 70 * dt;
    if (q.k === "star") {
      q.vx *= 0.93;
      q.vy *= 0.93;
    }
  });
  SL.marks = SL.marks.filter((q) => (q.age += dt) < q.life);
  if (SL.phase === "react") {
    SL.rt += dt;
    if (SL.rt > (SL.choice === "clap" ? 2.1 : 1.9)) {
      if (SL.i < n - 1) slapGo(SL.i + 1);
      else {
        SL.phase = "end";
        SL.parts = [];
        SL.rt = 0;
      }
    }
  }
  if (imgOk(kissImg) && slapDevice(c, t)) return; // 'kiss or slap.png' 가 있으면 기계 화면으로
  slapTitle(t, `${SL.i + 1} / ${n}`);
  slapPartner(c, t, dt);
  // 왼쪽 : 상대 정보 (이름 · 매칭 점수 · 특징)
  {
    const x = 24,
      y = 150,
      w = 200,
      h = 330;
    ctx.fillStyle = "rgba(120,20,80,.38)";
    rr(ctx, x + 5, y + 8, w, h, 20);
    ctx.fill();
    ctx.fillStyle = lg(ctx, 0, y, 0, y + h, [
      [0, "#ff7fbd"],
      [1, "#e0287f"],
    ]);
    rr(ctx, x, y, w, h, 20);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.fillStyle = "rgba(255,255,255,.28)";
    rr(ctx, x + 8, y + 6, w - 16, 26, 13);
    ctx.fill();
    txtStroke(c.name, x + w / 2, y + 68, 32, "#fff", "#a0145a", 6, "center");
    txt("매칭 점수", x + w / 2, y + 108, 14, "#fff", "center");
    txtStroke(
      `${c.score}%`,
      x + w / 2,
      y + 160,
      50,
      "#fff",
      "#a0145a",
      8,
      "center",
    );
    ctx.fillStyle = "rgba(255,255,255,.35)";
    rr(ctx, x + 20, y + 174, w - 40, 10, 5);
    ctx.fill();
    ctx.fillStyle = "#fff";
    rr(
      ctx,
      x + 20,
      y + 174,
      Math.max(8, (w - 40) * clamp(c.score / 100, 0, 1)),
      10,
      5,
    );
    ctx.fill();
    slapTraits(c)
      .slice(0, 4)
      .forEach((s0, i) => {
        const yy = y + 200 + i * 31;
        ctx.font = `13px ${FONT}`;
        const w2 = Math.min(w - 24, ctx.measureText(s0).width + 22);
        ctx.fillStyle = "rgba(255,255,255,.94)";
        rr(ctx, x + w / 2 - w2 / 2, yy, w2, 24, 12);
        ctx.fill();
        txt(ellip(s0, w - 40, 13), x + w / 2, yy + 17, 13, "#c0236f", "center");
      });
  }
  // 오른쪽 : 고르는 방법
  {
    const x = 782,
      y = 164,
      camOn = input.cam && vid && vid.readyState >= 2 && vid.videoWidth,
      ch = camOn ? 404 : 290;
    ctx.fillStyle = "rgba(120,20,80,.38)";
    rr(ctx, x - 12 + 5, y - 14 + 8, 224, ch, 20);
    ctx.fill();
    ctx.fillStyle = lg(ctx, 0, y - 14, 0, y - 14 + ch, [
      [0, "#ff7fbd"],
      [1, "#e0287f"],
    ]);
    rr(ctx, x - 12, y - 14, 224, ch, 20);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 4;
    ctx.stroke();
    if (SL.phase === "wait") {
      gbtn(
        "👏 CLAP",
        x,
        y,
        200,
        54,
        () => {
          sfx("clap");
          slapChoose("clap");
        },
        "pk",
        22,
      );
      txt(
        "박수를 짝! 치면 돼요 (마이크)",
        x + 100,
        y + 76,
        12.5,
        "#fff",
        "center",
      );
      gbtn("👋 SLAP", x, y + 98, 200, 54, () => slapChoose("slap"), "lv", 22);
      txt(
        "손을 휙! 휘두르면 돼요 (카메라)",
        x + 100,
        y + 174,
        12.5,
        "#fff",
        "center",
      );
    } else
      txtStroke(
        SL.choice === "clap" ? "CLAP ♥" : "SLAP!",
        x + 100,
        y + 60,
        40,
        "#fff",
        SL.choice === "clap" ? "#e0287f" : "#5b4bb0",
        8,
        "center",
      );
    ctx.fillStyle = "rgba(255,255,255,.55)";
    rr(ctx, x, y + 196, 200, 12, 6);
    ctx.fill();
    ctx.fillStyle = "#ff2f93";
    rr(ctx, x, y + 196, Math.max(6, 200 * clamp(MIC.level * 1.6, 0, 1)), 12, 6);
    ctx.fill();
    txt(
      MIC.on
        ? "마이크 소리"
        : MIC.fail
          ? "마이크를 못 켰어요 · CLAP 버튼으로 해요"
          : "마이크 켜는 중…",
      x + 100,
      y + 226,
      12,
      "#fff",
      "center",
    );
    if (camOn) {
      // 내 손 (작은 카메라 화면)
      const px = x,
        py = y + 244,
        pw = 200,
        ph = 132,
        vw = vid.videoWidth,
        vh = vid.videoHeight,
        sc = Math.max(pw / vw, ph / vh),
        dw = vw * sc,
        dh = vh * sc;
      ctx.save();
      rr(ctx, px, py, pw, ph, 14);
      ctx.clip();
      ctx.translate(px + pw, py);
      ctx.scale(-1, 1);
      ctx.drawImage(vid, (pw - dw) / 2, (ph - dh) / 2, dw, dh);
      ctx.restore();
      ctx.strokeStyle = "#fff";
      ctx.lineWidth = 3;
      rr(ctx, px, py, pw, ph, 14);
      ctx.stroke();
      if (SL.palm) {
        ctx.fillStyle = "rgba(255,79,163,.85)";
        ctx.beginPath();
        ctx.arc(px + SL.palm.x * pw, py + SL.palm.y * ph, 9, 0, 7);
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    } else
      wrapTxt(
        "카메라를 켜면 손으로\n싸대기를 칠 수 있어요",
        x + 100,
        y + 250,
        200,
        20,
        13,
        "#fff",
        "center",
      );
  }
  if (SL.phase === "wait")
    txtStroke(
      "박수 치면 CLAP ♥ · 손으로 휙 치면 SLAP!",
      500,
      530,
      17,
      "#fff",
      "#c93a7e",
      5,
      "center",
    );
  slapNavBtns();
}

/* ===== CLAP or SLAP : 'kiss or slap.png' 기계 그림 위에 상대가 나오는 화면 (네모창 대신 반짝이 배경) ===== */
let kissImg = null;
const KS = { w: 1102, h: 678, c: [18, 15, 1048, 645] }; // 'kiss or slap.png' 에서 쓰는 부분 (다른 크기 그림이어도 비율로 맞춰요)
function ksP(sx, sy) {
  const k = Math.max(W / KS.c[2], H / KS.c[3]);
  return [
    (sx - KS.c[0]) * k + (W - KS.c[2] * k) / 2,
    (sy - KS.c[1]) * k + (H - KS.c[3] * k) / 2,
  ];
}
function ksR(x0, y0, x1, y1) {
  const a = ksP(x0, y0),
    b = ksP(x1, y1);
  return { x: a[0], y: a[1], w: b[0] - a[0], h: b[1] - a[1] };
}
function slapDevice(c, t) {
  const n = SL.list.length,
    WN = ksR(347, 153, 860, 480),
    PN = ksR(167, 232, 345, 437),
    HOME = ksR(598, 500, 672, 588),
    FR = ksR(686, 500, 772, 588),
    MAIL = ksR(84, 252, 156, 330),
    PH = ksR(84, 338, 156, 420);
  // 기계 그림 (뒤는 반짝이 배경)
  {
    const k = Math.max(W / KS.c[2], H / KS.c[3]),
      fx = kissImg.naturalWidth / KS.w,
      fy = kissImg.naturalHeight / KS.h,
      a = ksP(KS.c[0], KS.c[1]);
    ctx.drawImage(
      kissImg,
      KS.c[0] * fx,
      KS.c[1] * fy,
      KS.c[2] * fx,
      KS.c[3] * fy,
      a[0],
      a[1],
      KS.c[2] * k,
      KS.c[3] * k,
    );
  }
  // 위쪽 검정 화면에 제목 글자만 (네모 판 없음)
  {
    const L = ksR(536, 56, 846, 152);
    txtStroke(
      "CLAP or SLAP",
      L.x + L.w / 2,
      L.y + L.h / 2 + 8,
      34,
      "#fff",
      "#e0287f",
      7,
      "center",
    );
  }
  // 큰 창 : 하얀 네모 대신 반짝이 배경 위에 상대가 나와요
  ctx.save();
  rr(ctx, WN.x, WN.y, WN.w, WN.h, 14);
  ctx.clip();
  {
    const g = ctx.createRadialGradient(
      WN.x + WN.w * 0.34,
      WN.y + WN.h * 0.45,
      10,
      WN.x + WN.w * 0.34,
      WN.y + WN.h * 0.45,
      165,
    );
    g.addColorStop(0, "rgba(255,90,170,.55)");
    g.addColorStop(1, "rgba(255,90,170,0)");
    ctx.fillStyle = g;
    ctx.fillRect(WN.x, WN.y, WN.w, WN.h);
  }
  SL.ov = { cx: WN.x + WN.w * 0.34, hy: WN.y + WN.h * 0.38, ppu: 34 };
  slapPartner(c, t, 0);
  {
    const g = lg(ctx, 0, WN.y + WN.h - 70, 0, WN.y + WN.h, [
      [0, "rgba(0,0,0,0)"],
      [1, "#000"],
    ]);
    ctx.fillStyle = g;
    ctx.fillRect(WN.x, WN.y + WN.h - 70, WN.w, 70);
  }
  ctx.restore();
  txtStroke(c.name, WN.x + 18, WN.y + 40, 30, "#fff", "#c13b7d", 6);
  ctx.font = `13px ${FONT}`;
  {
    const tw = ctx.measureText(c.type).width + 26;
    pill(c.type, WN.x + 18 + tw / 2, WN.y + 64, "si");
  }
  txtStroke(
    `${SL.i + 1} / ${n}`,
    WN.x + WN.w - 190,
    WN.y + 30,
    16,
    "#fff",
    "#c93a7e",
    5,
    "right",
  );
  // 창 오른쪽 : 고르는 방법
  {
    const bx = WN.x + WN.w - 170,
      by = WN.y + 40,
      cw = 156,
      ch = 262,
      camOn = input.cam && vid && vid.readyState >= 2 && vid.videoWidth;
    ctx.fillStyle = lg(ctx, 0, by, 0, by + ch, [
      [0, "#ff7fbd"],
      [1, "#e0287f"],
    ]);
    rr(ctx, bx, by, cw, ch, 16);
    ctx.fill();
    ctx.strokeStyle = "#fff";
    ctx.lineWidth = 3;
    ctx.stroke();
    if (SL.phase === "wait") {
      gbtn(
        "👏 CLAP",
        bx + 8,
        by + 8,
        140,
        42,
        () => {
          sfx("clap");
          slapChoose("clap");
        },
        "pk",
        18,
      );
      txt("박수 짝! (마이크)", bx + cw / 2, by + 64, 12, "#fff", "center");
      gbtn(
        "👋 SLAP",
        bx + 8,
        by + 76,
        140,
        42,
        () => slapChoose("slap"),
        "lv",
        18,
      );
      txt("손을 휙! (카메라)", bx + cw / 2, by + 132, 12, "#fff", "center");
    } else
      txtStroke(
        SL.choice === "clap" ? "CLAP ♥" : "SLAP!",
        bx + cw / 2,
        by + 78,
        32,
        "#fff",
        SL.choice === "clap" ? "#e0287f" : "#5b4bb0",
        7,
        "center",
      );
    ctx.fillStyle = "rgba(255,255,255,.55)";
    rr(ctx, bx + 8, by + 146, 140, 9, 4.5);
    ctx.fill();
    ctx.fillStyle = "#ff2f93";
    rr(
      ctx,
      bx + 8,
      by + 146,
      Math.max(5, 140 * clamp(MIC.level * 1.6, 0, 1)),
      9,
      4.5,
    );
    ctx.fill();
    txt(
      MIC.on
        ? "마이크 소리"
        : MIC.fail
          ? "마이크 없음 · 버튼으로"
          : "마이크 켜는 중…",
      bx + cw / 2,
      by + 172,
      11.5,
      "#fff",
      "center",
    );
    wrapTxt(
      camOn
        ? "오른쪽 위 카메라에\n손을 휙!"
        : "오른쪽 위 카메라를 켜면\n손으로 싸대기!",
      bx + cw / 2,
      by + 208,
      140,
      18,
      12,
      "#fff",
      "center",
    );
  }
  // 왼쪽 UPDATE 칸 : 매칭 점수 + 특징
  ctx.save();
  rr(ctx, PN.x, PN.y, PN.w, PN.h, 8);
  ctx.clip();
  const pcx = PN.x + PN.w / 2;
  txt("매칭 점수", pcx, PN.y + 22, 12.5, "#fff", "center");
  txtStroke(`${c.score}%`, pcx, PN.y + 66, 40, "#fff", "#b01662", 7, "center");
  ctx.fillStyle = "rgba(255,255,255,.35)";
  rr(ctx, PN.x + 14, PN.y + 76, PN.w - 28, 8, 4);
  ctx.fill();
  ctx.fillStyle = "#fff";
  rr(
    ctx,
    PN.x + 14,
    PN.y + 76,
    Math.max(6, (PN.w - 28) * clamp(c.score / 100, 0, 1)),
    8,
    4,
  );
  ctx.fill();
  slapTraits(c)
    .slice(1, 4)
    .forEach((s0, i) => {
      const yy = PN.y + 94 + i * 21;
      ctx.font = `11px ${FONT}`;
      const w2 = Math.min(PN.w - 16, ctx.measureText(s0).width + 16);
      ctx.fillStyle = "rgba(255,255,255,.92)";
      rr(ctx, pcx - w2 / 2, yy, w2, 18, 9);
      ctx.fill();
      txt(ellip(s0, PN.w - 30, 11), pcx, yy + 13, 11, "#c0236f", "center");
    });
  ctx.restore();
  // 그림 속 Home / Friends / Mail / Photos 단추 위를 눌러요
  const zone = (R, fn) => {
    if (hov(R.x, R.y, R.w, R.h)) {
      ctx.fillStyle = "rgba(255,255,255,.22)";
      rr(ctx, R.x, R.y, R.w, R.h, 12);
      ctx.fill();
      ctx.strokeStyle = "rgba(255,255,255,.8)";
      ctx.lineWidth = 2;
      ctx.stroke();
    }
    addHit(R.x, R.y, R.w, R.h, fn);
  };
  zone(HOME, () => setScene("home"));
  zone(FR, () => {
    SL.phase = "pick";
    SL.page = Math.floor(SL.i / 8);
    sfx("pop");
  });
  zone(MAIL, () => openLetter());
  zone(PH, () => setScene("album"));
  return true;
}
