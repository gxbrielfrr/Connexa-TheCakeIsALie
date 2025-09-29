// Alternância entre cadastro e login
document.addEventListener('DOMContentLoaded', function() {
    const tabCadastro = document.getElementById('tab-cadastro');
    const tabLogin = document.getElementById('tab-login');
    const formCadastroContainer = document.getElementById('form-cadastro-container');
    const formLoginContainer = document.getElementById('form-login-container');
    if (tabCadastro && tabLogin && formCadastroContainer && formLoginContainer) {
        tabCadastro.addEventListener('click', function() {
            tabCadastro.classList.add('active');
            tabLogin.classList.remove('active');
            formCadastroContainer.style.display = '';
            formLoginContainer.style.display = 'none';
        });
        tabLogin.addEventListener('click', function() {
            tabLogin.classList.add('active');
            tabCadastro.classList.remove('active');
            formCadastroContainer.style.display = 'none';
            formLoginContainer.style.display = '';
        });
    }
    // Login real via backend
    const formLogin = document.getElementById('form-login');
    if (formLogin) {
        formLogin.addEventListener('submit', async function(e) {
            e.preventDefault();
            document.getElementById('login-sucesso').textContent = '';
            document.getElementById('login-erro').textContent = '';
            const email = document.getElementById('login-email').value;
            const senha = document.getElementById('login-senha').value;
            try {
                const res = await fetch('http://localhost:3000/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password: senha })
                });
                const data = await res.json();
                if (res.ok) {
                    localStorage.setItem('userEmail', email);
                    document.getElementById('login-sucesso').textContent = data.message || 'Login realizado!';
                    setTimeout(() => location.reload(), 1000);
                } else {
                    document.getElementById('login-erro').textContent = data.error || 'Email ou senha inválidos.';
                }
            } catch (err) {
                document.getElementById('login-erro').textContent = 'Erro de conexão com o servidor.';
            }
        });
    }
});
// Validações e feedback do formulário de cadastro na home
function validarEmail(email) {
    return /@fatec\.sp\.gov\.br$/.test(email);
}
function validarSenha(senha) {
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/.test(senha);
}

document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('form-cadastro');
    if (!form) return;
    const emailInput = document.getElementById('email');
    const senhaInput = document.getElementById('senha');
    const emailErro = document.getElementById('email-erro');
    const senhaErro = document.getElementById('senha-erro');
    const btnCadastrar = document.getElementById('btn-cadastrar');
    const btnTexto = document.getElementById('btn-texto');
    const btnLoading = null; // loading removido
    const sucessoMsg = document.getElementById('cadastro-sucesso');
    const erroMsg = document.getElementById('cadastro-erro');

    function mostrarErro(input, span, mensagem) {
        input.setAttribute('aria-invalid', 'true');
        span.textContent = mensagem;
    }
    function limparErro(input, span) {
        input.removeAttribute('aria-invalid');
        span.textContent = '';
    }

    emailInput.addEventListener('input', function() {
        if (!validarEmail(emailInput.value)) {
            mostrarErro(emailInput, emailErro, 'Use um email institucional @fatec.sp.gov.br');
        } else {
            limparErro(emailInput, emailErro);
        }
    });


    senhaInput.addEventListener('input', function() {
        if (!validarSenha(senhaInput.value)) {
            mostrarErro(senhaInput, senhaErro, 'Mín. 8 caracteres, com maiúscula, minúscula e número.');
        } else {
            limparErro(senhaInput, senhaErro);
        }
    });


    form.addEventListener('submit', async function(e) {
        e.preventDefault();
        sucessoMsg.textContent = '';
        erroMsg.textContent = '';

        // Validação final antes do envio
        let valido = true;
        if (!validarEmail(emailInput.value)) {
            mostrarErro(emailInput, emailErro, 'Use um email institucional @fatec.sp.gov.br');
            valido = false;
        }
        if (!validarSenha(senhaInput.value)) {
            mostrarErro(senhaInput, senhaErro, 'Mín. 8 caracteres, com maiúscula, minúscula e número.');
            valido = false;
        }
        if (!valido) return;

        // Feedback visual de envio
    btnCadastrar.disabled = true;
    btnTexto.textContent = 'Enviando...';

        try {
            const res = await fetch('http://localhost:3000/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: emailInput.value,
                    password: senhaInput.value
                })
            });
            const data = await res.json();
            if (res.ok) {
                sucessoMsg.textContent = data.message;
                erroMsg.textContent = '';
                // Salva email no localStorage para simular login
                localStorage.setItem('userEmail', emailInput.value);
                setTimeout(() => location.reload(), 1200);
                form.reset();
            } else {
                erroMsg.textContent = data.error || 'Erro desconhecido.';
                sucessoMsg.textContent = '';
            }
        } catch (err) {
            erroMsg.textContent = 'Erro de conexão com o servidor.';
            sucessoMsg.textContent = '';
        } finally {
            btnCadastrar.disabled = false;
            btnTexto.textContent = 'Cadastrar';
        }
    });
});
