// ===== AUDIO CONTEXT =====
let audioCtx;
function getAudioCtx() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    return audioCtx;
}

function playTone(freq, duration, type = 'sine', volume = 0.15) {
    try {
        const ctx = getAudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);
        gain.gain.setValueAtTime(volume, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + duration);
    } catch (e) { }
}

function playHoverSound() { playTone(800, 0.1, 'sine', 0.08); }
function playDodgeSound() {
    playTone(400, 0.15, 'triangle', 0.1);
    setTimeout(() => playTone(350, 0.1, 'triangle', 0.08), 80);
}
function playCelebrationSound() {
    const notes = [523, 659, 784, 1047, 784, 1047, 1319, 1396, 1568];
    notes.forEach((note, i) => {
        setTimeout(() => playTone(note, 0.4, 'sine', 0.1), i * 100);
    });
}

// ===== FLOATING HEARTS BACKGROUND =====
function createFloatingHearts() {
    const container = document.getElementById('heartsBg');
    if (!container) return;
    const heartEmojis = ['💕', '💖', '💗', '💓', '💝', '🩷', '❤️', '💘', '♥️', '😍', '🥰', '💞', '💌', '🌹', '✨'];
    for (let i = 0; i < 35; i++) {
        const heart = document.createElement('span');
        heart.className = 'floating-heart';
        heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
        heart.style.left = Math.random() * 100 + '%';
        heart.style.fontSize = (12 + Math.random() * 24) + 'px';
        heart.style.animationDuration = (5 + Math.random() * 10) + 's';
        heart.style.animationDelay = Math.random() * 10 + 's';
        container.appendChild(heart);
    }
}

// ===== SPARKLES =====
function createSparkles() {
    const container = document.getElementById('sparkleContainer');
    if (!container) return;
    for (let i = 0; i < 30; i++) {
        const sparkle = document.createElement('div');
        sparkle.className = 'sparkle';
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.top = Math.random() * 100 + '%';
        sparkle.style.animationDuration = (1 + Math.random() * 2) + 's';
        sparkle.style.animationDelay = Math.random() * 3 + 's';
        sparkle.style.width = (2 + Math.random() * 5) + 'px';
        sparkle.style.height = sparkle.style.width;
        container.appendChild(sparkle);
    }
}

// ===== NO BUTTON DODGE LOGIC =====
let dodgeCount = 0;
const dodgeMessages = [
    "Hehe, can't catch me! 😜",
    "Are you sure about that? 🥺",
    "Try again~ 💕",
    "Nope! Pick the other one! 😏",
    "I don't think so! 💖",
    "Wrong choice, sweetie! 🌸",
    "You know the right answer! 😘",
    "Almost! ...not really 😂",
    "That's not the right one~ 🎀",
    "Just say YES! 🥰"
];

function handleNoButton() {
    const btnNo = document.getElementById('btnNo');
    const card = document.getElementById('valentineCard');
    if (!btnNo || !card) return;

    dodgeCount++;
    playDodgeSound();

    const dodgeMsg = document.getElementById('dodgeMsg');
    if (dodgeMsg) {
        dodgeMsg.textContent = dodgeMessages[(dodgeCount - 1) % dodgeMessages.length];
        dodgeMsg.classList.add('show');
        setTimeout(() => dodgeMsg.classList.remove('show'), 2000);
    }

    const cardRect = card.getBoundingClientRect();
    const btnRect = btnNo.getBoundingClientRect();
    const margin = 20;

    const maxX = cardRect.width - btnRect.width - margin;
    const maxY = cardRect.height - btnRect.height - margin;

    const newX = margin + Math.random() * (maxX - margin);
    const newY = margin + Math.random() * (maxY - margin);

    btnNo.classList.add('dodging');
    btnNo.style.position = 'absolute';
    btnNo.style.left = newX + 'px';
    btnNo.style.top = newY + 'px';
    btnNo.style.zIndex = '20';
}

// ===== YES CLICK - CELEBRATION =====
function handleYes() {
    playCelebrationSound();
    const overlay = document.getElementById('celebrationOverlay');
    if (overlay) overlay.classList.add('active');
    createConfetti();
    triggerLoveShower(60);
}

// ===== CONFETTI =====
function createConfetti() {
    const container = document.getElementById('confettiContainer');
    if (!container) return;
    const shapes = ['❤️', '💕', '💖', '✨', '🌟', '🩷', '💗', '🎀'];

    for (let i = 0; i < 70; i++) {
        const piece = document.createElement('span');
        piece.className = 'confetti-piece';
        piece.textContent = shapes[Math.floor(Math.random() * shapes.length)];
        piece.style.left = Math.random() * 100 + '%';
        piece.style.fontSize = (12 + Math.random() * 20) + 'px';
        piece.style.animationDuration = (2 + Math.random() * 3) + 's';
        piece.style.animationDelay = Math.random() * 2 + 's';
        container.appendChild(piece);
    }
}

