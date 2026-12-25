// Floating hearts generator
function createHearts() {
    const container = document.getElementById('floating-hearts');
    if (!container) return;
    
    const heart = document.createElement('div');
    heart.innerHTML = '❤️';
    heart.style.position = 'absolute';
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.top = '105vh';
    heart.style.fontSize = (Math.random() * 20 + 10) + 'px';
    heart.style.opacity = Math.random() * 0.7 + 0.3;
    heart.style.transition = 'transform 6s linear, opacity 6s linear';
    container.appendChild(heart);

    setTimeout(() => {
        heart.style.transform = `translateY(-110vh) rotate(${Math.random() * 360}deg)`;
        heart.style.opacity = '0';
    }, 100);

    setTimeout(() => {
        heart.remove();
    }, 6500);
}

setInterval(createHearts, 600);

// Navigation controller
function openEnvelope() {
    const envScreen = document.getElementById('screen-envelope');
    if (!envScreen) return;
    
    envScreen.classList.add('opacity-0', 'scale-95');
    setTimeout(() => {
        envScreen.classList.add('hidden');
        const menuScreen = document.getElementById('screen-menu');
        if (menuScreen) {
            menuScreen.classList.remove('hidden');
        }
    }, 500);
}

function showSection(sectionName) {
    const screens = ['screen-menu', 'screen-message', 'screen-memories', 'screen-flowers', 'screen-song'];
    screens.forEach(s => {
        const el = document.getElementById(s);
        if (el) {
            el.classList.add('hidden');
        }
    });

    const target = document.getElementById('screen-' + sectionName);
    if (target) {
        target.classList.remove('hidden');
    }
}