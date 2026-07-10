    const form = document.getElementById('contactForm');
    const feedback = document.getElementById('formFeedback');

    form.addEventListener('submit', function(e) {
        e.preventDefault();
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const message = document.getElementById('message').value.trim();

        if(!name || !email || !message) {
            feedback.innerHTML = '❌ Barcha maydonlarni to\'ldiring!';
            feedback.style.color = '#dc2626';
            return;
        }

        if(!email.includes('@')) {
            feedback.innerHTML = '❌ Email noto\'g\'ri formatda!';
            feedback.style.color = '#dc2626';
            return;
        }

        feedback.innerHTML = '✅ Xabaringiz qabul qilindi! Tez orada javob beraman.';
        feedback.style.color = '#10b981';
        form.reset();

        setTimeout(() => {
            feedback.innerHTML = '';
        }, 4000);
    });

    // Silliq scroll
    document.querySelectorAll('.nav-links a, .btn-primary, .btn-secondary').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if(href && href.startsWith('#') && href !== '#') {
                e.preventDefault();
                const target = document.querySelector(href);
                if(target) {
                    target.scrollIntoView({ behavior: 'smooth' });
                }
            }
        });
    });