// ===== LOVE EMOJI SHOWER =====
let isShowering = false;
function triggerLoveShower(count = 35) {
    if (isShowering) return;
    isShowering = true;

    const container = document.createElement('div');
    container.className = 'love-shower-container';
    document.body.appendChild(container);

    const emojis = ['💕', '💖', '💗', '💓', '💝', '🩷', '❤️', '💘', '♥️', '😍', '🥰', '💞', '💌', '🌹', '✨', '🌸', '💐'];

    for (let i = 0; i < count; i++) {
        const emoji = document.createElement('span');
        emoji.className = 'shower-emoji';
        emoji.textContent = emojis[Math.floor(Math.random() * emojis.length)];

        emoji.style.left = Math.random() * 100 + '%';
        emoji.style.fontSize = (20 + Math.random() * 30) + 'px';
        emoji.style.animationDuration = (1.5 + Math.random() * 3) + 's';
        emoji.style.animationDelay = (Math.random() * 2) + 's';

        // CSS drift variable for wider coverage
        const drift = (Math.random() - 0.5) * 100;
        emoji.style.setProperty('--drift', drift + 'px');

        container.appendChild(emoji);
    }

    setTimeout(() => {
        container.remove();
        isShowering = false;
    }, 5500);
}

// ===== ENVELOPE INTERACTION =====
function initEnvelopes() {
    document.querySelectorAll('.envelope').forEach(envelope => {
        envelope.addEventListener('click', (e) => {
            const letter = envelope.querySelector('.letter-paper');
            // If clicking inside the paper while open, don't close
            if (letter && letter.contains(e.target) && envelope.classList.contains('open')) {
                return;
            }

            envelope.classList.toggle('open');
            if (envelope.classList.contains('open')) {
                playTone(523, 0.15, 'sine', 0.1);
                setTimeout(() => playTone(659, 0.15, 'sine', 0.08), 120);
                triggerLoveShower(45);
            } else {
                playTone(784, 0.1, 'sine', 0.06);
            }
        });
    });
}

// ===== INITIALIZE =====
document.addEventListener('DOMContentLoaded', () => {
    createFloatingHearts();
    createSparkles();
    initEnvelopes();

    const btnNo = document.getElementById('btnNo');
    if (btnNo) {
        btnNo.addEventListener('mouseenter', handleNoButton);
        btnNo.addEventListener('touchstart', (e) => {
            e.preventDefault();
            handleNoButton();
        });
    }

    const btnYes = document.getElementById('btnYes');
    if (btnYes) {
        btnYes.addEventListener('mouseenter', playHoverSound);
    }

    // Global triggers for emotional immersion in all sections
    document.querySelectorAll('.calendar-card, .important-days-title, .celebration-content h1').forEach(item => {
        item.addEventListener('click', (e) => {
            e.stopPropagation();
            triggerLoveShower(25);
        });
    });

    // Background clicks trigger subtle emotional shower
    const celebrationOverlay = document.getElementById('celebrationOverlay');
    if (celebrationOverlay) {
        celebrationOverlay.addEventListener('click', (e) => {
            if (e.target.id === 'celebrationOverlay' || e.target.classList.contains('celebration-content')) {
                triggerLoveShower(20);
            }
        });
    }

    // Image popup logic (Letter & Gallery)
    const lightboxTrigger = (imgElement) => {
        const lightbox = document.createElement('div');
        lightbox.className = 'image-lightbox';
        lightbox.innerHTML = `<img src="${imgElement.src}" alt="Full View"><div class="close-lightbox">✕</div>`;
        document.body.appendChild(lightbox);
        triggerLoveShower(40);
        lightbox.addEventListener('click', () => lightbox.remove());
    };

    const poppingImg = document.querySelector('.popping-letter-img');
    if (poppingImg) {
        poppingImg.addEventListener('click', () => lightboxTrigger(poppingImg));
    }

    document.querySelectorAll('.gallery-img').forEach(img => {
        img.addEventListener('click', () => lightboxTrigger(img));
    });

    // ===== CURSOR HEART TRAIL LOGIC =====
    let lastX = 0;
    let lastY = 0;
    const distanceThreshold = 40; // Pixels to move before spawning a heart

    document.addEventListener('mousemove', (e) => {
        const x = e.clientX;
        const y = e.clientY;

        const distance = Math.sqrt(Math.pow(x - lastX, 2) + Math.pow(y - lastY, 2));

        if (distance > distanceThreshold) {
            createCursorHeart(x, y);
            lastX = x;
            lastY = y;
        }
    });

    function createCursorHeart(x, y) {
        const heart = document.createElement('div');
        heart.className = 'cursor-heart';
        heart.textContent = '💙'; // Blue Heart
        heart.style.left = x + 'px';
        heart.style.top = y + 'px';

        // Add slight random variation
        const size = 12 + Math.random() * 10;
        heart.style.fontSize = size + 'px';

        document.body.appendChild(heart);

        // Remove heart after animation ends
        setTimeout(() => heart.remove(), 1000);
    }
});
