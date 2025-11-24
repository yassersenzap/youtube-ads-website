// ============================================
// GAME DATA - YouTube Ads Masterclass
// ============================================
const missionsData = [
    {
        id: 1,
        missionNumber: "Mission 01",
        videoSrc: "./assets/videos/video1.mp4",
        question: "Quel est ce format publicitaire ?",
        choices: [
            { id: "bumper", label: "Bumper Ads", isCorrect: false },
            { id: "skippable", label: "Skippable In-Stream", isCorrect: true },
            { id: "overlay", label: "Overlay Ads", isCorrect: false }
        ],
        correctAnswer: "skippable",
        successTitle: 'Excellent ! <i class="ph-fill ph-check-circle" style="color: #10b981; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Skippable In-Stream",
        stats: [
            { label: "Coût par Vue (CPV)", value: "0.04€", width: "40%", color: "bg-blue-500" },
            { label: "Taux de Rétention", value: "75%", width: "75%", color: "bg-green-500" },
            { label: "Taux de Skip", value: "65%", width: "65%", color: "bg-yellow-500" },
            { label: "Engagement", value: "Élevé", width: "80%", color: "bg-purple-500" }
        ]
    },
    {
        id: 2,
        missionNumber: "Mission 02",
        videoSrc: "./assets/videos/video2.mp4",
        question: "Identifiez ce format YouTube Ads",
        choices: [
            { id: "discovery", label: "Discovery Ads", isCorrect: false },
            { id: "non-skippable", label: "Non-Skippable (15s)", isCorrect: true },
            { id: "shorts", label: "YouTube Shorts Ads", isCorrect: false }
        ],
        correctAnswer: "non-skippable",
        successTitle: 'Parfait ! <i class="ph-fill ph-fire" style="color: #f59e0b; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Non-Skippable (15s)",
        stats: [
            { label: "CPM (Coût par Mille)", value: "12€", width: "60%", color: "bg-red-500" },
            { label: "Taux de Complétion", value: "98%", width: "98%", color: "bg-green-500" },
            { label: "Impact Mémorisation", value: "Très Haut", width: "90%", color: "bg-indigo-500" },
            { label: "Durée Optimale", value: "15s", width: "50%", color: "bg-blue-500" }
        ]
    },
    {
        id: 3,
        missionNumber: "Mission 03",
        videoSrc: "./assets/videos/video3.mp4",
        question: "Quel format correspond à cette vidéo ?",
        choices: [
            { id: "masthead", label: "Masthead", isCorrect: false },
            { id: "bumper", label: "Bumper Ads (6s)", isCorrect: true },
            { id: "outstream", label: "Out-Stream", isCorrect: false }
        ],
        correctAnswer: "bumper",
        successTitle: 'Bravo ! <i class="ph-fill ph-rocket" style="color: #3b82f6; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Bumper Ads (6s)",
        stats: [
            { label: "Coût CPM", value: "5€", width: "35%", color: "bg-green-500" },
            { label: "Taux de Rétention", value: "99%", width: "99%", color: "bg-emerald-500" },
            { label: "Efficacité Branding", value: "Maximale", width: "95%", color: "bg-purple-500" },
            { label: "Durée Format", value: "6s", width: "20%", color: "bg-cyan-500" }
        ]
    },
    {
        id: 4,
        missionNumber: "Mission 04",
        videoSrc: "./assets/videos/video4.mp4",
        question: "Reconnaissez-vous ce format ?",
        choices: [
            { id: "in-feed", label: "Discovery / In-Feed", isCorrect: true },
            { id: "in-stream", label: "In-Stream Classic", isCorrect: false },
            { id: "banner", label: "Bannière Display", isCorrect: false }
        ],
        correctAnswer: "in-feed",
        successTitle: 'Champion ! <i class="ph-fill ph-trophy" style="color: #f59e0b; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Discovery / In-Feed",
        stats: [
            { label: "CTR (Taux de Clic)", value: "5%", width: "50%", color: "bg-blue-500" },
            { label: "Intention d'Achat", value: "Haute", width: "85%", color: "bg-green-500" },
            { label: "Coût d'Acquisition", value: "Modéré", width: "55%", color: "bg-yellow-500" },
            { label: "ROI Global", value: "Optimal", width: "90%", color: "bg-purple-500" }
        ]
    },
    {
        id: 5,
        missionNumber: "Mission 05",
        videoSrc: "./assets/videos/video5.mp4",
        question: "Ce format apparaît en haut de la page d'accueil YouTube. C'est lequel ?",
        choices: [
            { id: "masthead", label: "Masthead", isCorrect: true },
            { id: "bumper", label: "Bumper", isCorrect: false },
            { id: "discovery", label: "Discovery", isCorrect: false }
        ],
        correctAnswer: "masthead",
        successTitle: 'Impressionnant ! <i class="ph-fill ph-star" style="color: #fbbf24; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Masthead",
        stats: [
            { label: "Investissement Minimum", value: "Sur devis", width: "100%", color: "bg-red-500" },
            { label: "Portée Audience", value: "Massive", width: "100%", color: "bg-green-500" },
            { label: "Visibilité Stratégique", value: "Maximum", width: "100%", color: "bg-purple-500" },
            { label: "Position Premium", value: "Homepage", width: "100%", color: "bg-yellow-500" }
        ]
    },
    {
        id: 6,
        missionNumber: "Mission 06",
        videoSrc: "./assets/videos/video6.mp4",
        question: "Une bannière semi-transparente en bas de la vidéo (Desktop uniquement).",
        choices: [
            { id: "overlay", label: "Overlay Ads", isCorrect: true },
            { id: "display", label: "Display", isCorrect: false },
            { id: "sponsor", label: "Sponsor Cards", isCorrect: false }
        ],
        correctAnswer: "overlay",
        successTitle: 'Bien joué ! <i class="ph-fill ph-diamond" style="color: #06b6d4; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Overlay Ads",
        stats: [
            { label: "Disponibilité", value: "Desktop uniquement", width: "60%", color: "bg-blue-500" },
            { label: "Niveau d'Intrusion", value: "Faible", width: "30%", color: "bg-green-500" },
            { label: "Coût CPM", value: "Économique", width: "40%", color: "bg-emerald-500" },
            { label: "Type de Format", value: "Bannière", width: "50%", color: "bg-cyan-500" }
        ]
    },
    {
        id: 7,
        missionNumber: "Mission 07",
        videoSrc: "./assets/videos/video7.mp4",
        question: "Bannière affichée à droite de la vidéo suggérée (hors lecteur).",
        choices: [
            { id: "display", label: "Display Ads", isCorrect: true },
            { id: "in-stream", label: "In-Stream", isCorrect: false },
            { id: "masthead", label: "Masthead", isCorrect: false }
        ],
        correctAnswer: "display",
        successTitle: 'Parfait ! <i class="ph-fill ph-sparkle" style="color: #a855f7; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Display Ads",
        stats: [
            { label: "CTR (Taux de Clic)", value: "Moyen", width: "45%", color: "bg-yellow-500" },
            { label: "Visibilité Sidebar", value: "Latérale", width: "55%", color: "bg-blue-500" },
            { label: "Objectif Stratégique", value: "Complémentaire", width: "65%", color: "bg-purple-500" },
            { label: "Position Écran", value: "Sidebar", width: "50%", color: "bg-indigo-500" }
        ]
    }
];

