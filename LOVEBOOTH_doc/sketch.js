// =====================================================================
//  LOVE BOOTH — Documentation  (p5.js · sketch.js 하나로 동작)
//  정아의 소개팅 게임을 설명하는 페이지
//   · 01 컨셉 · 02 대상 · 03 맥락 · 04 게임 방식 · 05 실사용 영상
//  - index.html 은 그대로 두고, 내용은 이 파일 맨 위 '설정'만 바꾸면 돼.
//  - 캡처는 images/ 폴더, 영상은 video/ 폴더 (index.html 과 같은 위치).
//  - 이미지 파일이 없으면 분홍 줄무늬 칸으로 보여.
//  - 조작 : 위 탭 클릭 · 숫자키 1~5 · ← → 키로 탭 넘기기 · 휠로 스크롤
// =====================================================================

/* ===== 설정 : 여기만 바꾸면 내용이 바뀜 ===== */

// 링크
const LINKS = {
  back: "../", // ← 과제 모음 페이지 주소
  app: "../", // 웹앱 열기 ↗ (게임 주소)
};

// 오른쪽 정보 칸
const META = [
  ["PLATFORM", "웹 · 노트북 · 크롬"],
  ["INTERACTION", "눈 · 입 · 고개 · 표정 · 손 · 박수"],
  ["FOR", "첫 소개팅을 앞둔 친구 정아"],
  ["TECH", "p5.js · MediaPipe\nWeb Audio · localStorage"],
];

// 제목은 [글자, 분홍색이면 1] 로 한 줄씩

// 01 컨셉
const CONCEPT = {
  title: [
    ["첫 소개팅을 앞둔 정아를 위한", 0],
    ["시뮬레이션 소개팅 게임.", 1],
  ],
  lead:
    "평소 처음 만난 사람과의 대화에서 긴장을 많이 하는 정아를 위해, " +
    "실제 소개팅에서 일어나는 일들을 게임으로 미리 경험하고 " +
    "처음 대화를 어떻게 이끌어 나가야 하는지 연습해 볼 수 있는 게임이다.",
  image: "images/main.png",
  body: [
    "소개팅에서 가장 떨리는 순간들, 눈을 마주치는 것, 상대가 먹여주는 걸 받아먹는 것, " +
      "할 말이 떨어졌을 때 질문을 던지는 것을 몸으로 하는 미니게임으로 바꿨다.",
    "게임에서라도 연애에 성공해 보는 경험이, 실제 소개팅 전에 조금 더 편한 마음이 되기를 바랐다.",
  ],
  // 피드백 → 고친 점 (한 쌍씩 { } 로 더하거나 지우기)
  feedback: [
    {
      got: "게임 자체에만 집중되어 있고, 정아를 위한 맞춤 게임이라는 점이 잘 드러나지 않는다.",
      fix:
        "정아의 실제 특징을 하나하나 떠올려, 정아가 평소 많이 하는 말과 좋아하는 것들을 게임 곳곳에 담았다. " +
        "정아에게 직접 게임을 해보게 하면서 어떤 말을 자주 하는지 관찰하고, 그 말들을 게임에 넣어 다시 만들었다.",
    },
    {
      got: "게임을 잘하는 것과 실제 소개팅에서 대화를 잘하는 것이 이어지지 않는다.",
      fix:
        "처음 만난 사람 앞에서 할 말을 떠올리는 연습이 되도록, 소개팅 상대가 앞에서 했던 말과 특징을 기억해 " +
        "알맞은 대답을 골랐을 때 게임에 성공하도록 규칙을 조정했다.",
    },
  ],
};

// 02 대상 : 정아 소개 (특징은 줄 단위로 더하거나 지우기)
const TARGET = {
  title: [
    ["편한 사람 앞에선 수다쟁이,", 0],
    ["좋아하는 사람 앞에선 뚝딱.", 1],
  ],
  name: "정아",
  sub: "초등학교 때부터 함께한 친구",
  image: "images/jeonga.png", // 정아 이미지 (세로 사진 추천)
  traits: [
    "편한 사람 앞에서는 말도 많고 애교도 많다",
    "좋아하는 사람 앞에만 서면 뚝딱거린다",
    "처음 보는 사람 앞에서 자기 이야기를 꺼내기 어려워한다",
    "좋아하는 사람이 생겨도 늘 잘 안 됐다",
    "예쁜 카페, 옷, 엔틱 액세서리를 좋아한다",
    "곧 인생 첫 소개팅을 앞두고 있다",
  ],
};

