export function initScrollVideo() {
    const video = document.getElementById('hero-video');

    if (!video) return;

    // Preload video check
    video.addEventListener('loadedmetadata', () => {
        video.pause();
        // Ensure it's paused at start (4 seconds)
        video.currentTime = 4;
    });

    let targetTime = 4;
    let isScrolling = false;

    // Scroll Handler
    window.addEventListener('scroll', () => {
        // Map total scroll height to video duration
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        const scrollY = window.scrollY;

        // Clamp scroll progress between 0 and 1
        const progress = Math.max(0, Math.min(1, scrollY / totalHeight));

        if (video.duration) {
            const startTime = 4;
            targetTime = startTime + (progress * (video.duration - startTime));
        }

        if (!isScrolling) {
            isScrolling = true;
            requestAnimationFrame(updateVideoTime);
        }
    });

    // Smooth update loop
    function updateVideoTime() {
        if (!video.duration) {
            requestAnimationFrame(updateVideoTime);
            return;
        }

        const diff = targetTime - video.currentTime;
        const smoothingFactor = 0.2;

        if (Math.abs(diff) > 0.001) {
            video.currentTime += diff * smoothingFactor;
            requestAnimationFrame(updateVideoTime);
        } else {
            video.currentTime = targetTime;
            isScrolling = false;
        }
    }
}
