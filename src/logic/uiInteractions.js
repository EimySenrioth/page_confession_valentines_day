export function initInteractions() {
    const btnYes = document.getElementById('btn-yes');

    if (btnYes) {
        btnYes.addEventListener('click', () => {
            alert("SYSTEM OVERRIDE: HEART SUCCESSFULLY CONNECTED ❤️");
            // Could add confetti here
        });
    }
}
