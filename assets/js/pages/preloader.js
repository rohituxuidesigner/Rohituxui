/**
 * Preloader fast non-blocking dismissal logic
 * Used across: index.html, case studies
 */
(function () {
    function dismiss() {
        var p = document.querySelector('.js-preloader');
        if (p) p.classList.add('loaded');
    }
    if (document.readyState !== 'loading') {
        requestAnimationFrame(dismiss);
    } else {
        document.addEventListener('DOMContentLoaded', function () {
            requestAnimationFrame(dismiss);
        });
    }
    window.addEventListener('load', dismiss);
    setTimeout(dismiss, 450);
})();

/* Keep optional animated patterns out of the initial critical download path. */
(function () {
    function setBackground(variable, path) {
        var url = new URL(path, document.baseURI).href;
        document.documentElement.style.setProperty(variable, 'url("' + url + '")');
    }
    var hero = document.querySelector('.banner-one__shape-1');
    var footer = document.querySelector('.site-footer__shape-3');
    if (hero) {
        var heroScheduled = false;
        function scheduleHero() {
            if (heroScheduled) return;
            heroScheduled = true;
            var render = function () { setBackground('--portfolio-hero-background', 'assets/images/backgrounds/banner-shape-optimized.gif'); };
            if ('requestIdleCallback' in window) window.requestIdleCallback(render, { timeout: 1500 });
            else window.setTimeout(render, 250);
        }
        if (document.readyState === 'complete') scheduleHero();
        else window.addEventListener('load', scheduleHero, { once: true });
        window.setTimeout(scheduleHero, 2500);
    }
    if (footer) {
        var showFooter = function () { setBackground('--portfolio-footer-background', 'assets/images/backgrounds/footer-shape-optimized.webp'); };
        if ('IntersectionObserver' in window) {
            var observer = new IntersectionObserver(function (entries) {
                if (entries.some(function (entry) { return entry.isIntersecting; })) {
                    showFooter();
                    observer.disconnect();
                }
            }, { rootMargin: '900px 0px' });
            observer.observe(footer);
        } else {
            window.addEventListener('load', showFooter, { once: true });
            if (document.readyState === 'complete') showFooter();
        }
    }
})();
