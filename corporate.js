"use strict";

// Service knowledge adapts the source assistant; live replies still use ElevenLabs.
function intent(s) {
  const q = String(s).toLowerCase().normalize("NFKC")
    .replace(/[\u064b-\u065f\u0670ـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي").trim();
  if (/سعر|اسعار|تكلف|دوام|مفتوح|وظيف|توظيف|حجز|price|cost|hours|availability|book|job|career|价格|费用|营业|预订/.test(q)) return "unknown";
  if (/واتس|whatsapp/.test(q)) return "whatsapp";
  if (/رقم|تلفون|هاتف|اتصل|phone|call|电话/.test(q)) return "phone";
  if (/طلب|نموذج|ابدا|ابدء|request|form|start|申请|需求/.test(q)) return "request";
  if (/تصوير|منتجات|فوتو|photo|product|摄影|产品/.test(q)) return "photography";
  if (/فيديو|مونتاج|video|edit|视频|剪辑/.test(q)) return "video";
  if (/تسويق|صفحه|صفحات|حمله|محتو|marketing|campaign|manage|content|营销|内容|管理/.test(q)) return "marketing";
  if (/تصميم|بوستر|منشور|design|poster|post|设计|海报/.test(q)) return "design";
  if (/تواصل|راسل|contact|联系/.test(q)) return "contact";
  if (/خدمات|شركه|مين انت|شو بتعمل|company|about|service|公司|服务/.test(q)) return "about";
  if (/مرحبا|اهلا|هلا|سلام|صباح الخير|hello|^hi$|你好/.test(q)) return "greet";
  return "unknown";
}

(() => {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    root = document.documentElement,
    hero = $(".hero"),
    lang = () => (["ar", "en", "zh"].includes(root.lang) ? root.lang : "ar");
  const ui = {
    ar: {
      assistant: "مساعد الصفا", status: "عربي · English · 中文", working: "أحضّر لك الرد…", limited: "المعلومات الأساسية متاحة",
      fallbackMessage: "تعذّر الاتصال بالمساعد الذكي. هذا رد من معلومات الموقع المتاحة.", placeholder: "اسأل عن خدمة أو احكِ لنا فكرتك…",
      welcome: "أهلاً بك في الصفا! أساعدك في اختيار خدمات التصميم والتصوير والفيديو والتسويق، ثم أوصلك إلى نموذج الطلب أو واتساب. كيف يمكنني مساعدتك؟",
      suggest: ["أحتاج تصاميم لصفحتي", "أريد تصوير منتجات وفيديو إعلان", "كيف أطلب خدمة؟", "كيف أتواصل عبر واتساب؟"],
      call: "اتصل بنا", whatsapp: "واتساب", request: "طلب خدمة",
      slides: [["تصوير · فيديو · مونتاج", "صورة تروي رسالتك", "من التصوير والإضاءة إلى المونتاج، محتوى مرئي يبرز فكرتك ويمنح التفاصيل حقّها."], ["محتوى · إدارة منصات · تسويق", "حضور يليق بعلامتك", "تصميمات متناسقة ومحتوى إعلاني وتسويق رقمي، لتخاطب جمهورك برسالة واضحة."]]
    },
    en: {
      assistant: "AL SAFA assistant", status: "العربية · English · 中文", working: "Preparing a reply…", limited: "Basic information available",
      fallbackMessage: "The AI assistant is unavailable. This reply uses information from the website.", placeholder: "Ask about a service or share your idea…",
      welcome: "Welcome to AL SAFA! I can help you choose design, photography, video and marketing services, then guide you to the request form or WhatsApp. How can I help?",
      suggest: ["I need designs for my social page", "I need product photos and an ad video", "How do I request a service?", "How can I reach you on WhatsApp?"],
      call: "Call us", whatsapp: "WhatsApp", request: "Request a service",
      slides: [["Photography · Video · Editing", "Images that tell your story", "From lighting and photography to editing, visual content that brings your idea and its details into focus."], ["Content · Social media · Marketing", "A presence for your brand", "Consistent design, advertising content and digital marketing that speak clearly to your audience."]]
    },
    zh: {
      assistant: "AL SAFA 助手", status: "العربية · English · 中文", working: "正在准备回复…", limited: "可查询基本信息",
      fallbackMessage: "AI 助手暂时无法连接，以下回复来自网站提供的信息。", placeholder: "询问服务或介绍您的想法…",
      welcome: "欢迎来到 AL SAFA！我可以帮助您选择设计、摄影、视频和营销服务，并引导您填写申请表或通过 WhatsApp 联系我们。您需要什么帮助？",
      suggest: ["我需要社交媒体设计", "我需要产品摄影和广告视频", "如何申请服务？", "如何通过 WhatsApp 联系你们？"],
      call: "致电我们", whatsapp: "WhatsApp", request: "申请服务",
      slides: [["摄影 · 视频 · 剪辑", "让画面讲述您的故事", "从灯光和摄影到剪辑，用视觉内容展现创意与细节。"], ["内容 · 社交媒体 · 营销", "展现品牌的独特形象", "通过一致的设计、广告内容和数字营销，清晰传达品牌信息。"]]
    }
  };
  const phone = "+962 7 8097 0696", contact = () => phone + "\nhttps://wa.me/962780970696";
  function questionLanguage(question, fallback = lang()) {
    if (/بالصيني|用中文|(?:reply|answer|respond) in Chinese/i.test(question)) return "zh";
    if (/بالإنجليزي|بالانجليزي|用英语|(?:reply|answer|respond) in English/i.test(question)) return "en";
    if (/بالعربي|用阿拉伯语|(?:reply|answer|respond) in Arabic/i.test(question)) return "ar";
    if (/\p{Script=Han}/u.test(question)) return "zh";
    if (/\p{Script=Arabic}/u.test(question)) return "ar";
    if (/[a-z]/i.test(question)) return "en";
    return fallback;
  }
  function answer(q, l = questionLanguage(q)) {
    const t = T[l];
    const requests = {
      ar: "اختر الخدمات في نموذج الطلب، وأضف اسمك ورقم التواصل وتفاصيل المشروع. اضغط إرسال الطلب عبر واتساب، ثم راجع الرسالة واضغط إرسال داخل واتساب.\n",
      en: "Choose your services in the request form, add your name, contact number and project details, then open WhatsApp. Review the prepared message and press Send in WhatsApp.\n",
      zh: "在申请表中选择服务，填写姓名、联系方式和需求详情，然后打开 WhatsApp。核对生成的消息并在 WhatsApp 中点击发送。\n"
    };
    const unknown = {
      ar: "تحتاج هذه التفاصيل إلى تأكيد مباشر من فريق الصفا. أرسل طلبك لمناقشة النطاق والسعر والموعد؛ لا أستطيع تأكيدها من معلومات الموقع.\n",
      en: "These details need confirmation from AL SAFA. Send a request to discuss scope, price and timing; I cannot confirm them from the website information.\n",
      zh: "这些信息需要 AL SAFA 团队确认。请发送需求以讨论范围、价格和时间；网站信息无法确认这些事项。\n"
    };
    const responses = {about:t.aP, design:t.v1p, video:t.v2p, photography:t.v3p, marketing:t.v4p, phone, whatsapp:contact(), contact:contact(), request:requests[l]+window.SAFA_AGENT_CONFIG.requestUrl, greet:ui[l].welcome, unknown:unknown[l]+contact()};
    return responses[intent(q)] || responses.unknown;
  }
  const slides = [
    {target: "#services", label: "exploreServices"},
    {target: "#video", label: "viewProduction", photo: "assets/editing-workspace.webp"},
    {target: "#marketing", label: "viewMarketing", photo: "assets/design-tools.webp"}
  ];
  const controls = $$(".slide-controls button[data-slide]");
  const slideAction = $("#slideAction");
  const alternatePhoto = $(".hero-alt");
  const pauseButton = $("#pauseSlide");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const labels = {
    ar: {
      prev: "الشريحة السابقة",
      next: "الشريحة التالية",
      slide: "الشريحة",
      play: "تشغيل العرض",
      pause: "إيقاف العرض مؤقتاً",
      close: "إغلاق",
      ask: "اسأل مساعد الشركة",
      send: "إرسال",
    },
    en: {
      prev: "Previous slide",
      next: "Next slide",
      slide: "Slide",
      play: "Play slideshow",
      pause: "Pause slideshow",
      close: "Close",
      ask: "Ask the company assistant",
      send: "Send",
    },
    zh: {
      prev: "上一张",
      next: "下一张",
      slide: "幻灯片",
      play: "播放幻灯片",
      pause: "暂停幻灯片",
      close: "关闭",
      ask: "向公司助手提问",
      send: "发送",
    },
  };
  let slide = 0;
  let paused = motion.matches;

  function show(number) {
    slide = (number + slides.length) % slides.length;
    const { target, label, photo } = slides[slide];
    const language = lang();
    const strings = T[language];
    const [kicker, heading, description] =
      slide === 0
        ? [strings.kick, strings.h1, strings.hsub]
        : ui[language].slides[slide - 1];
    hero.dataset.slide = String(slide);
    hero.querySelector(".k").textContent = kicker;
    hero.querySelector("h1").textContent = heading;
    hero.querySelector(".hc p").textContent = description;
    slideAction.href = target;
    slideAction.textContent = strings[label];
    if (photo) alternatePhoto.style.backgroundImage = 'url("' + photo + '")';
    $("#slideNum").textContent = String(slide + 1).padStart(2, "0");
    controls.forEach((button, index) => {
      button.setAttribute("aria-pressed", String(index === slide));
    });
  }

  function updatePause() {
    pauseButton.textContent = paused ? "▶" : "Ⅱ";
    pauseButton.setAttribute(
      "aria-label",
      labels[lang()][paused ? "play" : "pause"],
    );
  }

  $("#prevSlide").addEventListener("click", () => show(slide - 1));
  $("#nextSlide").addEventListener("click", () => show(slide + 1));
  pauseButton.addEventListener("click", () => {
    paused = !paused;
    updatePause();
  });
  controls.forEach((button, index) =>
    button.addEventListener("click", () => show(index)),
  );
  motion.addEventListener("change", (event) => {
    if (event.matches) paused = true;
    updatePause();
  });
  setInterval(() => {
    if (
      !paused &&
      !document.hidden &&
      !hero.matches(":hover") &&
      !hero.contains(document.activeElement)
    ) {
      show(slide + 1);
    }
  }, 10000);

  const panel = $("#chatPanel"),
    toggle = $("#chatToggle"),
    log = $("#chatMessages"),
    input = $("#chatInput"),
    suggest = $("#chatSuggestions"),
    submit = $("#chatForm button"),
    chatStatus = $("#chatStatus");
  const agent = createCompanyChat(window.SAFA_AGENT_CONFIG.agentId);
  let sending = false;
  let lastLanguage;
  let status = "status";
  let greeting;

  function setStatus(next) {
    status = next;
    chatStatus.textContent = ui[lang()][status];
  }

  function setSending(active) {
    sending = active;
    submit.disabled = active;
    suggest.querySelectorAll("button").forEach((button) => {
      button.disabled = active;
    });
  }
  function append(text, who) {
    const d = document.createElement("div");
    d.className = "chat-bubble " + who;
    d.dir = "auto";
    if (who === "bot") {
      // Link only public site/WhatsApp destinations; render all other content as text.
      const allowedHosts = new Set(["infoalsafaads-gif.github.io", "wa.me"]);
      let cursor = 0;
      for (const match of text.matchAll(/https:\/\/[^\s<>\[\]()،。]+/g)) {
        const urlText = match[0].replace(/[.,;:!?]+$/, "");
        let url;
        try { url = new URL(urlText); } catch { continue; }
        if (!allowedHosts.has(url.hostname)) continue;
        if (url.hostname === "infoalsafaads-gif.github.io" && !url.pathname.startsWith("/RASHA/")) continue;
        if (url.hostname === "wa.me" && url.pathname !== "/962780970696") continue;
        d.append(document.createTextNode(text.slice(cursor, match.index)));
        const a = document.createElement("a");
        a.href = url.href;
        a.textContent = url.hostname === "wa.me" ? ui[lang()].whatsapp : ui[lang()].request;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        d.append(a);
        cursor = match.index + urlText.length;
      }
      d.append(document.createTextNode(text.slice(cursor)));
    } else d.textContent = text;
    log.append(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  async function send(question) {
    const q = question.trim().slice(0, 1200);
    if (!q || sending) return;
    append(q, "user");
    input.value = "";
    setSending(true);
    setStatus("working");
    const language = questionLanguage(q, lastLanguage || lang());
    lastLanguage = language;
    try {
      append(await agent.ask(q, language), "bot");
      setStatus("status");
    } catch {
      const copy = ui[language];
      append(copy.fallbackMessage + "\n\n" + answer(q, language), "bot");
      setStatus("limited");
    } finally {
      setSending(false);
    }
  }
  function open(v) {
    panel.hidden = !v;
    toggle.setAttribute("aria-expanded", String(v));
    if (v) {
      if (!greeting) greeting = append(ui[lang()].welcome, "bot");
      input.focus();
    } else toggle.focus();
  }
  toggle.onclick = () => open(panel.hidden);
  $("#chatClose").onclick = () => open(false);
  $(".chat-foot a[href='#request']").addEventListener("click", () => {
    panel.hidden = true;
    toggle.setAttribute("aria-expanded", "false");
    document.getElementById("request-name").focus({ preventScroll: true });
  });
  $("#chatForm").addEventListener("submit", (e) => {
    e.preventDefault();
    send(input.value);
  });
  panel.addEventListener("keydown", (e) => {
    if (e.key === "Escape") open(false);
  });
  function localize() {
    const u = ui[lang()];
    if (greeting) greeting.textContent = u.welcome;
    $$("[data-x]").forEach(
      (el) => (el.textContent = u[el.dataset.x] || el.textContent),
    );
    setStatus(status);
    input.placeholder = u.placeholder;
    suggest.replaceChildren();
    u.suggest.forEach((q) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = q;
      b.disabled = sending;
      b.onclick = () => send(q);
      suggest.append(b);
    });
    const l = labels[lang()];
    $("#prevSlide").setAttribute("aria-label", l.prev);
    $("#nextSlide").setAttribute("aria-label", l.next);
    controls.forEach((button, index) =>
      button.setAttribute("aria-label", l.slide + " " + (index + 1)),
    );
    $("#chatClose").setAttribute("aria-label", l.close);
    $("#chatForm button").setAttribute("aria-label", l.send);
    panel.setAttribute("aria-label", u.assistant);
    input.setAttribute("aria-label", l.ask);
    show(slide);
    updatePause();
  }
  localize();
  $$(".lang button").forEach((b) => b.addEventListener("click", localize));
  window.AlSafaAssistant = { answer, intent, open };
  window.addEventListener("pagehide", () => agent.disconnect());
})();
