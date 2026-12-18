 (function () {
            var root = document.getElementById('zalinsky-landing');
            if (!root) return;
            root.classList.add('is-js');
            var header = root.querySelector('#zk-header'), toggle = root.querySelector('#zk-menu-toggle'), OFFSET = 80;
            function setMenu(open) { header.classList.toggle('is-open', open); toggle.setAttribute('aria-expanded', open ? 'true' : 'false'); toggle.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu'); }
            toggle.addEventListener('click', function () { setMenu(!header.classList.contains('is-open')); });
            root.addEventListener('click', function (e) {
                var link = e.target.closest('.zk-js-scroll'); if (!link) return;
                var id = link.getAttribute('href'); if (!id || id.charAt(0) !== '#') return;
                var target = root.querySelector(id); if (!target) return;
                e.preventDefault(); setMenu(false);
                window.scrollTo({ top: Math.max(0, target.getBoundingClientRect().top + window.pageYOffset - OFFSET), behavior: 'smooth' });
            });
            function onScroll() { header.classList.toggle('is-scrolled', window.pageYOffset > 16); }
            window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
            var items = root.querySelectorAll('.zk-reveal');
            if ('IntersectionObserver' in window) {
                var io = new IntersectionObserver(function (entries) { entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('is-visible'); io.unobserve(en.target); } }); }, { threshold: .12, rootMargin: '0px 0px -40px 0px' });
                items.forEach(function (el) { io.observe(el); });
            } else { items.forEach(function (el) { el.classList.add('is-visible'); }); }
        })();