document.addEventListener('DOMContentLoaded', () => {

    const navbar = document.getElementById('mainNavbar');
    if (navbar) {
        const handleScroll = () => {
            if (window.scrollY > 20) {
                navbar.classList.add('scrolled');
            } else {
                navbar.classList.remove('scrolled');
            }
        };
        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll();
    }

    const currentPath = window.location.pathname;
    document.querySelectorAll('.navbar-custom .nav-link').forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPath || (href !== '/' && currentPath.startsWith(href))) {
            link.style.color = 'var(--text-primary)';
            link.style.background = 'var(--glass)';
        }
    });

    const modal = document.createElement('div');
    modal.className = 'modal-confirm';
    modal.id = 'deleteModal';
    modal.innerHTML = `
        <div class="modal-confirm-box">
            <div class="modal-confirm-icon">
                <i class="bi bi-trash3-fill"></i>
            </div>
            <h5>Delete Event?</h5>
            <p>This action cannot be undone. The event will be permanently removed.</p>
            <div class="modal-actions">
                <button class="btn-modal-cancel" id="modalCancel">Cancel</button>
                <button class="btn-modal-confirm" id="modalConfirm">Delete</button>
            </div>
        </div>
    `;
    document.body.appendChild(modal);

    let pendingForm = null;

    document.querySelectorAll('.delete-form').forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            pendingForm = form;
            modal.classList.add('active');
        });
    });

    document.getElementById('modalCancel').addEventListener('click', () => {
        modal.classList.remove('active');
        pendingForm = null;
    });

    document.getElementById('modalConfirm').addEventListener('click', () => {
        if (pendingForm) {
            modal.classList.remove('active');
            pendingForm.submit();
        }
    });

    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.classList.remove('active');
            pendingForm = null;
        }
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('active')) {
            modal.classList.remove('active');
            pendingForm = null;
        }
    });

    const bannerInput = document.getElementById('bannerImage');
    const imagePreview = document.getElementById('imagePreview');
    const imagePlaceholder = document.getElementById('imagePlaceholder');

    if (bannerInput && imagePreview) {
        let debounceTimer;
        bannerInput.addEventListener('input', () => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                const url = bannerInput.value.trim();
                if (url) {
                    const testImg = new Image();
                    testImg.onload = () => {
                        imagePreview.src = url;
                        imagePreview.style.display = 'block';
                        if (imagePlaceholder) imagePlaceholder.style.display = 'none';
                    };
                    testImg.onerror = () => {
                        imagePreview.style.display = 'none';
                        if (imagePlaceholder) imagePlaceholder.style.display = 'flex';
                    };
                    testImg.src = url;
                } else {
                    imagePreview.style.display = 'none';
                    if (imagePlaceholder) imagePlaceholder.style.display = 'flex';
                }
            }, 600);
        });
    }

    const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -40px 0px' };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    document.querySelectorAll('.event-card, .feature-card, .value-card, .detail-info-item').forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        observer.observe(el);
    });

    const filterForm = document.getElementById('filterForm');
    if (filterForm) {
        filterForm.querySelectorAll('select').forEach(select => {
            select.addEventListener('change', () => filterForm.submit());
        });
    }
});
