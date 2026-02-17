import './sideTVs.css'

export function initSideTVs() {
    const manifestoSection = document.getElementById('manifesto');
    if (!manifestoSection) return;

    // TV Elements
    const tvs = [];
    for (let i = 0; i < 5; i++) {
        const tv = createTV(`tv-${i}`);
        document.body.appendChild(tv);
        tvs.push({
            el: tv,
            video: tv.querySelector('video')
        });
    }

    // Particles & Glass
    const particleContainer = document.createElement('div');
    particleContainer.className = 'manifesto-particle-container';
    document.body.appendChild(particleContainer);

    const glassOverlay = document.createElement('div');
    glassOverlay.className = 'broken-glass-overlay';
    document.body.appendChild(glassOverlay);

    initParticles(particleContainer);

    function createTV(extraClass) {
        const wrapper = document.createElement('div');
        wrapper.className = `side-tv-wrapper ${extraClass}`;
        wrapper.innerHTML = `
      <div class="neon-frame"></div>
      <div class="tv-bezel">
        <div class="tv-screen">
          <video playsinline muted loop preload="auto">
            <source src="/animacion.mp4" type="video/mp4">
          </video>
          <div class="screen-glare"></div>
        </div>
      </div>
    `;
        return wrapper;
    }

    function initParticles(container) {
        // Generate static hearts and glitch boxes that will animate via CSS
        for (let i = 0; i < 15; i++) {
            const heart = document.createElement('div');
            heart.className = 'heart-particle';
            heart.innerHTML = '❤';
            heart.style.left = `${Math.random() * 100}vw`;
            heart.style.animationDelay = `${Math.random() * 5}s`;
            heart.style.fontSize = `${10 + Math.random() * 20}px`;
            container.appendChild(heart);
        }
        for (let i = 0; i < 10; i++) {
            const box = document.createElement('div');
            box.className = 'glitch-box';
            box.style.left = `${Math.random() * 100}vw`;
            box.style.top = `${Math.random() * 100}vh`;
            box.style.width = `${20 + Math.random() * 50}px`;
            box.style.height = `${2 + Math.random() * 5}px`;
            box.style.animationDelay = `${Math.random() * 2}s`;
            container.appendChild(box);
        }
    }

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = Math.min(1, Math.max(0, scrollY / scrollHeight));

        const rect = manifestoSection.getBoundingClientRect();
        const triggerIn = window.innerHeight * 0.95;
        const triggerOut = -rect.height * 0.8;

        if (rect.top < triggerIn && rect.bottom > triggerOut) {
            document.body.classList.add('manifesto-active');
            tvs.forEach(tv => tv.el.classList.add('side-tv-visible'));
        } else {
            document.body.classList.remove('manifesto-active');
            tvs.forEach(tv => tv.el.classList.remove('side-tv-visible'));
        }

        // Video Scrubbing for ALL TVs
        tvs.forEach(tv => {
            if (tv.video.duration) {
                tv.video.currentTime = progress * tv.video.duration;
            }
        });
    });

    // Preload handle
    tvs.forEach(tv => {
        tv.video.addEventListener('loadedmetadata', () => {
            tv.video.pause();
            tv.video.currentTime = 0;
        });
    });
}
