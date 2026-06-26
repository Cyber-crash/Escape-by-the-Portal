/* ==========================================================================
   ESCAPE BY THE PORTAL — APP
   A small modular, data-driven front-end. Each concern is its own module
   inside one IIFE to avoid leaking globals.
   ========================================================================== */
(() => {
    'use strict';

    /* ============================================================
       DATA — single source of truth, rendered into the DOM
    ============================================================ */
    const DATA = {
        features: [
            { icon: '🥽', title: 'VR Arena',      text: 'Premium headsets and immersive worlds for solo runs or co-op chaos.' },
            { icon: '🎲', title: 'Board Games',   text: 'A deep library of tabletop classics for the perfect game night.' },
            { icon: '🎉', title: 'Party Venue',   text: 'Host birthdays and meet-ups in our spacious open-air zone.' },
            { icon: '🌿', title: 'Open Roof',     text: 'Breezy garden seating beneath the Vadodara sky.' },
            { icon: '🐾', title: 'Resident Cats', text: 'A rescue crew that roams free and supervises every move.' },
            { icon: '☕', title: 'Fresh Kitchen', text: 'Coffee and plates made from scratch, served with care.' }
        ],

        cats: [
            { id: 'alpha', name: 'Portal Alpha', role: 'Lobby Overseer', emoji: '👑',
              img: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=700&auto=format&fit=crop',
              bio: 'Alpha runs the entrance. Open a complex board game and expect him perched on your cards, verifying your strategy.' },
            { id: 'pixel', name: 'Pixel', role: 'Chaos Engineer', emoji: '🐈',
              img: 'https://images.unsplash.com/photo-1533738363-b7f9aef128ce?q=80&w=700&auto=format&fit=crop',
              bio: 'Pixel tracks anything that moves — runaway dice, dangling chargers — then curls up beside the warmest latte on the table.' },
            { id: 'mocha', name: 'Mocha', role: 'Lounge Soul', emoji: '🐾',
              img: 'https://images.unsplash.com/photo-1495360010541-f48722b34f7d?q=80&w=700&auto=format&fit=crop',
              bio: 'Mocha claims the comfiest open-roof chair and supervises your VR sessions with slow, sleepy blinks of approval.' }
        ],

        menu: [
            { name: 'Portal Velvet Latte',    price: 160, cat: 'sips' },
            { name: 'Iced Hazelnut Frappe',   price: 230, cat: 'sips' },
            { name: 'Cappuccino',             price: 150, cat: 'sips' },
            { name: 'Fizzy Fresh Litchi',     price: 150, cat: 'sips' },
            { name: 'Muddled Citrus Mojito',  price: 160, cat: 'sips' },
            { name: 'Loaded Peri-Peri Fries', price: 220, cat: 'bites', tag: 'popular' },
            { name: 'Chicken Fingers & Fries',price: 360, cat: 'bites' },
            { name: 'Pesto Mozzarella Panini',price: 240, cat: 'bites' },
            { name: 'Crispy Chicken Burger',  price: 320, cat: 'bites' },
            { name: 'Alfredo Pasta Chicken',  price: 350, cat: 'mains', tag: 'chef' },
            { name: 'Aglio Olio Spaghetti',   price: 300, cat: 'mains' },
            { name: 'Artisanal Stone Pizza',  price: 380, cat: 'mains', tag: 'popular' },
            { name: 'Oreo Ice Cream Sundae',  price: 260, cat: 'sweet' },
            { name: 'Brownie with Ice Cream', price: 250, cat: 'sweet', tag: 'chef' }
        ],

        menuTabs: [
            { id: 'all',   label: 'Everything' },
            { id: 'sips',  label: 'Sips' },
            { id: 'bites', label: 'Bites' },
            { id: 'mains', label: 'Mains' },
            { id: 'sweet', label: 'Sweet' }
        ],

        reviews: [
            { name: 'Sree Tarun', meta: 'Local Guide · 57 reviews',
              text: 'A lit and happening place — not just another cafe. VR gaming, board games, breezy open-roof setups and genuinely delicious food. The owner makes you feel at home.' },
            { name: 'Riya Gupta', meta: 'Local Guide · 31 reviews',
              text: 'So spacious and perfect for parties. I hosted my birthday in their outdoor area — the owner is extremely considerate and the food is great. Ideal for game nights.' },
            { name: 'Pranav Dave', meta: 'Local Guide · 7 reviews',
              text: 'Positive ambience, welcoming staff, and aromatic, mouth-watering food — everything I look for in fine dining. The hygiene standards here are truly remarkable.' }
        ]
    };

    /* small helpers */
    const $  = (sel, ctx = document) => ctx.querySelector(sel);
    const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];
    const el = (tag, cls, html) => { const n = document.createElement(tag); if (cls) n.className = cls; if (html != null) n.innerHTML = html; return n; };
    const initials = (name) => name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();

    /* ============================================================
       MODULE: Preloader
    ============================================================ */
    const Preloader = () => {
        const loader = $('#loader');
        if (!loader) return;
        window.addEventListener('load', () => setTimeout(() => loader.classList.add('is-done'), 600));
        // safety: never trap the user
        setTimeout(() => loader.classList.add('is-done'), 3000);
    };

    /* ============================================================
       MODULE: Color mode (persisted)
    ============================================================ */
    const ColorMode = () => {
        const root = document.documentElement;
        const btn = $('#modeToggle');
        const saved = localStorage.getItem('ep-mode') || 'noir';
        root.setAttribute('data-mode', saved);
        if (!btn) return;
        btn.addEventListener('click', () => {
            const next = root.getAttribute('data-mode') === 'noir' ? 'day' : 'noir';
            root.setAttribute('data-mode', next);
            localStorage.setItem('ep-mode', next);
        });
    };

    /* ============================================================
       MODULE: Navigation (mobile drawer, scroll state, active link)
    ============================================================ */
    const Navigation = () => {
        const header = $('#header');
        const nav = $('#nav');
        const burger = $('#burger');

        const close = () => { nav.classList.remove('is-open'); burger.classList.remove('is-open'); burger.setAttribute('aria-expanded', 'false'); document.body.classList.remove('is-locked'); };

        burger?.addEventListener('click', () => {
            const open = nav.classList.toggle('is-open');
            burger.classList.toggle('is-open', open);
            burger.setAttribute('aria-expanded', String(open));
            document.body.classList.toggle('is-locked', open);
        });

        // smooth scroll for any [data-scroll] anchor
        $$('[data-scroll]').forEach(a => a.addEventListener('click', (e) => {
            const target = $(a.getAttribute('href'));
            if (!target) return;
            e.preventDefault();
            close();
            target.scrollIntoView({ behavior: 'smooth' });
        }));

        // header stuck state
        const onScroll = () => header.classList.toggle('is-stuck', window.scrollY > 16);
        window.addEventListener('scroll', onScroll, { passive: true });
        onScroll();

        // scrollspy
        const links = $$('#nav a');
        const sections = links.map(l => $(l.getAttribute('href'))).filter(Boolean);
        if ('IntersectionObserver' in window) {
            const spy = new IntersectionObserver((entries) => {
                entries.forEach(en => {
                    if (en.isIntersecting) {
                        links.forEach(l => l.classList.toggle('is-active', l.getAttribute('href') === '#' + en.target.id));
                    }
                });
            }, { rootMargin: '-45% 0px -50% 0px' });
            sections.forEach(s => spy.observe(s));
        }
    };

    /* ============================================================
       MODULE: Reading progress + back to top
    ============================================================ */
    const Progress = () => {
        const bar = $('#progress');
        const top = $('#toTop');
        const update = () => {
            const h = document.documentElement.scrollHeight - innerHeight;
            const pct = h > 0 ? (scrollY / h) * 100 : 0;
            if (bar) bar.style.width = pct + '%';
            if (top) top.classList.toggle('is-shown', scrollY > 600);
        };
        addEventListener('scroll', update, { passive: true });
        top?.addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
        update();
    };

    /* ============================================================
       MODULE: Scroll reveal
    ============================================================ */
    const Reveal = () => {
        const items = $$('[data-fade]');
        if (!('IntersectionObserver' in window)) { items.forEach(i => i.classList.add('is-in')); return; }
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach((en, i) => {
                if (en.isIntersecting) { setTimeout(() => en.target.classList.add('is-in'), (i % 5) * 70); obs.unobserve(en.target); }
            });
        }, { threshold: 0.14, rootMargin: '0px 0px -8% 0px' });
        items.forEach(i => io.observe(i));
    };

    /* ============================================================
       MODULE: Animated counters
    ============================================================ */
    const Counters = () => {
        const run = (node) => {
            const target = parseFloat(node.dataset.count);
            const dec = parseInt(node.dataset.dec || '0', 10);
            const suffix = node.dataset.suffix || '';
            const dur = 1500, t0 = performance.now();
            const tick = (now) => {
                const p = Math.min((now - t0) / dur, 1);
                const eased = 1 - Math.pow(1 - p, 3);
                node.textContent = (target * eased).toFixed(dec) + suffix;
                if (p < 1) requestAnimationFrame(tick); else node.textContent = target.toFixed(dec) + suffix;
            };
            requestAnimationFrame(tick);
        };
        const nodes = $$('[data-count]');
        if (!('IntersectionObserver' in window)) { nodes.forEach(run); return; }
        const io = new IntersectionObserver((entries, obs) => {
            entries.forEach(en => { if (en.isIntersecting) { run(en.target); obs.unobserve(en.target); } });
        }, { threshold: 0.6 });
        nodes.forEach(n => io.observe(n));
    };

    /* ============================================================
       MODULE: Parallax (pointer + scroll, rAF-throttled)
    ============================================================ */
    const Parallax = () => {
        if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const layers = $$('[data-parallax]');
        if (!layers.length) return;
        let ticking = false;
        const apply = () => {
            const mid = innerHeight / 2;
            layers.forEach(l => {
                const speed = parseFloat(l.dataset.parallax);
                const rect = l.getBoundingClientRect();
                const offset = (rect.top + rect.height / 2 - mid) * speed;
                l.style.transform = `translateY(${offset.toFixed(1)}px)`;
            });
            ticking = false;
        };
        addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(apply); ticking = true; } }, { passive: true });
        apply();
    };

    /* ============================================================
       MODULE: Magnetic buttons
    ============================================================ */
    const Magnetic = () => {
        if (matchMedia('(pointer: coarse)').matches) return;
        $$('[data-magnetic]').forEach(btn => {
            btn.addEventListener('mousemove', (e) => {
                const r = btn.getBoundingClientRect();
                const x = e.clientX - r.left - r.width / 2;
                const y = e.clientY - r.top - r.height / 2;
                btn.style.transform = `translate(${x * 0.25}px, ${y * 0.35}px)`;
            });
            btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
        });
    };

    /* ============================================================
       RENDER: Features
    ============================================================ */
    const renderFeatures = () => {
        const grid = $('#featureGrid');
        if (!grid) return;
        DATA.features.forEach(f => {
            const card = el('article', 'ep-feature');
            card.setAttribute('data-fade', '');
            card.innerHTML = `<div class="ep-feature__ic">${f.icon}</div><h3>${f.title}</h3><p>${f.text}</p>`;
            grid.appendChild(card);
        });
    };

    /* ============================================================
       RENDER: Crew (cats) + interaction
    ============================================================ */
    const renderCrew = () => {
        const roster = $('#catRoster');
        const feature = $('#catFeature');
        if (!roster || !feature) return;

        const paint = (cat) => {
            feature.innerHTML = `
                <img src="${cat.img}" alt="${cat.name}, a resident cat" />
                <div class="ep-crew__body">
                    <span class="ep-crew__role">${cat.role}</span>
                    <h3>${cat.emoji} ${cat.name}</h3>
                    <p>${cat.bio}</p>
                </div>`;
            feature.style.opacity = '0';
            requestAnimationFrame(() => { feature.style.transition = 'opacity .4s ease'; feature.style.opacity = '1'; });
        };

        DATA.cats.forEach((cat, i) => {
            const btn = el('button', 'ep-cat' + (i === 0 ? ' is-active' : ''));
            btn.innerHTML = `<div class="ep-cat__face"><img src="${cat.img}" alt="${cat.name}"></div><span>${cat.name}</span>`;
            btn.addEventListener('click', () => {
                $$('.ep-cat', roster).forEach(b => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                paint(cat);
            });
            roster.appendChild(btn);
        });
        paint(DATA.cats[0]);
    };

    /* ============================================================
       RENDER: Menu (filterable tabs)
    ============================================================ */
    const renderMenu = () => {
        const filters = $('#menuFilters');
        const grid = $('#menuGrid');
        if (!filters || !grid) return;

        const draw = (catId) => {
            grid.innerHTML = '';
            DATA.menu.filter(d => catId === 'all' || d.cat === catId).forEach((d, i) => {
                const row = el('div', 'ep-dish');
                row.style.animationDelay = (i * 0.04) + 's';
                const tag = d.tag ? `<span class="ep-dish__tag">${d.tag}</span>` : '';
                row.innerHTML = `<span class="ep-dish__name">${d.name}${tag}</span><span class="ep-dish__price">₹${d.price}</span>`;
                grid.appendChild(row);
            });
        };

        DATA.menuTabs.forEach((tab, i) => {
            const b = el('button', 'ep-filter' + (i === 0 ? ' is-active' : ''), tab.label);
            b.setAttribute('role', 'tab');
            b.addEventListener('click', () => {
                $$('.ep-filter', filters).forEach(x => x.classList.remove('is-active'));
                b.classList.add('is-active');
                draw(tab.id);
            });
            filters.appendChild(b);
        });
        draw('all');
    };

    /* ============================================================
       RENDER + MODULE: Reviews carousel (auto + manual)
    ============================================================ */
    const Reviews = () => {
        const track = $('#reviewTrack');
        const dotsWrap = $('#revDots');
        const prev = $('#revPrev');
        const next = $('#revNext');
        if (!track) return;

        // build slides
        DATA.reviews.forEach(r => {
            const slide = el('div', 'ep-quote');
            slide.innerHTML = `
                <div class="ep-quote__card">
                    <div class="ep-quote__stars">★★★★★</div>
                    <p class="ep-quote__text">${r.text}</p>
                    <div class="ep-quote__who">
                        <span class="ep-quote__avatar">${initials(r.name)}</span>
                        <div><strong>${r.name}</strong><small>${r.meta}</small></div>
                    </div>
                </div>`;
            track.appendChild(slide);
        });

        // dots
        const dots = DATA.reviews.map((_, i) => {
            const d = el('button');
            d.setAttribute('aria-label', `Go to review ${i + 1}`);
            d.addEventListener('click', () => go(i, true));
            dotsWrap.appendChild(d);
            return d;
        });

        let index = 0, timer;
        const go = (i, user) => {
            index = (i + DATA.reviews.length) % DATA.reviews.length;
            track.style.transform = `translateX(-${index * 100}%)`;
            dots.forEach((d, k) => d.classList.toggle('is-active', k === index));
            if (user) restart();
        };
        const auto = () => { timer = setInterval(() => go(index + 1), 5500); };
        const restart = () => { clearInterval(timer); auto(); };

        next?.addEventListener('click', () => go(index + 1, true));
        prev?.addEventListener('click', () => go(index - 1, true));

        // pause on hover
        track.closest('.ep-carousel')?.addEventListener('mouseenter', () => clearInterval(timer));
        track.closest('.ep-carousel')?.addEventListener('mouseleave', auto);

        go(0);
        auto();
    };

    /* ============================================================
       BOOT
    ============================================================ */
    document.addEventListener('DOMContentLoaded', () => {
        // render data first so reveal/observers can pick up new nodes
        renderFeatures();
        renderCrew();
        renderMenu();
        Reviews();

        Preloader();
        ColorMode();
        Navigation();
        Progress();
        Counters();
        Parallax();
        Magnetic();
        Reveal(); // last: observes everything including rendered cards
    });
})();
