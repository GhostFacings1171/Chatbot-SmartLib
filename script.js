// Gerenciamento de Estado
const state = {
    step: 'welcome', // welcome, login_name, login_password, register_name, register_course, register_likes, register_dislikes, recommendations
    userData: {
        hasAccount: null,
        name: '',
        password: '',
        fullName: '',
        course: '',
        likes: [],
        dislikes: []
    },
    tempGenres: []
};

// Gêneros disponíveis para seleção
const genres = [
    'Ficção', 'Ficção Científica', 'Mistério', 'Romance', 'Biografia', 
    'História', 'Filosofia', 'Psicologia', 'Ciência da Computação', 'Matemática',
    'Física', 'Literatura', 'Poesia', 'Negócios', 'Economia',
    'Arte & Design', 'Política', 'Sociologia', 'Medicina', 'Engenharia',
    'Suspense', 'Fantasia', 'Autoajuda', 'Viagem', 'Ciência'
];

// Opções de cursos
const courses = [
    'Administração', 'Ciência da Computação', 'Engenharia de Computação', 
    'Engenharia de Software', 'Engenharia Mecatrônica', 'Sistemas de Informação', 
    'Segurança Cibernética', 'Análise e Desenvolvimento de Sistemas', 
    'Computação em Nuvem', 'Design Digital', 'Game Development', 'Data Science'
];

// Banco de Dados de Livros (Mock)
const bookDatabase = [
    { title: "Código Limpo", author: "Robert C. Martin", genre: "Ciência da Computação", course: "Ciência da Computação", cover: "http://static.photos/technology/200x300/1" },
    { title: "O Programador Pragmático", author: "Andrew Hunt", genre: "Ciência da Computação", course: "Ciência da Computação", cover: "http://static.photos/technology/200x300/2" },
    { title: "Algoritmos: Teoria e Prática", author: "Thomas H. Cormen", genre: "Ciência da Computação", course: "Ciência da Computação", cover: "http://static.photos/technology/200x300/3" },
    { title: "Psicologia da Aprendizagem", author: "Jane Mitchell", genre: "Psicologia", course: "Psicologia", cover: "http://static.photos/people/200x300/1" },
    { title: "Bases da Ciência Cognitiva", author: "Dr. Sarah Chen", genre: "Psicologia", course: "Psicologia", cover: "http://static.photos/people/200x300/2" },
    { title: "Estratégia Competitiva", author: "Michael Porter", genre: "Negócios", course: "Administração", cover: "http://static.photos/office/200x300/1" },
    { title: "De Zero a Um", author: "Peter Thiel", genre: "Negócios", course: "Administração", cover: "http://static.photos/office/200x300/2" },
    { title: "Mecânica Clássica", author: "Isaac Newton", genre: "Física", course: "Física", cover: "http://static.photos/science/200x300/1" },
    { title: "Lições de Física", author: "Richard Feynman", genre: "Física", course: "Física", cover: "http://static.photos/science/200x300/2" },
    { title: "Sonetos de Shakespeare", author: "William Shakespeare", genre: "Literatura", course: "Literatura", cover: "http://static.photos/vintage/200x300/1" },
    { title: "Poesia Moderna", author: "Emily Dickinson", genre: "Poesia", course: "Literatura", cover: "http://static.photos/vintage/200x300/2" },
    { title: "História do Mundo", author: "Peter Stearns", genre: "História", course: "História", cover: "http://static.photos/history/200x300/1" },
    { title: "A Arte da Guerra", author: "Sun Tzu", genre: "História", course: "História", cover: "http://static.photos/history/200x300/2" },
    { title: "Fisiologia Médica", author: "Dr. John Smith", genre: "Medicina", course: "Medicina", cover: "http://static.photos/medical/200x300/1" },
    { title: "Anatomia de Gray", author: "Henry Gray", genre: "Medicina", course: "Medicina", cover: "http://static.photos/medical/200x300/2" },
    { title: "1984", author: "George Orwell", genre: "Ficção", course: "Literatura", cover: "http://static.photos/vintage/200x300/3" },
    { title: "Duna", author: "Frank Herbert", genre: "Ficção Científica", course: "Literatura", cover: "http://static.photos/abstract/200x300/1" },
    { title: "O Grande Gatsby", author: "F. Scott Fitzgerald", genre: "Ficção", course: "Literatura", cover: "http://static.photos/vintage/200x300/4" },
    { title: "Rápido e Devagar", author: "Daniel Kahneman", genre: "Psicologia", course: "Psicologia", cover: "http://static.photos/minimal/200x300/1" },
    { title: "Sapiens", author: "Yuval Noah Harari", genre: "História", course: "História", cover: "http://static.photos/history/200x300/3" },
    { title: "Steve Jobs", author: "Walter Isaacson", genre: "Biografia", course: "Administração", cover: "http://static.photos/people/200x300/3" },
    { title: "O Gene Egoísta", author: "Richard Dawkins", genre: "Ciência", course: "Biologia", cover: "http://static.photos/science/200x300/3" },
    { title: "Cálculo Facilitado", author: "Silvanus Thompson", genre: "Matemática", course: "Matemática", cover: "http://static.photos/education/200x300/1" },
    { title: "Álgebra Linear", author: "Gilbert Strang", genre: "Matemática", course: "Matemática", cover: "http://static.photos/education/200x300/2" },
    { title: "Meditações", author: "Marco Aurélio", genre: "Filosofia", course: "Filosofia", cover: "http://static.photos/vintage/200x300/5" },
    { title: "Crime e Castigo", author: "Fiódor Dostoiévski", genre: "Mistério", course: "Literatura", cover: "http://static.photos/dark/200x300/1" },
    { title: "Sherlock Holmes", author: "Arthur Conan Doyle", genre: "Mistério", course: "Literatura", cover: "http://static.photos/dark/200x300/2" },
    { title: "Orgulho e Preconceito", author: "Jane Austen", genre: "Romance", course: "Literatura", cover: "http://static.photos/vintage/200x300/6" },
    { title: "Manual de Design de Algoritmos", author: "Steven Skiena", genre: "Ciência da Computação", course: "Ciência da Computação", cover: "http://static.photos/technology/200x300/4" },
    { title: "Padrões de Projeto", author: "Gang of Four", genre: "Ciência da Computação", course: "Ciência da Computação", cover: "http://static.photos/technology/200x300/5" }
];

