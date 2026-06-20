const crypto = require("crypto");
const fs = require("fs/promises");
const http = require("http");
const https = require("https");
const path = require("path");

const PORT = Number(process.env.PORT || 5173);
const HOST = process.env.HOST || "0.0.0.0";
const ROOT = __dirname;
const DATA_DIR = path.join(ROOT, "data");
const STORE_FILE = process.env.STORE_FILE || path.join(DATA_DIR, "store.json");
const ADMIN_TOKEN = process.env.ADMIN_TOKEN || "";
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const NEWSLETTER_FROM = process.env.NEWSLETTER_FROM || "";

const ASSETS = {
  hero: "assets/cold-coffee-hero.png",
  posts: "assets/cold-coffee-posts.png",
  members: "assets/cold-coffee-members.png",
  desk: "assets/newsletter-workspace.png",
};

const DEFAULT_POSTS = [
  {
    id: "temperature-public-sphere",
    title: "식은 커피와 공론장의 온도",
    theme: "온도",
    minutes: 6,
    cover: ASSETS.hero,
    summary: "빠르게 끓고 빠르게 식는 말들 사이에서 오래 남는 질문의 온도를 읽습니다.",
    content: [
      "뜨거운 말은 쉽게 모이고 쉽게 흩어집니다. 식은 커피는 그 반대편에서 우리에게 묻습니다. 말이 즉각적인 반응을 잃은 뒤에도, 그 말은 여전히 공동의 사유가 될 수 있는가.",
      "공론장은 언제나 온도의 문제였습니다. 너무 뜨거우면 타인을 듣지 못하고, 너무 차가우면 아무도 다가오지 않습니다. 식은 커피 연구소는 그 중간의 온도, 즉 분노가 판단으로 옮겨가고 피로가 돌봄으로 번역되는 시간을 관찰합니다.",
      "우리는 빠른 찬반보다 느린 이해를, 승리한 문장보다 함께 책임질 수 있는 질문을 더 신뢰해보려 합니다. 식은 커피는 패배한 뜨거움이 아니라, 생각이 타인을 향해 식어가는 예의입니다.",
    ],
    subscriberOnlyFrom: 2,
    paywallMessage: "이후 문단은 구독하면 볼 수 있습니다.",
    published: true,
    createdAt: "2026-05-28T10:00:00.000Z",
    updatedAt: "2026-05-28T10:00:00.000Z",
  },
  {
    id: "delivered-time-labor",
    title: "배달된 시간",
    theme: "노동",
    minutes: 7,
    cover: ASSETS.posts,
    summary: "차가워진 음료 한 잔 뒤에 놓인 이동, 감정노동, 플랫폼의 시간을 읽습니다.",
    content: [
      "우리는 커피가 식었다고 말하지만, 사실 식어버린 것은 노동을 바라보는 우리의 감각인지도 모릅니다.",
      "배달된 컵에는 원두와 물뿐 아니라 대기 시간, 앱의 알고리즘, 라이더의 위험, 고객의 조급함이 함께 담깁니다. 소비자는 온도를 평가하지만, 사회는 그 온도가 식기까지 누가 어떤 시간을 지불했는지 자주 묻지 않습니다.",
      "식은 커피를 맛본다는 것은 품질의 하락을 말하는 일이 아닙니다. 그것은 편리함이 감춘 관계의 비용을 혀끝에서 다시 감지하는 일입니다.",
    ],
    subscriberOnlyFrom: 1,
    paywallMessage: "구독자는 플랫폼 노동을 다룬 나머지 문단까지 읽을 수 있습니다.",
    published: true,
    createdAt: "2026-05-29T10:00:00.000Z",
    updatedAt: "2026-05-29T10:00:00.000Z",
  },
  {
    id: "platform-hand",
    title: "플랫폼의 손",
    theme: "노동",
    minutes: 6,
    cover: ASSETS.desk,
    summary: "보이지 않는 손처럼 말해지는 플랫폼의 명령과 선택의 책임을 살핍니다.",
    content: [
      "플랫폼은 자주 자신을 빈 무대처럼 설명합니다. 사람과 사람을 연결할 뿐이며, 선택은 사용자와 시장의 몫이라고 말합니다.",
      "그러나 화면의 순서, 알림의 빈도, 수수료의 구조, 평점의 압박은 모두 보이지 않는 손처럼 노동의 몸을 움직입니다. 명령은 버튼이 되고, 책임은 약관 뒤로 물러납니다.",
      "플랫폼의 손을 본다는 것은 기술을 미워하자는 뜻이 아닙니다. 누가 더 빨리 움직이도록 설계되었고, 누가 더 많이 설명해야 하며, 누가 위험을 개인의 태도로 떠안는지를 묻는 일입니다.",
    ],
    subscriberOnlyFrom: 1,
    paywallMessage: "구독하면 플랫폼 노동을 움직이는 보이지 않는 명령을 이어서 읽을 수 있습니다.",
    published: true,
    createdAt: "2026-06-02T10:00:00.000Z",
    updatedAt: "2026-06-02T10:00:00.000Z",
  },
  {
    id: "neutral-tools",
    title: "도구는 중립적인가",
    theme: "도구",
    minutes: 5,
    cover: ASSETS.desk,
    summary: "커피 도구와 플랫폼 기술을 나란히 두고, 중립성이라는 오래된 신화를 검토합니다.",
    content: [
      "도구는 손의 연장이라고 말합니다. 그러나 어떤 도구는 손의 가능성을 넓히는 동시에, 손이 움직일 방향을 미리 정합니다.",
      "커피 도구도 그렇고 플랫폼도 그렇습니다. 필터의 모양은 물길을 바꾸고, 추천 알고리즘은 우리의 관심을 바꿉니다. 도구가 중립적이라는 말은 편안하지만, 편안한 말일수록 권력의 자리를 가리기 쉽습니다.",
      "좋은 도구는 사용자를 숨기지 않습니다. 누가 편해지고 누가 더 설명해야 하는지, 누가 보이고 누가 지워지는지를 드러내는 도구가 더 윤리적입니다.",
    ],
    subscriberOnlyFrom: null,
    paywallMessage: "",
    published: true,
    createdAt: "2026-05-30T10:00:00.000Z",
    updatedAt: "2026-05-30T10:00:00.000Z",
  },
  {
    id: "solitude-not-failure",
    title: "고독의 윤리",
    theme: "돌봄",
    minutes: 6,
    cover: ASSETS.members,
    summary: "혼자 남은 컵을 통해 고독, 연결, 돌봄의 관계를 다시 생각합니다.",
    content: [
      "고독은 언제나 부족한 연결의 이름으로만 불려왔습니다. 그러나 혼자 있는 시간이 반드시 사회의 실패만은 아닙니다.",
      "문제는 고독 자체가 아니라, 고독을 선택할 수 없는 사람들과 고독에서 빠져나올 길을 잃은 사람들을 같은 이름으로 묶어버리는 사회의 게으름입니다. 식은 커피 한 잔은 누군가가 떠난 자리이기도 하지만, 스스로에게 돌아오는 작은 의식일 수도 있습니다.",
      "우리는 연결을 강요하는 대신, 혼자 있음이 존엄을 잃지 않는 조건을 말해야 합니다. 돌봄은 언제나 곁에 있어주는 일만이 아니라, 혼자 있을 수 있는 공간을 지켜주는 일이기도 합니다.",
    ],
    subscriberOnlyFrom: 2,
    paywallMessage: "마지막 문단은 구독자 전용입니다.",
    published: true,
    createdAt: "2026-05-31T10:00:00.000Z",
    updatedAt: "2026-05-31T10:00:00.000Z",
  },
  {
    id: "care-tempo",
    title: "돌봄의 속도",
    theme: "돌봄",
    minutes: 6,
    cover: ASSETS.members,
    summary: "빠른 해결보다 느린 동행에 가까운 돌봄의 시간을 생각합니다.",
    content: [
      "돌봄은 종종 빠른 해결의 이름으로 오해됩니다. 아픈 곳을 없애고, 불편한 감정을 정리하고, 다시 생산 가능한 몸으로 돌려놓는 일이 돌봄처럼 불립니다.",
      "그러나 어떤 돌봄은 속도를 낮추는 일에 가깝습니다. 바로 답하지 않는 시간, 같은 이야기를 다시 듣는 시간, 나아지지 않는 하루를 함께 통과하는 시간이 있습니다.",
      "식은 커피 앞에서 우리는 돌봄의 속도를 다시 배웁니다. 뜨거운 위로가 식은 뒤에도 곁에 남는 태도, 성과로 증명되지 않아도 사람을 버리지 않는 리듬을 말입니다.",
    ],
    subscriberOnlyFrom: 2,
    paywallMessage: "구독자는 돌봄의 느린 리듬을 다룬 마지막 문단까지 읽을 수 있습니다.",
    published: true,
    createdAt: "2026-06-03T10:00:00.000Z",
    updatedAt: "2026-06-03T10:00:00.000Z",
  },
  {
    id: "remaining-seat",
    title: "남은 자리",
    theme: "돌봄",
    minutes: 5,
    cover: ASSETS.hero,
    summary: "누군가 떠난 뒤에도 남아 있는 컵과 의자의 의미를 기록합니다.",
    content: [
      "테이블에는 자주 사람이 아니라 자리가 남습니다. 식은 컵, 접힌 냅킨, 조금 밀려난 의자는 말이 끝난 뒤에도 관계의 윤곽을 붙잡고 있습니다.",
      "남은 자리는 결핍만을 뜻하지 않습니다. 그것은 누군가가 있었음을 증언하고, 다시 올 수 있는 가능성을 열어두며, 떠난 사람을 완전히 사건으로만 만들지 않는 방식입니다.",
      "우리는 때때로 사람을 붙잡는 대신 자리를 지켜야 합니다. 돌봄은 채우는 일만이 아니라, 비어 있음이 모욕당하지 않도록 조용히 남겨두는 일이기도 합니다.",
    ],
    subscriberOnlyFrom: null,
    paywallMessage: "",
    published: true,
    createdAt: "2026-06-04T10:00:00.000Z",
    updatedAt: "2026-06-04T10:00:00.000Z",
  },
  {
    id: "rest-without-guilt",
    title: "휴식의 권리",
    theme: "속도",
    minutes: 8,
    cover: ASSETS.hero,
    summary: "성과의 언어가 휴식의 윤리를 어떻게 훼손하는지 검토하는 파일럿 에세이입니다.",
    content: [
      "휴식은 언제부터 생산을 위한 충전으로만 설명되기 시작했을까요. 우리는 쉬기 위해 쉬는 것이 아니라, 더 잘 일하기 위해 쉬어야 한다고 배웁니다.",
      "이 언어는 휴식의 권리를 은근히 훼손합니다. 아무것도 하지 않는 시간이 삶을 삶으로 남겨두는 최소 조건이라는 사실을 지우고, 모든 쉼을 미래의 성과로 환전하려 듭니다.",
      "식은 커피 앞에 앉는 일은 그 환전을 잠시 멈추는 일입니다. 효율의 표정으로 말하지 않는 시간, 설명하지 않아도 되는 피로, 다시 뜨거워질 필요 없는 존재를 인정하는 일입니다.",
    ],
    subscriberOnlyFrom: 1,
    paywallMessage: "구독하면 휴식의 윤리를 다룬 전체 글을 읽을 수 있습니다.",
    published: true,
    createdAt: "2026-06-01T10:00:00.000Z",
    updatedAt: "2026-06-01T10:00:00.000Z",
  },
];

