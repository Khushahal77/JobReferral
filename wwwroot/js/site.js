// JobReferral - Client-side enhancements

(function () {
    'use strict';

    // Dark mode toggle
    const themeToggle = document.getElementById('themeToggle');
    const themeIcon = document.getElementById('themeIcon');
    const html = document.documentElement;

    function initTheme() {
        const saved = localStorage.getItem('jobreferral-theme');
        if (saved === 'dark') {
            html.setAttribute('data-bs-theme', 'dark');
            if (themeIcon) themeIcon.className = 'fas fa-sun';
        } else {
            html.setAttribute('data-bs-theme', 'light');
            if (themeIcon) themeIcon.className = 'fas fa-moon';
        }
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', function () {
            const current = html.getAttribute('data-bs-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            html.setAttribute('data-bs-theme', next);
            localStorage.setItem('jobreferral-theme', next);
            if (themeIcon) themeIcon.className = next === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
        });
    }

    initTheme();

    // Search button loading spinner
    const searchBtn = document.getElementById('searchBtn');
    const searchForm = document.querySelector('.hero-search form');

    if (searchForm && searchBtn) {
        searchForm.addEventListener('submit', function () {
            const btnText = searchBtn.querySelector('.btn-text');
            const btnLoading = searchBtn.querySelector('.btn-loading');
            if (btnText && btnLoading) {
                btnText.classList.add('d-none');
                btnLoading.classList.remove('d-none');
                searchBtn.disabled = true;
            }
        });
    }
})();
