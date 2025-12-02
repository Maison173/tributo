function createParticles() {
    const particleContainer = document.getElementById('particles');
    const particleCount = 30;
    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';

        const size = Math.random() * 20 + 5;

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;

        particle.style.left = `${Math.random() * 100}%`;

        const duration = Math.random() * 15 + 15;

        particle.style.animationDuration = `${duration}s`;

        particle.style.animationDelay = `${Math.random() * 5}s`;

        particleContainer.appendChild(particle);
    }
}

createParticles();

//progess Bar
window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = (winScroll / height) * 100;
    document.querySelector('.progress-bar').style.width = scrolled + '%';
});

//Observer for animatios
const observerOptions = {
    threshold: 0.10,
    rootMargin: '0px 0px -100px 0px'
};

const observe = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.classList.add('visible');
            }, index * 100);
        }
    });
}, observerOptions);

document.querySelectorAll('.timeline-item').forEach(item => {
    observe.observe(item);
});
document.querySelectorAll('.achievement-card').forEach(card => {
    observe.observe(card);
});

//Smooth reveal
window.addEventListener('load', () => {
    document.querySelector('#img-div').classList.add('fade-in');
    document.querySelector('#Tribute-info').classList.add('fade-in');
});