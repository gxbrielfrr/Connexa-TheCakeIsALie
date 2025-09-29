/**
 * POST /api/auth/login
 * User Story: Login de Usuário
 *
 * Critérios implementados:
 * - Validação de email e senha
 * - Mensagens de erro claras
 */
const userModel = require('../../models/user');

module.exports = (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
        return res.status(400).json({ error: 'Email e senha são obrigatórios.' });
    }
    userModel.findByEmail(email, (err, user) => {
        if (err) return res.status(500).json({ error: 'Erro no servidor.' });
        if (!user) return res.status(400).json({ error: 'Email ou senha inválidos.' });
        if (user.password !== password) {
            return res.status(400).json({ error: 'Email ou senha inválidos.' });
        }
        // Aqui poderia gerar token de sessão, mas para MVP só retorna sucesso
        return res.status(200).json({ message: 'Login realizado com sucesso!', email: user.email });
    });
};
