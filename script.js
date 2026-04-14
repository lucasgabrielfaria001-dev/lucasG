document.addEventListener('DOMContentLoaded', () => {
    const bookList = document.getElementById('book-list');
    const loading = document.getElementById('loading');

    // Função assíncrona para buscar/ler o JSON
    async function fetchBooks() {
        try {
            // Atraso de 800ms proposital para uma sensação "premium" no UX de transição
            await new Promise(resolve => setTimeout(resolve, 800));
            
            const response = await fetch('banco.json');
            if (!response.ok) {
                throw new Error('Falha HTTP ao carregar os dados. Status: ' + response.status);
            }
            
            const data = await response.json();
            
            // Popula o Grid com os livros listados
            renderBooks(data.livros);
            
            // Mascara do loading cai sutilmente, mostra os cartões
            loading.style.display = 'none';
            bookList.classList.add('loaded'); // Liga a animação de opacidade que temos no CSS
            
        } catch (error) {
            loading.innerHTML = `<p style="color: #ef4444; font-weight:600;">✖ Erro ao carregar o catálogo de livros: ${error.message}</p>`;
            console.error('Fetch Error:', error);
        }
    }

    // Gerador de Componentes
    function renderBooks(books) {
        bookList.innerHTML = ''; 
        
        books.forEach(book => {
            const card = document.createElement('div');
            card.className = 'book-card glass-panel';
            
            // Inclui o ícone SVG de caneta/autor, o ano solto num selo e a capa bonita puxada do Unsplash
            card.innerHTML = `
                <span class="book-year">${book.ano}</span>
                <img src="${book.capa}" alt="Capa: ${book.titulo}" class="book-cover" loading="lazy">
                <div class="book-info">
                    <h3>${book.titulo}</h3>
                    <p class="book-author">
                        <svg width="18" height="18" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                           <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"></path>
                        </svg>
                        ${book.autor}
                    </p>
                    <p class="book-desc">${book.sinopse}</p>
                </div>
            `;
            
            bookList.appendChild(card);
        });
    }

    // Iniciar a Requisição ao site renderizar
    fetchBooks();

    // Lógica do Modal de Cadastro
    const openSignup = document.getElementById('open-cadastro');
    const closeSignup = document.getElementById('close-modal');
    const signupModal = document.getElementById('signup-modal');

    if(openSignup && closeSignup && signupModal) {
        openSignup.addEventListener('click', (e) => {
            e.preventDefault();
            signupModal.classList.add('active');
        });

        closeSignup.addEventListener('click', () => {
            signupModal.classList.remove('active');
        });

        // Fechar ao clicar fora do modal
        signupModal.addEventListener('click', (e) => {
            if (e.target === signupModal) {
                signupModal.classList.remove('active');
            }
        });

        // Lógica de Sucesso do Cadastro
        const signupForm = document.getElementById('signup-form');
        const signupSuccess = document.getElementById('signup-success');
        const closeSuccessBtn = document.getElementById('close-success-btn');
        const modalTitle = document.querySelector('.modal-title');
        const modalSubtitle = document.querySelector('.modal-subtitle');

        if(signupForm && signupSuccess) {
            signupForm.addEventListener('submit', (evt) => {
                evt.preventDefault(); // Evita recarregar a página
                
                // Esconde o formulário e textos iniciais
                signupForm.style.display = 'none';
                if(modalTitle) modalTitle.style.display = 'none';
                if(modalSubtitle) modalSubtitle.style.display = 'none';
                
                // Mostra a tela de sucesso
                signupSuccess.style.display = 'block';
            });
        }

        if(closeSuccessBtn) {
            closeSuccessBtn.addEventListener('click', () => {
                // Fecha o modal completamente
                signupModal.classList.remove('active');
                
                // Reseta o modal para o estado original após a animação de saída (400ms)
                setTimeout(() => {
                    signupForm.reset();
                    signupForm.style.display = 'flex';
                    signupSuccess.style.display = 'none';
                    if(modalTitle) modalTitle.style.display = 'block';
                    if(modalSubtitle) modalSubtitle.style.display = 'block';
                }, 400);
            });
        }
    }

    // ==========================================
    // Lógica do Modal de Login
    // ==========================================
    const openLogin = document.getElementById('open-login');
    const closeLogin = document.getElementById('close-login-modal');
    const loginModal = document.getElementById('login-modal');

    if(openLogin && closeLogin && loginModal) {
        openLogin.addEventListener('click', (e) => {
            e.preventDefault();
            loginModal.classList.add('active');
        });

        closeLogin.addEventListener('click', () => {
            loginModal.classList.remove('active');
        });

        // Fechar ao clicar fora do modal
        loginModal.addEventListener('click', (e) => {
            if (e.target === loginModal) {
                loginModal.classList.remove('active');
            }
        });

        // Lógica de Sucesso do Login
        const loginForm = document.getElementById('login-form');
        const loginSuccess = document.getElementById('login-success');
        const closeLoginSuccessBtn = document.getElementById('close-login-success-btn');
        const loginModalTitle = loginModal.querySelector('.modal-title');
        const loginModalSubtitle = loginModal.querySelector('.modal-subtitle');

        if(loginForm && loginSuccess) {
            loginForm.addEventListener('submit', (evt) => {
                evt.preventDefault(); 
                
                loginForm.style.display = 'none';
                if(loginModalTitle) loginModalTitle.style.display = 'none';
                if(loginModalSubtitle) loginModalSubtitle.style.display = 'none';
                
                loginSuccess.style.display = 'block';
            });
        }

        if(closeLoginSuccessBtn) {
            closeLoginSuccessBtn.addEventListener('click', () => {
                loginModal.classList.remove('active');
                
                setTimeout(() => {
                    loginForm.reset();
                    loginForm.style.display = 'flex';
                    loginSuccess.style.display = 'none';
                    if(loginModalTitle) loginModalTitle.style.display = 'block';
                    if(loginModalSubtitle) loginModalSubtitle.style.display = 'block';
                }, 400);
            });
        }
    }
});