const passwordHash = (password, salt = crypto.randomBytes(16).toString("hex")) => {
  const hash = crypto.scryptSync(String(password), salt, 64).toString("hex");
  return `${salt}:${hash}`;
};

const verifyPassword = (password, stored) => {
  const [salt, expected] = String(stored || "").split(":");
  if (!salt || !expected) return false;
  const actual = crypto.scryptSync(String(password), salt, 64);
  const expectedBuffer = Buffer.from(expected, "hex");
  return expectedBuffer.length === actual.length && crypto.timingSafeEqual(actual, expectedBuffer);
};

const seedAccounts = () => [
  {
    id: "acct-admin",
    name: "관리자",
    email: "admin@coldcoffee.lab",
    role: "admin",
    passwordHash: passwordHash("admin123", "seed-admin-salt"),
    subscribed: true,
    paymentMethods: [{ id: "pm-admin", label: "운영 카드", brand: "Demo", last4: "0000", createdAt: "2026-06-01T09:00:00.000Z" }],
    scraps: ["temperature-public-sphere"],
    createdAt: "2026-06-01T09:00:00.000Z",
  },
  {
    id: "acct-subscriber",
    name: "구독자 수연",
    email: "subscriber@coldcoffee.lab",
    role: "subscriber",
    passwordHash: passwordHash("sub123", "seed-sub-salt"),
    subscribed: true,
    paymentMethods: [{ id: "pm-sub", label: "개인 카드", brand: "Demo", last4: "1234", createdAt: "2026-06-01T09:00:00.000Z" }],
    scraps: ["delivered-time-labor", "solitude-not-failure"],
    createdAt: "2026-06-01T09:00:00.000Z",
  },
  {
    id: "acct-user",
    name: "일반 유저 민재",
    email: "user@coldcoffee.lab",
    role: "user",
    passwordHash: passwordHash("user123", "seed-user-salt"),
    subscribed: false,
    paymentMethods: [],
    scraps: [],
    createdAt: "2026-06-01T09:00:00.000Z",
  },
];

