// wwwroot/js/reels.js
window.reels = (function () {
    const instances = {};

    function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }

    function createInstance(rootId, containerId) {
        const root = document.getElementById(rootId);
        const container = document.getElementById(containerId);
        if (!root || !container) return null;

        const instance = {
            root,
            container,
            reels: Array.from(container.querySelectorAll('.reel')),
            currentIndex: 0,
            obs: null,
            touch: { startY: 0, endY: 0 },
            wheelTimeout: null,
            onWheel: null,
            onKey: null
        };

        // helper: set active by index
        instance.setActive = function (index, smooth = true) {
            index = clamp(index, 0, instance.reels.length - 1);
            if (index === instance.currentIndex) return;
            const prev = instance.currentIndex;
            instance.reels[prev].classList.remove('active');
            instance.reels[prev].classList.add('inactive');
            instance.reels[index].classList.remove('inactive');
            instance.reels[index].classList.add('active');
            instance.currentIndex = index;
            // scroll container (desktop) — center the reel (animated)
            instance.reels[index].scrollIntoView({ behavior: smooth ? 'smooth' : 'auto', block: 'center' });
            playOnlyActive(instance);
            updateProgress(instance);
        };

        // play only active video
        function playOnlyActive(inst) {
            inst.reels.forEach((r, idx) => {
                const v = r.querySelector('video');
                if (!v) return;
                if (idx === inst.currentIndex) {
                    // attempt play
                    const playPromise = v.play();
                    if (playPromise && playPromise.catch) {
                        playPromise.catch(() => { /* autoplay blocked; user interaction required */ });
                    }
                } else {
                    try { v.pause(); v.currentTime = 0; } catch (e) { }
                }
            });
        }

        // update small progress bars per reel (simple implementation)
        function updateProgress(inst) {
            inst.reels.forEach((r, idx) => {
                const bar = r.querySelector('.progress > div');
                if (!bar) return;
                if (idx === inst.currentIndex) {
                    const v = r.querySelector('video');
                    if (v) {
                        bar.style.width = `${clamp((v.currentTime / Math.max(1, v.duration)) * 100, 0, 100)}%`;
                        // attach timeupdate to update while playing
                        v.onplay = () => {
                            v.addEventListener('timeupdate', function tu() {
                                bar.style.width = `${clamp((v.currentTime / Math.max(1, v.duration)) * 100, 0, 100)}%`;
                            });
                        };
                    }
                } else {
                    bar.style.width = '0%';
                }
            });
        }

        // IntersectionObserver for desktop: play when mostly visible
        instance.obs = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                const el = entry.target;
                const idx = instance.reels.indexOf(el);
                if (entry.intersectionRatio > 0.55) {
                    // if not current, set active
                    if (idx !== instance.currentIndex) {
                        instance.setActive(idx, true);
                    } else {
                        // ensure it plays
                        const v = el.querySelector('video');
                        if (v && v.paused) v.play().catch(() => { });
                    }
                } else {
                    // if not visible, pause
                    const v = el.querySelector('video');
                    if (v && !v.paused) v.pause();
                }
            });
        }, { threshold: [0.0, 0.25, 0.55, 0.8, 1.0] });

        instance.reels.forEach(r => instance.obs.observe(r));

        // touch handlers for mobile swipe
        root.addEventListener('touchstart', function (e) {
            instance.touch.startY = e.changedTouches[0].pageY;
        }, { passive: true });

        root.addEventListener('touchend', function (e) {
            instance.touch.endY = e.changedTouches[0].pageY;
            const dy = instance.touch.endY - instance.touch.startY;
            if (Math.abs(dy) < 50) return; // not a meaningful swipe
            if (dy < 0) {
                // swipe up => next
                instance.setActive(instance.currentIndex + 1);
            } else {
                // swipe down => prev
                instance.setActive(instance.currentIndex - 1);
            }
        }, { passive: true });

        // wheel support for desktop (debounced)
        instance.onWheel = function (e) {
            if (Math.abs(e.deltaY) < 30) return;
            // throttle
            if (instance.wheelTimeout) return;
            if (e.deltaY > 0) instance.setActive(instance.currentIndex + 1);
            else instance.setActive(instance.currentIndex - 1);
            instance.wheelTimeout = setTimeout(() => { instance.wheelTimeout = null; }, 350);
        };
        root.addEventListener('wheel', instance.onWheel, { passive: true });

        // keyboard support (arrow keys)
        instance.onKey = function (e) {
            if (e.key === 'ArrowDown' || e.key === 'PageDown') instance.setActive(instance.currentIndex + 1);
            if (e.key === 'ArrowUp' || e.key === 'PageUp') instance.setActive(instance.currentIndex - 1);
        };
        window.addEventListener('keydown', instance.onKey);

        // start playing active
        playOnlyActive(instance);
        updateProgress(instance);

        // expose simple API
        instance.next = function () { instance.setActive(instance.currentIndex + 1); };
        instance.prev = function () { instance.setActive(instance.currentIndex - 1); };

        return instance;
    }

    function init(rootId, containerId) {
        if (instances[rootId]) return;
        const inst = createInstance(rootId, containerId);
        if (!inst) return;
        instances[rootId] = inst;
    }

    function dispose(rootId, containerId) {
        const inst = instances[rootId];
        if (!inst) return;
        try {
            if (inst.obs) inst.obs.disconnect();
            inst.reels.forEach(r => {
                const v = r.querySelector('video');
                if (v) {
                    v.pause();
                    v.onplay = null;
                    v.onpause = null;
                    v.removeEventListener && v.removeEventListener('timeupdate', null);
                }
            });
            inst.root && inst.root.removeEventListener && inst.root.removeEventListener('touchstart', null);
            inst.root && inst.root.removeEventListener && inst.root.removeEventListener('touchend', null);
            inst.root && inst.root.removeEventListener && inst.root.removeEventListener('wheel', inst.onWheel);
            window.removeEventListener('keydown', inst.onKey);
        } catch (e) { /* ignore */ }
        delete instances[rootId];
    }

    return {
        init,
        dispose
    };
})();
