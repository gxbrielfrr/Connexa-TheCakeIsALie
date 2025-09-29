
/**
 * User Story: Cadastro de Usuário
 *
 * Critérios implementados:
 * - Validação de domínio institucional
 * - Regras de complexidade de senha
 * - Prevenção de emails duplicados
 * - Simulação de envio de email de confirmação
 * - Mensagens de erro claras
 */
const userModel = require('../../models/user');

// Valida domínio institucional
function validateEmail(email) {
    return /@fatec\.sp\.gov\.br$/.test(email);
}

// Valida regras de senha forte
function validatePassword(password) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(password);
}

// Simulação de envio de email de confirmação
function sendConfirmationEmail(email) {
    // Aqui você pode integrar com um serviço real futuramente
    console.log(`Simulando envio de email de confirmação para ${email}`);
}

module.exports = (req, res) => {
    const { email, password } = req.body;

    // Validação de domínio
    if (!validateEmail(email)) {
        return res.status(400).json({ error: 'Use um email institucional @fatec.sp.gov.br' });
    }
    // Validação de senha
    if (!validatePassword(password)) {
        return res.status(400).json({ error: 'A senha deve ter pelo menos 8 caracteres, incluindo maiúscula, minúscula e número.' });
    }

    // Prevenção de emails duplicados
    userModel.findByEmail(email, (err, user) => {
        if (err) return res.status(500).json({ error: 'Erro no servidor.' });
        if (user) return res.status(400).json({ error: 'Email já cadastrado.' });

        // Criação do usuário
        userModel.create(email, password, (err, userId) => {
            if (err) return res.status(500).json({ error: 'Erro ao cadastrar usuário.' });
            sendConfirmationEmail(email);
            return res.status(201).json({ message: 'Cadastro realizado! Confirme seu email.' });
        });
    });
};