const DEFAULT_STORE = {
  accounts: seedAccounts(),
  sessions: [],
  posts: DEFAULT_POSTS,
  subscribers: [
    {
      id: "sub-pilot-01",
      accountId: "acct-subscriber",
      name: "구독자 수연",
      email: "subscriber@coldcoffee.lab",
      interests: ["온도", "노동"],
      joinedAt: "2026-05-08T09:00:00.000Z",
      lastSentAt: "2026-05-27T09:30:00.000Z",
    },
    {
      id: "sub-pilot-02",
      name: "정다원",
      email: "dawon@example.com",
      interests: ["도구", "돌봄"],
      joinedAt: "2026-05-14T12:10:00.000Z",
      lastSentAt: "",
    },
  ],
  comments: {
    "temperature-public-sphere": [
      {
        id: "comment-01",
        author: "구독자 수연",
        body: "뜨거운 말이 판단으로 식어가는 예의라는 문장이 좋네요.",
        createdAt: "2026-05-28T10:00:00.000Z",
      },
    ],
  },
  sendLogs: [],
};

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".webp": "image/webp",
};

let writeQueue = Promise.resolve();

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const calculateReadingMinutes = (content) => {
  const text = (Array.isArray(content) ? content.join("\n") : String(content || "")).replace(/\s+/g, "");
  return Math.max(1, Math.min(60, Math.ceil(text.length / 450)));
};

