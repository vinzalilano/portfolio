/* ==========================================================================
   4. INTERACTIVE FLOATING AI CHATBOT
   ========================================================================== */
window.initChatbot = function() {
  const chatbotWidget = document.querySelector('.chatbot-widget');
  if (!chatbotWidget) return;

  const chatbotTrigger = document.getElementById('chatbot-trigger');
  const chatbotClose = document.getElementById('chatbot-close');
  const chatMessagesBody = document.getElementById('chat-messages');
  const chatInputForm = document.getElementById('chat-input-form');
  const chatTextarea = document.getElementById('chat-textarea');
  const chatCharCounter = document.getElementById('chat-char-counter');
  const chatChips = document.querySelectorAll('.chat-chip');

  if (!chatbotTrigger || !chatbotClose || !chatMessagesBody || !chatInputForm || !chatTextarea) return;

  // 4a. Drawer Toggle logic
  chatbotTrigger.addEventListener('click', () => {
    chatbotWidget.classList.toggle('is-open');
    if (chatbotWidget.classList.contains('is-open')) {
      // Clear trigger notification badge if clicked
      const notification = chatbotTrigger.querySelector('.trigger-notification');
      if (notification) notification.remove();
      // Scroll to bottom of current messages
      scrollChatToBottom();
      // Focus textarea
      chatTextarea.focus();
    }
  });

  chatbotClose.addEventListener('click', (e) => {
    e.stopPropagation(); // Avoid triggering parent event
    chatbotWidget.classList.remove('is-open');
  });

  // Close drawer if user clicks outside of chatbot widget when open
  document.addEventListener('click', (e) => {
    if (chatbotWidget.classList.contains('is-open') && !chatbotWidget.contains(e.target)) {
      chatbotWidget.classList.remove('is-open');
    }
  });

  // 4b. Textarea height resizing and character count checks
  chatTextarea.addEventListener('input', () => {
    // Resize height
    chatTextarea.style.height = 'auto';
    chatTextarea.style.height = `${Math.min(chatTextarea.scrollHeight, 80)}px`;
    
    // Character limit tracking
    const currentLength = chatTextarea.value.length;
    chatCharCounter.textContent = `${currentLength}/1000`;
  });

  // 4c. Send message handler
  chatInputForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const userMessageText = chatTextarea.value.trim();
    if (!userMessageText) return;
    
    sendMessage(userMessageText);
    chatTextarea.value = '';
    chatTextarea.style.height = 'auto';
    chatCharCounter.textContent = '0/1000';
  });

  // Support hitting Enter to send (without Shift key)
  chatTextarea.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      chatInputForm.dispatchEvent(new Event('submit'));
    }
  });

  // 4d. Choice chips click options
  chatChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const chipQuestion = chip.getAttribute('data-question');
      sendMessage(chipQuestion);
    });
  });

  // 4e. Core messaging function
  function sendMessage(text) {
    // Append User message bubble
    appendMessage(text, 'outgoing', '👤');
    scrollChatToBottom();
    
    // Show typing state indicator
    const typingIndicatorElement = showTypingIndicator();
    scrollChatToBottom();

    // Trigger AI response generation with realistic typing delay
    setTimeout(() => {
      // Remove typing bubble
      typingIndicatorElement.remove();
      
      const response = generateAIResponse(text);
      appendMessage(response, 'incoming', '🤖');
      scrollChatToBottom();
    }, 1200);
  }

  // 4f. Append bubbles utility
  function appendMessage(text, type, avatarIcon) {
    const messageRow = document.createElement('div');
    messageRow.className = `msg-row msg-${type}`;
    
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar-icon';
    avatar.textContent = avatarIcon;

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    
    // Support paragraph breaks for clean structure
    const paragraphs = text.split('\n').map(p => `<p>${p}</p>`).join('');
    bubble.innerHTML = paragraphs;

    messageRow.appendChild(avatar);
    messageRow.appendChild(bubble);
    chatMessagesBody.appendChild(messageRow);
  }

  // 4g. Show typing indicators utility
  function showTypingIndicator() {
    const typingRow = document.createElement('div');
    typingRow.className = 'msg-row msg-incoming typing-bubble-temp';
    
    const avatar = document.createElement('div');
    avatar.className = 'msg-avatar-icon';
    avatar.textContent = '🤖';

    const bubble = document.createElement('div');
    bubble.className = 'msg-bubble';
    bubble.innerHTML = `
      <div class="typing-dots">
        <span></span>
        <span></span>
        <span></span>
      </div>
    `;

    typingRow.appendChild(avatar);
    typingRow.appendChild(bubble);
    chatMessagesBody.appendChild(typingRow);
    return typingRow;
  }

  // 4h. Chat container auto-scroll utility
  function scrollChatToBottom() {
    chatMessagesBody.scrollTop = chatMessagesBody.scrollHeight;
  }

  // 4i. Simulated intelligence response router
  function generateAIResponse(userText) {
    const text = userText.toLowerCase();
    
    // Match suggestions and keywords
    if (text.includes('tech stack') || text.includes('skills') || text.includes('languages') || text.includes('frameworks')) {
      return "Vinz specializes in full-stack architecture!\n🎨 Frontend: JavaScript (ES6+), TypeScript, React, Next.js, and Vue.js.\n⚙️ Backend: Node.js, Python (FastAPI, Django), PHP (Laravel), and SQL/NoSQL databases.\n🧠 AI: OpenAI API integrations, LangChain orchestration, and PyTorch prototyping.";
    }
    
    if (text.includes('recent projects') || text.includes('portfolio work') || text.includes('poultrymate') || text.includes('poultry mate') || text.includes('pickle pro') || text.includes('pickleproworld') || text.includes('fundwise') || text.includes('oms system') || text.includes('omssystem')) {
      return "Vinz has crafted some amazing digital products recently:\n\n1️⃣ PoultryMate — A smart, IoT-enabled poultry farm monitoring and management system.\n\n2️⃣ Pickle Pro World — Court booking & community management platform for pickleball facilities in the Philippines.\n\n3️⃣ FundWise — Financial management app with real-time expense tracking, budget management, and AI-powered insights.\n\n4️⃣ OMS System — Multi-Tenant Office Management System B2B SaaS platform ensuring strict data isolation.";
    }

    if (text.includes('availability') || text.includes('hire') || text.includes('job') || text.includes('freelance') || text.includes('contract')) {
      return "Yes! Vinz is currently open to full-time remote opportunities, contract developer engagements, and select consulting projects.\n\nFeel free to schedule a face-to-face chat using the CTA at the top of the page, or drop him a direct message at vinzalilano22@gmail.com!";
    }

    if (text.includes('contact') || text.includes('email') || text.includes('social') || text.includes('facebook') || text.includes('linkedin') || text.includes('github')) {
      return "You can get in touch with Vinz immediately:\n\n📧 Email: vinzalilano22@gmail.com\n\n🗓️ Scheduling: The Google Mail schedule link is at the top!\n\n🔗 Socials: Head down to the footer to access direct links to his Facebook, GitHub, and Instagram profiles!";
    }

    if (text.includes('hello') || text.includes('hi') || text.includes('hey') || text.includes('sup') || text.includes('greetings')) {
      return "Hi there! 👋 Hope you are having an outstanding day. I can answer any questions you have about Vinz's tech credentials, hackathon wins, development history, or open availability!";
    }

    // Default Fallback Response
    return "That's a fantastic question! Since I'm Vinz's AI twin, I have a solid understanding of his skills, but for that specific inquiry, it's best to consult the real builder!\n\nFeel free to email him directly at vinzalilano22@gmail.com, or click the Schedule Call button above!";
  }
};