// 03 맥락
const CONTEXT = {
  title: [
    ["“나 다음 주에", 0],
    ["소개팅 나가기로 했어.”", 1],
  ],
  quote: "“나 진짜 처음 보는 사람이랑 대화해본 적 한 번도 없는데 어떡해”",
  quoteFrom: "— 2026.12.8 정아의 카톡",
  body: [
    "정아가 첫 소개팅을 앞두고 보낸 메시지에서 LOVE BOOTH가 시작됐다. " +
      "소개팅 전날, 노트북 앞에 앉아 혼자서도, 친구와 같이도 할 수 있는 연습 소개팅이다.",
    "게임 곳곳에는 친구(인서)의 응원이 숨어 있다. 메모장 첫 글에는 “시선 피하지 말고, 할 말 없으면 질문하기!”가 적혀 있고, " +
      "소개팅에 성공하면 친구가 쓴 편지가 도착한다.",
  ],
};

// 04 게임 방식 (단계를 더하거나 빼려면 { } 한 덩어리씩 복사 / 삭제)
const HOW = {
  title: [
    ["초대장을 열면", 0],
    ["소개팅이 시작된다.", 1],
  ],
  lead:
    "상대는 장난꾸러기 · 다정 · 무뚝뚝 · 쿨 네 가지 타입이고, 타입마다 반응과 규칙이 다르다. " +
    "세 번의 미니게임과 대화로 호감도를 모으는데, 중간에 호감도가 너무 낮으면 상대가 자리를 떠난다. " +
    "카메라가 없어도 키보드와 마우스로 모든 게임을 할 수 있다.",
  steps: [
    {
      no: "HOME",
      name: "정아의 미니홈피",
      text: "프로필 카드, 소개팅 초대장, 폰(포토부스), 애프터 앨범, 메모장이 놓인 책상. 초대장을 열면 오늘의 소개팅 상대가 정해진다.",
      body: "",
      image: "images/home.png",
    },
    {
      no: "CHOOSE",
      name: "오늘의 소개팅 상대 고르기",
      text: "쿨 · 다정 · 무뚝뚝 · 장난꾸러기, 네 가지 타입의 상대 중 마음에 드는 사람을 고른다. 카드마다 “시선을 잘 피해”, “웃음에 약해”처럼 상대의 특징이 적혀 있어서, 미리 읽고 그 사람에게 맞게 대하는 게 공략이다. 마음에 드는 사람이 없으면 다른 사람으로 다시 뽑을 수 있다.",
      body: "",
      image: "images/choose.png",
    },
    {
      no: "GAME 1",
      name: "눈싸움",
      text: "상대와 눈을 마주치고 버틴다. 양쪽 눈을 한 번이라도 깜빡이면 진다(윙크는 괜찮다). 상대는 윙크, 줌인, 플래시 같은 깜짝 이벤트로 정아를 깜빡이게 만들고, 정아가 눈을 감으면 화면도 같이 감긴다.",
      body: "눈 깜빡임 · 시선",
      image: "images/stare.png",
    },
    {
      no: "GAME 2",
      name: "아~ 해봐요",
      text: "상대가 포크로 케이크, 푸딩, 마카롱을 먹여준다. 포크가 다가와 초록 구간에 들어왔을 때 입을 크게 벌려야 받아먹을 수 있다. 타이밍을 놓치면 크림이 얼굴에 묻는다.",
      body: "입 벌리기",
      image: "images/cake.png",
    },
    {
      no: "GAME 3",
      name: "참참참 텔레파시 + 대화",
      text: "“더 가고 싶은 데이트는?” 같은 질문에 고개를 왼쪽이나 오른쪽으로 돌려 답하며 서로의 취향을 맞춰 본다. 중간중간 대답을 골라 대화를 이어가고, 상대 타입에 따라 같은 말에도 반응이 달라진다. 마지막 문제는 진짜 참참참이다.",
      body: "고개 좌우",
      image: "images/tele.png",
    },
    {
      no: "PHOTO BOOTH",
      name: "커플 인생네컷",
      text: "애프터에 성공한 상대와 네 컷을 찍는다. 활짝 웃기, 머리 기대기, 마주 보기, 상대 포즈 따라 하기(브이 · 손하트)를 카메라가 읽으면 자동으로 셔터가 눌린다. 완성된 사진은 흑백으로 바꾸거나 저장할 수 있다.",
      body: "미소 · 고개 기울이기 · 손 모양",
      image: "images/booth.png",
    },
  ],
};