const normalizePost = (post) => {
  const content = Array.isArray(post.content)
    ? post.content.map((paragraph) => cleanText(paragraph, 3000)).filter(Boolean)
    : String(post.content || "")
        .split(/\n{2,}/)
        .map((paragraph) => cleanText(paragraph, 3000))
        .filter(Boolean);

  return {
    id: cleanId(post.id) || crypto.randomUUID(),
    title: cleanText(post.title, 160) || "제목 없는 글",
    theme: cleanText(post.theme, 40) || "온도",
    minutes: calculateReadingMinutes(content),
    cover: cleanText(post.cover, 240) || ASSETS.hero,
    summary: cleanText(post.summary, 300),
    content,
    subscriberOnlyFrom: post.subscriberOnlyFrom === null || post.subscriberOnlyFrom === "" ? null : Math.max(0, Number(post.subscriberOnlyFrom) || 0),
    paywallMessage: cleanText(post.paywallMessage, 180),
    published: post.published !== false,
    createdAt: post.createdAt || new Date().toISOString(),
    updatedAt: post.updatedAt || new Date().toISOString(),
  };
};

const normalizeAccount = (account) => ({
  id: account.id || crypto.randomUUID(),
  name: cleanText(account.name, 80) || "사용자",
  email: cleanText(account.email, 180).toLowerCase(),
  role: ["admin", "subscriber", "user"].includes(account.role) ? account.role : "user",
  passwordHash: account.passwordHash || passwordHash("password123"),
  subscribed: Boolean(account.subscribed || account.role === "admin" || account.role === "subscriber"),
  paymentMethods: Array.isArray(account.paymentMethods) ? account.paymentMethods.map(normalizePaymentMethod) : [],
  scraps: Array.isArray(account.scraps) ? [...new Set(account.scraps.map(cleanId).filter(Boolean))] : [],
  createdAt: account.createdAt || new Date().toISOString(),
});

const normalizePaymentMethod = (method) => ({
  id: method.id || crypto.randomUUID(),
  label: cleanText(method.label, 80) || "결제수단",
  brand: cleanText(method.brand, 40) || "Demo",
  last4: String(method.last4 || "").replace(/\D/g, "").slice(-4).padStart(4, "0"),
  createdAt: method.createdAt || new Date().toISOString(),
});

const normalizeStore = (store) => ({
  accounts: Array.isArray(store.accounts) && store.accounts.length ? store.accounts.map(normalizeAccount) : seedAccounts(),
  sessions: Array.isArray(store.sessions) ? store.sessions : [],
  posts: Array.isArray(store.posts) && store.posts.length ? store.posts.map(normalizePost) : DEFAULT_POSTS,
  subscribers: Array.isArray(store.subscribers) ? store.subscribers : [],
  comments: store.comments && typeof store.comments === "object" ? store.comments : {},
  sendLogs: Array.isArray(store.sendLogs) ? store.sendLogs : [],
});

