const express = require('express');
const session = require('express-session');
const bcrypt = require('bcrypt');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

app.use(session({
    secret: 'workshop-ai-secret-key-123',
    resave: false,
    saveUninitialized: false
}));

const requireLogin = (req, res, next) => {
    if (!req.session.userId) {
        return res.status(401).json({ error: 'Não autorizado. Faça login primeiro.' });
    }
    next();
};

// --- ROTAS DE AUTENTICAÇÃO ---
app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;
    if (!username || !password) return res.status(400).json({ error: 'Campos vazios.' });

    try {
        const hash = await bcrypt.hash(password, 10);
        db.run(`INSERT INTO Usuarios (username, password_hash) VALUES (?, ?)`, [username, hash], function(err) {
            if (err) return res.status(400).json({ error: 'Erro ao registrar (Usuário pode já existir).' });
            res.status(201).json({ message: 'Registrado com sucesso!' });
        });
    } catch {
        res.status(500).json({ error: 'Erro no servidor' });
    }
});

app.post('/api/login', (req, res) => {
    const { username, password } = req.body;
    db.get(`SELECT * FROM Usuarios WHERE username = ?`, [username], async (err, user) => {
        if (!user || err) return res.status(401).json({ error: 'Usuário não encontrado.' });
        
        const match = await bcrypt.compare(password, user.password_hash);
        if (match) {
            req.session.userId = user.id;
            req.session.username = user.username;
            res.json({ message: 'Login sucesso', username: user.username });
        } else {
            res.status(401).json({ error: 'Senha incorreta.' });
        }
    });
});

app.post('/api/logout', (req, res) => {
    req.session.destroy();
    res.json({ message: 'Deslogado' });
});

app.get('/api/me', requireLogin, (req, res) => {
    res.json({ username: req.session.username });
});

// --- ROTAS DE CLIENTES (Isoladas por usuário) ---
app.get('/api/clients', requireLogin, (req, res) => {
    const search = req.query.q;
    let query = `SELECT * FROM Clientes WHERE usuario_id = ?`;
    let params = [req.session.userId];

    if (search) {
        query += ` AND nome LIKE ?`;
        params.push(`%${search}%`);
    }

    db.all(query, params, (err, rows) => {
        if (err) return res.status(500).json({ error: 'Erro no BD' });
        res.json(rows);
    });
});

app.post('/api/clients', requireLogin, (req, res) => {
    const { nome, email, telefone } = req.body;
    if (!nome) return res.status(400).json({ error: 'Nome obrigatório' });

    db.run(
        `INSERT INTO Clientes (usuario_id, nome, email, telefone) VALUES (?, ?, ?, ?)`,
        [req.session.userId, nome, email, telefone],
        function(err) {
            if (err) return res.status(500).json({ error: 'Erro inserindo' });
            res.status(201).json({ id: this.lastID, nome, email, telefone });
        }
    );
});

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT} -> http://localhost:${PORT}`);
});
