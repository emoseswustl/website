document.addEventListener('DOMContentLoaded', function () {
    const menu = document.getElementById('menu');
    const nav = document.querySelector('.nav');

    if (menu) {
        menu.addEventListener('click', function () {
            const open = nav.classList.toggle('open');
            menu.setAttribute('aria-expanded', open);
            const icon = menu.querySelector('i');
            icon.classList.toggle('fa-bars', !open);
            icon.classList.toggle('fa-xmark', open);
        });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && nav.classList.contains('open')) { menu.click(); menu.focus(); }
        });
    }

    // Project filters
    const buttons = document.querySelectorAll('.filter_btn');
    const items = document.querySelectorAll('.project_item');

    buttons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            const filter = btn.dataset.filter;
            buttons.forEach(function (b) { b.setAttribute('aria-pressed', b === btn); });
            items.forEach(function (item) {
                item.hidden = !(filter === 'all' || item.dataset.category === filter);
            });
        });
    });

    // Floating back-to-top button
    const toTop = document.querySelector('.to_top');
    if (toTop) {
        const update = function () { toTop.classList.toggle('show', window.scrollY > 600); };
        window.addEventListener('scroll', update, { passive: true });
        update();
    }
});