// 05 실사용 영상
const VIDEO = {
  title: [
    ["정아가 직접", 0],
    ["소개팅에 나갔다.", 1],
  ],
  lead: "실제 소개팅을 앞둔 정아가 노트북 앞에 앉아 직접 플레이했다.",
  src: "video/inuse.mp4", // 영상 파일 경로
  caption: "실사용 영상",
};

/* ===== 여기부터는 안 건드려도 돼요 ===== */

const TABS = [
  "01 컨셉",
  "02 대상",
  "03 맥락",
  "04 게임 방식",
  "05 실사용 영상",
];
const LABELS = ["CONCEPT", "TARGET", "CONTEXT", "HOW IT WORKS", "IN USE"];

const C = {
  bg: "#fff7fa",
  ink: "#3a1f2b",
  sub: "#7a5a68",
  pink: "#ff5fa2",
  deep: "#b8336f",
  soft: "#ffd3e6",
  line: "#f3c4d8",
};
const FONT = "Pretendard";
const PIXEL = "Galmuri11";
const TOP = 76; // 상단 바 높이

let tab = 0;
let scrollPos = 0,
  scrollT = 0,
  contentH = 0;
let hits = []; // 클릭 가능한 곳 { x, y, w, h, fn }
let IMG = {}; // 경로 → p5.Image | false(없음)
let vid = null,
  vidFail = false,
  vidAspect = 1472 / 1080;

function setup() {
  createCanvas(windowWidth, windowHeight);
  textFont(FONT);

  // 이미지 불러오기 (없으면 false → 줄무늬 칸)
  const paths = [CONCEPT.image, TARGET.image, ...HOW.steps.map((s) => s.image)];
  for (const p of paths) {
    IMG[p] = null;
    loadImage(
      p,
      (img) => (IMG[p] = img),
      () => (IMG[p] = false),
    );
  }

  // 영상 (캔버스 위에 띄우는 video 태그)
  vid = createVideo(VIDEO.src);
  vid.elt.controls = true;
  vid.elt.playsInline = true;
  vid.elt.preload = "metadata";
  vid.style("border-radius", "18px");
  vid.style("border", "4px solid #fff");
  vid.style(
    "box-shadow",
    "0 0 0 2px " + C.line + ", 0 18px 40px rgba(200,60,120,.18)",
  );
  vid.style("background", C.soft);
  vid.elt.addEventListener("loadedmetadata", () => {
    if (vid.elt.videoWidth)
      vidAspect = vid.elt.videoWidth / vid.elt.videoHeight;
  });
  vid.elt.addEventListener("error", () => {
    vidFail = true;
    vid.hide();
  });
  vid.hide();
}

function draw() {
  background(C.bg);
  hits = [];
  scrollPos = lerp(scrollPos, scrollT, 0.25);
  if (abs(scrollPos - scrollT) < 0.5) scrollPos = scrollT;

  const cw = min(1100, width - 64),
    x0 = (width - cw) / 2;

  push();
  translate(0, TOP - scrollPos);
  let y = 48;
  if (tab === 0) y = pageConcept(x0, y, cw);
  if (tab === 1) y = pageTarget(x0, y, cw);
  if (tab === 2) y = pageContext(x0, y, cw);
  if (tab === 3) y = pageHow(x0, y, cw);
  if (tab === 4) y = pageVideo(x0, y, cw);
  contentH = y + 90;
  pop();

  scrollT = constrain(scrollT, 0, max(0, contentH - (height - TOP)));

  drawTopbar();
  drawScrollbar();

  // 마우스가 버튼 위면 손가락 커서
  cursor(hits.some((h) => inside(h)) ? HAND : ARROW);
}

