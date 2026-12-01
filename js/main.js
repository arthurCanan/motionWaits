const $ = s => document.querySelector(s);
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let motion;
// Mantém a navegação funcional mesmo sem a biblioteca de animação.
function animate(target, keyframes, options) {
    if (!motion || reduced.matches)
        return null;
    try {
        return motion.animate(target, keyframes, options);
    }
    catch (e) {
        console.warn('Animação indisponível', e);
        return null;
    }
}
const menu = $('#menu'), menuButton = $('#menu-button');
function toggleMenu(open) {
    menu.classList.toggle('open', open);
    menuButton.setAttribute('aria-expanded', String(open));
    menuButton.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
}
menuButton.onclick = () => toggleMenu(!menu.classList.contains('open'));
menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => toggleMenu(false)));
// Animações de entrada, ondas e elementos visíveis na rolagem.
async function setupMotion() {
    try {
        motion = await import('https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm');
    }
    catch (e) {
        console.warn('Motion não carregado; o site continua funcional.', e);
        return;
    }
    if (reduced.matches)
        return;
    document.querySelectorAll('[data-intro]').forEach((el, i) => animate(el, { opacity: [0, 1], y: [22, 0] }, { duration: .65, delay: i * .11, ease: 'easeOut' }));
    const waves = [animate('.wave.back', { x: ['-3%', '3%', '-3%'] }, { duration: 10, repeat: Infinity, ease: 'easeInOut' }), animate('.wave.front', { x: ['3%', '-3%', '3%'] }, { duration: 7.5, repeat: Infinity, ease: 'easeInOut' })];
    const observer = new IntersectionObserver(entries => {
        entries.forEach(({ target, isIntersecting }) => {
            if (isIntersecting) {
                animate(target, { opacity: [0, 1], y: [24, 0] }, { duration: .65, ease: 'easeOut' });
                observer.unobserve(target);
            }
        });
    }, { threshold: .12 });
    document.querySelectorAll('[data-reveal]').forEach(el => observer.observe(el));
    document.querySelectorAll('.cards article,.button,.controls button,.publications a').forEach(el => {
        el.addEventListener('pointerenter', () => animate(el, { y: -3 }, { duration: .22 }));
        el.addEventListener('pointerleave', () => animate(el, { y: 0 }, { duration: .22 }));
    });
    reduced.addEventListener('change', () => {
        if (reduced.matches) {
            waves.forEach(a => a?.cancel());
            observer.disconnect();
            document.querySelectorAll('[data-reveal],[data-intro]').forEach(el => {
                el.style.opacity = '1';
                el.style.transform = 'none';
            });
        }
    });
}
setupMotion();
// Alterna as imagens do banner sem depender da CDN, respeitando a redução de movimento.
const slides = [...document.querySelectorAll('.hero-image')], dots = [...document.querySelectorAll('[data-slide]')], pause = $('#hero-pause');
let heroIndex = 0, heroTimer = null, heroPaused = reduced.matches;
function showHero(i) {
    heroIndex = (i + slides.length) % slides.length;
    slides.forEach((el, n) => el.classList.toggle('active', n === heroIndex));
    dots.forEach((el, n) => el.setAttribute('aria-pressed', String(n === heroIndex)));
    $('#hero-counter').textContent = `${String(heroIndex + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
}
function scheduleHero() {
    clearInterval(heroTimer);
    if (!heroPaused && !reduced.matches && !document.hidden)
        heroTimer = setInterval(() => showHero(heroIndex + 1), 6500);
    pause.textContent = heroPaused || reduced.matches ? '▶' : 'Ⅱ';
    pause.setAttribute('aria-label', heroPaused || reduced.matches ? 'Retomar alternância de fotos' : 'Pausar alternância de fotos');
    pause.disabled = reduced.matches;
}
dots.forEach((el, n) => el.addEventListener('click', () => {
    showHero(n);
    scheduleHero();
}));
pause.addEventListener('click', () => {
    heroPaused = !heroPaused;
    scheduleHero();
});
document.addEventListener('visibilitychange', scheduleHero);
reduced.addEventListener('change', () => {
    heroPaused = reduced.matches;
    scheduleHero();
});
scheduleHero();
