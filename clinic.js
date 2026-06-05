
/* ── TICKER ── */
const items = ["O'Live! Clinic — Coming Soon · Anticipate!"];
const tt = document.getElementById('tickerTrack');
const single = `<span class="ticker-item"><span class="tdot"></span>${items[0]}</span>`;
tt.innerHTML = single.repeat(12);

/* ── CAROUSELS ── */
const SPEED = 3800;

document.querySelectorAll('.svc-card').forEach(card => {
    const idx = parseInt(card.dataset.idx);
    const slides = card.querySelectorAll('.bg-slide');
    const dotsEl = card.querySelector(`.card-dots[data-for="${idx}"]`);
    let cur = 0;

    // build dots
    slides.forEach((_, i) => {
        const b = document.createElement('button');
        b.className = 'cdot' + (i === 0 ? ' on' : '');
        b.setAttribute('aria-label', `Image ${i + 1}`);
        b.addEventListener('click', e => { e.stopPropagation(); goTo(i); resetTimer(); });
        dotsEl.appendChild(b);
    });

    function goTo(n) {
        slides[cur].classList.remove('active');
        dotsEl.children[cur].classList.remove('on');
        cur = (n + slides.length) % slides.length;
        slides[cur].classList.add('active');
        dotsEl.children[cur].classList.add('on');
    }

    let timer;
    function resetTimer() { clearInterval(timer); timer = setInterval(() => goTo(cur + 1), SPEED); }

    // stagger so cards don't all flip at once
    setTimeout(resetTimer, idx * 1100);
});
