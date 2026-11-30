"use strict";

// A request is prepared in the browser; WhatsApp opens for the visitor to review/send.
(() => {
  const WHATSAPP_NUMBER = "962780970696";
  const copy = {
    ar: {
      eyebrow: "من الفكرة إلى التنفيذ", title: "احكِ لنا عن مشروعك",
      intro: "اختر الخدمات التي تحتاجها، وأضف تفاصيل فكرتك. سنجهّز طلبك في رسالة واتساب مرتّبة لتراجعها وترسلها مباشرة.",
      servicesTitle: "ما الذي تحتاجه؟", servicesHint: "يمكنك اختيار أكثر من خدمة.",
      detailsTitle: "تفاصيل المشروع والتواصل", requiredHint: "الحقول المعلّمة بـ * مطلوبة.",
      name: "الاسم", phone: "رقم التواصل / واتساب", phoneHint: "أضف رمز بلدك، مثل +962 أو +972.",
      business: "اسم الشركة أو النشاط — اختياري", email: "البريد الإلكتروني — اختياري",
      budget: "الميزانية المتوقعة والعملة — اختياري", deadline: "موعد التسليم المطلوب — اختياري",
      details: "تفاصيل مشروعك", detailsHint: "اذكر الفكرة، الجمهور المستهدف، العدد أو المقاسات، والمنصات التي تريد النشر عليها.",
      summaryKicker: "AL SAFA · لنبدأ معاً", summaryTitle: "طلبك في مكان واحد",
      emptySelection: "اختر خدمة أو أكثر لتظهر هنا.", selectedCount: "الخدمات المختارة: {count}",
      whatsappNote: "يفتح الزر محادثة واتساب مع الصفا ورسالة تضم جميع بيانات طلبك. راجع الرسالة واضغط إرسال داخل واتساب.",
      submit: "إرسال الطلب عبر واتساب", copy: "نسخ تفاصيل الطلب", openAgain: "فتح الطلب في واتساب",
      directContact: "أو تواصل معنا مباشرة", copyFallbackLabel: "تفاصيل الطلب للنسخ",
      requiredName: "اكتب اسمك قبل متابعة الطلب.", requiredPhone: "أدخل رقم التواصل مع رمز البلد.",
      invalidPhone: "اكتب رقماً صحيحاً مع رمز البلد، يبدأ بـ + أو 00، ويحتوي على 7 إلى 15 رقماً.",
      invalidEmail: "اكتب بريداً إلكترونياً صحيحاً، أو اترك الحقل فارغاً.",
      invalidDeadline: "اختر تاريخ اليوم أو تاريخاً لاحقاً، أو اترك الموعد فارغاً.",
      requiredDetails: "أضف تفاصيل موجزة عن مشروعك.", requiredServices: "اختر خدمة واحدة على الأقل.",
      invalidForm: "راجع الحقول الموضّحة وأكمل البيانات المطلوبة.",
      ready: "جهّزنا رسالة طلبك. راجعها وأرسلها داخل واتساب. إذا لم تفتح المحادثة، اضغط «فتح الطلب في واتساب».",
      copied: "تم نسخ تفاصيل الطلب. يمكنك لصقها في محادثة واتساب مع الصفا.",
      copyFallback: "يمكنك تحديد النص الظاهر أدناه ونسخه يدوياً.",
      messageTitle: "طلب خدمة جديد | AL SAFA", messageName: "الاسم", messagePhone: "رقم التواصل / واتساب",
      messageBusiness: "الشركة / النشاط", messageEmail: "البريد الإلكتروني", messageBudget: "الميزانية والعملة",
      messageDeadline: "موعد التسليم المطلوب", messageServices: "الخدمات المطلوبة", messageDetails: "تفاصيل المشروع",
      messageFooter: "أُعدّ هذا الطلب من موقع الصفا للدعاية والإعلان.",
      "service_graphic-design": "تصميم جرافيكي", "service_ad-design": "تصميم إعلان أو منشور",
      "service_posters": "بوسترات إعلانية", "service_promo-video": "فيديو إعلاني",
      "service_video-editing": "مونتاج وتحرير فيديو", "service_photography": "تصوير فوتوغرافي",
      "service_product-photography": "تصوير تجاري ومنتجات", "service_social-management": "إدارة صفحات التواصل",
      "service_digital-marketing": "تسويق رقمي وحملات", "service_ad-content": "صناعة محتوى إعلاني",
      "service_social-design": "تصميمات سوشيال ميديا"
    },
    en: {
      eyebrow: "From idea to execution", title: "Tell us about your project",
      intro: "Choose the services you need and describe your idea. We will prepare an organised WhatsApp message for you to review and send.",
      servicesTitle: "What do you need?", servicesHint: "You can choose more than one service.",
      detailsTitle: "Project and contact details", requiredHint: "Fields marked * are required.",
      name: "Your name", phone: "Contact / WhatsApp number", phoneHint: "Include your country code, such as +962 or +972.",
      business: "Company or business — optional", email: "Email address — optional",
      budget: "Expected budget and currency — optional", deadline: "Preferred delivery date — optional",
      details: "Project details", detailsHint: "Tell us the idea, target audience, quantities or sizes, and the platforms you plan to use.",
      summaryKicker: "AL SAFA · Let's get started", summaryTitle: "Your request, together",
      emptySelection: "Choose one or more services to see them here.", selectedCount: "Selected services: {count}",
      whatsappNote: "This button opens a WhatsApp conversation with AL SAFA and your completed request. Review the message, then press Send in WhatsApp.",
      submit: "Send request via WhatsApp", copy: "Copy request details", openAgain: "Open request in WhatsApp",
      directContact: "Or contact us directly", copyFallbackLabel: "Request details to copy",
      requiredName: "Enter your name before continuing.", requiredPhone: "Enter your contact number with its country code.",
      invalidPhone: "Enter a valid number starting with + or 00, including a country code and 7–15 digits.",
      invalidEmail: "Enter a valid email address, or leave this field empty.",
      invalidDeadline: "Choose today or a later date, or leave the date empty.",
      requiredDetails: "Add a brief description of your project.", requiredServices: "Choose at least one service.",
      invalidForm: "Please check the highlighted fields and complete the required details.",
      ready: "Your request message is ready. Review and send it in WhatsApp. If the conversation did not open, select “Open request in WhatsApp”.",
      copied: "Request details copied. You can paste them into your WhatsApp conversation with AL SAFA.",
      copyFallback: "You can select the text below and copy it manually.",
      messageTitle: "New service request | AL SAFA", messageName: "Name", messagePhone: "Contact / WhatsApp number",
      messageBusiness: "Company / business", messageEmail: "Email", messageBudget: "Budget and currency",
      messageDeadline: "Preferred delivery date", messageServices: "Requested services", messageDetails: "Project details",
      messageFooter: "Prepared on the AL SAFA advertising website.",
      "service_graphic-design": "Graphic design", "service_ad-design": "Ad and post design",
      "service_posters": "Advertising posters", "service_promo-video": "Promotional video",
      "service_video-editing": "Video editing", "service_photography": "Photography",
      "service_product-photography": "Commercial and product photography", "service_social-management": "Social media management",
      "service_digital-marketing": "Digital marketing and campaigns", "service_ad-content": "Advertising content",
      "service_social-design": "Social media designs"
    },
    zh: {
      eyebrow: "从创意到执行", title: "告诉我们您的需求",
      intro: "选择所需服务并介绍您的想法。我们会整理好 WhatsApp 消息，供您确认后发送。",
      servicesTitle: "您需要哪些服务？", servicesHint: "可选择多项服务。",
      detailsTitle: "需求与联系方式", requiredHint: "标有 * 的字段为必填项。",
      name: "姓名", phone: "联系电话 / WhatsApp", phoneHint: "请包含国家区号，例如 +962 或 +972。",
      business: "公司或业务名称（选填）", email: "电子邮箱（选填）",
      budget: "预计预算及币种（选填）", deadline: "期望交付日期（选填）",
      details: "需求详情", detailsHint: "请描述创意、目标受众、数量或尺寸，以及计划发布的平台。",
      summaryKicker: "AL SAFA · 一起开始", summaryTitle: "您的服务需求",
      emptySelection: "选择一项或多项服务后将在此显示。", selectedCount: "已选服务：{count}",
      whatsappNote: "点击后将打开与 AL SAFA 的 WhatsApp 对话，并带入填写的需求。请核对消息，再在 WhatsApp 中点击发送。",
      submit: "通过 WhatsApp 发送需求", copy: "复制需求详情", openAgain: "在 WhatsApp 中打开需求",
      directContact: "或直接联系我们", copyFallbackLabel: "可复制的需求详情",
      requiredName: "请填写您的姓名。", requiredPhone: "请填写包含国家区号的联系电话。",
      invalidPhone: "请输入以 + 或 00 开头的有效号码，包含国家区号且共 7 至 15 位数字。",
      invalidEmail: "请填写有效邮箱，或将此项留空。",
      invalidDeadline: "请选择今天或之后的日期，或将此项留空。",
      requiredDetails: "请简要说明您的需求。", requiredServices: "请至少选择一项服务。",
      invalidForm: "请检查标记的字段并填写必填信息。",
      ready: "需求消息已准备好。请在 WhatsApp 中核对并发送。如未打开对话，请点击“在 WhatsApp 中打开需求”。",
      copied: "已复制需求详情。可粘贴至与 AL SAFA 的 WhatsApp 对话。",
      copyFallback: "您可以选择下方文字并手动复制。",
      messageTitle: "新服务需求 | AL SAFA", messageName: "姓名", messagePhone: "联系电话 / WhatsApp",
      messageBusiness: "公司 / 业务", messageEmail: "电子邮箱", messageBudget: "预算与币种",
      messageDeadline: "期望交付日期", messageServices: "所需服务", messageDetails: "需求详情",
      messageFooter: "本需求通过 AL SAFA 广告网站整理。",
      "service_graphic-design": "平面设计", "service_ad-design": "广告与帖子设计",
      "service_posters": "广告海报", "service_promo-video": "宣传视频",
      "service_video-editing": "视频剪辑", "service_photography": "摄影",
      "service_product-photography": "商业与产品摄影", "service_social-management": "社交媒体管理",
      "service_digital-marketing": "数字营销与推广", "service_ad-content": "广告内容制作",
      "service_social-design": "社交媒体视觉设计"
    }
  };

  function initialize() {
    const form = document.getElementById("serviceRequestForm");
    if (!form) return;
    const section = document.getElementById("request");
    const fields = Object.fromEntries(["name", "phone", "business", "email", "budget", "deadline", "details"].map(name => [name, form.elements.namedItem(name)]));
    const services = [...form.querySelectorAll('input[name="services"]')];
    const list = document.getElementById("request-selected-list");
    const status = document.getElementById("request-status");
    const openLink = document.getElementById("request-open-link");
    const fallback = document.getElementById("request-copy-fallback");
    let statusKey = "";
    const errors = new Map();
    const language = () => Object.hasOwn(copy, document.documentElement.lang) ? document.documentElement.lang : "ar";
    const strings = () => copy[language()];
    const selected = () => services.filter(input => input.checked).map(input => input.value);
    const clean = value => String(value || "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim();

    function normalizePhone(value) {
      return clean(value)
        .replace(/[٠-٩]/g, digit => String("٠١٢٣٤٥٦٧٨٩".indexOf(digit)))
        .replace(/[۰-۹]/g, digit => String("۰۱۲۳۴۵۶۷۸۹".indexOf(digit)))
        .replace(/[\s().\-\u200e\u200f\u202a-\u202e\u2066-\u2069]/g, "")
        .replace(/^00/, "+");
    }

    const today = new Date();
    fields.deadline.min = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;

    function setStatus(key) {
      statusKey = key;
      status.textContent = key ? strings()[key] : "";
    }

    function setError(name, key) {
      const error = document.getElementById(`request-${name}-error`);
      const target = name === "services" ? document.getElementById("request-services") : fields[name];
      if (key) errors.set(name, key);
      else errors.delete(name);
      error.hidden = !key;
      error.textContent = key ? strings()[key] : "";
      if (key) target.setAttribute("aria-invalid", "true");
      else target.removeAttribute("aria-invalid");
    }

    function validate(focus = true) {
      [...errors.keys()].forEach(name => setError(name, ""));
      if (!selected().length) setError("services", "requiredServices");
      if (!clean(fields.name.value)) setError("name", "requiredName");
      const phone = normalizePhone(fields.phone.value);
      if (!phone) setError("phone", "requiredPhone");
      else if (!/^\+[1-9]\d{6,14}$/.test(phone)) setError("phone", "invalidPhone");
      fields.email.value = clean(fields.email.value);
      if (!fields.email.validity.valid) setError("email", "invalidEmail");
      if (!fields.deadline.validity.valid) setError("deadline", "invalidDeadline");
      if (!clean(fields.details.value)) setError("details", "requiredDetails");
      if (errors.size) {
        setStatus("invalidForm");
        if (focus) {
          const first = errors.keys().next().value;
          (first === "services" ? services[0] : fields[first]).focus();
        }
        return false;
      }
      return true;
    }

    function buildMessage() {
      const t = strings();
      const lines = [t.messageTitle, "", `${t.messageName}: ${clean(fields.name.value)}`, `${t.messagePhone}: ${normalizePhone(fields.phone.value)}`];
      for (const [field, label] of [["business", "messageBusiness"], ["email", "messageEmail"], ["budget", "messageBudget"], ["deadline", "messageDeadline"]]) {
        const value = clean(fields[field].value);
        if (value) lines.push(`${t[label]}: ${value}`);
      }
      lines.push("", `${t.messageServices}:`, ...selected().map((id, index) => `${index + 1}. ${t[`service_${id}`]}`), "", `${t.messageDetails}:`, clean(fields.details.value), "", t.messageFooter);
      return lines.join("\n");
    }

    function getWhatsAppUrl() {
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildMessage())}`;
    }

    function updateSummary() {
      const t = strings();
      const chosen = selected();
      document.getElementById("request-selected-count").textContent = t.selectedCount.replace("{count}", chosen.length);
      document.getElementById("request-empty-selection").hidden = chosen.length > 0;
      list.replaceChildren(...chosen.map(id => {
        const item = document.createElement("li");
        item.textContent = t[`service_${id}`];
        return item;
      }));
      document.getElementById("request-char-count").textContent = `${fields.details.value.length} / 1800`;
      if (!openLink.hidden) openLink.href = getWhatsAppUrl();
      if (!fallback.hidden) fallback.value = buildMessage();
    }

    function localize() {
      const t = strings();
      section.querySelectorAll("[data-r-i]").forEach(element => {
        if (Object.hasOwn(t, element.dataset.rI)) element.textContent = t[element.dataset.rI];
      });
      fallback.setAttribute("aria-label", t.copyFallbackLabel);
      fallback.dir = language() === "ar" ? "rtl" : "ltr";
      for (const [name, key] of errors) setError(name, key);
      setStatus(statusKey);
      updateSummary();
    }

    function selectService(id) {
      const service = services.find(input => input.value === id);
      if (!service) return false;
      service.checked = true;
      setError("services", "");
      setStatus("");
      updateSummary();
      return true;
    }

    form.addEventListener("input", event => {
      const name = event.target.name;
      if (errors.has(name)) setError(name, "");
      setStatus("");
      updateSummary();
    });
    form.addEventListener("change", updateSummary);
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!validate()) return;
      fields.phone.value = normalizePhone(fields.phone.value);
      const url = getWhatsAppUrl();
      openLink.href = url;
      openLink.hidden = false;
      fallback.hidden = true;
      // Keep a visible, functional link if the browser blocks the new window.
      window.open(url, "_blank", "noopener,noreferrer");
      setStatus("ready");
    });
    document.getElementById("request-copy").addEventListener("click", async () => {
      if (!validate()) return;
      const message = buildMessage();
      try {
        if (!navigator.clipboard?.writeText) throw new Error("Clipboard unavailable");
        await navigator.clipboard.writeText(message);
        fallback.hidden = true;
        setStatus("copied");
      } catch {
        fallback.value = message;
        fallback.hidden = false;
        fallback.focus();
        fallback.select();
        setStatus("copyFallback");
      }
    });
    document.addEventListener("click", event => {
      const action = event.target.closest?.("[data-request-service]");
      if (action) selectService(action.dataset.requestService);
    });
    document.addEventListener("alsafa:select-service", event => selectService(event.detail?.id || event.detail));
    document.addEventListener("alsafa:language", localize);
    window.AlSafaRequest = { selectService, buildMessage, getWhatsAppUrl, validate, normalizePhone, serviceIds: services.map(input => input.value) };
    localize();
    // Service-detail links may preselect a service without storing personal data.
    const fromLink = new URLSearchParams(window.location.search).get("service");
    if (fromLink) selectService(fromLink);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", initialize, { once: true });
  else initialize();
})();
