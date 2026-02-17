import '../components/memorialProfile.css';

export function startMemorialTransition() {
    const memorialContainer = document.getElementById('memorial-container');
    if (!memorialContainer) return;

    // 1. Hide the rest of the app
    const app = document.getElementById('app');
    // We want to hide everything except the memorial container
    // Since everything else is inside #app (except maybe some dynamic elements), 
    // we can target the children or the sections.
    document.querySelectorAll('.main-header, #hero, .cyber-section, .scanlines, .noise').forEach(el => {
        el.style.opacity = '0';
        el.style.transition = 'opacity 2s ease';
        el.style.pointerEvents = 'none';
        setTimeout(() => el.classList.add('hidden'), 2000);
    });

    // 2. Prepare Memorial
    renderMemorial();

    // 3. Fade in Memorial
    setTimeout(() => {
        memorialContainer.classList.remove('hidden');
        memorialContainer.classList.add('visible');

        // Final aesthetic change
        document.body.style.backgroundColor = '#f0f4f8'; // Very light sky blue/white
        document.body.style.color = '#2c3e50';
        document.body.style.transition = 'background-color 3s ease';
    }, 1000);
}

function renderMemorial() {
    const memorialContainer = document.getElementById('memorial-container');
    if (!memorialContainer) return;

    // Important: The image path will be updated once generated
    // I'll use a relative path assuming it's in public or just use the absolute path if needed
    // But for the artifact, I'll use the variable name

    memorialContainer.innerHTML = `
        <div class="memorial-scene">
            <div class="memorial-cross"></div>
            <div class="memorial-overlay"></div>
            <div class="memorial-card">
                <header class="memorial-header">
                    <span class="date">In Loving Memory • 2002 - 2022</span>
                </header>
                <main class="memorial-main">
                    <h1 class="memorial-name">Valentina</h1>
                    <div class="memorial-divider"></div>
                    <p class="memorial-bio">
                        "4 años desde que el sistema se rompió sin ti.<br>
                        Tu luz sigue siendo el glitch más hermoso en mi memoria."
                    </p>
                </main>
                <footer class="memorial-footer">
                    <span>error 403</span>
                </footer>
            </div>
        </div>
    `;
}
