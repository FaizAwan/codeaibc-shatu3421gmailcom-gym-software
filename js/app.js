/**
 * Minimal SPA for Anas Gym Pro
 * Uses vanilla JS, localStorage for auth simulation.
 * Renders login or dashboard based on authentication state.
 * Handles mobile navigation toggle.
 */

(() => {
    const app = document.getElementById('app');
    const navToggleBtn = document.getElementById('nav-toggle');

    // Utility: create element with optional classes and innerHTML
    const el = (tag, cls, html) => {
        const e = document.createElement(tag);
        if (cls) e.className = cls;
        if (html) e.innerHTML = html;
        return e;
    };

    // Render a simple login form
    const renderLogin = () => {
        app.innerHTML = '';
        const container = el('div', 'login-container');
        const title = el('h1', null, 'Anas Gym Pro');
        const form = el('form');
        form.innerHTML = `
            <div class="form-group">
                <label for="email">Email</label>
                <input type="email" id="email" required>
            </div>
            <div class="form-group">
                <label for="pwd">Password</label>
                <input type="password" id="pwd" required>
            </div>
            <button type="submit">Login</button>
        `;
        form.addEventListener('submit', e => {
            e.preventDefault();
            // Fake auth: any credentials accepted
            localStorage.setItem('auth', 'true');
            renderDashboard();
        });
        container.append(title, form);
        app.append(container);
    };

    // Render a simple dashboard with cards
    const renderDashboard = () => {
        app.innerHTML = '';
        const container = el('div', 'dashboard');
        const stats = [
            { title: 'Members', value: 124 },
            { title: 'Classes', value: 18 },
            { title: 'Trainers', value: 5 }
        ];
        stats.forEach(s => {
            const card = el('div', 'card');
            card.innerHTML = `<h3>${s.title}</h3><div class="value">${s.value}</div>`;
            container.append(card);
        });
        // Logout button
        const logout = el('button', null, 'Logout');
        logout.style.marginTop = '1rem';
        logout.addEventListener('click', () => {
            localStorage.removeItem('auth');
            renderLogin();
        });
        app.append(container, logout);
    };

    // Mobile navigation toggle (placeholder, no sidebar in this demo)
    if (navToggleBtn) {
        navToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('nav-open');
        });
    }

    // Initial render
    if (localStorage.getItem('auth')) {
        renderDashboard();
    } else {
        renderLogin();
    }
})();