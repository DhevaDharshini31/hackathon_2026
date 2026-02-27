const Wellness = {
    init() {
        this.addWellnessButton();
    },

    addWellnessButton() {
        const btn = document.createElement('button');
        btn.innerHTML = '<i class="fas fa-leaf"></i> <span>Breathe</span>';
        btn.className = 'btn btn-outline';
        btn.style.position = 'fixed';
        btn.style.bottom = '2rem';
        btn.style.right = '2rem';
        btn.style.zIndex = '1000';
        btn.style.borderRadius = '50px';
        btn.onclick = () => this.showModal();
        document.body.appendChild(btn);
    },

    showModal() {
        const modal = document.createElement('div');
        modal.id = 'wellness-modal';
        modal.className = 'glass';
        modal.style.cssText = `
            position: fixed; top: 0; left: 0; width: 100%; height: 100%;
            background: rgba(15, 23, 42, 0.9); z-index: 2000;
            display: flex; flex-direction: column; align-items: center; justify-content: center;
        `;

        modal.innerHTML = `
            <div class="glass-card" style="padding: 4rem; text-align: center; max-width: 500px;">
                <h2 style="margin-bottom: 2rem;">Mindfulness Break</h2>
                <div id="breathe-circle" style="
                    width: 150px; height: 150px; background: var(--primary);
                    border-radius: 50%; margin: 2rem auto;
                    display: flex; align-items: center; justify-content: center;
                    transition: all 4s ease-in-out;
                    box-shadow: 0 0 40px rgba(99, 102, 241, 0.4);
                ">
                    <span id="breathe-text" style="font-weight: 800;">INHALE</span>
                </div>
                <p id="breathe-subtext" style="color: var(--text-muted); margin-bottom: 2rem;">Take a moment to recharge.</p>
                <button class="btn btn-outline" onclick="document.getElementById('wellness-modal').remove()">Return to Quest</button>
            </div>
        `;

        document.body.appendChild(modal);
        this.startBreathing();
    },

    startBreathing() {
        const circle = document.getElementById('breathe-circle');
        const text = document.getElementById('breathe-text');
        let state = 'inhale';

        const cycle = () => {
            if (state === 'inhale') {
                circle.style.transform = 'scale(1.5)';
                circle.style.background = 'var(--secondary)';
                text.innerText = 'EXHALE';
                state = 'exhale';
            } else {
                circle.style.transform = 'scale(1)';
                circle.style.background = 'var(--primary)';
                text.innerText = 'INHALE';
                state = 'inhale';
            }
        };

        this.breatheInterval = setInterval(cycle, 4000);
        // Clean up when modal closed
        const observer = new MutationObserver(() => {
            if (!document.getElementById('wellness-modal')) {
                clearInterval(this.breatheInterval);
                observer.disconnect();
            }
        });
        observer.observe(document.body, { childList: true });
    }
};

document.addEventListener('DOMContentLoaded', () => Wellness.init());