// Elementos do DOM
const chatMessages = document.getElementById('chat-messages');
const userInput = document.getElementById('user-input');
const typingIndicator = document.getElementById('typing-indicator');
const inputContainer = document.getElementById('input-container');
const genreContainer = document.getElementById('genre-container');
const genreGrid = document.getElementById('genre-grid');
const progressBar = document.getElementById('progress-bar');
const sessionStatus = document.getElementById('session-status');

// Funções Utilitárias
function showTyping() {
    typingIndicator.classList.remove('hidden');
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function hideTyping() {
    typingIndicator.classList.add('hidden');
}

function updateProgress(percentage) {
    progressBar.style.width = percentage + '%';
}

function addMessage(text, isUser = false, isBot = true, extraContent = null) {
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-bubble flex gap-3 ' + (isUser ? 'flex-row-reverse' : '');
    
    const icon = isUser ? 
        `<div class="w-10 h-10 bg-amber-600 rounded-full flex items-center justify-center flex-shrink-0">
            <i data-lucide="user" class="w-5 h-5 text-white"></i>
        </div>` :
        `<div class="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
            <i data-lucide="${isBot ? 'bot' : 'info'}" class="w-5 h-5 text-amber-400"></i>
        </div>`;
    
    const bubbleClass = isUser ? 
        'bg-amber-600 text-white rounded-2xl rounded-tr-none' : 
        'bg-white text-slate-700 rounded-2xl rounded-tl-none border border-stone-200';
    
    let content = `<p class="leading-relaxed">${text}</p>`;
    if (extraContent) {
        content += extraContent;
    }
    
    messageDiv.innerHTML = `
        ${icon}
        <div class="${bubbleClass} p-4 shadow-sm max-w-[80%] ${isUser ? '' : ''}">
            ${content}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    
    // Reinicializa os ícones do lucide para o novo conteúdo
    if (window.lucide) {
        lucide.createIcons();
    }
}

function handleQuickReply(reply) {
    if (reply === 'yes') {
        state.userData.hasAccount = true;
        updateProgress(20);
        showTyping();
        setTimeout(() => {
            hideTyping();
            addMessage("Ótimo! Bem-vindo de volta. Por favor, digite seu nome ou ID de estudante:");
            state.step = 'login_name';
        }, 800);
    } else if (reply === 'no') {
        state.userData.hasAccount = false;
        updateProgress(15);
        showTyping();
        setTimeout(() => {
            hideTyping();
            addMessage("Bem-vindo! Vamos criar seu perfil de leitura. Por favor, digite seu nome completo:");
            state.step = 'register_name';
        }, 800);
    }
}

function handleKeyPress(event) {
    if (event.key === 'Enter') {
        sendMessage();
    }
}

function sendMessage() {
    const text = userInput.value.trim();
    if (!text) return;
    
    addMessage(text, true);
    userInput.value = '';
    
    processStep(text);
}

function processStep(text) {
    showTyping();
    
    setTimeout(() => {
        hideTyping();
        
        switch(state.step) {
            case 'login_name':
                state.userData.name = text;
                addMessage("Perfeito. Agora, por favor, digite sua senha:");
                state.step = 'login_password';
                updateProgress(40);
                break;
                
            case 'login_password':
                state.userData.password = text;
                // Simula verificação de login
                addMessage("✓ Autenticação bem-sucedida! Recuperando suas preferências...");
                updateProgress(60);
                setTimeout(() => {
                    // Simula carregamento de dados do usuário
                    state.userData.course = courses[Math.floor(Math.random() * courses.length)];
                    state.userData.likes = [genres[Math.floor(Math.random() * genres.length)], genres[Math.floor(Math.random() * genres.length)]];
                    state.userData.dislikes = [genres[Math.floor(Math.random() * genres.length)]];
                    generateRecommendations();
                }, 1500);
                break;
                
            case 'register_name':
                state.userData.fullName = text;
                state.userData.name = text.split(' ')[0]; // Usa o primeiro nome para o chat
                updateProgress(30);
                
                // Mostra seleção de curso
                let courseButtons = `<div class="flex flex-wrap gap-2 mt-3">`;
                courses.forEach(course => {
                    courseButtons += `<button onclick="selectCourse('${course}')" class="px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm hover:bg-stone-50 transition-colors text-left">${course}</button>`;
                });
                courseButtons += `</div>`;
                
                addMessage(`Prazer em conhecê-lo, ${state.userData.name}! Qual é a sua área de estudo?`, false, true, courseButtons);
                state.step = 'register_course';
                break;
                
            case 'register_likes':
                // Isso é tratado pela interface de seleção de gêneros
                break;
        }
        
        lucide.createIcons();
    }, 600);
}

function selectCourse(course) {
    state.userData.course = course;
    addMessage(`Estou cursando ${course}`, true);
    updateProgress(45);
    
    showTyping();
    setTimeout(() => {
        hideTyping();
        addMessage(`Excelente escolha! Agora, vamos personalizar suas recomendações.`);
        addMessage(`Clique nos gêneros para marcá-los como <span class="text-blue-600 font-semibold">Curti</span> (azul) ou <span class="text-red-600 font-semibold">Não Curti</span> (vermelho). Clique novamente para remover.`);
        
        showGenreSelection('likes');
        state.step = 'register_likes';
    }, 800);
}

function showGenreSelection(type) {
    inputContainer.classList.add('hidden');
    genreContainer.classList.remove('hidden');
    
    genreGrid.innerHTML = '';
    genres.forEach(genre => {
        const btn = document.createElement('button');
        btn.className = 'genre-tag px-3 py-2 bg-white border border-stone-300 rounded-lg text-sm text-slate-700';
        btn.textContent = genre;
        btn.onclick = () => toggleGenre(btn, genre);
        genreGrid.appendChild(btn);
    });
    
    state.tempGenres = [];
}

function toggleGenre(btn, genre) {
    if (btn.classList.contains('selected')) {
        btn.classList.remove('selected');
        btn.classList.add('disliked');
        // Remove dos curtidos se existir, adiciona aos não curtidos
        state.tempGenres = state.tempGenres.filter(g => g.name !== genre);
        state.tempGenres.push({ name: genre, type: 'dislike' });
    } else if (btn.classList.contains('disliked')) {
        btn.classList.remove('disliked');
        // Remove dos não curtidos
        state.tempGenres = state.tempGenres.filter(g => g.name !== genre);
    } else {
        btn.classList.add('selected');
        state.tempGenres.push({ name: genre, type: 'like' });
    }
}

function confirmGenres() {
    const likes = state.tempGenres.filter(g => g.type === 'like').map(g => g.name);
    const dislikes = state.tempGenres.filter(g => g.type === 'dislike').map(g => g.name);
    
    if (state.step === 'register_likes') {
        state.userData.likes = likes;
        state.userData.dislikes = dislikes;
        
        genreContainer.classList.add('hidden');
        inputContainer.classList.remove('hidden');
        
        addMessage(`Preferências salvas: ${likes.length} gêneros curtidos, ${dislikes.length} não curtidos`, true);
        updateProgress(75);
        
        showTyping();
        setTimeout(() => {
            hideTyping();
            generateRecommendations();
        }, 1000);
    }
}

function generateRecommendations() {
    updateProgress(100);
    state.step = 'recommendations';
    
    // Filtra livros com base no curso e preferências
    let recommendations = bookDatabase.filter(book => {
        // Combina por curso
        const courseMatch = book.course === state.userData.course;
        // Combina por gêneros curtidos
        const genreMatch = state.userData.likes.some(like => 
            book.genre.toLowerCase().includes(like.toLowerCase()) || 
            like.toLowerCase().includes(book.genre.toLowerCase())
        );
        // Exclui gêneros não curtidos
        const notDisliked = !state.userData.dislikes.some(dislike => 
            book.genre.toLowerCase().includes(dislike.toLowerCase())
        );
        
        return (courseMatch || genreMatch) && notDisliked;
    });
    
    // Se houver poucos resultados, adiciona algumas combinações gerais
    if (recommendations.length < 3) {
        const additional = bookDatabase.filter(book => {
            return !recommendations.includes(book) && 
                   !state.userData.dislikes.some(d => book.genre.toLowerCase().includes(d.toLowerCase()));
        }).slice(0, 5 - recommendations.length);
        recommendations = [...recommendations, ...additional];
    }
    
    // Embaralha e limita
    recommendations = recommendations.sort(() => 0.5 - Math.random()).slice(0, 6);
    
    addMessage(`Com base no seu ${state.userData.hasAccount ? 'perfil' : 'curso de ' + state.userData.course} e preferências, aqui estão minhas principais recomendações:`);
    
    // Cria a grade de livros
    let booksHtml = `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-4 w-full">`;
    
    recommendations.forEach((book, index) => {
        const reason = book.course === state.userData.course ? 
            `Perfeito para ${state.userData.course}` : 
            `Combina com seu interesse em ${state.userData.likes[0] || 'este gênero'}`;
            
        booksHtml += `
            <div class="book-card bg-white rounded-xl overflow-hidden border border-stone-200 shadow-sm">
                <div class="h-48 bg-stone-200 overflow-hidden relative">
                    <img src="${book.cover}" alt="${book.title}" class="w-full h-full object-cover">
                    <div class="absolute top-2 right-2 bg-amber-600 text-white text-xs px-2 py-1 rounded-full">
                        ${book.genre}
                    </div>
                </div>
                <div class="p-4">
                    <h3 class="font-bold text-slate-900 line-clamp-1" title="${book.title}">${book.title}</h3>
                    <p class="text-sm text-slate-600 mb-2">${book.author}</p>
                    <div class="flex items-center gap-1 text-xs text-amber-600 mb-3">
                        <i data-lucide="star" class="w-3 h-3 fill-current"></i>
                        <span class="font-medium">${reason}</span>
                    </div>
                    <button class="w-full py-2 bg-slate-900 text-white text-sm rounded-lg hover:bg-slate-800 transition-colors flex items-center justify-center gap-2">
                        <i data-lucide="book-open" class="w-4 h-4"></i>
                        Ver Detalhes
                    </button>
                </div>
            </div>
        `;
    });
    
    booksHtml += `</div>`;
    
    booksHtml += `
        <div class="mt-6 flex gap-3">
            <button onclick="restartChat()" class="px-4 py-2 bg-white border border-stone-300 text-slate-700 rounded-lg text-sm hover:bg-stone-50 transition-colors flex items-center gap-2">
                <i data-lucide="refresh-cw" class="w-4 h-4"></i>
                Recomeçar
            </button>
            <button class="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm hover:bg-amber-700 transition-colors flex items-center gap-2">
                <i data-lucide="printer" class="w-4 h-4"></i>
                Imprimir Lista
            </button>
        </div>
    `;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = 'message-bubble flex gap-3 w-full';
    messageDiv.innerHTML = `
        <div class="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
            <i data-lucide="sparkles" class="w-5 h-5 text-amber-400"></i>
        </div>
        <div class="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm w-full border border-stone-200">
            ${booksHtml}
        </div>
    `;
    
    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;
    lucide.createIcons();
    
    sessionStatus.innerHTML = `
        <span class="w-2 h-2 bg-green-400 rounded-full"></span>
        <span>Recomendações prontas</span>
    `;
}

function restartChat() {
    // Reseta o estado
    state.step = 'welcome';
    state.userData = {
        hasAccount: null,
        name: '',
        password: '',
        fullName: '',
        course: '',
        likes: [],
        dislikes: []
    };
    state.tempGenres = [];
    
    // Limpa o chat
    chatMessages.innerHTML = '';
    updateProgress(0);
    
    // Reseta o input
    inputContainer.classList.remove('hidden');
    genreContainer.classList.add('hidden');
    
    sessionStatus.innerHTML = `
        <span class="w-2 h-2 bg-amber-400 rounded-full animate-pulse"></span>
        <span>Pronto para ajudar</span>
    `;
    
    // Adiciona mensagem de boas-vindas
    const welcomeDiv = document.createElement('div');
    welcomeDiv.className = 'message-bubble flex gap-3';
    welcomeDiv.innerHTML = `
        <div class="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center flex-shrink-0">
            <i data-lucide="bot" class="w-5 h-5 text-amber-400"></i>
        </div>
        <div class="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm max-w-[80%] border border-stone-200">
            <p class="text-slate-700 leading-relaxed">Bem-vindo de volta ao Totem da Biblioteca! Pronto para novas recomendações? 📚</p>
            <p class="text-slate-700 mt-2 leading-relaxed">Você já possui uma conta conosco?</p>
            
            <div class="flex gap-2 mt-4 flex-wrap">
                <button onclick="handleQuickReply('yes')" class="px-4 py-2 bg-slate-900 text-white rounded-lg text-sm hover:bg-slate-800 transition-colors flex items-center gap-2">
                    <i data-lucide="check" class="w-4 h-4"></i>
                    Sim, eu tenho uma conta
                </button>
                <button onclick="handleQuickReply('no')" class="px-4 py-2 bg-white text-slate-700 border border-stone-300 rounded-lg text-sm hover:bg-stone-50 transition-colors flex items-center gap-2">
                    <i data-lucide="user-plus" class="w-4 h-4"></i>
                    Não, sou novo aqui
                </button>
            </div>
        </div>
    `;
    chatMessages.appendChild(welcomeDiv);
    lucide.createIcons();
}
