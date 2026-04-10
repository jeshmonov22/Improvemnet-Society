document.addEventListener('DOMContentLoaded', () => {
    // Current year for footer
    const yearEl = document.getElementById('year');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Mobile Menu
    const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
    const mobileMenu = document.querySelector('.mobile-menu');
    const mobileLinks = document.querySelectorAll('.mobile-link');
    if (mobileMenuBtn && mobileMenu) {
        mobileMenuBtn.addEventListener('click', () => mobileMenu.classList.toggle('active'));
        mobileLinks.forEach(link => link.addEventListener('click', () => mobileMenu.classList.remove('active')));
    }

    // Navbar Scroll
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 20) navbar.classList.add('scrolled');
        else navbar.classList.remove('scrolled');
    });

    // Reveal Animations
    const revealElements = document.querySelectorAll('.reveal');
    const revealOnScroll = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "0px 0px -50px 0px" });
    revealElements.forEach(el => revealOnScroll.observe(el));

    // Daily Topic Rotation
    const dailyTopics = [
        "How do you plan to leverage the Global University Pathway?",
        "Debate: Is AI accelerating or destroying human cognitive capabilities?",
        "Startup Pitch: A tech solution for local Samarkand tourism.",
        "Speaking Challenge: Explain your biggest failure in exactly 60 seconds.",
        "IELTS Question: Describe a time you lead a team successfully."
    ];
    const dayOfYear = new Date().getDate();
    const dailyTopicText = document.getElementById('daily-topic-text');
    if(dailyTopicText) {
        dailyTopicText.textContent = dailyTopics[dayOfYear % dailyTopics.length];
    }

    // ======================================
    // WAITLIST & PRICING SELECTION LOGIC
    // ======================================
    const waitlistModal = document.getElementById('waitlist-modal');
    const modalClose = document.getElementById('modal-close');
    const waitlistForm = document.getElementById('waitlist-form');
    const waitlistSubmitBtn = document.getElementById('waitlist-submit');
    const planSelect = document.getElementById('modal-plan-select');

    // Main Hero Button
    const heroBtn = document.getElementById('waitlist-btn');
    if (heroBtn) {
        heroBtn.addEventListener('click', () => {
            planSelect.value = ''; // Reset
            waitlistModal.classList.remove('hidden');
        });
    }

    // Pricing Buttons
    const selectPlanBtns = document.querySelectorAll('.select-plan');
    selectPlanBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.pricing-card');
            const planTitle = card.querySelector('h4').textContent.toLowerCase();
            
            // Auto-select dropdown based on clicked card
            if (planTitle.includes('debate')) planSelect.value = 'debate';
            else if (planTitle.includes('volunteer')) planSelect.value = 'volunteer';
            else if (planTitle.includes('speaking')) planSelect.value = 'speaking';
            else if (planTitle.includes('startup')) planSelect.value = 'startup';
            else if (planTitle.includes('ielts')) planSelect.value = 'ielts';
            else if (planTitle.includes('full access')) planSelect.value = 'full';

            waitlistModal.classList.remove('hidden');
        });
    });

    if (modalClose) {
        modalClose.addEventListener('click', () => waitlistModal.classList.add('hidden'));
    }

    if (waitlistForm) {
        waitlistForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const originalText = waitlistSubmitBtn.textContent;
            waitlistSubmitBtn.textContent = 'Processing request...';
            waitlistSubmitBtn.disabled = true;

            setTimeout(() => {
                waitlistSubmitBtn.textContent = 'Registration Confirmed!';
                waitlistSubmitBtn.style.background = '#10b981';
                
                setTimeout(() => {
                    waitlistModal.classList.add('hidden');
                    waitlistForm.reset();
                    waitlistSubmitBtn.textContent = originalText;
                    waitlistSubmitBtn.disabled = false;
                    waitlistSubmitBtn.style.background = '';
                }, 2000);
            }, 1200);
        });
    }

    // ======================================
    // MENTOR AI CHATBOT LOGIC
    // ======================================
    const chatToggleBtn = document.getElementById('chat-toggle');
    const chatWindow = document.getElementById('chat-window');
    const chatCloseBtn = document.getElementById('chat-close');
    const chatForm = document.getElementById('chat-form');
    const chatInput = document.getElementById('chat-input');
    const chatBody = document.getElementById('chat-body');
    const chatBadge = document.querySelector('.chat-badge');

    if (chatToggleBtn) {
        chatToggleBtn.addEventListener('click', () => {
            chatWindow.classList.remove('hidden');
            if (chatBadge) chatBadge.style.display = 'none';
            chatInput.focus();
        });
    }

    if (chatCloseBtn) chatCloseBtn.addEventListener('click', () => chatWindow.classList.add('hidden'));

    const botRules = [
        {
            keywords: ['price', 'pricing', 'cost', 'fee', 'much', 'pay', 'uzs'],
            response: "Our modules range from FREE (Debate Club) to 30,000 UZS/month for IELTS. However, our absolute Best Value is the Full Access Package at 70,000 UZS/month, which unlocks every single ecosystem feature!"
        },
        {
            keywords: ['ielts', 'cefr', 'sat', 'exam', 'test', 'ubc', 'scholarship'],
            response: "The IELTS/SAT Hub includes direct mentorship from a University of British Columbia 100% Scholarship Student! It is priced at 30,000 UZS/month."
        },
        {
            keywords: ['startup', 'business', 'innovat', 'pitch', 'investor'],
            response: "In the Startup Lab (20,000 UZS/mo), we develop real pitch decks and dive deep into investor mindset training and SaaS product basics."
        },
        {
            keywords: ['speak', 'fluency', 'pronunciation', 'stage'],
            response: "The Speaking Club (20,000 UZS/mo) offers intense public speaking and stage confidence building through a proven boost system."
        },
        {
            keywords: ['debate', 'argue', 'critical', 'cognitive'],
            response: "The Debate Club is absolutely FREE! It's our foundation for critical thinking, building argument structures and statistical analysis."
        },
        {
            keywords: ['volunteer', 'social', 'impact'],
            response: "Our Volunteering portal (10,000 UZS/mo) helps you engage locally and shows you how to design your own social projects."
        },
        {
            keywords: ['pathway', 'university', 'admission', 'abroad', 'portfolio'],
            response: "Our Global University Pathway provides specific roadmaps, motivation letter strategies, and portfolio building to aim for top 100 universities globally."
        },
        {
            keywords: ['join', 'register', 'apply', 'waitlist'],
            response: "Awesome! You can click any of the Pricing buttons on the site to pull up the Registration Modal, or consult us on Telegram (@javokhir_eshmanov)."
        },
        {
            keywords: ['hello', 'hi', 'hey', 'greetings'],
            response: "Hello! I am the Improvement Society Mentor AI. Are you looking for Pricing details, or information on specific hubs like IELTS, Startups, or the University Pathway?"
        }
    ];

    function appendMessage(text, isUser = false) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `message ${isUser ? 'user-message' : 'ai-message'}`;
        msgDiv.textContent = text;
        chatBody.appendChild(msgDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function addTypingIndicator() {
        const typingDiv = document.createElement('div');
        typingDiv.className = `message ai-message typing-indicator`;
        typingDiv.id = 'typing-indicator';
        typingDiv.textContent = '...';
        chatBody.appendChild(typingDiv);
        chatBody.scrollTop = chatBody.scrollHeight;
    }

    function removeTypingIndicator() {
        const indicator = document.getElementById('typing-indicator');
        if (indicator) indicator.remove();
    }

    function generateResponse(userInput) {
        const inputLower = userInput.toLowerCase();
        let foundResponse = null;
        for (let rule of botRules) {
            if (rule.keywords.some(kw => inputLower.includes(kw))) {
                foundResponse = rule.response;
                break;
            }
        }
        if (!foundResponse) {
            foundResponse = "I can definitely help with that, but you might want to ask @javokhir_eshmanov on Telegram for extreme specifics. In the meantime, want to learn about our 70,000 UZS Full Access Package?";
        }

        const delay = Math.min(800 + (foundResponse.length * 15), 2500);
        addTypingIndicator();
        setTimeout(() => {
            removeTypingIndicator();
            appendMessage(foundResponse, false);
        }, delay);
    }

    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const text = chatInput.value.trim();
            if (!text) return;
            appendMessage(text, true);
            chatInput.value = '';
            generateResponse(text);
        });
    }
});
