document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.card');
    let previousTime = {};

    function updateClock() {
        const now = new Date();
        const hours = now.getHours();
        const minutes = now.getMinutes();
        const ampm = hours >= 12 ? 'PM' : 'AM';
        const displayHours = hours % 12 || 12; // 12-hour format

        const time = {
            'hours-tens': Math.floor(displayHours / 10),
            'hours-units': displayHours % 10,
            'minutes-tens': Math.floor(minutes / 10),
            'minutes-units': minutes % 10,
            'ampm': ampm
        };

        cards.forEach(card => {
            const type = card.dataset.type;
            const newValue = time[type];
            const top = card.querySelector('.top');
            const bottom = card.querySelector('.bottom');

            if (previousTime[type] !== newValue) {
                // Flip animation
                card.classList.add('flipping');

                setTimeout(() => {
                    top.textContent = newValue;
                    bottom.textContent = newValue;
                    card.classList.remove('flipping');
                }, 300);
            } else {
                top.textContent = newValue;
                bottom.textContent = newValue;
            }
        });

        previousTime = { ...time };
    }

    // Initial update
    updateClock();

    // Update every second
    setInterval(updateClock, 1000);
});