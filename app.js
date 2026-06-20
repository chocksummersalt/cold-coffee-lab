const STORAGE_PREFIX = "coldCoffeeLab:v5:";
const API_BASE = "/api";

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
    fullContent: false,
    published: true,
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
    ],
    subscriberOnlyFrom: 1,
    paywallMessage: "구독자는 플랫폼 노동을 다룬 나머지 문단까지 읽을 수 있습니다.",
    fullContent: false,
    published: true,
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
    ],
    subscriberOnlyFrom: 1,
    paywallMessage: "구독하면 플랫폼 노동을 움직이는 보이지 않는 명령을 이어서 읽을 수 있습니다.",
    fullContent: false,
    published: true,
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
      "커피 도구도 그렇고 플랫폼도 그렇습니다. 필터의 모양은 물길을 바꾸고, 추천 알고리즘은 우리의 관심을 바꿉니다.",
    ],
    subscriberOnlyFrom: null,
    paywallMessage: "",
    fullContent: true,
    published: true,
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
      "문제는 고독 자체가 아니라, 고독을 선택할 수 없는 사람들과 고독에서 빠져나올 길을 잃은 사람들을 같은 이름으로 묶어버리는 사회의 게으름입니다.",
    ],
    subscriberOnlyFrom: 2,
    paywallMessage: "마지막 문단은 구독자 전용입니다.",
    fullContent: false,
    published: true,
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
    ],
    subscriberOnlyFrom: 2,
    paywallMessage: "구독자는 돌봄의 느린 리듬을 다룬 마지막 문단까지 읽을 수 있습니다.",
    fullContent: false,
    published: true,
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
    fullContent: true,
    published: true,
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
    ],
    subscriberOnlyFrom: 1,
    paywallMessage: "구독하면 휴식의 윤리를 다룬 전체 글을 읽을 수 있습니다.",
    fullContent: false,
    published: true,
  },
];

const NOTICES = [
  {
    title: "회원제 파일럿",
    body: "로그인하면 계정 속성에 따라 스크랩, 구독자 전용 문단, 관리자 글 관리 기능이 달라집니다.",
  },
  {
    title: "결제수단 안내",
    body: "이 MVP는 실제 카드번호를 저장하지 않고 테스트용 결제수단 메타데이터만 저장합니다.",
  },
];

const SAMPLE_ACCOUNTS = [
  ["관리자", "admin@coldcoffee.lab", "admin123"],
  ["구독자", "subscriber@coldcoffee.lab", "sub123"],
  ["일반", "user@coldcoffee.lab", "user123"],
];

const MY_VIEWS = [
  { id: "account", label: "계정" },
  { id: "scraps", label: "스크랩" },
  { id: "payment", label: "결제수단" },
  { id: "subscription", label: "구독" },
  { id: "admin", label: "관리자" },
];

const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

const state = {
  filter: "전체",
  posts: DEFAULT_POSTS,
  subscribers: [],
  subscriberCount: 0,
  comments: {},
  sendLogs: [],
  apiOnline: false,
  token: localStorage.getItem(`${STORAGE_PREFIX}sessionToken`) || "",
  me: null,
  editingPostId: "",
  myView: "account",
};

let motionObserver = null;

