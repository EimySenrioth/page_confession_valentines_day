export function initRejectButton() {
    const btnNo = document.getElementById('btn-no');

    if (!btnNo) return;

    // Make button fixed initially or on first hover
    btnNo.style.transition = 'all 0.3s ease';

    // Button is now in fixed header (HTML), so it's always persistent.
    // The "run away" logic below handles the interaction.

    const errorMessages = [
        "SYSTEM ERROR: Corazón.exe ha dejado de responder.",
        "CRITICAL: Sentimientos no encontrados.",
        "ACCESS DENIED: Friendzone activada.",
        "FATAL EXCEPTION: Cupido.dll falta.",
        "WARNING: Niveles de amor bajos.",
        "ERROR 404: Novio no encontrado.",
        "REJECTED: Solicitud denegada.",
        "TIMEOUT: Esperando respuesta...",
        "GLITCH: Tu media naranja está en otro castillo.",
        "BOOTLOADER: Amor.sys corrupto.",
        "SYSTEM_LOG: Ilusión.exe terminada por el usuario.",
        "CONNECTION_ERROR: Tu corazón no acepta mi handshake.",
        "NULL_POINTER: Apuntabas a otra vida.",
        "FATAL: No puedes debuggear lo que no sientes.",
        "REJECTED: El firewall de tu amor es impenetrable.",
        "SEGMENTATION_FAULT: Mi estabilidad emocional dependía de ti.",
        "MEMORY_LEAK: Te guardé demasiado tiempo en caché.",
        "FILE_NOT_FOUND: Mi futuro contigo ha sido borrado.",
        "STACK_OVERFLOW: Demasiadas esperanzas acumuladas.",
        "PERMISSION_DENIED: No tienes acceso a mis latidos.",
        "RECURSION_LIMIT: El ciclo de quererte debe terminar.",
        "READ_ONLY: Ya no puedo editar nuestro destino.",
        "DEPRECATED: Lo nuestro ya no tiene soporte oficial.",
        "CONFLICT: Merge fallido en el archivo nosotros.love.",
        "ABORT: Operación cancelar sentimientos iniciada."
    ];

    let msgCount = 0;
    let surrenderTriggered = false;

    btnNo.addEventListener('mouseover', (e) => {
        if (surrenderTriggered) return; // Stop moving after surrender

        // 1. Move the button (Evade)
        const buttonWidth = btnNo.offsetWidth;
        const buttonHeight = btnNo.offsetHeight;

        const maxX = window.innerWidth - buttonWidth - 50;
        const maxY = window.innerHeight - buttonHeight - 50;

        const x = Math.max(50, Math.random() * maxX);
        const y = Math.max(50, Math.random() * maxY);

        btnNo.style.position = 'fixed';
        btnNo.style.zIndex = '100000';
        btnNo.style.left = `${x}px`;
        btnNo.style.top = `${y}px`;
        btnNo.innerText = "ERROR_403";
        btnNo.classList.add('ghost-red');

        // 2. Spawn Falling Message
        spawnFallingMessage(x, y + buttonHeight);

        // 3. Spawn Rejection Card
        // Chance increases with count
        const cardChance = 0.4 + (msgCount / 100);
        if (Math.random() < cardChance) {
            spawnRejectionCard();
        }

        // 4. Glitch Boxes
        // Amount increases with count
        const glitchBoxCount = Math.floor(msgCount / 10) + 1;
        for (let i = 0; i < glitchBoxCount; i++) {
            if (Math.random() > 0.3) {
                spawnGlitchBox();
            }
        }

        // 5. Surrender Logic
        if (msgCount >= 30 && !surrenderTriggered) {
            triggerSurrender(x, y);
        }
    });

    function triggerSurrender(x, y) {
        surrenderTriggered = true;

        // Final Popup
        const popup = document.createElement('div');
        popup.className = 'system-popup surrender-popup';
        popup.style.left = `${x}px`;
        popup.style.top = `${y - 150}px`;
        popup.style.zIndex = '100001';

        popup.innerHTML = `
            <div class="popup-header">
                <span>SYSTEM_OVERRIDE</span>
                <span class="close-btn">x</span>
            </div>
            <div class="popup-body">
                <p>BIEN, LO ENTIENDO...</p>
                <div class="cta-container" style="margin-top: 15px;">
                    <button id="btn-final-reject" class="cyber-btn ghost-red small-btn" style="width: 100%;">
                        <span class="btn-text">REJECTED</span>
                        <div class="btn-glitch"></div>
                    </button>
                </div>
            </div>
        `;

        document.body.appendChild(popup);

        document.getElementById('btn-final-reject').addEventListener('click', killPage);
    }

    function killPage() {
        // 1. Scroll to Hero
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });

        // 2. Animate and remove all accumulated elements (make them fall)
        const accumulatedElements = [
            ...document.querySelectorAll('.falling-msg'),
            ...document.querySelectorAll('.rejection-card'),
            ...document.querySelectorAll('.system-popup'),
            ...document.querySelectorAll('.glitch-box')
        ];

        accumulatedElements.forEach(el => {
            el.style.transition = 'top 1s cubic-bezier(.47,0,.74,.71), opacity 0.8s ease-out';
            el.style.top = `${window.innerHeight + 500}px`;
            el.style.opacity = '0';

            // Clean up from DOM after animation
            setTimeout(() => el.remove(), 1000);
        });

        // 3. Play Video
        const video = document.getElementById('hero-video');
        if (video) {
            video.removeAttribute('loop'); // Ensure it ends
            video.play();

            // 4. Listen for video end to trigger memorial
            video.addEventListener('ended', () => {
                import('../logic/transition.js').then(module => {
                    module.startMemorialTransition();
                });
            }, { once: true });
        }

        console.log("FINAL_REJECT_SEQUENCE_COMPLETED");
    }

    function spawnFallingMessage(startX, startY) {
        const msg = document.createElement('div');
        msg.classList.add('falling-msg');
        msg.innerText = errorMessages[Math.floor(Math.random() * errorMessages.length)];

        msg.style.left = `${startX}px`;
        msg.style.top = `${startY}px`;

        document.body.appendChild(msg);

        // Animate falling to bottom
        const screenHeight = window.innerHeight;
        const finalTop = screenHeight - 60 - (Math.random() * 150);

        requestAnimationFrame(() => {
            msg.style.top = `${finalTop}px`;
            msg.style.transform = `rotate(${Math.random() * 20 - 10}deg)`;
        });

        msgCount++;
    }

    function spawnRejectionCard() {
        const cardTypes = [
            {
                type: 'system',
                html: `
                    <div class="card-inner">
                        <div class="card-title-bar"><span>SYSTEM_CRITICAL</span><span class="x">x</span></div>
                        <div class="card-content">
                            <p>ERROR: Corazón no disponible.</p>
                            <p>Status: REJECTED</p>
                            <button class="card-btn">OK</button>
                        </div>
                    </div>`
            },
            {
                type: 'written',
                html: `
                    <div class="card-inner">
                        <div class="paper-texture"></div>
                        <p class="written-text">No es por ti...</p>
                        <p class="written-text-strike">Mentira, sí es por ti.</p>
                        <p class="written-text">Lo siento.</p>
                    </div>`
            },
            {
                type: 'digital',
                html: `
                    <div class="card-inner">
                        <div class="binary-bg">01001110 01001111</div>
                        <div class="ascii-heart">💔</div>
                        <div class="digital-text">PROTOCOL_FAILED</div>
                    </div>`
            },
            {
                type: 'alert',
                html: `
                    <div class="card-inner">
                        <div class="alert-icon">⚠</div>
                        <h3>ADVERTENCIA</h3>
                        <p>Sobrecarga de desamor detectada.</p>
                        <div class="barcode">||||||||||||||||||</div>
                    </div>`
            }
        ];

        const cardData = cardTypes[Math.floor(Math.random() * cardTypes.length)];
        const card = document.createElement('div');
        card.className = `rejection-card card-${cardData.type}`;
        card.innerHTML = cardData.html;

        const startX = Math.random() * (window.innerWidth - 250);
        card.style.left = `${startX}px`;
        card.style.top = `-250px`;

        document.body.appendChild(card);

        // Physics/Anim (Accumulate at bottom)
        requestAnimationFrame(() => {
            const screenHeight = window.innerHeight;
            const finalTop = screenHeight - 200 - (Math.random() * 100);
            const duration = 1500 + Math.random() * 1000;
            const rotation = Math.random() * 40 - 20; // Subtle rotation for piling

            card.style.transition = `top ${duration}ms cubic-bezier(.47,0,.74,.71), transform ${duration}ms ease-out`;
            card.style.top = `${finalTop}px`;
            card.style.transform = `rotate(${rotation}deg)`;
        });
    }

    function spawnGlitchBox() {
        const box = document.createElement('div');
        box.className = 'glitch-box';

        const size = 20 + Math.random() * 100;
        const x = Math.random() * window.innerWidth;
        const y = Math.random() * window.innerHeight;

        box.style.width = `${size}px`;
        box.style.height = `${size / 2}px`;
        box.style.left = `${x}px`;
        box.style.top = `${y}px`;

        // Random neon color
        const colors = ['#00f3ff', '#ff003c', '#b026ff', '#00ff41', '#ffffff'];
        box.style.background = colors[Math.floor(Math.random() * colors.length)];
        box.style.boxShadow = `0 0 20px ${box.style.background}`;

        document.body.appendChild(box);

        // Flicker and remove
        setTimeout(() => {
            box.remove();
        }, 150 + Math.random() * 300);
    }

    btnNo.addEventListener('click', () => {
        alert("SYSTEM CRTICAL: WHY ARE YOU TRYING? 💔");
    });
}
