const $ = s => document.querySelector(s), reduced = matchMedia('(prefers-reduced-motion: reduce)');
let mode = "cover", motion, active = photos.slice(), index = 0, viewed = 0, origin = null, cards = [], thumbs = [];
const flow = $('#coverflow'), grid = $('#photo-grid'), film = $('#filmstrip'), dialog = $('#viewer');
const spring = { type: 'spring', stiffness: 220, damping: 28 };
function anim(el, values, opts = spring) {
    if (motion && !reduced.matches) {
        try {
            return motion.animate(el, values, opts);
        }
        catch (e) {
            console.warn(e);
        }
    }
}
function imgFor(p, parent) {
    const im = new Image();
    im.alt = p.title;
    im.src = p.src;
    im.addEventListener('error', () => parent.classList.add('missing'));
    return im;
}
function button(label, cls) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = cls;
    b.setAttribute('aria-label', label);
    return b;
}
function wrap(i) {
    return (i + active.length) % active.length;
}
// Calcula a posição das fotos conforme o modo de carrossel.
function select(i) {
    index = wrap(i);
    cards.forEach((b, n) => {
        let d = n - index;
        if (d > active.length / 2)
            d -= active.length;
        if (d < -active.length / 2)
            d += active.length;
        const abs = Math.abs(d), t = mode === "vertical" ? `translateY(${d * 48}%) scale(${Math.max(.65, 1 - abs * .17)})` : mode === "stack" ? `translate(${d * 9}%,${abs * 7}%) rotate(${d * 5}deg) scale(${Math.max(.65, 1 - abs * .10)})` : mode === "fit" ? `translateX(${d * 75}%) scale(${Math.max(.65, 1 - abs * .18)})` : `translateX(${d * 43}%) rotateY(${d === 0 ? 0 : -Math.sign(d) * 36}deg) scale(${Math.max(.62, 1 - abs * .15)})`;
        b.style.zIndex = String(100 - abs);
        b.style.pointerEvents = abs > 2 ? 'none' : 'auto';
        b.tabIndex = d === 0 ? 0 : -1;
        b.setAttribute('aria-hidden', String(abs > 2));
        b.style.opacity = abs > 2 ? '0' : String(1 - abs * .18);
        if (motion && !reduced.matches) {
            b._anim?.cancel();
            b._anim = anim(b, { transform: t });
        }
        else
            b.style.transform = t;
    });
    thumbs.forEach((b, n) => b.setAttribute('aria-current', String(n === index)));
    const p = active[index];
    $('#position').textContent = `${String(index + 1).padStart(2, '0')} / ${String(active.length).padStart(2, '0')}`;
    $('#featured-title').textContent = p.title;
    $('#featured-credit').textContent = p.credit;
    const t = thumbs[index];
    film.scrollTo({ left: t.offsetLeft - film.firstElementChild.offsetLeft - film.clientWidth / 2 + t.clientWidth / 2, behavior: reduced.matches ? 'instant' : 'smooth' });
}
// Reconstrói o carrossel, as miniaturas e a grade do álbum.
function render() {
    flow.replaceChildren();
    grid.replaceChildren();
    film.replaceChildren();
    cards = [];
    thumbs = [];
    active.forEach((p, i) => {
        const c = button(p.title, 'cover-card');
        c.append(imgFor(p, c));
        c.onclick = () => i === index ? openPhoto(i, c) : select(i);
        flow.append(c);
        cards.push(c);
        const t = button(p.title, '');
        t.append(imgFor(p, t));
        t.onclick = () => select(i);
        film.append(t);
        thumbs.push(t);
        const b = button(`Ampliar ${p.title}`, 'photo-card');
        const im = imgFor(p, b);
        im.loading = 'lazy';
        const surface = document.createElement('span');
        surface.className = 'tilt-surface';
        surface.append(im);
        const overlay = document.createElement('span');
        overlay.className = 'overlay';
        const label = document.createElement('span'), strong = document.createElement('strong'), small = document.createElement('small');
        strong.textContent = p.title;
        small.textContent = p.credit;
        label.append(strong, small);
        overlay.append(label, document.createTextNode('↗'));
        surface.append(overlay);
        b.append(surface);
        b.onclick = () => openPhoto(i, b);
        b.addEventListener('pointermove', e => {
            if (e.pointerType !== 'mouse' || reduced.matches)
                return;
            const r = b.getBoundingClientRect();
            const x = Math.max(-.5, Math.min(.5, (e.clientX - r.left) / r.width - .5)), y = Math.max(-.5, Math.min(.5, (e.clientY - r.top) / r.height - .5));
            surface.style.setProperty('--rx', `${-y * 12}deg`);
            surface.style.setProperty('--ry', `${x * 12}deg`);
            surface.style.setProperty('--zoom', '1.025');
        });
        const reset = () => {
            surface.style.setProperty('--rx', '0deg');
            surface.style.setProperty('--ry', '0deg');
            surface.style.setProperty('--zoom', '1');
        };
        b.addEventListener('pointerleave', reset);
        b.addEventListener('pointercancel', reset);
        grid.append(b);
    });
    $('#count').textContent = `${active.length} fotografias no álbum`;
    select(0);
    if (motion && !reduced.matches)
        Array.from(grid.children).forEach((b, i) => anim(b, { opacity: [0, 1], y: [15, 0] }, { duration: .35, delay: Math.min(i, 8) * .045 }));
}
// Visualizador ampliado e navegação entre fotografias.
function updateViewer() {
    const p = active[viewed], im = $('#viewer-image');
    im.src = p.src;
    im.alt = p.title;
    $('#viewer-title').textContent = p.title;
    $('#viewer-credit').textContent = p.credit;
    $('#viewer-count').textContent = `${viewed + 1} / ${active.length}`;
    const link = $('#viewer-source');
    link.hidden = !p.url;
    if (p.url)
        link.href = p.url;
    else
        link.removeAttribute('href');
}
function openPhoto(i, b) {
    viewed = i;
    origin = b;
    updateViewer();
    dialog.showModal();
    document.body.style.overflow = 'hidden';
    anim(dialog.querySelector('.viewer-inner'), { opacity: [0, 1], scale: [.96, 1] }, { duration: .28, ease: 'easeOut' });
}
function stepViewer(d) {
    viewed = wrap(viewed + d);
    updateViewer();
    anim($('#viewer-image'), { opacity: [.3, 1] }, { duration: .25 });
}
$('#dismiss').onclick = () => dialog.close();
dialog.addEventListener('close', () => {
    document.body.style.overflow = '';
    origin?.focus();
});
dialog.addEventListener('click', e => {
    if (e.target === dialog)
        dialog.close();
});
$('#viewer-prev').onclick = () => stepViewer(-1);
$('#viewer-next').onclick = () => stepViewer(1);
$('#previous').onclick = () => select(index - 1);
$('#following').onclick = () => select(index + 1);
document.querySelectorAll('[data-filter]').forEach(b => b.onclick = () => {
    document.querySelectorAll('[data-filter]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    active = photos.filter(p => b.dataset.filter === 'all' || p.group === b.dataset.filter);
    render();
});
document.addEventListener('keydown', e => {
    if (!['ArrowLeft', 'ArrowRight'].includes(e.key))
        return;
    const d = e.key === 'ArrowLeft' ? -1 : 1;
    if (dialog.open) {
        e.preventDefault();
        stepViewer(d);
    }
    else if (flow.contains(document.activeElement) || $('.showcase').contains(document.activeElement)) {
        e.preventDefault();
        select(index + d);
    }
});
let start = null;
flow.addEventListener('pointerdown', e => {
    start = mode === 'vertical' ? e.clientY : e.clientX;
});
flow.addEventListener('pointerup', e => {
    if (start !== null && Math.abs((mode === 'vertical' ? e.clientY : e.clientX) - start) > 40) {
        select(index + ((mode === 'vertical' ? e.clientY : e.clientX) < start ? 1 : -1));
        const stop = ev => {
            ev.preventDefault();
            ev.stopPropagation();
        };
        flow.addEventListener('click', stop, { capture: true, once: true });
        setTimeout(() => flow.removeEventListener('click', stop, true), 100);
    }
    start = null;
});
flow.addEventListener('pointercancel', () => start = null);
let touch = null;
$('#viewer-image').addEventListener('touchstart', e => touch = e.touches[0].clientX, { passive: true });
$('#viewer-image').addEventListener('touchend', e => {
    if (touch !== null && Math.abs(e.changedTouches[0].clientX - touch) > 45)
        stepViewer(e.changedTouches[0].clientX < touch ? 1 : -1);
    touch = null;
}, { passive: true });
// Agrupa as fotografias por origem e tema.
const albums = [
    ['all', 'Todas as fotos', p => true],
    ['brasil', 'Equipe brasileira', p => p.group === 'brasil'],
    ['canada', 'Intercâmbio canadense', p => p.group === 'canada'],
    ['lab', 'Laboratório / PoaLab', p => p.theme === 'lab'],
    ['sala', 'Salas e apresentações', p => p.theme === 'sala'],
    ['rio', 'Rio e trabalho de campo', p => p.theme === 'rio'],
    ['memoria', 'Memórias do intercâmbio', p => p.group === 'canada' && p.theme === 'memoria']
];
for (const [id, name, filter] of albums) {
    const subset = photos.filter(filter), b = button(name, 'album');
    b.append(imgFor(subset[0], b));
    const label = document.createElement('span');
    label.textContent = name;
    const count = document.createElement('small');
    count.textContent = `${subset.length} fotos`;
    label.append(count);
    b.append(label);
    b.setAttribute('aria-pressed', String(id === 'all'));
    b.onclick = () => {
        document.querySelectorAll('.album').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
        active = subset;
        render();
    };
    $('#albums').append(b);
}
document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
    mode = b.dataset.mode;
    flow.dataset.mode = mode;
    document.querySelectorAll('[data-mode]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    select(index);
});
document.querySelectorAll('[data-grid]').forEach(b => b.onclick = () => {
    grid.classList.toggle('fit', b.dataset.grid === 'fit');
    document.querySelectorAll('[data-grid]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    anim(grid, { opacity: [.5, 1] }, { duration: .25 });
});
render();
import('https://cdn.jsdelivr.net/npm/motion@12.23.24/+esm').then(m => {
    motion = m;
    anim($('.gallery-heading'), { opacity: [0, 1], y: [18, 0] }, { duration: .5 });
}).catch(() => console.warn('Motion indisponível: navegação preservada.'));