/* ---------- 상단 바 ---------- */
function drawTopbar() {
  push();
  // 분홍 유광 그라데이션
  const g = drawingContext.createLinearGradient(0, 0, 0, TOP);
  g.addColorStop(0, "#ffb3d4");
  g.addColorStop(0.55, "#ff7fb5");
  g.addColorStop(1, "#ff5fa2");
  drawingContext.fillStyle = g;
  noStroke();
  rect(0, 0, width, TOP);
  // 위쪽 하이라이트
  fill(255, 255, 255, 60);
  rect(0, 0, width, TOP * 0.42);
  stroke(255);
  strokeWeight(3);
  line(0, TOP, width, TOP);
  noStroke();
  fill(C.line);
  rect(0, TOP + 1.5, width, 4);

  // 반짝이
  for (let i = 0; i < 14; i++) {
    const sx = ((i * 173) % width) + 20,
      sy = 10 + ((i * 37) % (TOP - 20));
    const a = 120 + 120 * sin(frameCount * 0.05 + i * 1.7);
    sparkle(sx, sy, 3 + (i % 3), color(255, 255, 255, a));
  }

  // 탭 크기 계산 (화면이 좁으면 작게)
  textFont(PIXEL);
  let fs = 16,
    pad = 22,
    gap = 10;
  const total = () => {
    textSize(fs);
    return (
      TABS.reduce((s, t) => s + textWidth(t) + pad * 2, 0) +
      gap * (TABS.length - 1)
    );
  };
  const side = width > 900 ? 380 : 40;
  while (total() > width - side && fs > 11) {
    fs -= 1;
    pad -= 2;
  }
  textSize(fs);
  const th = fs + 22;
  let tx = (width - total()) / 2;
  const ty = (TOP - th) / 2;
  TABS.forEach((t, i) => {
    const tw = textWidth(t) + pad * 2;
    pillBtn(t, tx, ty, tw, th, i === tab, () => setTab(i), fs);
    tx += tw + gap;
  });

  // 왼쪽 : 과제 모음 / 오른쪽 : 웹앱 열기
  if (width > 900) {
    textSize(15);
    fill(255);
    textAlign(LEFT, CENTER);
    const bw = textWidth("← 과제 모음");
    text("← 과제 모음", 32, TOP / 2);
    hits.push({
      x: 32,
      y: TOP / 2 - 14,
      w: bw,
      h: 28,
      fn: () => (location.href = LINKS.back),
    });

    const aw = textWidth("웹앱 열기 ↗") + 40;
    const ax = width - 32 - aw,
      ah = 38,
      ay = (TOP - ah) / 2;
    const hov = inside({ x: ax, y: ay, w: aw, h: ah });
    stroke(255);
    strokeWeight(2);
    fill(hov ? 255 : color(255, 255, 255, 0));
    rect(ax, ay, aw, ah, ah / 2);
    noStroke();
    fill(hov ? C.pink : 255);
    textAlign(CENTER, CENTER);
    text("웹앱 열기 ↗", ax + aw / 2, ay + ah / 2 + 1);
    hits.push({
      x: ax,
      y: ay,
      w: aw,
      h: ah,
      fn: () => window.open(LINKS.app, "_blank"),
    });
  }
  pop();
  textFont(FONT);
}

// 탭 알약 버튼
function pillBtn(label, x, y, w, h, on, fn, fs) {
  const hov = inside({ x, y, w, h });
  push();
  if (on) {
    drawingContext.shadowColor = "rgba(160,30,90,.3)";
    drawingContext.shadowBlur = 8;
    drawingContext.shadowOffsetY = 2;
    const g = drawingContext.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(0.5, "#ffffff");
    g.addColorStop(1, "#ffe6f1");
    drawingContext.fillStyle = g;
    noStroke();
    rect(x, y, w, h, h / 2);
    drawingContext.shadowColor = "transparent";
    fill("#ffc2dc");
    rect(x + h / 2, y + h - 3, w - h, 3, 2);
  } else {
    stroke(255, 255, 255, 220);
    strokeWeight(2);
    fill(255, 255, 255, hov ? 50 : 0);
    rect(x, y, w, h, h / 2);
  }
  noStroke();
  fill(on ? C.pink : 255);
  textAlign(CENTER, CENTER);
  textSize(fs);
  text(label, x + w / 2, y + h / 2 + 1);
  pop();
  hits.push({ x, y, w, h, fn });
}

