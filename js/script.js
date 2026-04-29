document.addEventListener('DOMContentLoaded', () => {
    const stars = document.querySelectorAll('.fa-star');
    const viewRating = document.getElementById('step-rating');
    const viewFeedback = document.getElementById('step-feedback');
    const viewThankYou = document.getElementById('step-thankyou');
    const chips = document.querySelectorAll('.chip');
    const form = document.getElementById('feedback-form');
    
    const MAPS_LINK = "https://www.google.com/maps/place/Scania+Maroc/@33.6214919,-7.4675383,16z/data=!4m6!3m5!1s0xda7cbf417de1321:0x3e4d14431204cb88!8m2!3d33.6183869!4d-7.4701774!16s%2Fg%2F11b6j4n79z?entry=ttu&g_ep=EgoyMDI2MDQyNi4wIKXMDSoASAFQAw%3D%3D";
    let currentRating = 0;

    // Star Interaction
    stars.forEach(star => {
        star.addEventListener('click', () => {
            currentRating = parseInt(star.dataset.value);
            document.getElementById('rating-value').value = currentRating;

            stars.forEach(s => s.classList.remove('active'));
            star.classList.add('active');

            setTimeout(() => {
                if (currentRating >= 4) {
                    window.location.href = MAPS_LINK;
                } else {
                    transition(viewRating, viewFeedback);
                }
            }, 500);
        });
    });

    // Chip Selection
    let selectedSet = new Set();
    chips.forEach(chip => {
        chip.addEventListener('click', () => {
            chip.classList.toggle('selected');
            chip.classList.contains('selected') ? selectedSet.add(chip.innerText) : selectedSet.delete(chip.innerText);
            document.getElementById('selected-issues').value = Array.from(selectedSet).join(', ');
        });
    });

    // File Input Helper
    document.getElementById('image-upload').addEventListener('change', function() {
        document.getElementById('file-name').innerText = this.files[0] ? this.files[0].name : "No file chosen";
    });

    // Form Submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        const btn = form.querySelector('.submit-btn');
        btn.disabled = true;
        btn.innerText = "Sending...";

        try {
            const response = await fetch(form.action, {
                method: 'POST',
                body: new FormData(form),
                headers: { 'Accept': 'application/json' }
            });
            if (response.ok) transition(viewFeedback, viewThankYou);
        } catch (err) {
            alert("Error sending feedback. Please try again.");
            btn.disabled = false;
            btn.innerText = "Send Feedback";
        }
    });

    function transition(from, to) {
        from.classList.remove('active-view');
        from.classList.add('hidden');
        to.classList.remove('hidden');
        to.classList.add('active-view', 'fade-in');
    }
});