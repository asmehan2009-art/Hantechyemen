const header = document.querySelector(".header");
const menuToggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav a");

menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

const sections = [...document.querySelectorAll("main section[id]")];
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    navLinks.forEach((link) => {
      link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
    });
  });
}, { rootMargin: "-40% 0px -55%", threshold: 0 });

sections.forEach((section) => observer.observe(section));

const chatbot = document.querySelector(".chatbot");
const chatbotButton = document.querySelector(".chatbot-button");
const chatbotClose = document.querySelector(".chatbot-close");
const chatbotForm = document.querySelector(".chatbot-form");
const chatbotInput = chatbotForm.querySelector("input");
const chatbotMessages = document.querySelector(".chatbot-messages");

function openChatbot() {
  chatbot.classList.add("open");
  chatbot.setAttribute("aria-hidden", "false");
  chatbotButton.setAttribute("aria-expanded", "true");
  setTimeout(() => chatbotInput.focus(), 200);
}

function closeChatbot() {
  chatbot.classList.remove("open");
  chatbot.setAttribute("aria-hidden", "true");
  chatbotButton.setAttribute("aria-expanded", "false");
  chatbotButton.focus();
}

chatbotButton.addEventListener("click", () => {
  chatbot.classList.contains("open") ? closeChatbot() : openChatbot();
});
chatbotClose.addEventListener("click", closeChatbot);

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chatbotMessages.appendChild(message);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  return message;
}

function getBotReply(message) {
  const text = message.toLowerCase();
  if (/السعر|سعر|تكلفة|كم/.test(text)) {
    return "تختلف التكلفة حسب حجم المشروع ومتطلباتك. أرسل لنا فكرة المشروع عبر واتساب أو البريد، وسنجهز لك عرضًا مناسبًا.";
  }
  if (/خدمات|تقدمون/.test(text)) {
    return "نوفر تطوير المواقع والتطبيقات، أنظمة إدارة الأعمال، الدعم الفني، والاستشارات والحلول التقنية المخصصة.";
  }
  if (/تواصل|اتصال|رقم|هاتف|واتساب|بريد|ايميل|إيميل/.test(text)) {
    return "يمكنك التواصل معنا عبر واتساب أو الاتصال على +967782310730، أو عبر البريد hantechyemen@gmail.com.";
  }
  if (/عرض|طلب|مشروع|ابدأ|ابدا/.test(text)) {
    return "يسعدنا استلام مشروعك. شاركنا نوع المشروع والميزات المطلوبة والمدة المتوقعة، وسنتواصل معك عبر واتساب أو البريد.";
  }
  if (/السلام|مرحبا|اهلا|أهلا|هاي/.test(text)) {
    return "أهلاً وسهلاً بك! يسعدني مساعدتك. هل ترغب بمعرفة خدماتنا أو طلب عرض سعر؟";
  }
  if (/شكر|مشكور|تمام|يعطيك/.test(text)) {
    return "العفو! نحن هنا لمساعدتك في أي وقت.";
  }
  return "شكرًا لتواصلك. سأساعدك قدر الإمكان؛ للتفاصيل المتعلقة بمشروعك تواصل معنا مباشرة على واتساب +967782310730.";
}

function sendMessage(text) {
  const message = text.trim();
  if (!message) return;
  addMessage(message, "user");
  chatbotInput.value = "";

  const typing = document.createElement("div");
  typing.className = "message bot typing";
  typing.innerHTML = "<i></i><i></i><i></i>";
  chatbotMessages.appendChild(typing);
  chatbotMessages.scrollTop = chatbotMessages.scrollHeight;

  setTimeout(() => {
    typing.remove();
    addMessage(getBotReply(message), "bot");
  }, 650);
}

chatbotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  sendMessage(chatbotInput.value);
});

document.querySelectorAll(".quick-actions button").forEach((button) => {
  button.addEventListener("click", () => sendMessage(button.dataset.message));
});

setTimeout(openChatbot, 900);