function drawScrollbar() {
  const viewH = height - TOP;
  if (contentH <= viewH) return;
  const bh = max(40, (viewH * viewH) / contentH);
  const by = TOP + ((viewH - bh) * scrollPos) / (contentH - viewH);
  noStroke();
  fill(255, 95, 162, 110);
  rect(width - 9, by + 4, 5, bh - 8, 3);
}

/* ---------- 01 컨셉 ---------- */
function pageConcept(x, y, w) {
  y = label(LABELS[0], x, y);
  const wide = w >= 900,
    mw = 280,
    lw = wide ? w - mw - 56 : w;
  const y0 = y;
  let yl = title(CONCEPT.title, x, y, lw, wide ? 52 : 34);
  yl = para(CONCEPT.lead, x, yl + 6, lw, 19, C.ink);
  let ym = wide ? meta(x + lw + 56, y0 + 6, mw) : meta(x, yl + 28, w);
  y = wide ? max(yl, ym) : ym;

  y += 44;
  y += drawImg(CONCEPT.image, x, y, w);
  y += 48;
  for (const p of CONCEPT.body) y = para(p, x, y, w, 18, C.sub) + 12;
  y = feedbackBox(CONCEPT.feedback, x, y + 40, w);
  return y;
}

// 오른쪽 정보 칸
function meta(x, y, w) {
  push();
  for (const [k, v] of META) {
    textFont(PIXEL);
    textSize(13);
    fill(C.pink);
    textAlign(LEFT, "top");
    text(k, x, y);
    y += 22;
    textFont(FONT);
    textStyle(BOLD);
    for (const ln of v.split("\n")) y = para(ln, x, y, w, 18, C.ink, 1.5, BOLD);
    textStyle(NORMAL);
    y += 18;
  }
  // 웹앱 링크
  textFont(PIXEL);
  textSize(13);
  fill(C.pink);
  text("WEB APP", x, y);
  y += 22;
  textFont(FONT);
  textStyle(BOLD);
  textSize(18);
  const lt = "LOVE BOOTH 열기 ↗",
    lw = textWidth(lt);
  const sy = y + TOP - scrollPos;
  const hov = inside({ x, y: sy, w: lw, h: 26 });
  fill(hov ? C.pink : C.ink);
  text(lt, x, y);
  stroke(hov ? C.pink : C.ink);
  strokeWeight(1.5);
  line(x, y + 26, x + lw, y + 26);
  pop();
  addHit(x, y, lw, 28, () => window.open(LINKS.app, "_blank"));
  return y + 34;
}

// 피드백 카드 (받은 피드백 → 고친 점) 한 쌍씩
function feedbackBox(list, x, y, w) {
  push();
  textFont(PIXEL);
  textSize(14);
  fill(C.pink);
  textAlign(LEFT, "top");
  text("FEEDBACK", x, y);
  pop();
  y += 30;

  const wide = w >= 800,
    aw = 60,
    pad = 26;
  const cw = wide ? (w - aw) / 2 : w;

  list.forEach((fb, n) => {
    if (n > 0) y += 28;
    const items = [
      ["받은 피드백 " + (n + 1), fb.got],
      ["이렇게 고쳤어요", fb.fix],
    ];
    // 두 카드 높이 맞추기
    let ch = 0;
    for (const [, t] of items)
      ch = max(ch, 30 + wrap(t, cw - pad * 2, 17).length * 17 * 1.7 + pad * 2);

    items.forEach(([h, t], i) => {
      const cx = wide ? x + i * (cw + aw) : x;
      const cy = wide ? y : y + i * (ch + aw);
      card(cx, cy, cw, ch);
      push();
      textFont(PIXEL);
      textSize(14);
      fill(C.pink);
      textAlign(LEFT, "top");
      text(h, cx + pad, cy + pad);
      pop();
      para(t, cx + pad, cy + pad + 30, cw - pad * 2, 17, i ? C.ink : C.sub);
    });

    // 가운데 화살표
    push();
    textFont(PIXEL);
    textSize(26);
    fill(C.pink);
    textAlign(CENTER, CENTER);
    if (wide) text("→", x + cw + aw / 2, y + ch / 2);
    else text("↓", x + w / 2, y + ch + aw / 2);
    pop();

    y += wide ? ch : ch * 2 + aw;
  });
  return y;
}

