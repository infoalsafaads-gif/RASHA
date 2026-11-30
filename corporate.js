"use strict";
(()=>{const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement,hero=$(".hero"),lang=()=>T[root.lang]?root.lang:"ar";const ui={"ar":{"assistant":"مساعد رشا","status":"دليل الخدمات · عربي · English · 中文","placeholder":"اكتب سؤالك هنا…","welcome":"أهلاً! اسألني عن خدمات رشا أو طريقة طلب تصميم.","suggest":["ما خدمات التصميم؟","كيف أطلب تصميماً؟","ما الأسعار؟","كيف أتواصل؟"],"all":"الكل","retail":"هوية بصرية","food":"تصميم رقمي ومطبوعات","call":"اتصل بنا","whatsapp":"واتساب","slides":[["أعمالنا · هوية بصرية","هويتك تبدأ بفكرة","نطوّر لغة بصرية متناسقة تميّز مشروعك."],["تصميم · محتوى رقمي","تصاميم تنقل رسالتك","حلول إبداعية للمحتوى الرقمي والمطبوعات."]]},"en":{"assistant":"Rasha assistant","status":"Local service guide · العربية · English · 中文","placeholder":"Ask a question…","welcome":"Hi! Ask about Rasha’s services or how to request a design.","suggest":["What services?","How do I request design?","What are the prices?","How can I contact you?"],"all":"All","retail":"Brand identity","food":"Digital and print","call":"Call us","whatsapp":"WhatsApp","slides":[["Our work · Brand identity","Your identity starts with an idea","Develop a cohesive visual language for your project."],["Design · Digital content","Design that communicates","Creative solutions for digital content and print."]]},"zh":{"assistant":"Rasha 助手","status":"本地服务指南 · العربية · English · 中文","placeholder":"请输入问题…","welcome":"您好！欢迎询问 Rasha 的服务或设计需求。","suggest":["有哪些设计服务？","如何提出设计需求？","价格是多少？","如何联系？"],"all":"全部","retail":"品牌视觉识别","food":"数字与印刷设计","call":"致电","whatsapp":"WhatsApp","slides":[["作品 · 视觉识别","品牌始于创意","为项目打造统一视觉语言。"],["设计 · 数字内容","传达信息的设计","数字内容与印刷的创意方案。"]]}};const phone="+962 7 8097 0696",wa="https://wa.me/962780970696";
  function questionLanguage(question, fallback = lang()) {
    if (/بالصيني|用中文|(?:reply|answer|respond) in Chinese/i.test(question))
      return "zh";
    if (
      /بالإنجليزي|بالانجليزي|用英语|(?:reply|answer|respond) in English/i.test(
        question,
      )
    )
      return "en";
    if (/بالعربي|用阿拉伯语|(?:reply|answer|respond) in Arabic/i.test(question))
      return "ar";
    if (/\p{Script=Han}/u.test(question)) return "zh";
    if (/\p{Script=Arabic}/u.test(question)) return "ar";
    if (/[a-z]/i.test(question)) return "en";
    return fallback;
  }


function intent(q){const x=String(q).toLowerCase();if(/سعر|أسعار|تكلف|price|cost|budget|价格/.test(x))return "price";if(/واتس|whatsapp|联系|رقم|هاتف|اتصل|phone|contact|تواصل/.test(x))return "contact";if(/طلب|كيف|request|process|流程|需求/.test(x))return "process";if(/خدم|شعار|تصميم|هوية|service|logo|design|服务|设计/.test(x))return "services";return "unknown"}
function answer(q,l=questionLanguage(q)){const k=intent(q),t=T[l];if(k==="services")return [t.v1t,t.v2t,t.v3t,t.v4t].join(" · ");if(k==="process")return t.routeText+" "+t.cP+" "+phone;if(k==="contact")return t.cP+" "+phone+" | "+wa;if(k==="price")return ({ar:"السعر يعتمد على تفاصيل المشروع. للاستفسار:",en:"Pricing depends on the project brief. Enquire:",zh:"价格取决于项目需求，请联系："})[l]+" "+phone;return ({ar:"للمعلومات المؤكدة تواصل مباشرة مع رشا:",en:"For verified details please contact Rasha:",zh:"请直接联系 Rasha 确认详情："})[l]+" "+phone}
  const slides = [
    { target: "#services", label: "exploreServices" },
    { target: "#business", label: "viewBranches", photo: $(".p1 img").src },
    {
      target: "portfolio.html#projects",
      label: "viewProducts",
      photo: $(".p2 img").src,
    },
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
      ask: "اسأل مساعد رشا",
      send: "إرسال",
      filters: "فئات المشاريع",
      more: "عرض صورة",
    },
    en: {
      prev: "Previous slide",
      next: "Next slide",
      slide: "Slide",
      play: "Play slideshow",
      pause: "Pause slideshow",
      close: "Close",
      ask: "Ask the Rasha assistant",
      send: "Send",
      filters: "Project categories",
      more: "View image of",
    },
    zh: {
      prev: "上一张",
      next: "下一张",
      slide: "幻灯片",
      play: "播放幻灯片",
      pause: "暂停幻灯片",
      close: "关闭",
      ask: "向Rasha 助手提问",
      send: "发送",
      filters: "项目类别",
      more: "查看图片",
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

  const filters = $$("[data-filter]");
  const projects = $$(".pj .pi");
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filters.forEach((option) =>
        option.setAttribute("aria-pressed", String(option === button)),
      );
      projects.forEach((project) => {
        project.hidden =
          filter !== "all" && project.dataset.category !== filter;
      });
    });
  });

  const panel = $("#chatPanel"),
    toggle = $("#chatToggle"),
    log = $("#chatMessages"),
    input = $("#chatInput"),
    suggest = $("#chatSuggestions"),
    submit = $("#chatForm button"),
    chatStatus = $("#chatStatus");
  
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
    d.textContent = text;
    log.append(d);
    log.scrollTop = log.scrollHeight;
    return d;
  }
  async function send(question) {
    const q = question.trim();
    if (!q || sending) return;
    append(q, "user");
    input.value = "";
    setSending(true);
    
    const language = questionLanguage(q, lastLanguage || lang());
    lastLanguage = language;
    append(answer(q, language), "bot");
    setStatus("status");
    setSending(false);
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
    $("#closeGallery").setAttribute("aria-label", l.close);
    $("#chatClose").setAttribute("aria-label", l.close);
    $("#chatForm button").setAttribute("aria-label", l.send);
    $(".project-filters").setAttribute("aria-label", l.filters);
    panel.setAttribute("aria-label", u.assistant);
    input.setAttribute("aria-label", l.ask);
    projects.forEach((project) => {
      const caption = project.querySelector("figcaption").textContent;
      project
        .querySelector("button")
        .setAttribute("aria-label", l.more + " " + caption);
    });
    show(slide);
    updatePause();
  }
  localize();
  $$(".lang button").forEach((b) => b.addEventListener("click", localize));
  window.RashaAssistant = { answer, intent };
})();
