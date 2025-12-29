// ============================================
// GAME DATA - YouTube Ads Masterclass
// ============================================

// Liste de tous les formats disponibles pour le QCM
const ALL_FORMATS = [
    { id: "skippable", label: "Skippable In-Stream" },
    { id: "nonskippable", label: "Non-Skippable (15s)" },
    { id: "bumper", label: "Bumper Ads (6s)" },
    { id: "discovery", label: "Discovery Ads" },
    { id: "masthead", label: "Masthead" },
    { id: "overlay", label: "Overlay Ads" },
    { id: "display", label: "Display Ads" }
];

const missionsData = [
    {
        id: 1,
        missionNumber: "Mission 01",
        mediaType: "video",
        mediaSrc: "./assets/videos/skippable.mp4",
        question: "Format qu'on peut passer après 5s ?",
        correctAnswer: "skippable",
        successTitle: 'Excellent ! <i class="ph-fill ph-check-circle" style="color: #10b981; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Skippable In-Stream",
        stats: [
            { label: "Coût par Vue (CPV)", value: "0.04€", width: "40%", color: "bg-blue-500" },
            { label: "Taux de Vue", value: "25%", width: "25%", color: "bg-green-500" },
            { label: "Skip Possible", value: "Après 5s", width: "50%", color: "bg-yellow-500" },
            { label: "Engagement", value: "Élevé", width: "80%", color: "bg-purple-500" }
        ]
    },
    {
        id: 2,
        missionNumber: "Mission 02",
        mediaType: "video",
        mediaSrc: "./assets/videos/nonskippable.mp4",
        question: "Format 15s impossible à passer ?",
        correctAnswer: "nonskippable",
        successTitle: 'Parfait ! <i class="ph-fill ph-fire" style="color: #f59e0b; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Non-Skippable (15s)",
        stats: [
            { label: "CPM (Coût par Mille)", value: "12€", width: "60%", color: "bg-red-500" },
            { label: "Taux de Complétion", value: "98%", width: "98%", color: "bg-green-500" },
            { label: "Durée", value: "15 secondes", width: "75%", color: "bg-indigo-500" },
            { label: "Impact Visuel", value: "Maximum", width: "95%", color: "bg-blue-500" }
        ]
    },
    {
        id: 3,
        missionNumber: "Mission 03",
        mediaType: "video",
        mediaSrc: "./assets/videos/bumper.mp4",
        question: "Format court de 6 secondes ?",
        correctAnswer: "bumper",
        successTitle: 'Bravo ! <i class="ph-fill ph-rocket" style="color: #3b82f6; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Bumper Ads (6s)",
        stats: [
            { label: "Coût CPM", value: "5€", width: "35%", color: "bg-green-500" },
            { label: "Mémorisation", value: "Élevée", width: "85%", color: "bg-emerald-500" },
            { label: "Durée Format", value: "6 secondes", width: "30%", color: "bg-purple-500" },
            { label: "Efficacité Branding", value: "Maximale", width: "95%", color: "bg-cyan-500" }
        ]
    },
    {
        id: 4,
        missionNumber: "Mission 04",
        mediaType: "video",
        mediaSrc: "./assets/videos/discovery.mp4",
        question: "Annonce dans les résultats de recherche ?",
        correctAnswer: "discovery",
        successTitle: 'Champion ! <i class="ph-fill ph-trophy" style="color: #f59e0b; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Discovery Ads",
        stats: [
            { label: "CTR (Taux de Clic)", value: "4.5%", width: "45%", color: "bg-blue-500" },
            { label: "Intention d'Achat", value: "Élevée", width: "85%", color: "bg-green-500" },
            { label: "Placement", value: "Recherche", width: "90%", color: "bg-yellow-500" },
            { label: "Pertinence", value: "Optimale", width: "88%", color: "bg-purple-500" }
        ]
    },
    {
        id: 5,
        missionNumber: "Mission 05",
        mediaType: "image",
        mediaSrc: "./assets/quizz/masthead-quiz.png",
        demoVideo: "./assets/videos/masthead-demo.mp4",
        question: "Bannière massive en haut de l'accueil YouTube ?",
        correctAnswer: "masthead",
        successTitle: 'Impressionnant ! <i class="ph-fill ph-star" style="color: #fbbf24; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Masthead",
        stats: [
            { label: "Portée Audience", value: "Massive", width: "100%", color: "bg-green-500" },
            { label: "Coût", value: "Sur Devis", width: "100%", color: "bg-red-500" },
            { label: "Visibilité", value: "Maximum", width: "100%", color: "bg-purple-500" },
            { label: "Position", value: "Homepage", width: "100%", color: "bg-yellow-500" }
        ]
    },
    {
        id: 6,
        missionNumber: "Mission 06",
        mediaType: "image",
        mediaSrc: "./assets/quizz/ad-overlay.jpg",
        question: "Bannière semi-transparente sur la vidéo ?",
        correctAnswer: "overlay",
        successTitle: 'Bien joué ! <i class="ph-fill ph-diamond" style="color: #06b6d4; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Overlay Ads",
        stats: [
            { label: "Disponibilité", value: "Desktop uniquement", width: "60%", color: "bg-blue-500" },
            { label: "Coût CPM", value: "Faible", width: "30%", color: "bg-green-500" },
            { label: "Niveau d'Intrusion", value: "Minimal", width: "25%", color: "bg-emerald-500" },
            { label: "Type", value: "Bannière", width: "50%", color: "bg-cyan-500" }
        ]
    },
    {
        id: 7,
        missionNumber: "Mission 07",
        mediaType: "image",
        mediaSrc: "./assets/quizz/ad-display.jpg",
        question: "Bannière à droite de la vidéo ?",
        correctAnswer: "display",
        successTitle: 'Parfait ! <i class="ph-fill ph-sparkle" style="color: #a855f7; font-size: 1.5rem; vertical-align: middle;"></i>',
        successSubtitle: "Display Ads",
        stats: [
            { label: "Visibilité", value: "Latérale", width: "55%", color: "bg-yellow-500" },
            { label: "Objectif", value: "Rappel", width: "70%", color: "bg-blue-500" },
            { label: "Placement", value: "Sidebar", width: "60%", color: "bg-purple-500" },
            { label: "CTR", value: "Moyen", width: "45%", color: "bg-indigo-500" }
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
// UTILITY: Shuffle Array
// ============================================
function shuffleArray(array) {
    const shuffled = [...array];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// ============================================
// UTILITY: Generate 4 Choices with Correct Answer
// ============================================
function generateChoices(correctAnswerId) {
    // Trouver la bonne réponse
    const correctFormat = ALL_FORMATS.find(f => f.id === correctAnswerId);
    
    // Trouver les autres formats (mauvaises réponses)
    const wrongFormats = ALL_FORMATS.filter(f => f.id !== correctAnswerId);
    
    // Choisir 3 mauvaises réponses au hasard
    const shuffledWrong = shuffleArray(wrongFormats);
    const selectedWrong = shuffledWrong.slice(0, 3);
    
    // Créer les 4 choix
    const allChoices = [
        { ...correctFormat, isCorrect: true },
        ...selectedWrong.map(f => ({ ...f, isCorrect: false }))
    ];
    
    // Mélanger l'ordre des choix
    return shuffleArray(allChoices);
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
        // Générer les 4 choix aléatoires pour ce quiz
        const choices = generateChoices(mission.correctAnswer);
        
        // Générer le HTML du média (vidéo ou image)
        let mediaHTML = '';
        if (mission.mediaType === 'video') {
            mediaHTML = `
                <div class="video-container">
                    <video class="video-player" controls preload="metadata">
                        <source src="${mission.mediaSrc}" type="video/mp4">
                        Votre navigateur ne supporte pas la lecture vidéo.
                    </video>
                </div>
            `;
        } else if (mission.mediaType === 'image') {
            mediaHTML = `
                <div class="video-container relative group cursor-pointer" onclick="openModal('${mission.mediaSrc}')">
                    <img 
                        src="${mission.mediaSrc}" 
                        alt="${mission.successSubtitle}"
                        class="w-full h-auto object-cover rounded-lg cursor-zoom-in transition-transform duration-300 group-hover:scale-105"
                        style="max-height: 400px; object-fit: contain; background: #000;"
                    />
                    <!-- Zoom Badge -->
                    <div class="absolute top-4 right-4 bg-black/70 backdrop-blur-md px-3 py-2 rounded-full flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                        <i class="ph-bold ph-magnifying-glass-plus text-white text-lg"></i>
                        <span class="text-white text-xs font-semibold">ZOOM</span>
                    </div>
                    <!-- Hover Overlay -->
                    <div class="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg pointer-events-none"></div>
                </div>
            `;
        }
        
        const cardHTML = `
            <div class="flex flex-col gap-4 h-full bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-purple-500/50 transition-colors mission-card" data-mission-id="${mission.id}" style="animation-delay: ${index * 0.15}s">
                <!-- Mission Header -->
                <div class="flex items-center justify-between">
                    <div class="mission-number">${mission.missionNumber}</div>
                    <div class="mission-badge">${mission.mediaType === 'video' ? 'Vidéo' : 'Image'}</div>
                </div>

                <!-- Média (Vidéo ou Image) - Fixed Height -->
                <div class="w-full h-48 bg-black rounded-xl overflow-hidden shrink-0">
                    ${mission.mediaType === 'video' ? `
                        <video class="w-full h-full object-cover" controls preload="metadata">
                            <source src="${mission.mediaSrc}" type="video/mp4">
                            Votre navigateur ne supporte pas la lecture vidéo.
                        </video>
                    ` : `
                        <div class="relative group w-full h-full">
                            <img 
                                src="${mission.mediaSrc}" 
                                alt="${mission.successSubtitle}"
                                class="w-full h-full object-contain cursor-zoom-in transition-transform duration-300 group-hover:scale-105"
                                onclick="openModal('${mission.mediaSrc}')"
                            />
                            <!-- Zoom Badge -->
                            <div class="absolute top-3 right-3 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-full flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                                <i class="ph-bold ph-magnifying-glass-plus text-white text-sm"></i>
                                <span class="text-white text-xs font-semibold">ZOOM</span>
                            </div>
                            ${mission.demoVideo ? `
                                <!-- Play Demo Button -->
                                <button 
                                    onclick="event.stopPropagation(); openVideoModal('${mission.demoVideo}')" 
                                    class="absolute bottom-3 left-3 bg-red-600 hover:bg-red-700 text-white font-bold py-2.5 px-4 rounded-full flex items-center gap-2 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 z-10">
                                    <i class="ph-fill ph-play text-lg"></i>
                                    <span class="text-sm font-bold">VOIR LA DÉMO</span>
                                </button>
                            ` : ''}
                            <!-- Hover Overlay -->
                            <div class="absolute inset-0 bg-gradient-to-t from-purple-600/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-xl pointer-events-none"></div>
                        </div>
                    `}
                </div>

                <!-- Quiz Section -->
                <div class="quiz-section" id="quiz-${mission.id}">
                    <!-- Question - Min Height -->
                    <h3 class="min-h-[3rem] flex items-center justify-center text-center font-bold text-white text-lg mb-3">${mission.question}</h3>
                    
                    <!-- Buttons Container (No mt-auto) -->
                    <div class="w-full space-y-2">
                        ${choices.map(choice => `
                            <button 
                                class="quiz-button w-full" 
                                data-choice="${choice.id}"
                                data-is-correct="${choice.isCorrect}"
                                onclick="handleAnswer(${mission.id}, '${choice.id}', ${choice.isCorrect})">
                                ${choice.label}
                            </button>
                        `).join('')}
                    </div>

                    <div class="feedback-message mt-2" id="feedback-${mission.id}"></div>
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
        `;
        
        // Utiliser insertAdjacentHTML au lieu de +=
        container.insertAdjacentHTML('beforeend', cardHTML);
        console.log(`✅ Carte ${mission.missionNumber} générée avec 4 choix`);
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
// IMAGE LIGHTBOX MODAL FUNCTIONS
// ============================================
function openModal(imageSrc) {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    
    if (!modal || !modalImg) {
        console.error('❌ Modal elements not found');
        return;
    }
    
    // Set image source
    modalImg.src = imageSrc;
    
    // Show modal
    modal.classList.remove('hidden');
    
    // Trigger animation after a tiny delay (for CSS transition)
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modalImg.classList.remove('scale-95');
        modalImg.classList.add('scale-100');
    }, 10);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    console.log('🔍 Lightbox opened:', imageSrc);
}

function closeModal() {
    const modal = document.getElementById('image-modal');
    const modalImg = document.getElementById('modal-img');
    
    if (!modal || !modalImg) return;
    
    // Trigger closing animation
    modal.classList.add('opacity-0');
    modalImg.classList.remove('scale-100');
    modalImg.classList.add('scale-95');
    
    // Hide modal after animation
    setTimeout(() => {
        modal.classList.add('hidden');
        modalImg.src = ''; // Clear source
    }, 300);
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    console.log('✖️ Lightbox closed');
}

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        const modal = document.getElementById('image-modal');
        if (modal && !modal.classList.contains('hidden')) {
            closeModal();
        }
        
        const videoModal = document.getElementById('video-modal');
        if (videoModal && !videoModal.classList.contains('hidden')) {
            closeVideoModal();
        }
    }
});