// ============================================
// INITIALIZATION
// ============================================
document.addEventListener('DOMContentLoaded', () => {
    console.log('✅ DOM chargé, initialisation...');
    
    // Vérifier que GSAP est chargé
    if (typeof gsap === 'undefined') {
        console.error('❌ GSAP non chargé !');
        return;
    }
    
    // Vérifier que confetti est chargé
    if (typeof confetti === 'undefined') {
        console.error('❌ Canvas Confetti non chargé !');
    }
    
    // Initialize Hero Particles
    initHeroParticles();
    
    // Setup Start Button
    setupStartButton();
    
    // Generate mission cards (but don't show them yet)
    generateMissionCards();
    
    // Setup navigation buttons (will work when game is shown)
    setTimeout(() => {
        setupHomeButton();
        setupDownloadButton();
    }, 100);
    
    console.log('✅ Initialisation terminée - Hero & Game prêts');
});

// ============================================
// HERO PARTICLES ANIMATION
// ============================================
function initHeroParticles() {
    const canvas = document.getElementById('particles-canvas');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null, radius: 150 };
    
    // Set canvas size
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    // Particle class
    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 3 + 1;
            this.speedX = Math.random() * 2 - 1;
            this.speedY = Math.random() * 2 - 1;
            this.color = `rgba(168, 85, 247, ${Math.random() * 0.5 + 0.2})`;
        }
        
        update() {
            this.x += this.speedX;
            this.y += this.speedY;
            
            // Bounce off edges
            if (this.x > canvas.width || this.x < 0) this.speedX *= -1;
            if (this.y > canvas.height || this.y < 0) this.speedY *= -1;
            
            // Mouse interaction
            if (mouse.x && mouse.y) {
                const dx = mouse.x - this.x;
                const dy = mouse.y - this.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < mouse.radius) {
                    const force = (mouse.radius - distance) / mouse.radius;
                    const dirX = dx / distance;
                    const dirY = dy / distance;
                    this.x -= dirX * force * 3;
                    this.y -= dirY * force * 3;
                }
            }
        }
        
        draw() {
            ctx.fillStyle = this.color;
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    
    // Create particles
    function createParticles() {
        const numberOfParticles = Math.min(100, Math.floor(canvas.width * canvas.height / 15000));
        for (let i = 0; i < numberOfParticles; i++) {
            particles.push(new Particle());
        }
    }
    
    // Connect particles
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                if (distance < 120) {
                    const opacity = (1 - distance / 120) * 0.3;
                    ctx.strokeStyle = `rgba(168, 85, 247, ${opacity})`;
                    ctx.lineWidth = 1;
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.stroke();
                }
            }
        }
    }
    
    // Animation loop
    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        connectParticles();
        requestAnimationFrame(animate);
    }
    
    // Mouse move event
    canvas.addEventListener('mousemove', (e) => {
        mouse.x = e.x;
        mouse.y = e.y;
    });
    
    canvas.addEventListener('mouseleave', () => {
        mouse.x = null;
        mouse.y = null;
    });
    
    // Resize handler
    window.addEventListener('resize', () => {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        particles = [];
        createParticles();
    });
    
    // Initialize
    createParticles();
    animate();
    
    console.log('✅ Particules Hero initialisées');
}

