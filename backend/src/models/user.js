
/**
 * Model: Usuário
 * Tarefa: TASK-005
 * User Story: Cadastro de Usuário
 *
 * Responsável por:
 * - Criar tabela de usuários
 * - Inserir novo usuário
 * - Buscar usuário por email
 * - Confirmar email
 */
const db = require('../../database');

// Criação da tabela de usuários se não existir
const createUsersTable = () => {
    db.run(`CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        email TEXT UNIQUE NOT NULL,
        password TEXT NOT NULL,
        confirmed INTEGER DEFAULT 0
    )`);
};

createUsersTable();

module.exports = {
    /**
     * Cria novo usuário
     */
    create: (email, password, callback) => {
        const sql = 'INSERT INTO users (email, password) VALUES (?, ?)';
        db.run(sql, [email, password], function(err) {
            callback(err, this ? this.lastID : null);
        });
    },
    /**
     * Busca usuário por email
     */
    findByEmail: (email, callback) => {
        db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
            callback(err, row);
        });
    },
    /**
     * Confirma email do usuário
     */
    confirm: (email, callback) => {
        db.run('UPDATE users SET confirmed = 1 WHERE email = ?', [email], function(err) {
            callback(err, this.changes);
        });
    }
};