/* ---------- 02 대상 ---------- */
function pageTarget(x, y, w) {
  y = label(LABELS[1], x, y);
  y = title(TARGET.title, x, y, w, w >= 900 ? 46 : 32);
  y += 10;

  const wide = w >= 800,
    gap = 56;
  const iw = wide ? w * 0.38 : min(w, 420);
  const tw = wide ? w - iw - gap : w;

  // 왼쪽 : 정아 이미지
  const ih = drawImg(TARGET.image, x, y, iw, 4 / 3);

  // 오른쪽 : 이름 + 특징
  const tx = wide ? x + iw + gap : x;
  let ty = wide ? y : y + ih + 40;
  ty = para(TARGET.name, tx, ty, tw, 40, C.ink, 1.3, BOLD);
  push();
  textFont(PIXEL);
  textSize(14);
  fill(C.pink);
  textAlign(LEFT, "top");
  text(TARGET.sub, tx, ty + 4);
  pop();
  ty += 44;

  TARGET.traits.forEach((t, i) => {
    if (i > 0) dashed(tx, ty, tx + tw, ty);
    ty += 16;
    heart(tx + 9, ty + 15, 7, color(C.pink));
    ty = para(t, tx + 30, ty, tw - 30, 18, C.ink) + 14;
  });

  return max(y + ih, ty);
}

/* ---------- 03 맥락 ---------- */
function pageContext(x, y, w) {
  y = label(LABELS[2], x, y);
  y = title(CONTEXT.title, x, y, w, w >= 900 ? 46 : 32);

  // 카톡 인용 상자
  const pad = 28;
  const qh = wrap(CONTEXT.quote, w - pad * 2, 21).length * 36 + 30;
  card(x, y, w, qh + pad * 2);
  // 말풍선 꼬리 느낌의 하트
  heart(x + w - 40, y + 34, 9, color(C.pink));
  let yy = para(
    CONTEXT.quote,
    x + pad,
    y + pad,
    w - pad * 2 - 40,
    21,
    C.ink,
    1.7,
    BOLD,
  );
  push();
  textFont(PIXEL);
  textSize(13);
  fill(C.pink);
  textAlign(LEFT, "top");
  text(CONTEXT.quoteFrom, x + pad, yy + 6);
  pop();
  y += qh + pad * 2 + 36;

  for (const p of CONTEXT.body) y = para(p, x, y, w, 18, C.sub) + 12;
  return y;
}

/* ---------- 04 게임 방식 ---------- */
function pageHow(x, y, w) {
  y = label(LABELS[3], x, y);
  y = title(HOW.title, x, y, w, w >= 900 ? 46 : 32);
  y = para(HOW.lead, x, y, w, 19, C.ink) + 24;

  const wide = w >= 800,
    gap = 40;
  const tw = wide ? w * 0.42 : w,
    iw = wide ? w - tw - gap : w;

  HOW.steps.forEach((s, i) => {
    if (i > 0) dashed(x, y, x + w, y);
    y += 36;
    // 글 높이 미리 재기
    let textH =
      24 +
      wrap(s.name, tw, 22).length * 33 +
      6 +
      wrap(s.text, tw, 16).length * 27 +
      (s.body ? 46 : 0);
    const im = IMG[s.image];
    const ih = im ? (iw * im.height) / im.width : (iw * 9) / 16;

    let ty, iy;
    if (wide) {
      const rowH = max(textH, ih);
      ty = y + (rowH - textH) / 2;
      iy = y + (rowH - ih) / 2;
      stepText(s, x, ty, tw);
      drawImg(s.image, x + tw + gap, iy, iw);
      y += rowH;
    } else {
      stepText(s, x, y, tw);
      y += textH + 20;
      drawImg(s.image, x, y, iw);
      y += ih;
    }
    y += 36;
  });
  return y;
}

function stepText(s, x, y, w) {
  push();
  textFont(PIXEL);
  textSize(14);
  fill(C.pink);
  textAlign(LEFT, "top");
  text(s.no, x, y);
  pop();
  y += 24;
  y = para(s.name, x, y, w, 22, C.ink, 1.5, BOLD) + 6;
  y = para(s.text, x, y, w, 16, C.sub);
  if (s.body) {
    push();
    textStyle(BOLD);
    textSize(14);
    const bw = textWidth(s.body) + 24;
    noStroke();
    fill(C.soft);
    rect(x, y + 12, bw, 28, 8);
    fill(C.deep);
    textAlign(LEFT, CENTER);
    text(s.body, x + 12, y + 12 + 14);
    pop();
  }
}

