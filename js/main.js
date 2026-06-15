const VALID_CREDENTIALS = { username: "user@mobiwash.com", password: "MobiWash123" };

window.dismissModal = function() {
    const modal = document.querySelector('.modal');
    if (modal) modal.style.display = 'none';
};

function showErrorModal(message) {
    const modal = document.querySelector('.modal');
    if (!modal) return;
    let msgEl = modal.querySelector('.modal-message');
    if (!msgEl) {
        msgEl = document.createElement('p');
        msgEl.className = 'modal-message';
        (modal.querySelector('.modal-content') || modal).appendChild(msgEl);
    }
    msgEl.textContent = message;
    modal.style.display = 'flex';
}

document.addEventListener('DOMContentLoaded', function() {
    // login form
    const form = document.querySelector('.bg-container form') || document.querySelector('form');
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            const username = form.querySelector('input[type="text"], input[type="email"], input[name="username"], input[name="email"]')?.value || '';
            const password = form.querySelector('input[type="password"]')?.value || '';
            if (!username || !password) {
                showErrorModal('Please enter both username/email and password.');
            } else if (username.trim().toLowerCase() === VALID_CREDENTIALS.username.toLowerCase() && password.trim() === VALID_CREDENTIALS.password) {
                window.location.href = 'index.html';
            } else {
                showErrorModal('Invalid username or password. Please try again.');
                const pwdField = form.querySelector('input[type="password"]');
                if (pwdField) pwdField.value = '';
            }
        });
    }

    // modal
    const modal = document.querySelector('.modal');
    if (modal) modal.style.display = 'none';

    // sidebar toggle
    const sidebar = document.querySelector(".nav-sidebar");
    const toggleBtn = document.querySelector(".btn-toggle-nav");

    if (sidebar && toggleBtn) {
        const navLinks = sidebar.querySelectorAll("a");
        const sidebarUl = sidebar.querySelector("ul");

        // Initial state: closed
        sidebar.style.width = "50px";
        toggleBtn.style.transform = "rotate(0deg)";
        if (sidebarUl) sidebarUl.style.visibility = "hidden";
        navLinks.forEach((link) => {
            link.style.opacity = "0";
            link.style.transition = "opacity 0.5s ease-in-out";
        });

        let sidebarOpen = false;

        window.toggleNav = () => {
            sidebarOpen = !sidebarOpen;
            if (sidebarOpen) {
                sidebar.style.width = "272px";
                toggleBtn.style.transform = "rotate(90deg)";
                if (sidebarUl) sidebarUl.style.visibility = "visible";
                navLinks.forEach((link) => (link.style.opacity = "1"));
            } else {
                sidebar.style.width = "50px";
                toggleBtn.style.transform = "rotate(0deg)";
                if (sidebarUl) sidebarUl.style.visibility = "hidden";
                navLinks.forEach((link) => (link.style.opacity = "0"));
            }
        };
    }
});