const ensureStore = async () => {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(STORE_FILE);
  } catch {
    await fs.writeFile(STORE_FILE, `${JSON.stringify(DEFAULT_STORE, null, 2)}\n`);
  }
};

const readStore = async () => {
  await ensureStore();
  const raw = await fs.readFile(STORE_FILE, "utf8");
  return normalizeStore(JSON.parse(raw));
};

const writeStore = async (store) => {
  await fs.mkdir(path.dirname(STORE_FILE), { recursive: true });
  await fs.writeFile(STORE_FILE, `${JSON.stringify(normalizeStore(store), null, 2)}\n`);
};

const updateStore = async (updater) => {
  writeQueue = writeQueue.then(async () => {
    const store = await readStore();
    const updated = normalizeStore((await updater(store)) || store);
    await writeStore(updated);
    return updated;
  });
  return writeQueue;
};

const sendJson = (res, status, payload) => {
  res.writeHead(status, {
    "content-type": "application/json; charset=utf-8",
    "cache-control": "no-store",
  });
  res.end(JSON.stringify(payload));
};

const readBody = (req) =>
  new Promise((resolve, reject) => {
    let raw = "";
    req.on("data", (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) {
        reject(new Error("요청 본문이 너무 큽니다."));
        req.destroy();
      }
    });
    req.on("end", () => {
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch {
        reject(new Error("JSON 형식이 올바르지 않습니다."));
      }
    });
    req.on("error", reject);
  });

const cleanText = (value, maxLength) => String(value || "").trim().slice(0, maxLength);
const cleanId = (value) => cleanText(value, 140).replace(/[^a-zA-Z0-9_-]/g, "");
const isEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || ""));

const publicAccount = (account) =>
  account
    ? {
        id: account.id,
        name: account.name,
        email: account.email,
        role: account.role,
        subscribed: account.subscribed,
        paymentMethods: account.paymentMethods,
        scraps: account.scraps,
      }
    : null;

const getAuthToken = (req) => {
  const header = req.headers.authorization || "";
  if (header.startsWith("Bearer ")) return header.slice(7);
  return req.headers["x-session-token"] || "";
};

const getSessionAccount = (store, req) => {
  const token = getAuthToken(req);
  if (!token) return null;
  const session = store.sessions.find((item) => item.token === token && new Date(item.expiresAt).getTime() > Date.now());
  if (!session) return null;
  return store.accounts.find((account) => account.id === session.accountId) || null;
};

const requireAccount = (store, req, res) => {
  const account = getSessionAccount(store, req);
  if (!account) {
    sendJson(res, 401, { ok: false, error: "로그인이 필요합니다." });
    return null;
  }
  return account;
};

const requireAdminAccount = (store, req, res) => {
  const account = requireAccount(store, req, res);
  if (!account) return null;
  if (account.role !== "admin") {
    sendJson(res, 403, { ok: false, error: "관리자 계정만 사용할 수 있습니다." });
    return null;
  }
  return account;
};

const canSeeFullPost = (account) => Boolean(account && (account.role === "admin" || account.subscribed));

const publicPost = (post, account) => {
  const fullAccess = canSeeFullPost(account);
  const hasBlind = Number.isInteger(post.subscriberOnlyFrom) && post.subscriberOnlyFrom >= 0 && post.subscriberOnlyFrom < post.content.length;
  const visibleContent = fullAccess || !hasBlind ? post.content : post.content.slice(0, post.subscriberOnlyFrom);
  return {
    ...post,
    content: visibleContent,
    fullContent: fullAccess || !hasBlind,
    hasBlind,
    hiddenParagraphCount: hasBlind && !fullAccess ? post.content.length - visibleContent.length : 0,
  };
};

const isAdmin = (req) => !ADMIN_TOKEN || req.headers["x-admin-token"] === ADMIN_TOKEN;

const publicState = (store, req) => {
  const account = getSessionAccount(store, req);
  const canSeePrivate = account?.role === "admin" || (Boolean(ADMIN_TOKEN) && isAdmin(req));
  return {
    ok: true,
    me: publicAccount(account),
    posts: store.posts.filter((post) => post.published || account?.role === "admin").map((post) => publicPost(post, account)),
    subscriberCount: store.subscribers.length,
    subscribers: canSeePrivate ? store.subscribers : [],
    comments: store.comments,
    sendLogs: canSeePrivate
      ? store.sendLogs
      : store.sendLogs.map(({ id, subject, count, sentAt, sent, provider }) => ({
          id,
          subject,
          count,
          sentAt,
          sent,
          provider,
        })),
    adminRequired: Boolean(ADMIN_TOKEN),
  };
};

