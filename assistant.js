/* ==========================================================================
   Ballyagran National School - Website Assistant Bot (assistant.js)
   Self-contained parent & visitor helper bot — edit Q&A entries below anytime!
   ========================================================================== */
(function () {
  const KNOWLEDGE_BASE = [
    {
      keywords: ["hours", "time", "open", "start", "finish", "home time", "bell", "morning", "collection"],
      answer: "<strong>School Hours:</strong><br>• School opens at <strong>9:10 AM</strong> (classes begin at <strong>9:20 AM</strong>).<br>• Junior &amp; Senior Infants finish at <strong>2:00 PM</strong>.<br>• 1st to 6th Class finish at <strong>3:00 PM</strong>.<br><br>See <a href='enrolment.html#attendance'>Punctuality &amp; Attendance</a> for more."
    },
    {
      keywords: ["enrol", "enrolment", "admission", "apply", "application", "register", "junior infants", "place"],
      answer: "<strong>Admissions &amp; Enrolment:</strong><br>We welcome applications for Junior Infants, mainstream classes, and our Autism classes (<em>An Cuan</em> &amp; <em>Mol an Óige</em>).<br><br>Visit our <a href='enrolment.html'>Admissions Page</a> or call the office on <strong>063 82015</strong> to request an application form."
    },
    {
      keywords: ["cuan", "mol an oige", "autism", "asd", "special class", "special needs", "sna"],
      answer: "<strong>An Cuan &amp; Mol an Óige:</strong><br>Our dedicated Autism classes provide a structured, nurturing learning environment supported by experienced teachers and Special Needs Assistants.<br><br>Learn more on our <a href='enrolment.html'>Admissions Page</a> or <a href='class-journals.html#an-cuan'>Class Journals</a>."
    },
    {
      keywords: ["policy", "policies", "safeguarding", "bullying", "cinealta", "behaviour", "aup", "medication", "complaints"],
      answer: "<strong>School Policies:</strong><br>All ratified policies—including Child Safeguarding, Bí Cineálta (Anti-Bullying), Code of Behaviour, and Admissions—are available on our <a href='school-policies.html'>School Policies Page</a>."
    },
    {
      keywords: ["book", "booklist", "stationery", "copy", "copies", "supplies"],
      answer: "<strong>Booklists &amp; Stationery:</strong><br>Under the Primary Schoolbooks Scheme, all schoolbooks, workbooks, and core copybooks are provided free of charge. Class stationery lists are sent to parents each June.<br><br>View details under <a href='enrolment.html#booklists'>Booklists</a>."
    },
    {
      keywords: ["uniform", "tracksuit", "jumper", "pe", "clothes", "crest"],
      answer: "<strong>School Uniform:</strong><br>Pupils wear the official Ballyagran NS crest jumper/cardigan, polo shirt, and dark trousers/pinafore, with the school tracksuit worn on P.E. days. See <a href='enrolment.html#uniform'>School Uniform</a>."
    },
    {
      keywords: ["afterschool", "junior hour", "childcare", "after school"],
      answer: "<strong>Ballyagran Junior Hour Afterschool:</strong><br>Our afterschool service is accepting placements for the 2026/2027 school year. Phone the school office on <strong>063 82015</strong> for availability and details."
    },
    {
      keywords: ["contact", "phone", "email", "address", "location", "where", "eircode", "roll", "number", "office"],
      answer: "<strong>Contact Ballyagran National School:</strong><br>• <strong>Address:</strong> Ballyagran, Kilmallock, Co. Limerick<br>• <strong>Phone:</strong> <a href='tel:06382015'>063 82015</a><br>• <strong>Email:</strong> <a href='mailto:info@ballyagrannationalschool.com'>info@ballyagrannationalschool.com</a><br>• <strong>Roll No:</strong> 19323F<br><br>Or send a message on our <a href='contact-us.html'>Contact Page</a>."
    },
    {
      keywords: ["calendar", "holiday", "holidays", "term", "break", "midterm", "closed", "closure"],
      answer: "<strong>School Calendar:</strong><br>Term dates, mid-term breaks, and school closures are shared with families at the start of the school year. Check <a href='enrolment.html#calendar'>Calendar Info</a> or <a href='events-news.html#events'>Upcoming Events</a>."
    },
    {
      keywords: ["staff", "principal", "teacher", "history", "mission", "board", "parents association"],
      answer: "<strong>About Our School:</strong><br>Scoil Béal Átha Grean opened in July 1974 and currently has 105 students, 10 teachers, and 7 Special Needs Assistants. Read more on our <a href='mission-statement.html'>About &amp; Mission Statement Page</a>."
    }
  ];

  const widgetHTML = `
    <button class="bns-chat-launcher" id="bnsChatToggle" aria-label="Open School Assistant">
      <span class="bns-chat-launcher-dot"></span>
      <span>Ask Ballyagran NS</span>
    </button>

    <div class="bns-chat-window" id="bnsChatWindow" role="dialog" aria-label="Ballyagran NS Assistant">
      <div class="bns-chat-header">
        <div class="bns-chat-header-info">
          <img src="https://cdn.prod.website-files.com/58519d59bf5820f51c04c9be/5a009e70be03e300015f0c1d_ballygran-ns-logo.webp" alt="Crest" />
          <div>
            <div class="bns-chat-title">Ballyagran NS Assistant</div>
            <div class="bns-chat-subtitle">Instant help for parents &amp; visitors</div>
          </div>
        </div>
        <button class="bns-chat-close" id="bnsChatClose" aria-label="Close chat">&times;</button>
      </div>

      <div class="bns-chat-messages" id="bnsChatMessages">
        <div class="bns-msg bot">
          Fáilte! 👋 Welcome to <strong>Ballyagran National School</strong>. How can I help you today? Pick a quick topic below or type a question.
        </div>
      </div>

      <div class="bns-quick-chips" id="bnsQuickChips">
        <button class="bns-chip" data-q="What are the school hours?">School Hours</button>
        <button class="bns-chip" data-q="How do I apply for enrolment?">Admissions</button>
        <button class="bns-chip" data-q="Where can I find school policies?">Policies</button>
        <button class="bns-chip" data-q="Tell me about An Cuan">An Cuan</button>
        <button class="bns-chip" data-q="What is the school phone number and email?">Contact Office</button>
      </div>

      <form class="bns-chat-input-area" id="bnsChatForm">
        <input type="text" class="bns-chat-input" id="bnsChatInput" placeholder="Ask about hours, admissions, policies..." autocomplete="off" />
        <button type="submit" class="bns-chat-send">Send</button>
      </form>
    </div>
  `;

  document.addEventListener("DOMContentLoaded", function () {
    const container = document.createElement("div");
    container.innerHTML = widgetHTML;
    document.body.appendChild(container);

    const toggleBtn = document.getElementById("bnsChatToggle");
    const closeBtn = document.getElementById("bnsChatClose");
    const chatWindow = document.getElementById("bnsChatWindow");
    const messagesBox = document.getElementById("bnsChatMessages");
    const chatForm = document.getElementById("bnsChatForm");
    const chatInput = document.getElementById("bnsChatInput");
    const chips = document.querySelectorAll(".bns-chip");

    toggleBtn.addEventListener("click", function () {
      chatWindow.classList.toggle("open");
      if (chatWindow.classList.contains("open")) {
        chatInput.focus();
      }
    });

    closeBtn.addEventListener("click", function () {
      chatWindow.classList.remove("open");
    });

    function addMessage(html, sender) {
      const div = document.createElement("div");
      div.className = "bns-msg " + sender;
      div.innerHTML = html;
      messagesBox.appendChild(div);
      messagesBox.scrollTop = messagesBox.scrollHeight;
    }

    function getReply(question) {
      const q = question.toLowerCase();
      let bestMatch = null;
      let highestScore = 0;

      for (const item of KNOWLEDGE_BASE) {
        let score = 0;
        for (const kw of item.keywords) {
          if (q.includes(kw)) {
            score += kw.length;
          }
        }
        if (score > highestScore) {
          highestScore = score;
          bestMatch = item.answer;
        }
      }

      if (bestMatch) {
        return bestMatch;
      }

      return "I'm not sure about that specific detail yet, but our school office would be happy to help!<br><br>📞 Call <strong><a href='tel:06382015'>063 82015</a></strong><br>✉️ Email <strong><a href='mailto:info@ballyagrannationalschool.com'>info@ballyagrannationalschool.com</a></strong><br>Or use our <a href='contact-us.html'>Contact Form</a>.";
    }

    function handleUserQuery(text) {
      const trimmed = text.trim();
      if (!trimmed) return;
      addMessage(trimmed.replace(/</g, "&lt;").replace(/>/g, "&gt;"), "user");
      setTimeout(function () {
        addMessage(getReply(trimmed), "bot");
      }, 220);
    }

    chatForm.addEventListener("submit", function (e) {
      e.preventDefault();
      handleUserQuery(chatInput.value);
      chatInput.value = "";
    });

    chips.forEach(function (chip) {
      chip.addEventListener("click", function () {
        handleUserQuery(chip.getAttribute("data-q"));
      });
    });
  });
})();