// ============================================
// SETUP START BUTTON
// ============================================
function setupStartButton() {
    const startBtn = document.getElementById('start-btn');
    const heroSection = document.getElementById('hero');
    const gameSection = document.getElementById('game');
    
    if (!startBtn || !heroSection || !gameSection) {
        console.error('❌ Éléments Hero/Game introuvables');
        return;
    }
    
    startBtn.addEventListener('click', () => {
        console.log('🚀 Lancement de l\'expérience...');
        
        // Animate hero out
        gsap.to(heroSection, {
            opacity: 0,
            y: -100,
            duration: 0.8,
            ease: 'power2.in',
            onComplete: () => {
                heroSection.style.display = 'none';
                
                // Show game section
                gameSection.style.display = 'block';
                gameSection.classList.add('active');
                
                // Scroll to top smoothly
                window.scrollTo({ top: 0, behavior: 'smooth' });
                
                // Animate game in and cards
                setTimeout(() => {
                    animateCardsOnLoad();
                }, 300);
            }
        });
        
        // Optional: Play sound effect
        playStartSound();
    });
    
    console.log('✅ Bouton Start configuré');
}

// ============================================
// SETUP HOME BUTTON (NAVBAR)
// ============================================
function setupHomeButton() {
    const homeBtn = document.getElementById('btn-home');
    const heroSection = document.getElementById('hero');
    const gameSection = document.getElementById('game');
    
    if (!homeBtn) {
        console.warn('⚠️ Bouton Home introuvable (normal si pas encore dans le jeu)');
        return;
    }
    
    homeBtn.addEventListener('click', () => {
        console.log('🏠 Retour à l\'accueil...');
        
        // Animate game out
        gsap.to(gameSection, {
            opacity: 0,
            y: 50,
            duration: 0.6,
            ease: 'power2.in',
            onComplete: () => {
                gameSection.style.display = 'none';
                gameSection.classList.remove('active');
                
                // Show hero section
                heroSection.style.display = 'flex';
                
                // Animate hero in
                gsap.fromTo(heroSection,
                    { opacity: 0, y: -50 },
                    { 
                        opacity: 1, 
                        y: 0, 
                        duration: 0.8,
                        ease: 'power2.out'
                    }
                );
                
                // Scroll to top smoothly
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });
    
    console.log('✅ Bouton Home configuré');
}

// ============================================
// SETUP DOWNLOAD BUTTON (NAVBAR)
// ============================================
function setupDownloadButton() {
    const downloadBtn = document.getElementById('btn-download');
    
    if (!downloadBtn) {
        console.warn('⚠️ Bouton Download introuvable');
        return;
    }
    
    downloadBtn.addEventListener('click', (e) => {
        console.log('📄 Téléchargement du PDF...');
        
        // Visual feedback
        gsap.to(downloadBtn, {
            scale: 0.95,
            duration: 0.1,
            yoyo: true,
            repeat: 1,
            ease: 'power2.inOut'
        });
        
        // Show notification (optional)
        showNotification('📄 Téléchargement du PDF en cours...');
    });
    
    console.log('✅ Bouton Download configuré');
}

// ============================================
// SHOW NOTIFICATION (HELPER)
// ============================================
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        bottom: 30px;
        right: 30px;
        background: linear-gradient(135deg, #a855f7 0%, #ec4899 100%);
        color: white;
        padding: 16px 24px;
        border-radius: 12px;
        font-weight: 600;
        font-size: 14px;
        box-shadow: 0 10px 40px rgba(168, 85, 247, 0.4);
        z-index: 9999;
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => {
        notification.style.opacity = '1';
        notification.style.transform = 'translateY(0)';
    }, 10);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.opacity = '0';
        notification.style.transform = 'translateY(20px)';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

// ============================================
// PLAY START SOUND (OPTIONAL)
// ============================================
function playStartSound() {
    try {
        // Create a simple futuristic beep using Web Audio API
        const audioContext = new (window.AudioContext || window.webkitAudioContext)();
        const oscillator = audioContext.createOscillator();
        const gainNode = audioContext.createGain();
        
        oscillator.connect(gainNode);
        gainNode.connect(audioContext.destination);
        
        oscillator.frequency.value = 800;
        oscillator.type = 'sine';
        
        gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
        gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);
        
        oscillator.start(audioContext.currentTime);
        oscillator.stop(audioContext.currentTime + 0.5);
        
        console.log('🔊 Son de démarrage joué');
    } catch (error) {
        console.warn('⚠️ Son non disponible:', error);
    }
}

// ============================================
// GENERATE MISSION CARDS DYNAMICALLY
// ============================================
function generateMissionCards() {
    const container = document.getElementById('cards-container');
    
    if (!container) {
        console.error('❌ Conteneur cards-container introuvable !');
        return;
    }
    
    // Vider le conteneur d'abord
    container.innerHTML = '';
    
    missionsData.forEach((mission, index) => {
        const cardHTML = `
            <div class="mission-card" data-mission-id="${mission.id}" style="animation-delay: ${index * 0.15}s">
                <div class="mission-card-inner">
                    <!-- Mission Header -->
                    <div class="mission-header">
                        <div class="mission-number">${mission.missionNumber}</div>
                        <div class="mission-badge">Analyse</div>
                    </div>

                    <!-- Video Player -->
                    <div class="video-container">
                        <video class="video-player" controls preload="metadata">
                            <source src="${mission.videoSrc}" type="video/mp4">
                            Votre navigateur ne supporte pas la lecture vidéo.
                        </video>
                    </div>

                    <!-- Quiz Section -->
                    <div class="quiz-section" id="quiz-${mission.id}">
                        <h3 class="quiz-question">${mission.question}</h3>
                        
                        <div class="quiz-buttons">
                            ${mission.choices.map(choice => `
                                <button 
                                    class="quiz-button" 
                                    data-choice="${choice.id}"
                                    data-is-correct="${choice.isCorrect}"
                                    onclick="handleAnswer(${mission.id}, '${choice.id}', ${choice.isCorrect})">
                                    ${choice.label}
                                </button>
                            `).join('')}
                        </div>

                        <div class="feedback-message" id="feedback-${mission.id}"></div>
                    </div>

                    <!-- Success Section (Hidden Initially) -->
                    <div class="success-section" id="success-${mission.id}">
                        <div class="success-title">${mission.successTitle}</div>
                        <h2 class="success-subtitle">${mission.successSubtitle}</h2>
                        
                        <div class="stats-bars-container">
                            ${mission.stats.map(stat => `
                                <div class="stat-bar-wrapper">
                                    <div class="stat-bar-header">
                                        <span class="stat-bar-label">${stat.label}</span>
                                        <span class="stat-bar-value">${stat.value}</span>
                                    </div>
                                    <div class="stat-bar-track">
                                        <div class="stat-bar-fill ${stat.color}" data-width="${stat.width}" style="width: 0%"></div>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        // Utiliser insertAdjacentHTML au lieu de +=
        container.insertAdjacentHTML('beforeend', cardHTML);
        console.log(`✅ Carte ${mission.missionNumber} générée`);
    });
    
    console.log(`✅ ${missionsData.length} cartes générées au total`);
}

// ============================================
// ANIMATE CARDS ON LOAD
// ============================================
function animateCardsOnLoad() {
    const cards = document.querySelectorAll('.mission-card');
    
    if (cards.length === 0) {
        console.error('❌ Aucune carte trouvée pour animation !');
        return;
    }
    
    console.log(`🎬 Animation de ${cards.length} cartes`);
    
    // Set initial state
    gsap.set(cards, { opacity: 0, y: 80 });
    
    // Animate in
    gsap.to(cards, {
        opacity: 1,
        y: 0,
        duration: 1,
        stagger: 0.15,
        ease: 'power3.out',
        delay: 0.3,
        onComplete: () => {
            console.log('✅ Animation des cartes terminée');
        }
    });
}

// ============================================
// HANDLE ANSWER SELECTION
// ============================================
function handleAnswer(missionId, choiceId, isCorrect) {
    console.log(`🎯 Réponse sélectionnée - Mission ${missionId}, Choix: ${choiceId}, Correct: ${isCorrect}`);
    
    const card = document.querySelector(`[data-mission-id="${missionId}"]`);
    
    if (!card) {
        console.error(`❌ Carte mission ${missionId} introuvable !`);
        return;
    }
    
    const quizSection = document.getElementById(`quiz-${missionId}`);
    const successSection = document.getElementById(`success-${missionId}`);
    const feedbackEl = document.getElementById(`feedback-${missionId}`);
    const buttons = card.querySelectorAll('.quiz-button');
    const clickedButton = card.querySelector(`[data-choice="${choiceId}"]`);
    
    if (!clickedButton) {
        console.error(`❌ Bouton ${choiceId} introuvable !`);
        return;
    }
    
    // Disable all buttons temporarily
    buttons.forEach(btn => btn.style.pointerEvents = 'none');
    
    if (isCorrect) {
        // ✅ CORRECT ANSWER
        console.log('✅ Bonne réponse !');
        handleCorrectAnswer(card, clickedButton, quizSection, successSection);
    } else {
        // ❌ WRONG ANSWER
        console.log('❌ Mauvaise réponse');
        handleWrongAnswer(card, clickedButton, feedbackEl, buttons);
    }
}

// ============================================
// HANDLE CORRECT ANSWER
// ============================================
function handleCorrectAnswer(card, button, quizSection, successSection) {
    // Visual feedback on button
    button.classList.add('correct');
    
    // Launch confetti celebration
    launchConfetti();
    
    // Success pulse animation on card
    gsap.to(card, {
        scale: 1.02,
        duration: 0.3,
        yoyo: true,
        repeat: 1,
        ease: 'power2.inOut'
    });
    
    // Wait a bit, then transition
    setTimeout(() => {
        // Fade out quiz section
        gsap.to(quizSection, {
            opacity: 0,
            y: -20,
            duration: 0.5,
            ease: 'power2.in',
            onComplete: () => {
                quizSection.classList.add('hidden');
                
                // Show success section
                successSection.classList.add('show');
                
                // Animate success section
                gsap.fromTo(successSection,
                    { opacity: 0, y: 30, scale: 0.95 },
                    { 
                        opacity: 1, 
                        y: 0, 
                        scale: 1,
                        duration: 0.7,
                        ease: 'back.out(1.3)'
                    }
                );
                
                // Animate stat bars
                const statBars = successSection.querySelectorAll('.stat-bar-wrapper');
                const statBarFills = successSection.querySelectorAll('.stat-bar-fill');
                
                gsap.from(statBars, {
                    opacity: 0,
                    x: -30,
                    duration: 0.5,
                    stagger: 0.15,
                    ease: 'power2.out',
                    delay: 0.3
                });
                
                // Animate progress bars filling up
                statBarFills.forEach((bar, index) => {
                    const targetWidth = bar.getAttribute('data-width');
                    gsap.to(bar, {
                        width: targetWidth,
                        duration: 1.2,
                        ease: 'power2.out',
                        delay: 0.5 + (index * 0.15)
                    });
                });
            }
        });
    }, 800);
}

// ============================================
// HANDLE WRONG ANSWER
// ============================================
function handleWrongAnswer(card, button, feedbackEl, buttons) {
    // Visual feedback on button
    button.classList.add('wrong');
    
    // Shake the entire card
    card.classList.add('shake');
    
    // Show error message
    feedbackEl.innerHTML = '<i class="ph-fill ph-x-circle" style="color: #ef4444; font-size: 1.25rem; vertical-align: middle; margin-right: 8px;"></i> Mauvais choix, analysez mieux la vidéo !';
    feedbackEl.classList.add('error', 'show');
    
    // Remove shake after animation
    setTimeout(() => {
        card.classList.remove('shake');
    }, 600);
    
    // Reset after 2 seconds
    setTimeout(() => {
        button.classList.remove('wrong');
        feedbackEl.classList.remove('show');
        
        // Re-enable buttons
        setTimeout(() => {
            buttons.forEach(btn => btn.style.pointerEvents = 'auto');
        }, 300);
    }, 2000);
}

// ============================================
// CONFETTI CELEBRATION
// ============================================
function launchConfetti() {
    // Vérifier que confetti est disponible
    if (typeof confetti === 'undefined') {
        console.warn('⚠️ Canvas Confetti non disponible');
        return;
    }
    
    console.log('🎉 Lancement des confettis');
    
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 9999 };

    function randomInRange(min, max) {
        return Math.random() * (max - min) + min;
    }

    const interval = setInterval(function() {
        const timeLeft = animationEnd - Date.now();

        if (timeLeft <= 0) {
            return clearInterval(interval);
        }

        const particleCount = 50 * (timeLeft / duration);
        
        // Launch from left
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            colors: ['#a855f7', '#ec4899', '#10b981', '#3b82f6', '#f59e0b']
        });
        
        // Launch from right
        confetti({
            ...defaults,
            particleCount,
            origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            colors: ['#a855f7', '#ec4899', '#10b981', '#3b82f6', '#f59e0b']
        });
    }, 250);
}

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c🎯 YouTube Ads Masterclass', 'color: #a855f7; font-size: 24px; font-weight: bold;');
console.log('%cChallenge interactif créé avec GSAP & Canvas Confetti', 'color: #9ca3af; font-size: 14px;');
console.log('%c7 missions disponibles - Bonne chance ! 🚀', 'color: #10b981; font-size: 14px; font-weight: bold;');
