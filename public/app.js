// Verificar se estamos no Index ou Dashboard
const isDashboard = window.location.pathname.includes('dashboard.html');

document.addEventListener('DOMContentLoaded', () => {
    if (isDashboard) {
        checkAuthAndLoad();
        setupDashboardBindings();
    } else {
        setupIndexBindings();
    }
});

function setupIndexBindings() {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');
    
    if (loginForm) {
        loginForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(loginForm);
            const data = Object.fromEntries(formData);
            
            const res = await fetch('/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await res.json();
            
            if (res.ok) {
                window.location.href = '/dashboard.html';
            } else {
                document.getElementById('loginError').innerText = result.error || 'Erro ao logar';
            }
        });
    }

    if (registerForm) {
        registerForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const formData = new FormData(registerForm);
            const data = Object.fromEntries(formData);
            
            const res = await fetch('/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await res.json();
            
            document.getElementById('registerMsg').innerText = result.message || result.error;
            if(res.ok) registerForm.reset();
        });
    }
}

async function checkAuthAndLoad() {
    const res = await fetch('/api/me');
    if (!res.ok) {
        window.location.href = '/';
        return;
    }
    const data = await res.json();
    document.getElementById('welcomeUser').innerText = `Olá, ${data.username}!`;
    loadClients();
}

function setupDashboardBindings() {
    const logoutBtn = document.getElementById('logoutBtn');
    if(logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            await fetch('/api/logout', { method: 'POST' });
            window.location.href = '/';
        });
    }

    const addClientForm = document.getElementById('addClientForm');
    if(addClientForm) {
        addClientForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            const data = Object.fromEntries(new FormData(addClientForm));

            const res = await fetch('/api/clients', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
            const result = await res.json();

            if (res.ok) {
                addClientForm.reset();
                loadClients();
                document.getElementById('addClientMsg').innerText = 'Cliente salvo!';
                setTimeout(() => document.getElementById('addClientMsg').innerText = '', 3000);
            } else {
                alert('Erro: ' + result.error);
            }
        });
    }

    const searchBtn = document.getElementById('searchBtn');
    if(searchBtn) {
        searchBtn.addEventListener('click', () => {
            const query = document.getElementById('searchInput').value;
            loadClients(query);
        });
    }
}

async function loadClients(query = '') {
    const res = await fetch(`/api/clients?q=${encodeURIComponent(query)}`);
    if (!res.ok) return;
    
    const clients = await res.json();
    const tbody = document.querySelector('#clientsTable tbody');
    tbody.innerHTML = '';
    
    clients.forEach(c => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${c.id}</td>
            <td>${c.nome}</td>
            <td>${c.telefone || '-'}</td>
            <td>${c.email || '-'}</td>
        `;
        tbody.appendChild(tr);
    });
}