const syncSubscriber = (store, account, interests = []) => {
  const existing = store.subscribers.find((subscriber) => subscriber.email.toLowerCase() === account.email.toLowerCase());
  if (existing) {
    existing.accountId = account.id;
    existing.name = account.name;
    existing.interests = interests.length ? interests : existing.interests || [];
    return;
  }
  store.subscribers.unshift({
    id: crypto.randomUUID(),
    accountId: account.id,
    name: account.name,
    email: account.email,
    interests,
    joinedAt: new Date().toISOString(),
    lastSentAt: "",
  });
};

const removeSubscriber = (store, account) => {
  store.subscribers = store.subscribers.filter((subscriber) => subscriber.email.toLowerCase() !== account.email.toLowerCase());
};

const postToResend = (payload) =>
  new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request(
      {
        hostname: "api.resend.com",
        path: "/emails",
        method: "POST",
        headers: {
          authorization: `Bearer ${RESEND_API_KEY}`,
          "content-type": "application/json",
          "content-length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let raw = "";
        res.on("data", (chunk) => {
          raw += chunk;
        });
        res.on("end", () => {
          const parsed = raw ? JSON.parse(raw) : {};
          if (res.statusCode >= 200 && res.statusCode < 300) {
            resolve(parsed);
            return;
          }
          reject(new Error(parsed.message || `메일 API 오류: ${res.statusCode}`));
        });
      },
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });

const sendNewsletter = async ({ subject, body, subscribers }) => {
  if (!RESEND_API_KEY) return { sent: false, provider: "simulation" };
  if (!NEWSLETTER_FROM) throw new Error("NEWSLETTER_FROM 환경변수가 필요합니다.");

  const recipients = subscribers.map((subscriber) => subscriber.email).filter(Boolean);
  if (!recipients.length) return { sent: false, provider: "resend", skipped: true };

  const html = body
    .split(/\n{2,}/)
    .map((paragraph) => `<p>${escapeHtml(paragraph).replaceAll("\n", "<br>")}</p>`)
    .join("");

  await postToResend({ from: NEWSLETTER_FROM, to: recipients, subject, text: body, html });
  return { sent: true, provider: "resend" };
};

