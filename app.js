// ===== NAVBAR SCROLL =====
window.addEventListener('scroll', () => {
  document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 20);
});

// ===== FORM =====
function handleSubmit(e) {
  e.preventDefault();
  document.getElementById('leadForm').style.display = 'none';
  document.getElementById('successMsg').style.display = 'block';
}

// ===== CHATBOT =====
let chatOpen = false;
let chatStep = 'init';

const faqs = {
  'Which countries do you support?': 'We provide admissions and visa support for the 🇺🇸 USA, 🇬🇧 UK, 🇨🇦 Canada, 🇦🇺 Australia, and 🇩🇪 Germany. Our counselors specialize in each region.',
  'How much does it cost?': 'The initial consultation is 100% free. Our full service packages start from ₹25,000 depending on the country and scope of support you need.',
  'Do you help with IELTS?': 'Yes! We run structured IELTS coaching batches — both online and in-person. Most of our students score Band 7+ on their first attempt.',
  'What is your visa success rate?': 'We maintain a 97% visa success rate across all countries. Our team reviews every document before submission to catch issues early.',
  'How long does the process take?': 'Timelines vary by country and intake. Generally 3–6 months from application to visa for Masters programs. We\'ll give you a clear timeline after your profile review.',
  'Talk to a counselor': '__lead__'
};

function toggleChat() {
  chatOpen = !chatOpen;
  const w = document.getElementById('chat-window');
  const badge = document.querySelector('.chat-badge');
  w.style.display = chatOpen ? 'block' : 'none';
  if (chatOpen && badge) badge.style.display = 'none';
  if (chatOpen && chatStep === 'init') initChat();
}

function initChat() {
  chatStep = 'faq';
  addBotMsg('👋 Hi! I\'m the GlobalPath assistant. I can answer your questions about studying abroad or connect you with a counselor.');
  setTimeout(() => {
    addBotMsg('What would you like to know?');
    showOptions(Object.keys(faqs));
  }, 600);
}

function addBotMsg(text) {
  const msgs = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.className = 'msg bot';
  el.textContent = text;
  msgs.appendChild(el);
  msgs.scrollTop = msgs.scrollHeight;
}

function addUserMsg(text) {
  const msgs = document.getElementById('chatMessages');
  const el = document.createElement('div');
  el.className = 'msg user';
  el.textContent = text;
  msgs.appendChild(el);
  msgs.scrollTop = msgs.scrollHeight;
}

function showOptions(opts) {
  const container = document.getElementById('chatOptions');
  container.innerHTML = '';
  opts.forEach(opt => {
    const btn = document.createElement('button');
    btn.className = 'chat-opt';
    btn.textContent = opt;
    btn.onclick = () => handleOption(opt);
    container.appendChild(btn);
  });
}

function handleOption(key) {
  document.getElementById('chatOptions').innerHTML = '';
  addUserMsg(key);
  const answer = faqs[key];
  if (answer === '__lead__') {
    setTimeout(() => {
      addBotMsg('Sure! Drop your name and phone number below — a counselor will call you within a few hours. 📞');
      document.getElementById('chatLeadForm').style.display = 'flex';
      document.getElementById('chatLeadForm').style.flexDirection = 'column';
    }, 400);
  } else {
    setTimeout(() => {
      addBotMsg(answer);
      setTimeout(() => {
        addBotMsg('Anything else I can help you with?');
        const remaining = Object.keys(faqs).filter(k => k !== key);
        showOptions(remaining);
      }, 600);
    }, 400);
  }
}

function sendChatMsg() {
  const input = document.getElementById('chatInput');
  const text = input.value.trim();
  if (!text) return;
  addUserMsg(text);
  input.value = '';
  setTimeout(() => {
    addBotMsg("Great question! For the most accurate answer, I'd recommend booking a free call with one of our counselors. They'll give you a personalized response based on your profile.");
    setTimeout(() => showOptions(['Talk to a counselor', 'Which countries do you support?', 'How much does it cost?']), 500);
  }, 500);
}

function submitChatLead() {
  const name = document.getElementById('chatName').value.trim();
  const phone = document.getElementById('chatPhone').value.trim();
  if (!name || !phone) { alert('Please fill in both fields.'); return; }
  document.getElementById('chatLeadForm').style.display = 'none';
  addBotMsg(`✅ Got it, ${name}! We'll call you at ${phone} within 24 hours. Looking forward to helping you study abroad! 🌍`);
}
