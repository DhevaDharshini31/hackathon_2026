// Core State Management
const LearnQuest = {
    user: {
        name: "Felix",
        level: 12,
        xp: 2450,
        xpToNext: 3000,
        streak: 12,
        coins: 450,
        badges: []
    },

    init() {
        console.log("LearnQuest initialized!");
        this.setupNavScroll();
        this.animateStats();
    },

    setupNavScroll() {
        const nav = document.querySelector('.navbar');
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                nav.style.padding = "0.75rem 2rem";
                nav.style.background = "rgba(15, 23, 42, 0.9)";
            } else {
                nav.style.padding = "1rem 2rem";
                nav.style.background = "var(--glass-bg)";
            }
        });
    },

    animateStats() {
        const stats = document.querySelectorAll('.stat-value');
        stats.forEach(stat => {
            const text = stat.innerText;
            if (text.includes('k')) {
                // Keep as is or animate float
            } else if (!isNaN(text)) {
                this.countUp(stat, parseInt(text));
            }
        });
    },

    countUp(element, target) {
        let current = 0;
        const duration = 1500;
        const stepTime = Math.abs(Math.floor(duration / target));
        const timer = setInterval(() => {
            current += 1;
            element.innerText = current;
            if (current == target) clearInterval(timer);
        }, stepTime);
    }
};

document.addEventListener('DOMContentLoaded', () => LearnQuest.init());