/* ---------- 05 실사용 영상 ---------- */
function pageVideo(x, y, w) {
  y = label(LABELS[4], x, y);
  y = title(VIDEO.title, x, y, w, w >= 900 ? 40 : 30);
  y = para(VIDEO.lead, x, y, w, 18, C.ink) + 24;

  // 한 화면에 다 들어오게 영상 크기 맞추기
  const availH = height - TOP - y - 70;
  let vw = min(w, max(320, availH) * vidAspect),
    vh = vw / vidAspect;
  const vx = x + (w - vw) / 2;

  if (vidFail) {
    drawPlaceholder(vx, y, vw, vh, VIDEO.src + "\n영상 파일을 넣어주세요");
  } else {
    vid.show();
    vid.position(vx, y + TOP - scrollPos);
    vid.size(vw, vh);
  }
  y += vh + 18;
  push();
  textSize(14);
  fill(C.sub);
  textAlign(CENTER, "top");
  text(VIDEO.caption, x + w / 2, y);
  pop();
  return y + 20;
}

/* ---------- 그리기 도구 ---------- */

// 동그란 라벨
function label(s, x, y) {
  push();
  textFont(PIXEL);
  textSize(14);
  const w = textWidth(s) + 34;
  stroke(C.ink);
  strokeWeight(2);
  fill(255);
  rect(x, y, w, 32, 16);
  noStroke();
  fill(C.ink);
  textAlign(CENTER, CENTER);
  text(s, x + w / 2, y + 17);
  pop();
  return y + 32 + 26;
}

// 큰 제목 (줄마다 색)
function title(parts, x, y, w, size) {
  for (const [t, pink] of parts) {
    y = para(t, x, y, w, size, pink ? C.pink : C.ink, 1.25, BOLD);
  }
  return y + size * 0.5;
}

// 줄바꿈 (띄어쓰기 기준)
function wrap(s, maxW, size) {
  push();
  textSize(size);
  const out = [];
  for (const block of String(s).split("\n")) {
    const words = block.split(" ");
    let cur = "";
    for (const wd of words) {
      const test = cur ? cur + " " + wd : wd;
      if (textWidth(test) > maxW && cur) {
        out.push(cur);
        cur = wd;
      } else cur = test;
    }
    out.push(cur);
  }
  pop();
  return out;
}

// 문단 : 그리고 나서 다음 y 를 돌려줘요
function para(s, x, y, w, size, col, lh = 1.7, style = NORMAL) {
  push();
  textStyle(style);
  const lines = wrap(s, w, size);
  textSize(size);
  fill(col);
  noStroke();
  textAlign(LEFT, "top");
  lines.forEach((ln, i) => text(ln, x, y + i * size * lh));
  pop();
  return y + lines.length * size * lh;
}

// 태그 알약들
function tags(list, x, y, w) {
  push();
  textSize(15);
  textStyle(BOLD);
  let tx = x;
  const h = 36;
  for (const t of list) {
    const tw = textWidth(t) + 34;
    if (tx + tw > x + w) {
      tx = x;
      y += h + 10;
    }
    const g = drawingContext.createLinearGradient(0, y, 0, y + h);
    g.addColorStop(0, "#ffffff");
    g.addColorStop(1, "#ffe6f1");
    drawingContext.fillStyle = g;
    stroke(C.line);
    strokeWeight(2);
    rect(tx, y, tw, h, h / 2);
    noStroke();
    fill(C.ink);
    textAlign(CENTER, CENTER);
    text(t, tx + tw / 2, y + h / 2 + 1);
    tx += tw + 10;
  }
  pop();
  return y + h;
}

// 흰 카드
function card(x, y, w, h) {
  push();
  fill(255);
  stroke(C.line);
  strokeWeight(2);
  rect(x, y, w, h, 20);
  pop();
}

