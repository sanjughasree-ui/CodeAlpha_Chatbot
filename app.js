/* ---------------------------------------------------------
   CampusBot — Retrieval-based Chatbot
   Matches user input against predefined patterns (keywords)
   and returns the best-matching canned response. No external
   AI API — everything runs client-side, so it works on
   GitHub Pages with zero cost and zero setup.
--------------------------------------------------------- */

// Each entry: keywords (any match triggers it) + response
const KNOWLEDGE_BASE = [
  {
    keywords: ["hello", "hi", "hey", "good morning", "good evening"],
    response: "Hey there! 👋 I'm CampusBot. Ask me about admissions, fees, hostel, bus routes, or timings — or tap a quick reply below."
  },
  {
    keywords: ["admission", "apply", "enroll", "enrollment"],
    response: "Admissions open every June. You'll need your 12th mark sheet, transfer certificate, and a passport photo. Apply through the college admissions portal."
  },
  {
    keywords: ["fee", "fees", "tuition", "payment", "cost"],
    response: "Tuition fees vary by department. You can view the exact fee structure on the college website under Admissions → Fee Structure, or ask the accounts office."
  },
  {
    keywords: ["hostel", "accommodation", "room", "stay"],
    response: "Hostel accommodation is available for both boys and girls, first-come-first-served. Applications open alongside admissions — visit the Hostel Office for details."
  },
  {
    keywords: ["bus", "transport", "route", "pass"],
    response: "Bus passes can be applied for through the TransitPass system. Routes run across the city — check the Transport Office for the route map."
  },
  {
    keywords: ["time", "timing", "hours", "schedule", "class"],
    response: "College hours are typically 9:00 AM to 4:00 PM, Monday to Saturday. Exact class schedules depend on your department timetable."
  },
  {
    keywords: ["library", "book", "books"],
    response: "The library is open 8:30 AM–6:00 PM on working days. You can borrow up to 3 books at a time with your student ID."
  },
  {
    keywords: ["exam", "exams", "result", "results"],
    response: "Exam schedules and results are published on the college portal. Check the Examination Cell notice board for the latest updates."
  },
  {
    keywords: ["contact", "phone", "email", "reach"],
    response: "You can reach the main office during working hours, or check the 'Contact Us' page on the official college website for department-wise numbers."
  },
  {
    keywords: ["thank", "thanks", "thank you"],
    response: "You're welcome! Let me know if you have any other questions. 😊"
  },
  {
    keywords: ["bye", "goodbye", "see you"],
    response: "Goodbye! Have a great day. Come back anytime you need help. 👋"
  }
];

const FALLBACK_RESPONSES = [
  "I'm not sure about that one yet — try asking about admissions, fees, hostel, bus routes, timings, library, or exams.",
  "Hmm, I don't have an answer for that. Could you rephrase, or pick one of the topics below?"
];

const QUICK_REPLIES = ["Admissions", "Fees", "Hostel", "Bus routes", "Library", "Exam results"];

const chatWindow = document.getElementById("chatWindow");
const chatForm = document.getElementById("chatForm");
const userInput = document.getElementById("userInput");
const quickRepliesEl = document.getElementById("quickReplies");

function addMessage(text, sender) {
  const div = document.createElement("div");
  div.className = `msg ${sender}`;
  div.textContent = text;
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function showTyping() {
  const div = document.createElement("div");
  div.className = "typing";
  div.id = "typingIndicator";
  div.innerHTML = "<span></span><span></span><span></span>";
  chatWindow.appendChild(div);
  chatWindow.scrollTop = chatWindow.scrollHeight;
}

function hideTyping() {
  const el = document.getElementById("typingIndicator");
  if (el) el.remove();
}

function findResponse(message) {
  const lower = message.toLowerCase();
  for (const entry of KNOWLEDGE_BASE) {
    if (entry.keywords.some(k => lower.includes(k))) {
      return entry.response;
    }
  }
  return FALLBACK_RESPONSES[Math.floor(Math.random() * FALLBACK_RESPONSES.length)];
}

function handleUserMessage(text) {
  if (!text.trim()) return;
  addMessage(text, "user");
  userInput.value = "";
  showTyping();

  setTimeout(() => {
    hideTyping();
    addMessage(findResponse(text), "bot");
  }, 550 + Math.random() * 400);
}

chatForm.addEventListener("submit", e => {
  e.preventDefault();
  handleUserMessage(userInput.value);
});

/* Quick reply chips */
QUICK_REPLIES.forEach(label => {
  const btn = document.createElement("button");
  btn.textContent = label;
  btn.addEventListener("click", () => handleUserMessage(label));
  quickRepliesEl.appendChild(btn);
});

/* Initial greeting */
addMessage("Hi! I'm CampusBot 🤖 Ask me about admissions, fees, hostel, bus routes, or exam timings.", "bot");
