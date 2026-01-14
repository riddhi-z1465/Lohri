// ===================================
// LOHRI FESTIVAL LANDING PAGE
// Using GSAP for smooth animations
// ===================================

document.addEventListener('DOMContentLoaded', () => {
    // Initialize GSAP
    gsap.registerPlugin();

    // ===================================
    // BONFIRE FLAMES GENERATION
    // ===================================
    const flamesContainer = document.getElementById('flames');
    const numFlames = 12;

    for (let i = 0; i < numFlames; i++) {
        createFlame(i);
    }

    function createFlame(index) {
        const flame = document.createElement('div');
        flame.classList.add('flame');

        // Randomize flame properties
        const width = 25 + Math.random() * 35;
        const height = 60 + Math.random() * 80;
        const leftPos = -30 + Math.random() * 60;
        const hue = 15 + Math.random() * 30; // Orange to yellow range

        flame.style.width = `${width}px`;
        flame.style.height = `${height}px`;
        flame.style.left = `${leftPos}px`;
        flame.style.background = `
            radial-gradient(ellipse at bottom, 
                hsl(${hue}, 100%, 50%) 0%,
                hsl(${hue + 10}, 100%, 60%) 30%,
                hsl(${hue + 20}, 100%, 70%) 60%,
                transparent 100%
            )
        `;
        flame.style.filter = 'blur(2px)';
        flame.style.mixBlendMode = 'screen';

        flamesContainer.appendChild(flame);

        // GSAP Animation for flame flicker
        const timeline = gsap.timeline({ repeat: -1 });

        timeline.to(flame, {
            scaleY: 1.3 + Math.random() * 0.3,
            scaleX: 0.9 + Math.random() * 0.2,
            y: -10 - Math.random() * 10,
            rotation: -5 + Math.random() * 10,
            opacity: 0.7 + Math.random() * 0.3,
            duration: 0.3 + Math.random() * 0.4,
            ease: "sine.inOut"
        }).to(flame, {
            scaleY: 0.8 + Math.random() * 0.2,
            scaleX: 1.1 + Math.random() * 0.2,
            y: 0,
            rotation: -2 + Math.random() * 4,
            opacity: 0.6 + Math.random() * 0.2,
            duration: 0.3 + Math.random() * 0.4,
            ease: "sine.inOut"
        });
    }

    // Fire Glow Pulse Animation - Smooth and organic
    gsap.to('.fire-glow', {
        scale: 1.2,
        opacity: 0.7,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // ===================================
    // SPARKS/EMBERS RISING
    // ===================================
    const sparksContainer = document.getElementById('sparks');

    function createSpark() {
        const spark = document.createElement('div');
        spark.classList.add('spark');

        const startX = -25 + Math.random() * 50;
        spark.style.left = `${50 + startX}%`;
        spark.style.bottom = '0';

        sparksContainer.appendChild(spark);

        // GSAP animation for rising spark with stagger effect
        const distance = 180 + Math.random() * 120;
        const drift = -30 + Math.random() * 60;

        gsap.to(spark, {
            y: -distance,
            x: drift,
            opacity: 0,
            scale: 0.2,
            rotation: Math.random() * 360,
            duration: 2.5 + Math.random() * 2,
            ease: "power1.out",
            onComplete: () => spark.remove()
        });
    }

    // Stagger spark creation for continuous effect
    gsap.timeline({ repeat: -1 })
        .call(createSpark)
        .call(createSpark, null, "+=0.08")
        .call(createSpark, null, "+=0.12")
        .call(createSpark, null, "+=0.15")
        .call(createSpark, null, "+=0.2");

    // ===================================
    // KITES ANIMATION (LEFT & RIGHT)
    // ===================================
    const kitesContainer = document.getElementById('kites-container');
    const kiteColors = [
        ['#e91e63', '#c2185b'],
        ['#2196f3', '#1976d2'],
        ['#4caf50', '#388e3c'],
        ['#ff9800', '#f57c00'],
        ['#9c27b0', '#7b1fa2'],
        ['#00bcd4', '#0097a7'],
        ['#ffeb3b', '#fbc02d'],
        ['#f44336', '#d32f2f']
    ];

    function createKite(fromLeft = true) {
        const kite = document.createElement('div');
        kite.classList.add('kite');

        const kiteBody = document.createElement('div');
        kiteBody.classList.add('kite-body');

        const kiteTail = document.createElement('div');
        kiteTail.classList.add('kite-tail');

        kite.appendChild(kiteBody);
        kite.appendChild(kiteTail);

        // Random color
        const colorPair = kiteColors[Math.floor(Math.random() * kiteColors.length)];
        kite.style.setProperty('--kite-color-1', colorPair[0]);
        kite.style.setProperty('--kite-color-2', colorPair[1]);

        // Random size
        const size = 40 + Math.random() * 30;
        kite.style.width = `${size}px`;
        kite.style.height = `${size}px`;

        // Starting position
        const startY = 10 + Math.random() * 30;
        const startX = fromLeft ? -10 : 110;

        kite.style.top = `${startY}%`;
        kite.style.left = `${startX}%`;

        kitesContainer.appendChild(kite);

        // GSAP Animation - Smooth diagonal flight with weightless feel
        const endX = fromLeft ? 110 : -10;
        const endY = startY + (Math.random() * 30 - 15);
        const duration = 18 + Math.random() * 12;

        const timeline = gsap.timeline({
            onComplete: () => kite.remove()
        });

        // Main flight path
        timeline.to(kite, {
            left: `${endX}%`,
            top: `${endY}%`,
            duration: duration,
            ease: "none"
        });

        // Gentle wind sway with rotation
        gsap.to(kite, {
            rotation: fromLeft ? 12 : -12,
            y: "+=35",
            duration: 3.5,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut"
        });

        // Subtle up-down float for weightless feel
        gsap.to(kite, {
            y: "-=25",
            duration: 2.8,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
            delay: Math.random() * 1
        });
    }

    // Initial kites
    for (let i = 0; i < 4; i++) {
        setTimeout(() => createKite(Math.random() > 0.5), i * 1000);
    }

    // Continuous kite spawning with random delays
    setInterval(() => {
        createKite(Math.random() > 0.5);
    }, 3000);

    // ===================================
    // PUNJABI DANCERS ANIMATION
    // ===================================

    // ===================================
    // PUNJABI DANCERS ANIMATION
    // ===================================

    // MALE DANCER (BHANGRA) - Left Side
    const maleTimeline = gsap.timeline({ repeat: -1 });

    // Energetic body bounce (Main Bhangra motion)
    maleTimeline.to('#dancer-left .dancer-body', {
        y: -30,
        rotation: -2,
        scaleY: 0.95,
        duration: 0.35,
        ease: "power2.out"
    }).to('#dancer-left .dancer-body', {
        y: 0,
        rotation: 2,
        scaleY: 1.02,
        duration: 0.35,
        ease: "bounce.out"
    });

    // Shoulder/Arm shrugging effect (Synced with bounce)
    // Moving arms up creates the illusion of shoulders bouncing
    gsap.to('#dancer-left .arm', {
        y: -5,
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    // Left arm raised high and waving
    gsap.to('#dancer-left .arm-left', {
        rotation: -140,
        transformOrigin: "top center",
        duration: 0.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Right arm raised high
    gsap.to('#dancer-left .arm-right', {
        rotation: 140,
        transformOrigin: "top center",
        duration: 0.7,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.1
    });

    // Leg raising (High stepping)
    gsap.to('#dancer-left .leg-left', {
        y: -25,
        rotation: -15,
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    gsap.to('#dancer-left .leg-right', {
        y: -25,
        rotation: 15,
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut",
        delay: 0.35
    });

    // Dhol Instrument bounce (Heavy rhythmic feel)
    gsap.to('.dhol-container', {
        rotation: -12, // Slight tilt variation
        y: 3,
        scale: 1.02,
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "power2.inOut"
    });

    // Eyebrows (Expressive Joy) - Male
    gsap.to('#dancer-left .eyebrow', {
        y: -3,
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Turban subtle bounce
    gsap.to('#dancer-left .turban', {
        y: -2,
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    // FEMALE DANCER (GIDDHA) - Right Side
    const femaleTimeline = gsap.timeline({ repeat: -1 });

    // Graceful body sway (Giddha motion)
    femaleTimeline.to('#dancer-right .dancer-body', {
        rotation: 5,
        transformOrigin: "bottom center",
        duration: 1.2,
        ease: "sine.inOut"
    }).to('#dancer-right .dancer-body', {
        rotation: -5,
        transformOrigin: "bottom center",
        duration: 1.2,
        ease: "sine.inOut"
    }).to('#dancer-right .dancer-body', {
        rotation: 0,
        transformOrigin: "bottom center",
        duration: 1.2,
        ease: "sine.inOut"
    });

    // Head tilt counter to body sway for elegance
    gsap.to('#dancer-right .head', {
        rotation: -5,
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Eyebrows (Expressive Joy) - Female
    gsap.to('#dancer-right .eyebrow', {
        y: -2,
        duration: 0.6, // Slower for Giddha
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Elegant arm flows (Clap/Gesture motion)
    gsap.to('#dancer-right .arm-left', {
        rotation: -45,
        x: 5,
        transformOrigin: "top center",
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to('#dancer-right .arm-right', {
        rotation: 45,
        x: -5,
        transformOrigin: "top center",
        duration: 1.2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Gentle foot tapping
    gsap.to('#dancer-right .leg-left', {
        y: -5,
        rotation: -5,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    gsap.to('#dancer-right .leg-right', {
        y: -5,
        rotation: 5,
        duration: 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 0.3
    });

    // Dupatta flowing animation
    gsap.to('#dancer-right .dupatta', {
        rotation: -10,
        scale: 1.05,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // Shadow animation
    gsap.to('.dancer-shadow', {
        scaleX: 0.8,
        opacity: 0.3,
        duration: 0.35,
        repeat: -1,
        yoyo: true,
        ease: "power1.inOut"
    });

    // ===================================
    // TEXT ANIMATION
    // ===================================

    // Main text intro - Smooth fade and scale
    const textTimeline = gsap.timeline({ delay: 0.5 });

    textTimeline.to('#main-text', {
        opacity: 1,
        scale: 1,
        y: 0,
        duration: 2,
        ease: "power2.out"
    });

    // Warm golden glow pulse
    gsap.to('#main-text', {
        textShadow: '0 0 40px rgba(255, 152, 0, 1), 0 0 60px rgba(255, 193, 7, 0.6)',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 2
    });

    // Subtitle animation - Soft upward motion with opacity fade
    gsap.to('#sub-text', {
        opacity: 1,
        y: 0,
        duration: 2,
        delay: 1.5,
        ease: "power2.out"
    });

    // ===================================
    // STARS TWINKLING
    // ===================================
    gsap.to('.stars', {
        opacity: 0.5,
        duration: 3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // ===================================
    // MOON GLOW PULSE
    // ===================================
    gsap.to('.moon', {
        boxShadow: '0 0 80px rgba(255, 254, 247, 0.7), 0 0 120px rgba(255, 254, 247, 0.4)',
        duration: 4,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    // ===================================
    // FOG ANIMATION
    // ===================================
    gsap.to('.fog-layer', {
        opacity: 0.5,
        duration: 5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut"
    });

    console.log('🔥 Happy Lohri! Animation initialized with GSAP');
});