// ============================================
// VIDEO DEMO MODAL FUNCTIONS
// ============================================
function openVideoModal(videoSrc) {
    const modal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video');
    
    if (!modal || !modalVideo) {
        console.error('❌ Video modal elements not found');
        return;
    }
    
    // Set video source
    modalVideo.src = videoSrc;
    
    // Show modal
    modal.classList.remove('hidden');
    
    // Trigger animation after a tiny delay (for CSS transition)
    setTimeout(() => {
        modal.classList.remove('opacity-0');
        modalVideo.classList.remove('scale-95');
        modalVideo.classList.add('scale-100');
    }, 10);
    
    // Play video automatically
    setTimeout(() => {
        modalVideo.play().catch(err => console.warn('⚠️ Autoplay bloqué:', err));
    }, 300);
    
    // Prevent body scroll
    document.body.style.overflow = 'hidden';
    
    console.log('🎬 Video modal opened:', videoSrc);
}

function closeVideoModal() {
    const modal = document.getElementById('video-modal');
    const modalVideo = document.getElementById('modal-video');
    
    if (!modal || !modalVideo) return;
    
    // Pause video first (important to stop sound)
    modalVideo.pause();
    modalVideo.currentTime = 0;
    
    // Trigger closing animation
    modal.classList.add('opacity-0');
    modalVideo.classList.remove('scale-100');
    modalVideo.classList.add('scale-95');
    
    // Hide modal after animation
    setTimeout(() => {
        modal.classList.add('hidden');
        modalVideo.src = ''; // Clear source
    }, 300);
    
    // Restore body scroll
    document.body.style.overflow = '';
    
    console.log('✖️ Video modal closed');
}

// ============================================
// CONSOLE MESSAGE
// ============================================
console.log('%c🎯 YouTube Ads Masterclass v2.0', 'color: #a855f7; font-size: 24px; font-weight: bold;');
console.log('%cChallenge interactif créé avec GSAP & Canvas Confetti', 'color: #9ca3af; font-size: 14px;');
console.log('%c✨ Nouveau : QCM à 4 choix aléatoires + Support Vidéo/Image', 'color: #fbbf24; font-size: 14px; font-weight: bold;');
console.log('%c🔍 Lightbox : Cliquez sur les images pour zoomer', 'color: #06b6d4; font-size: 14px; font-weight: bold;');
console.log('%c7 missions disponibles - Bonne chance ! 🚀', 'color: #10b981; font-size: 14px; font-weight: bold;');
console.log('%cRecharge la page pour voir les choix changer !', 'color: #3b82f6; font-size: 12px;');