const handleApi = async (req, res, url) => {
  if (url.pathname === "/api/health" && req.method === "GET") {
    sendJson(res, 200, { ok: true, service: "cold-coffee-lab" });
    return true;
  }

  if (url.pathname === "/api/state" && req.method === "GET") {
    const store = await readStore();
    sendJson(res, 200, publicState(store, req));
    return true;
  }

  if (url.pathname === "/api/auth/login" && req.method === "POST") {
    const body = await readBody(req);
    const email = cleanText(body.email, 180).toLowerCase();
    const password = String(body.password || "");
    const store = await updateStore((current) => {
      current.sessions = current.sessions.filter((session) => new Date(session.expiresAt).getTime() > Date.now());
      return current;
    });
    const account = store.accounts.find((item) => item.email.toLowerCase() === email);
    if (!account || !verifyPassword(password, account.passwordHash)) {
      sendJson(res, 401, { ok: false, error: "이메일 또는 비밀번호가 맞지 않습니다." });
      return true;
    }
    const token = crypto.randomBytes(32).toString("hex");
    const expiresAt = new Date(Date.now() + 1000 * 60 * 60 * 24 * 14).toISOString();
    const updated = await updateStore((current) => {
      current.sessions.push({ token, accountId: account.id, createdAt: new Date().toISOString(), expiresAt });
      return current;
    });
    const freshAccount = updated.accounts.find((item) => item.id === account.id);
    sendJson(res, 200, { ok: true, token, me: publicAccount(freshAccount), state: publicState(updated, { ...req, headers: { ...req.headers, authorization: `Bearer ${token}` } }) });
    return true;
  }

  if (url.pathname === "/api/auth/logout" && req.method === "POST") {
    const token = getAuthToken(req);
    await updateStore((current) => {
      current.sessions = current.sessions.filter((session) => session.token !== token);
      return current;
    });
    sendJson(res, 200, { ok: true });
    return true;
  }

  if (url.pathname === "/api/me" && req.method === "GET") {
    const store = await readStore();
    const account = requireAccount(store, req, res);
    if (!account) return true;
    sendJson(res, 200, { ok: true, me: publicAccount(account) });
    return true;
  }

  if (url.pathname === "/api/me/payment-methods" && req.method === "POST") {
    const body = await readBody(req);
    const before = await readStore();
    if (!requireAccount(before, req, res)) return true;
    const store = await updateStore((current) => {
      const account = getSessionAccount(current, req);
      account.paymentMethods.unshift(
        normalizePaymentMethod({
          label: cleanText(body.label, 80),
          brand: cleanText(body.brand || "Demo", 40),
          last4: body.last4,
          createdAt: new Date().toISOString(),
        }),
      );
      return current;
    });
    const account = getSessionAccount(store, req);
    sendJson(res, 200, { ok: true, me: publicAccount(account) });
    return true;
  }

  if (url.pathname === "/api/me/subscription" && req.method === "POST") {
    const body = await readBody(req);
    const before = await readStore();
    if (!requireAccount(before, req, res)) return true;
    const store = await updateStore((current) => {
      const account = getSessionAccount(current, req);
      account.subscribed = true;
      if (account.role === "user") account.role = "subscriber";
      syncSubscriber(current, account, Array.isArray(body.interests) ? body.interests.map((item) => cleanText(item, 30)).filter(Boolean) : ["온도"]);
      return current;
    });
    const account = getSessionAccount(store, req);
    sendJson(res, 200, { ok: true, me: publicAccount(account), state: publicState(store, req) });
    return true;
  }

  if (url.pathname === "/api/me/subscription" && req.method === "DELETE") {
    const before = await readStore();
    if (!requireAccount(before, req, res)) return true;
    const store = await updateStore((current) => {
      const account = getSessionAccount(current, req);
      if (account.role !== "admin") account.role = "user";
      account.subscribed = account.role === "admin";
      removeSubscriber(current, account);
      return current;
    });
    const account = getSessionAccount(store, req);
    sendJson(res, 200, { ok: true, me: publicAccount(account), state: publicState(store, req) });
    return true;
  }

  if (url.pathname.startsWith("/api/me/scraps/")) {
    const postId = cleanId(url.pathname.replace("/api/me/scraps/", ""));
    const before = await readStore();
    if (!requireAccount(before, req, res)) return true;
    const store = await updateStore((current) => {
      const account = getSessionAccount(current, req);
      if (!current.posts.some((post) => post.id === postId)) return current;
      if (req.method === "POST" && !account.scraps.includes(postId)) account.scraps.push(postId);
      if (req.method === "DELETE") account.scraps = account.scraps.filter((id) => id !== postId);
      return current;
    });
    const account = getSessionAccount(store, req);
    sendJson(res, 200, { ok: true, me: publicAccount(account) });
    return true;
  }

  if (url.pathname === "/api/subscribers" && req.method === "POST") {
    const body = await readBody(req);
    const email = cleanText(body.email, 180).toLowerCase();
    const name = cleanText(body.name || "구독자", 80) || "구독자";
    const interests = Array.isArray(body.interests) ? body.interests.map((item) => cleanText(item, 30)).filter(Boolean) : [];

    if (!isEmail(email)) {
      sendJson(res, 422, { ok: false, error: "이메일 형식이 올바르지 않습니다." });
      return true;
    }

    let updated = false;
    const store = await updateStore((current) => {
      const existing = current.subscribers.find((subscriber) => subscriber.email.toLowerCase() === email);
      if (existing) {
        existing.name = name;
        existing.interests = interests.length ? interests : existing.interests;
        updated = true;
      } else {
        current.subscribers.unshift({
          id: crypto.randomUUID(),
          name,
          email,
          interests,
          joinedAt: new Date().toISOString(),
          lastSentAt: "",
        });
      }
      return current;
    });

    sendJson(res, 200, {
      ok: true,
      updated,
      subscriberCount: store.subscribers.length,
      subscribers: isAdmin(req) ? store.subscribers : [],
    });
    return true;
  }

  if (url.pathname === "/api/comments" && req.method === "POST") {
    const body = await readBody(req);
    const postId = cleanId(body.postId);
    const author = cleanText(body.author || "익명", 80) || "익명";
    const commentBody = cleanText(body.body, 1000);

    if (!postId || !commentBody) {
      sendJson(res, 422, { ok: false, error: "댓글에 필요한 값이 비어 있습니다." });
      return true;
    }

    const store = await updateStore((current) => {
      current.comments[postId] = current.comments[postId] || [];
      current.comments[postId].push({
        id: crypto.randomUUID(),
        author,
        body: commentBody,
        createdAt: new Date().toISOString(),
      });
      return current;
    });

    sendJson(res, 200, { ok: true, comments: store.comments });
    return true;
  }

  if (url.pathname === "/api/posts" && req.method === "POST") {
    const body = await readBody(req);
    const before = await readStore();
    if (!requireAdminAccount(before, req, res)) return true;
    const store = await updateStore((current) => {
      const post = normalizePost({
        ...body,
        id: cleanId(body.id) || crypto.randomUUID(),
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
      current.posts.unshift(post);
      return current;
    });
    sendJson(res, 200, { ok: true, state: publicState(store, req) });
    return true;
  }

  if (url.pathname.startsWith("/api/posts/")) {
    const postId = cleanId(url.pathname.replace("/api/posts/", ""));
    if (req.method === "PUT") {
      const body = await readBody(req);
      const before = await readStore();
      if (!requireAdminAccount(before, req, res)) return true;
      const store = await updateStore((current) => {
        const index = current.posts.findIndex((post) => post.id === postId);
        if (index < 0) return current;
        current.posts[index] = normalizePost({
          ...current.posts[index],
          ...body,
          id: postId,
          updatedAt: new Date().toISOString(),
        });
        return current;
      });
      sendJson(res, 200, { ok: true, state: publicState(store, req) });
      return true;
    }

    if (req.method === "DELETE") {
      const before = await readStore();
      if (!requireAdminAccount(before, req, res)) return true;
      const store = await updateStore((current) => {
        current.posts = current.posts.filter((post) => post.id !== postId);
        delete current.comments[postId];
        current.accounts.forEach((account) => {
          account.scraps = account.scraps.filter((id) => id !== postId);
        });
        return current;
      });
      sendJson(res, 200, { ok: true, state: publicState(store, req) });
      return true;
    }
  }

  if (url.pathname === "/api/newsletter/send" && req.method === "POST") {
    const before = await readStore();
    if (!requireAdminAccount(before, req, res)) return true;

    const body = await readBody(req);
    const subject = cleanText(body.subject, 160);
    const newsletterBody = cleanText(body.body, 8000);

    if (!subject || !newsletterBody) {
      sendJson(res, 422, { ok: false, error: "제목과 본문을 입력하세요." });
      return true;
    }

    const result = await sendNewsletter({ subject, body: newsletterBody, subscribers: before.subscribers });
    const sentAt = new Date().toISOString();
    const store = await updateStore((current) => {
      current.sendLogs.unshift({
        id: crypto.randomUUID(),
        subject,
        body: newsletterBody,
        count: current.subscribers.length,
        sentAt,
        sent: result.sent,
        provider: result.provider,
      });
      current.subscribers = current.subscribers.map((subscriber) => ({ ...subscriber, lastSentAt: sentAt }));
      return current;
    });

    sendJson(res, 200, {
      ok: true,
      count: store.subscribers.length,
      sent: result.sent,
      provider: result.provider,
      state: publicState(store, req),
    });
    return true;
  }

  return false;
};

const serveStatic = async (req, res, url) => {
  const pathname = decodeURIComponent(url.pathname);
  const allowed =
    pathname === "/" ||
    pathname === "/index.html" ||
    pathname === "/my.html" ||
    pathname === "/styles.css" ||
    pathname === "/app.js" ||
    pathname.startsWith("/assets/");

  if (!allowed) {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
    return;
  }

  const filePath = pathname === "/" ? path.join(ROOT, "index.html") : path.join(ROOT, pathname);
  if (!filePath.startsWith(ROOT)) {
    res.writeHead(403, { "content-type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  try {
    const data = await fs.readFile(filePath);
    const type = MIME_TYPES[path.extname(filePath)] || "application/octet-stream";
    res.writeHead(200, { "content-type": type, "cache-control": "no-store" });
    res.end(data);
  } catch {
    res.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
};

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || `${HOST}:${PORT}`}`);

  try {
    if (url.pathname.startsWith("/api/")) {
      const handled = await handleApi(req, res, url);
      if (!handled) sendJson(res, 404, { ok: false, error: "API 경로를 찾을 수 없습니다." });
      return;
    }

    await serveStatic(req, res, url);
  } catch (error) {
    sendJson(res, 500, { ok: false, error: error.message || "서버 오류가 발생했습니다." });
  }
});

server.listen(PORT, HOST, () => {
  console.log(`Cold Coffee Lab service running at http://${HOST}:${PORT}`);
});