// 이미지 (둥근 모서리 + 흰 테두리) : 높이를 돌려줘요
function drawImg(p, x, y, w, ratio = 9 / 16) {
  const im = IMG[p];
  const h = im ? (w * im.height) / im.width : w * ratio;
  push();
  drawingContext.shadowColor = "rgba(200,60,120,.18)";
  drawingContext.shadowBlur = 30;
  drawingContext.shadowOffsetY = 12;
  noStroke();
  fill(255);
  rect(x - 4, y - 4, w + 8, h + 8, 24);
  drawingContext.shadowColor = "transparent";
  stroke(C.line);
  strokeWeight(2);
  noFill();
  rect(x - 5, y - 5, w + 10, h + 10, 25);
  pop();
  if (im) {
    push();
    drawingContext.save();
    drawingContext.beginPath();
    drawingContext.roundRect(x, y, w, h, 20);
    drawingContext.clip();
    image(im, x, y, w, h);
    drawingContext.restore();
    pop();
  } else {
    drawPlaceholder(x, y, w, h, im === null ? "불러오는 중…" : p);
  }
  return h;
}

// 이미지가 없을 때 : 분홍 줄무늬 칸
function drawPlaceholder(x, y, w, h, msg) {
  push();
  drawingContext.save();
  drawingContext.beginPath();
  drawingContext.roundRect(x, y, w, h, 20);
  drawingContext.clip();
  noStroke();
  fill("#ffe3ef");
  rect(x, y, w, h);
  stroke(C.soft);
  strokeWeight(14);
  for (let d = -h; d < w; d += 28) line(x + d, y + h, x + d + h, y);
  drawingContext.restore();
  noStroke();
  fill(C.pink);
  textFont(PIXEL);
  textSize(15);
  textAlign(CENTER, CENTER);
  text(msg, x + w / 2, y + h / 2);
  pop();
}

// 점선
function dashed(x1, y1, x2, y2) {
  push();
  stroke(C.line);
  strokeWeight(2);
  drawingContext.setLineDash([7, 7]);
  line(x1, y1, x2, y2);
  drawingContext.setLineDash([]);
  pop();
}

function heart(x, y, s, col) {
  push();
  noStroke();
  fill(col);
  beginShape();
  vertex(x, y + s * 0.9);
  bezierVertex(
    x - s * 1.6,
    y - s * 0.2,
    x - s * 0.7,
    y - s * 1.4,
    x,
    y - s * 0.5,
  );
  bezierVertex(
    x + s * 0.7,
    y - s * 1.4,
    x + s * 1.6,
    y - s * 0.2,
    x,
    y + s * 0.9,
  );
  endShape(CLOSE);
  pop();
}

function sparkle(x, y, s, col) {
  push();
  noStroke();
  fill(col);
  beginShape();
  vertex(x, y - s * 2);
  vertex(x + s * 0.4, y - s * 0.4);
  vertex(x + s * 2, y);
  vertex(x + s * 0.4, y + s * 0.4);
  vertex(x, y + s * 2);
  vertex(x - s * 0.4, y + s * 0.4);
  vertex(x - s * 2, y);
  vertex(x - s * 0.4, y - s * 0.4);
  endShape(CLOSE);
  pop();
}

/* ---------- 입력 ---------- */

// 내용 안쪽 좌표 → 화면 좌표로 바꿔서 클릭 영역 등록
function addHit(x, y, w, h, fn) {
  const sy = y + TOP - scrollPos;
  if (sy + h > TOP) hits.push({ x, y: sy, w, h, fn });
}

function inside(r) {
  return (
    mouseX >= r.x && mouseX <= r.x + r.w && mouseY >= r.y && mouseY <= r.y + r.h
  );
}

function setTab(i) {
  if (i === tab) return;
  tab = i;
  scrollPos = scrollT = 0;
  if (tab !== 4) {
    vid.pause();
    vid.hide();
  }
}

function mousePressed() {
  for (let i = hits.length - 1; i >= 0; i--) {
    if (inside(hits[i])) {
      hits[i].fn();
      return;
    }
  }
}

function mouseWheel(e) {
  if (tab === 4) return; // 영상 페이지는 스크롤 없음
  scrollT += e.delta;
  return false;
}

function keyPressed() {
  if (key >= "1" && key <= "5") setTab(int(key) - 1);
  if (keyCode === RIGHT_ARROW) setTab(min(TABS.length - 1, tab + 1));
  if (keyCode === LEFT_ARROW) setTab(max(0, tab - 1));
  if (keyCode === DOWN_ARROW) scrollT += 120;
  if (keyCode === UP_ARROW) scrollT -= 120;
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}
