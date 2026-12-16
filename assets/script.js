/* KeepTrackStudio — site behaviour
   1) KR / EN language switching (URL ?lang= → saved choice → browser language)
   2) Sticky header state
   3) Scroll reveal
*/
(function () {
  "use strict";

  var STORAGE_KEY = "kts-lang";

  var COPY = {
    ko: {
      documentTitle: "KeepTrackStudio — 일상의 사소한 불편함을 줄이는 독립 프로덕트 스튜디오",
      description:
        "KeepTrackStudio는 1인 개발자·셀러·사업자의 반복 업무를 줄이는 웹 도구를 만드는 독립 프로덕트 스튜디오입니다. PainPick, SellerPass, SheetFlow, TaxMate를 운영 중이며, 일정·가계부 앱 Calendar & Budget도 준비하고 있습니다.",
      ogTitle: "KeepTrackStudio — 일상의 사소한 불편함을 줄이고, 삶을 더 쾌적하게 만듭니다.",
      skip: "본문 바로가기",
      "brand.aria": "KeepTrackStudio 홈",
      "logo.alt": "KeepTrackStudio 로고",
      "nav.aria": "주요 메뉴",
      "footerNav.aria": "푸터 메뉴",
      "nav.products": "프로덕트",
      "nav.philosophy": "철학",
      "nav.contact": "문의",
      "hero.eyebrow": "독립 프로덕트 스튜디오",
      "hero.title1": "일상의 사소한 불편함을 줄이고,",
      "hero.title2": '<span class="grad-text">삶을 더 쾌적하게</span> 만듭니다.',
      "hero.sub":
        "KeepTrackStudio는 1인 개발자·셀러·사업자의 반복 업무를 줄이는 웹 도구를 만드는 독립 프로덕트 스튜디오입니다. PainPick, SellerPass, SheetFlow, TaxMate를 운영 중이며, 일정·가계부 앱 Calendar & Budget도 준비하고 있습니다.",
      "hero.cta1": "프로덕트 보기",
      "hero.cta2": "문의하기",
      "hero.stat1": "운영 중인 서비스",
      "hero.stat2": "선보일 예정",
      "products.label": "Products",
      "products.title": "프로덕트 라인업",
      "products.lead":
        "지금 바로 쓸 수 있는 서비스와, 곧 선보일 서비스입니다. 모두 실제 쓰는 사람의 하루를 기준으로 만들고 있습니다.",
      "status.live": "운영 중",
      "status.soon": "선보일 예정",
      coreValue: "핵심 가치",
      "p1.desc": "온라인 커뮤니티의 실제 불편함 데이터를 발굴·분석하는 1인 개발자용 아이디어 큐레이션 플랫폼",
      "p1.value": "시장 검증된 페인포인트와 AI 개발 개요서로 빠른 MVP 실행 지원",
      "p1.link1": "서비스 바로가기",
      "p1.link2": "PainPick 인사이트 블로그",
      "p2.desc":
        "구매대행·위탁판매 셀러를 위한 해외몰 상품 데이터·마켓 양식 엑셀 변환 & AI 상품명 최적화 툴",
      "p2.value": "환율·마진 자동 계산, 금지어 정제, 스마트스토어·쿠팡 .xlsx 원클릭 생성",
      "p2.link1": "서비스 바로가기",
      "p3.desc": "복잡함을 덜어낸 직관적인 개인 일정 관리(캘린더) 및 가계부 앱",
      "p3.value": "꼭 필요한 기능만 담아 매일 켜고 싶어지는 라이프스타일 툴",
      "p3.note": "출시 소식은 공식 이메일로 알려드립니다.",
      "p4.desc": "PDF 속 거래명세서·견적서 표를 엑셀(.xlsx)·CSV로 3초 만에 바꾸는 브라우저 기반 변환기",
      "p4.value": "파일을 서버로 보내지 않고 브라우저 안에서만 처리, 회원가입 없이 무료",
      "p4.link1": "서비스 바로가기",
      "p5.desc": "홈택스 매입매출·현금영수증·사업용 카드 엑셀을 공제·불공제로 자동 분류하고 예상 부가세를 계산하는 브라우저 기반 정리기",
      "p5.value": "파일을 서버로 보내지 않고 브라우저에서만 처리, 세무사 전달용 3시트 엑셀까지 무료",
      "p5.link1": "서비스 바로가기",
      "p1.audience": "1인 개발자",
      "p1.price": "무료 + Pro",
      "p2.audience": "구매대행·위탁판매 셀러",
      "p2.price": "무료",
      "p3.audience": "일정·가계부",
      "p4.audience": "문서·회계 업무",
      "p4.price": "무료",
      "p5.audience": "사업자·프리랜서",
      "p5.price": "무료",
      "philosophy.label": "Philosophy",
      "philosophy.title": "KeepTrackStudio가 추구하는 3가지 원칙",
      "philosophy.lead": "화려한 기능보다, 매일 쓰는 사람의 손에 익는 도구를 만듭니다.",
      "ph1.title": "작지만 확실한 문제 해결",
      "ph1.body": "거창하고 복잡한 기능보다, 당장 오늘 겪는 사소한 귀찮음을 가장 직관적인 방식으로 해결합니다.",
      "ph2.title": "불필요한 군더더기 제거",
      "ph2.body":
        "설명서가 필요 없는 깔끔한 인터페이스(UI)로 누구나 켜자마자 바로 쓸 수 있는 경험을 지향합니다.",
      "ph3.title": "빠른 실행과 지속적인 확장",
      "ph3.body":
        "아이디어를 빠르게 실제 서비스로 구현하고, 일상을 편리하게 만드는 다양한 생산성·라이프스타일 생태계를 넓혀갑니다.",
      "contact.label": "Contact",
      "contact.title": "파트너십과 문의",
      "contact.body":
        "파트너십, 애드센스, 제휴 심사, 사용자 문의 등 모든 연락은 아래 공식 이메일로 받고 있습니다. 편하게 보내주세요.",
      "contact.note": "애드센스·제휴 심사 관련 안내도 동일한 이메일로 회신드립니다.",
      "footer.operator": "운영: KeepTrackStudio",
      "footer.contact": "문의",
      "footer.byline": "모든 프로덕트는 by KeepTrackStudio",
      "footer.policies": "제품 정책",
      "footer.sheetflowPrivacy": "SheetFlow 개인정보처리방침",
      "footer.sheetflowTerms": "SheetFlow 이용약관",
      "footerPolicies.aria": "제품 정책",
      "footer.coffee": "☕ 커피 한 잔 후원하기",
      "footer.coffeeAria": "Buy Me a Coffee에서 커피 한 잔으로 후원하기 (새 창)"
    },
    en: {
      documentTitle: "KeepTrackStudio — Making everyday life smoother, one practical tool at a time",
      description:
        "KeepTrackStudio is an independent product studio building web tools for indie developers, online sellers, and small business owners. We run PainPick, SellerPass, SheetFlow, and TaxMate, with Calendar & Budget—a calendar and budgeting app—on the way.",
      ogTitle: "KeepTrackStudio — Making everyday life smoother, one practical tool at a time.",
      skip: "Skip to content",
      "brand.aria": "KeepTrackStudio home",
      "logo.alt": "KeepTrackStudio logo",
      "nav.aria": "Main menu",
      "footerNav.aria": "Footer menu",
      "nav.products": "Products",
      "nav.philosophy": "Philosophy",
      "nav.contact": "Contact",
      "hero.eyebrow": "Independent product studio",
      "hero.title1": "Making everyday life smoother,",
      "hero.title2": '<span class="grad-text">one practical tool</span> at a time.',
      "hero.sub":
        "KeepTrackStudio is an independent product studio building web tools for indie developers, online sellers, and small business owners. We run PainPick, SellerPass, SheetFlow, and TaxMate, with Calendar & Budget—a calendar and budgeting app—on the way.",
      "hero.cta1": "Explore products",
      "hero.cta2": "Get in touch",
      "hero.stat1": "Live services",
      "hero.stat2": "In the works",
      "products.label": "Products",
      "products.title": "Product lineup",
      "products.lead":
        "Services you can use right now, and what comes next. Each one is built around how people actually spend their day.",
      "status.live": "Live",
      "status.soon": "Coming soon",
      coreValue: "Core value",
      "p1.desc":
        "An idea curation platform for indie developers that digs up and analyzes real pain points from online communities.",
      "p1.value": "Market-validated pain points and AI-written development briefs that help you ship an MVP faster.",
      "p1.link1": "Visit service",
      "p1.link2": "PainPick insight blog",
      "p2.desc":
        "A tool for purchasing-agent and consignment sellers that converts overseas mall product data and marketplace templates, and optimizes product names with AI.",
      "p2.value":
        "Automatic exchange-rate and margin math, banned-word cleanup, and one-click .xlsx export for Naver Smart Store and Coupang.",
      "p2.link1": "Visit service",
      "p3.desc": "An intuitive personal calendar and budget app with the complexity taken out.",
      "p3.value": "Only the essentials, in a lifestyle tool you will want to open every day.",
      "p3.note": "Launch news will be shared through our official email.",
      "p4.desc":
        "A browser-based converter that turns tables in PDF trade statements and quotes into Excel (.xlsx) or CSV in seconds.",
      "p4.value": "Files are processed inside your browser and never uploaded; free, with no sign-up.",
      "p4.link1": "Visit service",
      "p5.desc":
        "A browser-based VAT organizer that reads Hometax purchase and sales invoices, cash receipts, and business card statements, flags non-deductible items, and estimates the VAT you owe.",
      "p5.value": "Files never leave your browser, and a three-sheet Excel summary for your accountant is free.",
      "p5.link1": "Visit service",
      "p1.audience": "Indie developers",
      "p1.price": "Free + Pro",
      "p2.audience": "Purchasing-agent & consignment sellers",
      "p2.price": "Free",
      "p3.audience": "Calendar & budgeting",
      "p4.audience": "Documents & accounting",
      "p4.price": "Free",
      "p5.audience": "Business owners & freelancers",
      "p5.price": "Free",
      "philosophy.label": "Philosophy",
      "philosophy.title": "Three principles behind everything we build",
      "philosophy.lead": "We would rather make a tool that fits your hand every day than a long list of features.",
      "ph1.title": "Small problems, solved properly",
      "ph1.body":
        "Instead of grand, complicated features, we fix the small annoyances you run into today in the most intuitive way we can.",
      "ph2.title": "No unnecessary extras",
      "ph2.body":
        "We aim for a clean interface that needs no manual, so anyone can start using it the moment they open it.",
      "ph3.title": "Fast execution, steady expansion",
      "ph3.body":
        "We turn ideas into working services quickly, and keep widening the productivity and lifestyle ecosystem that makes daily life easier.",
      "contact.label": "Contact",
      "contact.title": "Partnerships and inquiries",
      "contact.body":
        "For partnerships, AdSense, affiliate reviews, or user questions, write to our official email below. We read every message.",
      "contact.note": "AdSense and affiliate review inquiries are answered at the same address.",
      "footer.operator": "Operated by KeepTrackStudio",
      "footer.contact": "Contact",
      "footer.byline": "All products by KeepTrackStudio",
      "footer.policies": "Product policies",
      "footer.sheetflowPrivacy": "SheetFlow Privacy Policy",
      "footer.sheetflowTerms": "SheetFlow Terms",
      "footerPolicies.aria": "Product policies",
      "footer.coffee": "☕ Buy Me a Coffee",
      "footer.coffeeAria": "Support KeepTrackStudio on Buy Me a Coffee (opens in a new tab)"
    }
  };

  var SUPPORTED = ["ko", "en"];

  /* ---------- language ---------- */

  function readStored() {
    try {
      return window.localStorage.getItem(STORAGE_KEY);
    } catch (e) {
      return null;
    }
  }

  function store(lang) {
    try {
      window.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* private mode: ignore */
    }
  }

  function fromUrl() {
    var match = new RegExp("[?&]lang=([a-zA-Z-]+)").exec(window.location.search);
    if (!match) return null;
    var value = match[1].toLowerCase();
    if (value.indexOf("ko") === 0) return "ko";
    if (value.indexOf("en") === 0) return "en";
    return null;
  }

  function initialLang() {
    var url = fromUrl();
    if (url) return url;
    var saved = readStored();
    if (saved && SUPPORTED.indexOf(saved) !== -1) return saved;
    var nav = (navigator.language || "ko").toLowerCase();
    return nav.indexOf("ko") === 0 ? "ko" : "en";
  }

  function setMeta(selector, value) {
    var el = document.head.querySelector(selector);
    if (el && value) el.setAttribute("content", value);
  }

  function applyLang(lang) {
    var copy = COPY[lang] || COPY.ko;

    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("data-lang", lang);

    document.title = copy.documentTitle;
    setMeta('meta[name="description"]', copy.description);
    setMeta('meta[property="og:title"]', copy.ogTitle);
    setMeta('meta[property="og:description"]', copy.description);
    setMeta(
      'meta[property="og:locale"]',
      lang === "ko" ? "ko_KR" : "en_US"
    );

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var value = copy[el.getAttribute("data-i18n")];
      if (typeof value === "string") el.textContent = value;
    });

    document.querySelectorAll("[data-i18n-html]").forEach(function (el) {
      var value = copy[el.getAttribute("data-i18n-html")];
      if (typeof value === "string") el.innerHTML = value;
    });

    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var value = copy[el.getAttribute("data-i18n-alt")];
      if (typeof value === "string") el.setAttribute("alt", value);
    });

    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) {
      var value = copy[el.getAttribute("data-i18n-aria")];
      if (typeof value === "string") el.setAttribute("aria-label", value);
    });

    var skip = document.querySelector(".skip-link");
    if (skip && copy.skip) skip.textContent = copy.skip;

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      var active = btn.getAttribute("data-set-lang") === lang;
      btn.classList.toggle("is-active", active);
      btn.setAttribute("aria-pressed", active ? "true" : "false");
    });

    store(lang);
  }

  function syncUrl(lang) {
    if (!window.history || !window.history.replaceState) return;
    var url = new URL(window.location.href);
    if (lang === "en") url.searchParams.set("lang", "en");
    else url.searchParams.delete("lang");
    window.history.replaceState(null, "", url.toString());
  }

  /* ---------- header + reveal ---------- */

  function initHeader() {
    var header = document.querySelector(".site-header");
    if (!header) return;
    var onScroll = function () {
      header.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  function initReveal() {
    var items = document.querySelectorAll("[data-reveal]");
    if (!items.length) return;

    if (!("IntersectionObserver" in window)) {
      items.forEach(function (el) {
        el.classList.add("is-visible");
      });
      return;
    }

    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    items.forEach(function (el) {
      observer.observe(el);
    });
  }

  /* ---------- boot ---------- */

  function boot() {
    applyLang(initialLang());
    initHeader();

    try {
      initReveal();
    } catch (e) {
      document.querySelectorAll("[data-reveal]").forEach(function (el) {
        el.classList.add("is-visible");
      });
    }

    document.querySelectorAll("[data-set-lang]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var lang = btn.getAttribute("data-set-lang");
        applyLang(lang);
        syncUrl(lang);
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot);
  } else {
    boot();
  }
})();