const dateFormatter = new Intl.DateTimeFormat("ko-KR", { month: "short", day: "numeric" });
const timeFormatter = new Intl.DateTimeFormat("ko-KR", {
  month: "short",
  day: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

const uid = () =>
  window.crypto?.randomUUID ? window.crypto.randomUUID() : `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;

const saveLocal = (key, value) => {
  localStorage.setItem(`${STORAGE_PREFIX}${key}`, JSON.stringify(value));
};

const loadLocal = (key, fallback) => {
  const raw = localStorage.getItem(`${STORAGE_PREFIX}${key}`);
  if (!raw) {
    saveLocal(key, fallback);
    return fallback;
  }

  try {
    return JSON.parse(raw);
  } catch {
    saveLocal(key, fallback);
    return fallback;
  }
};

const requestJson = async (path, options = {}) => {
  const headers = { Accept: "application/json" };
  if (options.body) headers["Content-Type"] = "application/json";
  if (state.token) headers.Authorization = `Bearer ${state.token}`;

  const response = await fetch(`${API_BASE}${path}`, {
    method: options.method || "GET",
    headers,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const payload = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(payload.error || "요청을 처리하지 못했습니다.");
  return payload;
};

const applyRemoteState = (payload) => {
  const remote = payload.state || payload;
  state.apiOnline = true;
  state.me = remote.me ?? payload.me ?? state.me;
  state.posts = remote.posts || state.posts;
  state.subscribers = remote.subscribers || [];
  state.subscriberCount = remote.subscriberCount ?? state.subscribers.length;
  state.comments = remote.comments || {};
  state.sendLogs = remote.sendLogs || [];
};

const pullServerState = async () => {
  const payload = await requestJson("/state");
  applyRemoteState(payload);
  renderAll();
  return payload;
};

const escapeHtml = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");

const showToast = (message) => {
  const toast = $("#toast");
  if (!toast) return;
  toast.textContent = message;
  toast.classList.add("is-visible");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("is-visible"), 3000);
};

const roleLabel = (role) =>
  ({
    admin: "관리자",
    subscriber: "구독자",
    user: "일반 계정",
  })[role] || "방문자";

const hasFullAccess = () => Boolean(state.me && (state.me.role === "admin" || state.me.subscribed));
const isScrapped = (postId) => Boolean(state.me?.scraps?.includes(postId));

const getPost = (id) => state.posts.find((post) => post.id === id);

const visiblePost = (post) => {
  if (!post) return null;
  if (post.fullContent === false) return post;
  const blindIndex = Number.isInteger(post.subscriberOnlyFrom) ? post.subscriberOnlyFrom : null;
  const hasBlind = blindIndex !== null && blindIndex >= 0 && blindIndex < post.content.length;
  if (!hasBlind || hasFullAccess()) return { ...post, fullContent: true, hiddenParagraphCount: 0 };
  return {
    ...post,
    content: post.content.slice(0, blindIndex),
    fullContent: false,
    hiddenParagraphCount: post.content.length - blindIndex,
  };
};

const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const prepareMotion = (scope = document) => {
  if (prefersReducedMotion()) return;

  if (!motionObserver && "IntersectionObserver" in window) {
    motionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          motionObserver.unobserve(entry.target);
        });
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    );
  }

  const targets = $$(
    ".theme-card, .post-card, .bridge-section, .subscribe-panel, .desk-panel, .my-card, .site-footer",
    scope,
  );

  targets.forEach((target, index) => {
    if (target.dataset.motionReady) return;
    target.dataset.motionReady = "true";
    target.style.setProperty("--motion-delay", `${Math.min(index * 70, 280)}ms`);
    target.classList.add("reveal-ready");
    if (motionObserver) motionObserver.observe(target);
    else target.classList.add("is-visible");
  });
};

const filteredPosts = () => {
  const visible = state.me?.role === "admin" ? state.posts : state.posts.filter((post) => post.published !== false);
  return state.filter === "전체" ? visible : visible.filter((post) => post.theme === state.filter);
};

const renderFilters = () => {
  const filterTabs = $("#filterTabs");
  if (!filterTabs) return;
  const themes = ["전체", ...new Set(state.posts.map((post) => post.theme))];
  filterTabs.innerHTML = themes
    .map(
      (theme) => `
        <button type="button" class="${theme === state.filter ? "is-active" : ""}" data-filter="${theme}">
          ${theme}
        </button>
      `,
    )
    .join("");
};

const renderPosts = () => {
  const postsGrid = $("#postsGrid");
  if (!postsGrid) return;
  postsGrid.innerHTML = filteredPosts()
    .map((post) => {
      const locked = post.fullContent === false || (!hasFullAccess() && Number.isInteger(post.subscriberOnlyFrom));
      return `
        <article class="post-card">
          <img src="${post.cover}" alt="${escapeHtml(post.title)} 대표 이미지" />
          <div class="post-body">
            <div class="post-meta">
              <span>${escapeHtml(post.theme)}</span>
              <span>${post.minutes} min read</span>
              ${locked ? '<span class="lock-badge">구독자 전용 문단</span>' : ""}
              ${post.published === false ? "<span>비공개</span>" : ""}
            </div>
            <h3>${escapeHtml(post.title)}</h3>
            <p>${escapeHtml(post.summary)}</p>
          </div>
          <div class="post-actions">
            <button class="text-button" type="button" data-open-post="${post.id}">
              읽기
              <svg aria-hidden="true"><use href="#icon-arrow-right" /></svg>
            </button>
            <button class="text-button" type="button" data-scrap-post="${post.id}">
              ${isScrapped(post.id) ? "스크랩됨" : "스크랩"}
            </button>
            <span class="comment-count">${state.comments[post.id]?.length || 0} comments</span>
          </div>
          ${
            state.me?.role === "admin"
              ? `<div class="admin-post-actions">
                  <button class="text-button" type="button" data-edit-post="${post.id}">수정</button>
                  <button class="text-button danger-button" type="button" data-delete-post="${post.id}">삭제</button>
                </div>`
              : ""
          }
        </article>
      `;
    })
    .join("");
  prepareMotion(postsGrid);
};

const renderMetrics = () => {
  const metricsGrid = $("#metricsGrid");
  if (!metricsGrid) return;
  const totalComments = Object.values(state.comments).reduce((sum, comments) => sum + comments.length, 0);
  metricsGrid.innerHTML = [
    ["글", state.posts.length],
    ["구독자", state.subscriberCount || state.subscribers.length],
    ["댓글", totalComments],
  ]
    .map(
      ([label, value]) => `
        <div class="metric">
          <strong>${value}</strong>
          <span>${label}</span>
        </div>
      `,
    )
    .join("");
};

const renderNotices = () => {
  const noticeList = $("#noticeList");
  if (!noticeList) return;
  const logs = state.sendLogs
    .slice(0, 2)
    .map(
      (log) => `
        <div class="send-log">
          <strong>${escapeHtml(log.subject)}</strong>
          <p>${timeFormatter.format(new Date(log.sentAt))} · ${log.count}명에게 ${log.sent ? "발송" : "발송 시뮬레이션"}</p>
        </div>
      `,
    )
    .join("");

  noticeList.innerHTML = `${NOTICES.map(
    (notice) => `
      <div class="notice-item">
        <strong>${notice.title}</strong>
        <p>${notice.body}</p>
      </div>
    `,
  ).join("")}${logs}`;
};

const renderSubscribers = () => {
  const subscriberList = $("#subscriberList");
  if (!subscriberList) return;
  if (state.apiOnline && state.me?.role !== "admin" && !state.subscribers.length) {
    subscriberList.innerHTML = '<p class="empty-result">관리자 계정으로 로그인하면 구독자 이메일 목록을 볼 수 있습니다.</p>';
    return;
  }

  if (!state.subscribers.length) {
    subscriberList.innerHTML = '<p class="empty-result">아직 구독자가 없습니다.</p>';
    return;
  }

  subscriberList.innerHTML = state.subscribers
    .map(
      (subscriber) => `
        <div class="subscriber-item">
          <strong>${escapeHtml(subscriber.name || "이름 없음")}</strong>
          <p>${escapeHtml(subscriber.email)}</p>
          <p>${(subscriber.interests || []).join(", ") || "관심 주제 없음"} · ${dateFormatter.format(new Date(subscriber.joinedAt))}</p>
        </div>
      `,
    )
    .join("");
};

const renderRoleSwitcher = () => {
  const roleSwitcher = $("#roleSwitcher");
  if (!roleSwitcher) return;
  const roles = [
    ["guest", "방문자"],
    ["user", "일반"],
    ["subscriber", "구독자"],
    ["admin", "관리자"],
  ];

  roleSwitcher.innerHTML = roles
    .map(
      ([role, label]) => `
        <button type="button" class="${(state.me?.role || "guest") === role ? "is-active" : ""}" disabled>
          ${label}
        </button>
      `,
    )
    .join("");

  const composeForm = $("#composeForm");
  if (!composeForm) return;
  composeForm.querySelectorAll("input, textarea, button").forEach((control) => {
    control.disabled = state.me?.role !== "admin";
  });
  composeForm.classList.toggle("is-disabled", state.me?.role !== "admin");
};

const renderSearchResults = (query = "") => {
  const searchResults = $("#searchResults");
  if (!searchResults) return;
  const normalized = query.trim().toLowerCase();
  const staticItems = [
    {
      title: "식은 커피 연구소",
      label: "홈",
      description: "연구소 소개와 뉴스레터 파일럿",
      href: "#top",
      terms: "식은 커피 연구소 홈 소개 뉴스레터",
    },
    {
      title: "마이 메뉴",
      label: "계정",
      description: "로그인, 결제수단, 스크랩, 구독 관리",
      href: "my.html#account",
      terms: "my 로그인 결제수단 스크랩 구독",
    },
  ];

  const postItems = state.posts.map((post) => ({
    title: post.title,
    label: post.theme,
    description: post.summary,
    href: `post:${post.id}`,
    terms: `${post.theme} ${(post.content || []).join(" ")}`,
  }));

  const items = [...staticItems, ...postItems];
  const matches = normalized
    ? items.filter((item) => `${item.title} ${item.label} ${item.description} ${item.terms}`.toLowerCase().includes(normalized))
    : items;

  searchResults.innerHTML = matches.length
    ? matches
        .map(
          (item) => `
            <a class="result-link" href="${item.href}" data-search-result>
              <strong>${escapeHtml(item.title)} · ${escapeHtml(item.label)}</strong>
              <span>${escapeHtml(item.description)}</span>
            </a>
          `,
        )
        .join("")
    : '<p class="empty-result">맞는 결과가 아직 없습니다.</p>';
};

const isMyPage = () => Boolean($("#mySubnav"));

const availableMyViews = () => MY_VIEWS.filter((view) => view.id !== "admin" || state.me?.role === "admin");

const normalizeMyView = (view) => (availableMyViews().some((item) => item.id === view) ? view : "account");

const renderMySubnav = () => {
  const subnav = $("#mySubnav");
  if (!subnav) return;

  state.myView = normalizeMyView((location.hash || "#account").replace("#", "") || state.myView);
  subnav.innerHTML = availableMyViews()
    .map(
      (view) => `
        <button type="button" class="${state.myView === view.id ? "is-active" : ""}" data-my-view="${view.id}">
          ${view.label}
        </button>
      `,
    )
    .join("");
};

const renderLoginCard = () => `
  <article class="my-card login-card">
    <h3>로그인</h3>
    <p>계정에 저장된 역할에 따라 관리자, 구독자, 일반 유저 기능이 자동으로 열립니다.</p>
    <form class="login-form" id="loginForm">
      <label>
        이메일
        <input name="email" type="email" placeholder="user@coldcoffee.lab" required />
      </label>
      <label>
        비밀번호
        <input name="password" type="password" placeholder="비밀번호" required />
      </label>
      <button class="primary-button" type="submit">로그인</button>
    </form>
    <div class="sample-account-list">
      ${SAMPLE_ACCOUNTS.map(
        ([label, email, password]) => `
          <button class="text-button" type="button" data-sample-login="${email}" data-sample-password="${password}">
            ${label} 계정
          </button>
        `,
      ).join("")}
    </div>
    <p class="helper-text">샘플: 관리자 admin123 · 구독자 sub123 · 일반 user123</p>
  </article>
`;

const renderGuestMyCard = () => {
  const messages = {
    account: ["계정", "로그인하면 계정 역할과 멤버십 상태를 확인할 수 있습니다."],
    scraps: ["스크랩", "로그인하면 마음에 드는 글을 스크랩해둘 수 있습니다."],
    payment: ["결제수단", "로그인하면 테스트 결제수단을 등록하고 확인할 수 있습니다."],
    subscription: ["구독", "로그인하면 구독 시작과 구독 취소를 할 수 있습니다."],
    admin: ["관리자", "관리자 계정으로 로그인하면 글 작성, 수정, 삭제 기능이 열립니다."],
  };
  const [title, body] = messages[state.myView] || messages.account;
  return `
    <article class="my-card">
      <h3>${title}</h3>
      <p class="empty-result">${body}</p>
    </article>
  `;
};

const renderAccountCard = () => {
  const scraps = (state.me.scraps || []).map(getPost).filter(Boolean);
  const paymentMethods = state.me.paymentMethods || [];
  return `
    <article class="my-card account-card">
      <div class="account-head">
        <div>
          <p class="eyebrow">${roleLabel(state.me.role)}</p>
          <h3>${escapeHtml(state.me.name)}</h3>
          <p>${escapeHtml(state.me.email)}</p>
        </div>
        <button class="text-button" type="button" data-logout>로그아웃</button>
      </div>
      <div class="account-status">
        <span>${state.me.subscribed ? "구독 중" : "미구독"}</span>
        <span>${paymentMethods.length ? "결제수단 등록됨" : "결제수단 없음"}</span>
        <span>${scraps.length}개 스크랩</span>
      </div>
    </article>
  `;
};

const renderSubscriptionCard = () => {
  const canCancel = state.me.subscribed && state.me.role !== "admin";
  return `
    <article class="my-card subscription-card">
      <h3>구독</h3>
      <div class="account-status">
        <span>${state.me.subscribed ? "구독 중" : "미구독"}</span>
        <span>${hasFullAccess() ? "블라인드 해제" : "일부 문단 제한"}</span>
      </div>
      <p>${state.me.subscribed ? "구독자 전용 문단과 이전 글을 모두 볼 수 있습니다." : "구독을 시작하면 블라인드 문단과 구독자 전용 글을 볼 수 있습니다."}</p>
      <div class="account-actions">
        ${
          state.me.subscribed
            ? `<button class="text-button ${canCancel ? "" : "is-disabled"}" type="button" ${canCancel ? "data-cancel-subscription" : "disabled"}>구독 취소</button>`
            : '<button class="primary-button" type="button" data-start-subscription>구독 시작</button>'
        }
      </div>
      ${state.me.role === "admin" ? '<p class="helper-text">관리자 계정은 운영 권한 때문에 구독 상태가 유지됩니다.</p>' : ""}
    </article>
  `;
};

const renderPaymentCard = () => {
  const paymentMethods = state.me.paymentMethods || [];
  return `
    <article class="my-card">
      <h3>결제수단</h3>
      <p class="helper-text">테스트용입니다. 실제 서비스에서는 카드번호를 직접 저장하지 않고 결제사의 안전한 입력창으로 토큰만 받아야 합니다.</p>
      <form class="payment-form" id="paymentForm">
        <label>
          이름
          <input name="label" type="text" placeholder="개인 카드" required />
        </label>
        <label>
          브랜드
          <input name="brand" type="text" placeholder="Demo / Visa / Master" />
        </label>
        <label>
          마지막 4자리
          <input name="last4" inputmode="numeric" maxlength="4" pattern="[0-9]{4}" placeholder="1234" required />
        </label>
        <button class="primary-button" type="submit">결제수단 등록</button>
      </form>
      <div class="payment-list">
        ${
          paymentMethods.length
            ? paymentMethods
                .map(
                  (method) => `
                    <div class="payment-item">
                      <strong>${escapeHtml(method.label)}</strong>
                      <span>${escapeHtml(method.brand)} · **** ${escapeHtml(method.last4)}</span>
                    </div>
                  `,
                )
                .join("")
            : '<p class="empty-result">등록된 결제수단이 없습니다.</p>'
        }
      </div>
    </article>
  `;
};

const renderScrapCard = () => {
  const scraps = (state.me.scraps || []).map(getPost).filter(Boolean);
  return `
    <article class="my-card">
      <h3>스크랩한 글</h3>
      <div class="scrap-list">
        ${
          scraps.length
            ? scraps
                .map(
                  (post) => `
                    <button class="scrap-item" type="button" data-open-post="${post.id}">
                      <strong>${escapeHtml(post.title)}</strong>
                      <span>${escapeHtml(post.theme)} · ${post.minutes} min read</span>
                    </button>
                  `,
                )
                .join("")
            : '<p class="empty-result">아직 스크랩한 글이 없습니다.</p>'
        }
      </div>
    </article>
  `;
};

const renderAdminCard = () => `
  <article class="my-card admin-editor-card">
    <h3>${state.editingPostId ? "글 수정" : "새 글 올리기"}</h3>
    <form class="post-editor-form" id="postEditorForm">
      <div class="form-grid">
        <label>
          제목
          <input name="title" type="text" required />
        </label>
        <label>
          주제
          <input name="theme" type="text" required />
        </label>
      </div>
      <label>
        요약
        <input name="summary" type="text" required />
      </label>
      <label>
        본문
        <textarea name="content" rows="9" placeholder="문단 사이를 빈 줄로 구분하세요." required></textarea>
      </label>
      <label>
        블라인드 시작 문단
        <input name="subscriberOnlyFrom" type="number" min="0" placeholder="비워두면 전체 공개" />
      </label>
      <label>
        블라인드 문구
        <input name="paywallMessage" type="text" placeholder="구독하면 볼 수 있습니다." />
      </label>
      <label>
        대표 이미지
        <select name="cover">
          <option value="${ASSETS.hero}">커피 작업대</option>
          <option value="${ASSETS.posts}">노트와 커피</option>
          <option value="${ASSETS.members}">멤버 이미지</option>
          <option value="${ASSETS.desk}">뉴스레터 데스크</option>
        </select>
      </label>
      <label class="checkbox-line">
        <input name="published" type="checkbox" checked />
        공개
      </label>
      <div class="button-row">
        <button class="primary-button" type="submit">${state.editingPostId ? "수정 저장" : "글 올리기"}</button>
        ${state.editingPostId ? '<button class="text-button" type="button" data-cancel-edit>수정 취소</button>' : ""}
      </div>
    </form>
    <div class="admin-manage-list">
      ${state.posts
        .map(
          (post) => `
            <div class="admin-list-item">
              <div>
                <strong>${escapeHtml(post.title)}</strong>
                <span>${escapeHtml(post.theme)} · ${post.published === false ? "비공개" : "공개"}</span>
              </div>
              <div class="button-row">
                <button class="text-button" type="button" data-edit-post="${post.id}">수정</button>
                <button class="text-button danger-button" type="button" data-delete-post="${post.id}">삭제</button>
              </div>
            </div>
          `,
        )
        .join("")}
    </div>
  </article>
`;

const renderMyPanel = () => {
  const panel = $("#myPanel");
  if (!panel) return;

  const dedicatedPage = isMyPage();
  renderMySubnav();
  panel.classList.toggle("is-single-view", dedicatedPage);

  if (!state.me) {
    panel.innerHTML = dedicatedPage ? `${renderLoginCard()}${renderGuestMyCard()}` : `${renderLoginCard()}${renderGuestMyCard()}`;
    prepareMotion(panel);
    return;
  }

  const cards = {
    account: renderAccountCard(),
    scraps: renderScrapCard(),
    payment: renderPaymentCard(),
    subscription: renderSubscriptionCard(),
    admin: state.me.role === "admin" ? renderAdminCard() : renderAccountCard(),
  };

  panel.innerHTML = dedicatedPage
    ? cards[normalizeMyView(state.myView)]
    : [cards.account, cards.payment, cards.scraps, state.me.role === "admin" ? cards.admin : ""].join("");

  if (state.editingPostId && $("#postEditorForm", panel)) fillPostEditor(state.editingPostId);
  prepareMotion(panel);
};

const renderAll = () => {
  renderFilters();
  renderPosts();
  renderMetrics();
  renderNotices();
  renderSubscribers();
  renderRoleSwitcher();
  renderSearchResults();
  renderMyPanel();
  prepareMotion();
};

const openPost = (postId) => {
  const rawPost = getPost(postId);
  const post = visiblePost(rawPost);
  if (!post) return;

  const comments = state.comments[post.id] || [];
  const reader = $("#readerDialog");
  reader.innerHTML = `
    <article class="reader-panel">
      <div class="reader-head">
        <div>
          <p class="eyebrow">${escapeHtml(post.theme)} · ${post.minutes} min read</p>
          <h2>${escapeHtml(post.title)}</h2>
        </div>
        <button class="icon-button reader-close" type="button" aria-label="닫기">
          <svg aria-hidden="true"><use href="#icon-close" /></svg>
        </button>
      </div>
      <div class="reader-content">
        ${post.content.map((paragraph) => `<p>${escapeHtml(paragraph)}</p>`).join("")}
        ${
          post.fullContent === false
            ? `<div class="paywall-block">
                <strong>${escapeHtml(post.paywallMessage || "구독하면 볼 수 있습니다.")}</strong>
                <p>${post.hiddenParagraphCount || 1}개 문단이 가려져 있습니다. 구독자 계정으로 로그인하거나 My에서 구독을 시작하세요.</p>
                <a class="primary-button" href="my.html#subscription" data-close-reader>My에서 구독하기</a>
              </div>`
            : ""
        }
      </div>
      <div class="reader-actions">
        <button class="text-button" type="button" data-scrap-post="${post.id}">
          ${isScrapped(post.id) ? "스크랩 해제" : "스크랩"}
        </button>
      </div>
      <section class="comment-form-section" aria-label="댓글">
        <form class="comment-form" data-comment-form="${post.id}">
          <input name="author" type="text" placeholder="이름" value="${escapeHtml(state.me?.name || "")}" required />
          <textarea name="body" placeholder="이 글에 남길 생각" required></textarea>
          <button class="primary-button" type="submit">
            <svg aria-hidden="true"><use href="#icon-check" /></svg>
            <span>댓글 남기기</span>
          </button>
        </form>
      </section>
      <div class="comment-list">
        ${
          comments.length
            ? comments
                .map(
                  (comment) => `
                    <div class="comment-item">
                      <strong>${escapeHtml(comment.author)}</strong>
                      <p>${escapeHtml(comment.body)}</p>
                    </div>
                  `,
                )
                .join("")
            : '<p class="empty-result">아직 댓글이 없습니다.</p>'
        }
      </div>
    </article>
  `;

  if (!reader.open) reader.showModal();
};

const fillPostEditor = (postId) => {
  const post = getPost(postId);
  const form = $("#postEditorForm");
  if (!post || !form) return;
  form.title.value = post.title;
  form.theme.value = post.theme;
  form.summary.value = post.summary;
  form.content.value = (post.content || []).join("\n\n");
  form.subscriberOnlyFrom.value = Number.isInteger(post.subscriberOnlyFrom) ? post.subscriberOnlyFrom : "";
  form.paywallMessage.value = post.paywallMessage || "";
  form.cover.value = post.cover || ASSETS.hero;
  form.published.checked = post.published !== false;
};

const subscribe = async (form) => {
  const data = new FormData(form);
  const email = String(data.get("email") || "").trim().toLowerCase();
  const name = String(data.get("name") || "구독자").trim();
  const interests = data.getAll("interest").map(String);
  if (!email) return;

  try {
    const payload = await requestJson("/subscribers", { method: "POST", body: { name, email, interests } });
    state.subscribers = payload.subscribers || state.subscribers;
    state.subscriberCount = payload.subscriberCount ?? state.subscriberCount + 1;
    form.reset();
    renderAll();
    showToast(payload.updated ? "이미 등록된 이메일이라 관심 주제를 업데이트했어요." : "뉴스레터 구독이 저장됐어요.");
  } catch (error) {
    showToast(`저장 실패: ${error.message}`);
  }
};

const requireLogin = () => {
  if (state.me) return true;
  if (isMyPage()) {
    state.myView = "account";
    history.replaceState(null, "", "#account");
    renderMyPanel();
  } else {
    window.location.href = "my.html#account";
  }
  showToast("로그인 후 사용할 수 있어요.");
  return false;
};

const toggleScrap = async (postId) => {
  if (!requireLogin()) return;
  const remove = isScrapped(postId);
  try {
    const payload = await requestJson(`/me/scraps/${postId}`, { method: remove ? "DELETE" : "POST" });
    state.me = payload.me;
    renderAll();
    if ($("#readerDialog").open) openPost(postId);
    showToast(remove ? "스크랩을 해제했어요." : "글을 스크랩했어요.");
  } catch (error) {
    showToast(error.message);
  }
};

const login = async (form) => {
  const data = new FormData(form);
  try {
    const payload = await requestJson("/auth/login", {
      method: "POST",
      body: {
        email: String(data.get("email") || "").trim(),
        password: String(data.get("password") || ""),
      },
    });
    state.token = payload.token;
    localStorage.setItem(`${STORAGE_PREFIX}sessionToken`, state.token);
    applyRemoteState(payload);
    renderAll();
    showToast(`${roleLabel(state.me.role)}로 로그인했어요.`);
  } catch (error) {
    showToast(error.message);
  }
};

const logout = async () => {
  try {
    await requestJson("/auth/logout", { method: "POST" });
  } catch {
    // The local session can still be cleared if the server token is gone.
  }
  state.token = "";
  state.me = null;
  localStorage.removeItem(`${STORAGE_PREFIX}sessionToken`);
  await pullServerState().catch(() => renderAll());
  showToast("로그아웃했어요.");
};

const registerPayment = async (form) => {
  if (!requireLogin()) return;
  const data = new FormData(form);
  try {
    const payload = await requestJson("/me/payment-methods", {
      method: "POST",
      body: {
        label: String(data.get("label") || "").trim(),
        brand: String(data.get("brand") || "Demo").trim(),
        last4: String(data.get("last4") || "").replace(/\D/g, "").slice(-4),
      },
    });
    state.me = payload.me;
    form.reset();
    renderAll();
    showToast("테스트 결제수단을 등록했어요.");
  } catch (error) {
    showToast(error.message);
  }
};

const startSubscription = async () => {
  if (!requireLogin()) return;
  try {
    const payload = await requestJson("/me/subscription", {
      method: "POST",
      body: { interests: ["온도", "노동"] },
    });
    applyRemoteState(payload);
    renderAll();
    showToast("구독자 권한이 열렸어요. 블라인드 문단을 볼 수 있습니다.");
  } catch (error) {
    showToast(error.message);
  }
};

const cancelSubscription = async () => {
  if (!requireLogin()) return;
  try {
    const payload = await requestJson("/me/subscription", { method: "DELETE" });
    applyRemoteState(payload);
    renderAll();
    showToast("구독을 취소했어요.");
  } catch (error) {
    showToast(error.message);
  }
};

const savePost = async (form) => {
  if (state.me?.role !== "admin") return;
  const data = new FormData(form);
  const blindRaw = String(data.get("subscriberOnlyFrom") || "").trim();
  const post = {
    title: String(data.get("title") || "").trim(),
    theme: String(data.get("theme") || "").trim(),
    summary: String(data.get("summary") || "").trim(),
    content: String(data.get("content") || "")
      .split(/\n{2,}/)
      .map((paragraph) => paragraph.trim())
      .filter(Boolean),
    subscriberOnlyFrom: blindRaw === "" ? null : Number(blindRaw),
    paywallMessage: String(data.get("paywallMessage") || "").trim(),
    cover: String(data.get("cover") || ASSETS.hero),
    published: Boolean(data.get("published")),
  };

  try {
    const payload = await requestJson(state.editingPostId ? `/posts/${state.editingPostId}` : "/posts", {
      method: state.editingPostId ? "PUT" : "POST",
      body: post,
    });
    applyRemoteState(payload);
    state.editingPostId = "";
    localStorage.removeItem(`${STORAGE_PREFIX}editingPostId`);
    renderAll();
    showToast("글을 저장했어요.");
  } catch (error) {
    showToast(error.message);
  }
};

const deletePost = async (postId) => {
  if (state.me?.role !== "admin") return;
  if (!window.confirm("이 글을 삭제할까요? 댓글과 스크랩에서도 제거됩니다.")) return;
  try {
    const payload = await requestJson(`/posts/${postId}`, { method: "DELETE" });
    applyRemoteState(payload);
    renderAll();
    showToast("글을 삭제했어요.");
  } catch (error) {
    showToast(error.message);
  }
};

const slideNotes = (direction) => {
  const grid = $("#postsGrid");
  const card = grid ? $(".post-card", grid) : null;
  if (!grid || !card) return;

  const gap = parseFloat(window.getComputedStyle(grid).columnGap || "0") || 0;
  const step = card.getBoundingClientRect().width + gap;
  grid.scrollBy({
    left: direction === "prev" ? -step : step,
    behavior: "smooth",
  });
};

const initEvents = () => {
  const menuButton = $(".menu-button");
  const primaryNav = $("#primaryNav");

  menuButton?.addEventListener("click", () => {
    const isOpen = primaryNav.classList.toggle("is-open");
    menuButton.setAttribute("aria-expanded", String(isOpen));
  });

  primaryNav?.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      primaryNav.classList.remove("is-open");
      menuButton?.setAttribute("aria-expanded", "false");
    }
  });

  $("[data-scroll-top]")?.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  $("[data-search-open]")?.addEventListener("click", () => {
    renderSearchResults();
    $("#searchDialog").showModal();
    window.setTimeout(() => $("#siteSearch").focus(), 30);
  });

  $("#siteSearch")?.addEventListener("input", (event) => {
    renderSearchResults(event.target.value);
  });

  $("#searchResults")?.addEventListener("click", (event) => {
    const link = event.target.closest("[data-search-result]");
    if (!link) return;
    event.preventDefault();
    const href = link.getAttribute("href");
    $("#searchDialog").close();
    if (href.startsWith("post:")) {
      openPost(href.replace("post:", ""));
      return;
    }
    if (!href.startsWith("#")) {
      window.location.href = href;
      return;
    }
    $(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });

  document.addEventListener("keydown", (event) => {
    const searchDialog = $("#searchDialog");
    if (event.key === "/" && document.activeElement !== $("#siteSearch") && !searchDialog.open) {
      event.preventDefault();
      renderSearchResults();
      searchDialog.showModal();
      $("#siteSearch").focus();
    }
  });

  document.addEventListener("click", (event) => {
    const notesSlideButton = event.target.closest("[data-notes-slide]");
    if (notesSlideButton) {
      slideNotes(notesSlideButton.dataset.notesSlide);
      return;
    }

    const myViewButton = event.target.closest("[data-my-view]");
    if (myViewButton) {
      state.myView = normalizeMyView(myViewButton.dataset.myView);
      history.pushState(null, "", `#${state.myView}`);
      renderMyPanel();
      return;
    }

    const openButton = event.target.closest("[data-open-post]");
    if (openButton) {
      event.preventDefault();
      const href = openButton.getAttribute("href");
      if (href?.startsWith("#")) {
        $(href)?.scrollIntoView({ behavior: "smooth", block: "start" });
        history.replaceState(null, "", href);
      }
      openPost(openButton.dataset.openPost);
      return;
    }

    const scrapButton = event.target.closest("[data-scrap-post]");
    if (scrapButton) {
      toggleScrap(scrapButton.dataset.scrapPost);
      return;
    }

    const sampleButton = event.target.closest("[data-sample-login]");
    if (sampleButton) {
      const form = $("#loginForm");
      if (!form) return;
      form.email.value = sampleButton.dataset.sampleLogin;
      form.password.value = sampleButton.dataset.samplePassword;
      return;
    }

    const editButton = event.target.closest("[data-edit-post]");
    if (editButton) {
      state.editingPostId = editButton.dataset.editPost;
      if (isMyPage()) {
        state.myView = "admin";
        history.pushState(null, "", "#admin");
        renderMyPanel();
      } else {
        localStorage.setItem(`${STORAGE_PREFIX}editingPostId`, state.editingPostId);
        window.location.href = "my.html#admin";
      }
      return;
    }

    const deleteButton = event.target.closest("[data-delete-post]");
    if (deleteButton) {
      deletePost(deleteButton.dataset.deletePost);
      return;
    }

    if (event.target.closest("[data-cancel-edit]")) {
      state.editingPostId = "";
      localStorage.removeItem(`${STORAGE_PREFIX}editingPostId`);
      renderMyPanel();
      return;
    }

    if (event.target.closest("[data-logout]")) {
      logout();
      return;
    }

    if (event.target.closest("[data-start-subscription]")) {
      startSubscription();
      return;
    }

    if (event.target.closest("[data-cancel-subscription]")) {
      cancelSubscription();
      return;
    }

    if (event.target.closest("[data-close-reader]")) {
      $("#readerDialog")?.close();
    }

    if (event.target.closest(".reader-close")) {
      $("#readerDialog")?.close();
    }
  });

  document.addEventListener("submit", async (event) => {
    const loginForm = event.target.closest("#loginForm");
    if (loginForm) {
      event.preventDefault();
      await login(loginForm);
      return;
    }

    const paymentForm = event.target.closest("#paymentForm");
    if (paymentForm) {
      event.preventDefault();
      await registerPayment(paymentForm);
      return;
    }

    const postForm = event.target.closest("#postEditorForm");
    if (postForm) {
      event.preventDefault();
      await savePost(postForm);
      return;
    }

    const subscribeForm = event.target.closest("[data-subscribe-form]");
    if (subscribeForm) {
      event.preventDefault();
      await subscribe(subscribeForm);
      return;
    }

    const commentForm = event.target.closest("[data-comment-form]");
    if (commentForm) {
      event.preventDefault();
      const postId = commentForm.dataset.commentForm;
      const data = new FormData(commentForm);
      const comment = {
        id: uid(),
        author: String(data.get("author") || "익명").trim(),
        body: String(data.get("body") || "").trim(),
        createdAt: new Date().toISOString(),
      };
      if (!comment.body) return;

      try {
        const payload = await requestJson("/comments", {
          method: "POST",
          body: { postId, author: comment.author, body: comment.body },
        });
        state.comments = payload.comments || state.comments;
        openPost(postId);
        renderAll();
        showToast("댓글이 저장됐어요.");
      } catch (error) {
        showToast(error.message);
      }
      return;
    }

    if (event.target.matches("#composeForm")) {
      event.preventDefault();
      if (state.me?.role !== "admin") {
        showToast("관리자 계정으로 로그인해야 발송할 수 있어요.");
        return;
      }
      const data = new FormData(event.target);
      try {
        const payload = await requestJson("/newsletter/send", {
          method: "POST",
          body: {
            subject: String(data.get("subject") || "").trim(),
            body: String(data.get("body") || "").trim(),
          },
        });
        applyRemoteState(payload);
        renderAll();
        showToast(payload.sent ? "뉴스레터를 발송했어요." : "발송 시뮬레이션을 완료했어요.");
      } catch (error) {
        showToast(error.message);
      }
    }
  });

  $("#filterTabs")?.addEventListener("click", (event) => {
    const button = event.target.closest("[data-filter]");
    if (!button) return;
    state.filter = button.dataset.filter;
    renderFilters();
    renderPosts();
    $("#postsGrid")?.scrollTo({ left: 0, behavior: "smooth" });
  });

  window.addEventListener("hashchange", () => {
    if (!isMyPage()) return;
    state.myView = normalizeMyView((location.hash || "#account").replace("#", ""));
    renderMyPanel();
  });

  const navTargets = $$(".primary-nav a")
    .map((link) => {
      const href = link.getAttribute("href");
      return href?.startsWith("#") ? { link, section: $(href) } : null;
    })
    .filter((item) => item?.section);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          navTargets.forEach(({ link, section }) => {
            link.classList.toggle("is-active", section === entry.target);
          });
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.01 },
    );
    navTargets.forEach(({ section }) => observer.observe(section));
  }
};

const init = async () => {
  state.posts = loadLocal("posts", DEFAULT_POSTS);
  state.comments = loadLocal("comments", {});
  state.subscribers = loadLocal("subscribers", []);
  state.subscriberCount = state.subscribers.length;
  state.myView = (location.hash || "#account").replace("#", "") || "account";
  const pendingEditId = localStorage.getItem(`${STORAGE_PREFIX}editingPostId`) || "";
  if (isMyPage() && state.myView === "admin" && pendingEditId) {
    state.editingPostId = pendingEditId;
    localStorage.removeItem(`${STORAGE_PREFIX}editingPostId`);
  }
  renderAll();
  initEvents();

  try {
    await pullServerState();
    showToast("서비스 서버에 연결됐어요.");
  } catch {
    state.apiOnline = false;
  }
};

init();
