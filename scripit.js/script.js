// ** Variável de Curiosidades (Array JS) **
const curiosities = [
    "O nome 'Solaris' foi inspirado em um livro de ficção científica de 1961.",
    "A cidade foi fundada em 1788 por um grupo de astrônomos exploradores.",
    "Solaris é conhecida por ter mais árvores do que habitantes.",
    "Nossa prefeita atual, Sra. Elara, é a mais jovem da história da região.",
    "Existe um mito local de que, em noites de lua cheia, o Farol Antigo acende sozinho.",
    "O prato típico 'Pão de Neblina' leva um ingrediente secreto que só cresce aqui.",
];

let lastIndex = -1; 


// -------------------------------------------------------------
// ** Lógica do DOM Geral (Inicialização) **
// -------------------------------------------------------------

document.addEventListener('DOMContentLoaded', function() {
    
    // Lógica da Página Inicial (index.html)
    const loginButton = document.getElementById('loginButton');
    if (loginButton) { 
        handleIndexPageLogic();
        
        // Ativação da Curiosidade (só no index.html)
        const curiosityButton = document.getElementById('curiosity-button');
        if (curiosityButton) {
            curiosityButton.addEventListener('click', generateRandomCuriosity);
            document.getElementById('curiosity-output').textContent = "Clique no botão para descobrir um fato sobre Solaris!";
        }
    }
    
    // Lógica de Registro (registro.html)
    const registroForm = document.getElementById('registroForm');
    if (registroForm) {
        registroForm.addEventListener('submit', handleRegistration);
    }

    // Lógica de Login (login.html)
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }
});


// -------------------------------------------------------------
// ** Funções de Autenticação (Login e Registro) **
// -------------------------------------------------------------

function handleRegistration(event) {
    event.preventDefault(); 

    const email = document.getElementById('emailInput').value;
    const password = document.getElementById('passwordInput').value;
    const confirmPassword = document.getElementById('confirmPasswordInput').value;
    const feedbackElement = document.getElementById('feedbackMessage');
    
    feedbackElement.classList.remove('d-none', 'alert-success', 'alert-danger');
    feedbackElement.innerHTML = '';
    
    // 1. Validação de Senhas
    if (password !== confirmPassword) {
        feedbackElement.classList.add('alert-danger');
        feedbackElement.innerHTML = '❌ **Erro de Cadastro:** As senhas digitadas não coincidem.';
        feedbackElement.classList.remove('d-none');
        return;
    }

    // 2. Verifica se o e-mail já existe no LocalStorage
    if (localStorage.getItem(email)) {
        feedbackElement.classList.add('alert-danger');
        feedbackElement.innerHTML = '❌ **Erro de Cadastro:** Este e-mail já está cadastrado.';
        feedbackElement.classList.remove('d-none');
        return;
    }

    // 3. SALVA o novo usuário no LocalStorage
    localStorage.setItem(email, password); 
    
    feedbackElement.classList.add('alert-success');
    feedbackElement.innerHTML = '✅ **Cadastro concluído!** Faça login agora.';
    feedbackElement.classList.remove('d-none');
    
    setTimeout(() => {
        window.location.href = 'login.html'; 
    }, 2000);
}

function handleLogin(event) {
    event.preventDefault(); 
    
    const userEmail = document.getElementById('emailInput').value;
    const userPassword = document.getElementById('passwordInput').value;
    const feedbackElement = document.getElementById('feedbackMessage');
    
    feedbackElement.classList.remove('d-none', 'alert-success', 'alert-danger');
    feedbackElement.innerHTML = '';
    
    // 1. Busca a senha salva no LocalStorage
    const savedPassword = localStorage.getItem(userEmail);
    
    if (savedPassword && userPassword === savedPassword) {
        // SUCESSO: Salva o status de login na SessionStorage
        sessionStorage.setItem('isLoggedIn', 'true');
        sessionStorage.setItem('currentUser', userEmail);
        
        feedbackElement.classList.add('alert-success');
        feedbackElement.innerHTML = '✅ **Login realizado com sucesso!** Redirecionando...';
        
        setTimeout(() => {
            window.location.href = 'index.html'; 
        }, 1500);

    } else {
        // FALHA
        feedbackElement.classList.add('alert-danger');
        feedbackElement.innerHTML = '❌ **Erro de Login:** E-mail ou senha incorretos.';
    }

    feedbackElement.classList.remove('d-none');
}

// -------------------------------------------------------------
// ** Lógica da Página Inicial (Index) **
// -------------------------------------------------------------

function handleIndexPageLogic() {
    const isLoggedIn = sessionStorage.getItem('isLoggedIn');
    const currentUserEmail = sessionStorage.getItem('currentUser');
    
    const loginButton = document.getElementById('loginButton');
    const welcomeMessageContainer = document.getElementById('welcomeMessage');
    const welcomeText = welcomeMessageContainer.querySelector('p');
    const logoutButton = document.getElementById('logoutButton');

    // Boas-Vindas e Logout
    if (isLoggedIn === 'true' && currentUserEmail) {
        loginButton.classList.add('d-none');
        welcomeMessageContainer.classList.remove('d-none');
        
        // Formata o e-mail para um nome simples
        const username = currentUserEmail.split('@')[0];
        welcomeText.textContent = `Olá, ${username}!`;
    }

    logoutButton.addEventListener('click', function(e) {
        e.preventDefault();
        sessionStorage.removeItem('isLoggedIn');
        sessionStorage.removeItem('currentUser');
        window.location.reload();
    });
}

function generateRandomCuriosity() {
    let newIndex;
    
    // Garante que o novo índice não é igual ao último (anti-repetição)
    do {
        newIndex = Math.floor(Math.random() * curiosities.length);
    } while (newIndex === lastIndex); 

    const randomCuriosity = curiosities[newIndex];
    lastIndex = newIndex; 
    
    // Insere a curiosidade no elemento de saída
    document.getElementById('curiosity-output').textContent = randomCuriosity;
}

// A função toggleInfo é mantida, mas a funcionalidade de collapse é amplamente gerenciada pelo Bootstrap no HTML.
function toggleInfo(id) {
    console.log(`Função toggleInfo chamada para o ID: ${id}`);
}