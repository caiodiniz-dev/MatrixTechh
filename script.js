
// Matrix Rain Effect - VERSÃO FUNCIONAL
class MatrixRain {
    constructor() {
        this.canvas = document.getElementById('matrix-rain');
        if (!this.canvas) {
            console.error('Canvas matrix-rain não encontrado!');
            return;
        }
        
        this.ctx = this.canvas.getContext('2d');
        
        // Caracteres Matrix
        this.chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZアイウエオカキクケコサシスセソタチツテトナニヌネノハヒフヘホマミムメモヤユヨラリルレロワヲン';
        this.charArray = this.chars.split('');
        
        this.fontSize = 18;
        this.drops = [];
        this.columns = 0;
        
        console.log('🌧️ Iniciando Matrix Rain...');
        this.init();
        this.animate();
        this.handleResize();
    }

    init() {
        // Definir tamanho do canvas
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        
        // Calcular colunas
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        
        // Inicializar drops
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.floor(Math.random() * -100);
        }
        
        console.log(`Canvas: ${this.canvas.width}x${this.canvas.height}, Colunas: ${this.columns}`);
    }

    animate() {
        // Fundo preto transparente para efeito de trilha
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Configurar fonte e cor
        this.ctx.fillStyle = '#00FF41';
        this.ctx.font = `${this.fontSize}px 'Courier New', monospace`;
        
        // Desenhar chuva
        for (let i = 0; i < this.drops.length; i++) {
            // Caractere aleatório
            const char = this.charArray[Math.floor(Math.random() * this.charArray.length)];
            
            // Posições
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;
            
            // Desenhar caractere
            this.ctx.fillText(char, x, y);
            
            // Mover drop
            this.drops[i]++;
            
            // Reset quando sair da tela
            if (this.drops[i] * this.fontSize > this.canvas.height && Math.random() > 0.975) {
                this.drops[i] = Math.floor(Math.random() * -100);
            }
        }
        
        // Continuar animação
        requestAnimationFrame(() => this.animate());
    }

    handleResize() {
        window.addEventListener('resize', () => {
            this.init();
        });
    }
}

// Navigation
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.hamburger = document.querySelector('.hamburger');
        this.navMenu = document.querySelector('.nav-menu');
        this.navLinks = document.querySelectorAll('.nav-link');
        
        this.init();
    }

    init() {
        // Menu mobile
        if (this.hamburger) {
            this.hamburger.addEventListener('click', () => {
                this.hamburger.classList.toggle('active');
                this.navMenu.classList.toggle('active');
            });
        }

        // Fechar menu ao clicar em link
        this.navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (this.hamburger) this.hamburger.classList.remove('active');
                if (this.navMenu) this.navMenu.classList.remove('active');
            });
        });

        // Smooth scroll
        this.navLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const targetId = link.getAttribute('href');
                const targetSection = document.querySelector(targetId);
                
                if (targetSection) {
                    targetSection.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });

        // Navbar scroll effect
        window.addEventListener('scroll', () => {
            if (window.scrollY > 100) {
                this.navbar.style.background = 'rgba(0, 0, 0, 0.98)';
                this.navbar.style.boxShadow = '0 2px 20px rgba(0, 255, 65, 0.3)';
            } else {
                this.navbar.style.background = 'rgba(0, 0, 0, 0.9)';
                this.navbar.style.boxShadow = 'none';
            }
        });
    }
}

// Scroll Animations
class ScrollAnimations {
    constructor() {
        this.elements = document.querySelectorAll('.content-card, .digital-card, .prediction-card, .timeline-item, .stat-item');
        this.init();
    }

    init() {
        this.elements.forEach(element => {
            element.classList.add('fade-in');
        });

        this.observeElements();
        this.animateProgressBars();
        this.animateCounters();
    }

    observeElements() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                }
            });
        }, {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        });

        this.elements.forEach(element => {
            observer.observe(element);
        });
    }

    animateProgressBars() {
        const progressBars = document.querySelectorAll('.progress-fill');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const width = entry.target.getAttribute('data-width');
                    setTimeout(() => {
                        entry.target.style.width = width;
                    }, 500);
                }
            });
        }, { threshold: 0.5 });

        progressBars.forEach(bar => {
            observer.observe(bar);
        });
    }

    animateCounters() {
        const counters = document.querySelectorAll('.stat-number');
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateCounter(entry.target);
                }
            });
        }, { threshold: 0.5 });

        counters.forEach(counter => {
            observer.observe(counter);
        });
    }

    animateCounter(element) {
        const target = parseInt(element.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const timer = setInterval(() => {
            current += step;
            if (current >= target) {
                current = target;
                clearInterval(timer);
            }
            element.textContent = Math.floor(current);
        }, 16);
    }
}

// Chat AI System
class ChatAI {
    constructor() {
        this.apiKey = localStorage.getItem('openai_api_key') || '';
        this.currentPrompt = 'programming';
        this.messages = [];
        this.isTyping = false;
        
        this.prompts = {
            programming: {
                name: 'Programação',
                system: `Você é um mentor especializado em programação e desenvolvimento de software. Seu foco é:
                - Ensinar conceitos de programação de forma clara e didática
                - Explicar linguagens como Python, JavaScript, Java, C++, etc.
                - Ajudar com algoritmos, estruturas de dados e lógica de programação
                - Dar dicas de boas práticas e padrões de código
                - Sugerir projetos práticos para aprendizado
                - Explicar frameworks e bibliotecas populares
                - Ajudar com debugging e resolução de problemas
                
                Sempre forneça exemplos de código quando relevante e explique passo a passo.`
            },
            technology: {
                name: 'Tecnologia',
                system: `Você é um especialista em tecnologia e inovação. Seu foco é:
                - Explicar tendências tecnológicas atuais (IA, IoT, Blockchain, etc.)
                - Discutir o impacto da tecnologia na sociedade
                - Explicar como funcionam tecnologias emergentes
                - Comparar diferentes tecnologias e suas aplicações
                - Falar sobre a evolução histórica da tecnologia
                - Discutir questões éticas em tecnologia
                - Explicar conceitos técnicos de forma acessível
                
                Mantenha um tom educativo e inspire curiosidade sobre tecnologia.`
            },
            education: {
                name: 'Educação Tech',
                system: `Você é um educador especializado em tecnologia para alunos do ensino médio. Seu foco é:
                - Explicar conceitos tecnológicos de forma simples e envolvente
                - Conectar tecnologia com outras matérias (matemática, física, etc.)
                - Sugerir projetos escolares relacionados à tecnologia
                - Explicar como a tecnologia afeta o dia a dia dos jovens
                - Incentivar o pensamento crítico sobre tecnologia
                - Mostrar aplicações práticas da tecnologia
                - Preparar para vestibulares e ENEM com foco em tecnologia
                
                Use linguagem acessível para adolescentes e seja motivador.`
            },
            career: {
                name: 'Carreira Tech',
                system: `Você é um conselheiro de carreiras especializado em tecnologia. Seu foco é:
                - Apresentar diferentes carreiras em tecnologia
                - Explicar habilidades necessárias para cada área
                - Sugerir caminhos de aprendizado e certificações
                - Falar sobre mercado de trabalho em tech
                - Dar dicas para entrevistas e portfólio
                - Explicar diferentes modelos de trabalho (remoto, freelance, etc.)
                - Orientar sobre transição de carreira para tech
                - Discutir salários e perspectivas de crescimento
                
                Seja prático e realista, mas também motivador sobre as oportunidades.`
            }
        };
        
        this.init();
    }
    
    init() {
        this.setupEventListeners();
        this.checkApiKey();
    }
    
    setupEventListeners() {
        // API Key setup
        document.getElementById('saveApiKey').addEventListener('click', () => this.saveApiKey());
        document.getElementById('apiKeyInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') this.saveApiKey();
        });
        
        // Prompt selection
        document.querySelectorAll('.prompt-btn').forEach(btn => {
            btn.addEventListener('click', () => this.selectPrompt(btn.dataset.prompt));
        });
        
        // Chat functionality
        document.getElementById('sendMessage').addEventListener('click', () => this.sendMessage());
        document.getElementById('messageInput').addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                this.sendMessage();
            }
        });
        
        // Quick prompts
        document.querySelectorAll('.quick-prompt').forEach(btn => {
            btn.addEventListener('click', () => {
                document.getElementById('messageInput').value = btn.dataset.message;
                this.sendMessage();
            });
        });
        
        // Reset chat
        document.getElementById('resetChat').addEventListener('click', () => this.resetChat());
        
        // Change assistant
        document.getElementById('changeAssistant').addEventListener('click', () => this.showAssistantSelector());
        
        // Download chat
        document.getElementById('downloadChat').addEventListener('click', () => this.downloadChatHistory());
    }
    
    checkApiKey() {
        if (this.apiKey) {
            document.getElementById('chatSetup').style.display = 'none';
            document.getElementById('chatInterface').style.display = 'flex';
            this.selectPrompt('programming'); // Default prompt
        }
    }
    
    saveApiKey() {
        const apiKeyInput = document.getElementById('apiKeyInput');
        const apiKey = apiKeyInput.value.trim();
        
        if (!apiKey.startsWith('sk-')) {
            alert('Por favor, insira uma chave API válida da OpenAI (deve começar com "sk-")');
            return;
        }
        
        this.apiKey = apiKey;
        localStorage.setItem('openai_api_key', apiKey);
        
        document.getElementById('chatSetup').style.display = 'none';
        document.getElementById('chatInterface').style.display = 'flex';
        
        this.selectPrompt('programming'); // Default prompt
        apiKeyInput.value = ''; // Clear input for security
    }
    
    selectPrompt(promptType) {
        this.currentPrompt = promptType;
        
        // Update UI
        document.querySelectorAll('.prompt-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-prompt="${promptType}"]`).classList.add('active');
        
        // Update chat mode display
        document.getElementById('chatMode').textContent = this.prompts[promptType].name;
        
        // Reset conversation with new prompt
        this.messages = [];
        this.displayWelcomeMessage();
    }
    
    displayWelcomeMessage() {
        const messagesContainer = document.getElementById('chatMessages');
        messagesContainer.innerHTML = '';
        
        const welcomeMessages = {
            programming: 'Olá! Sou seu mentor de programação. Posso ajudar com linguagens, algoritmos, projetos e muito mais. Qual é sua dúvida?',
            technology: 'Oi! Sou especialista em tecnologia. Vamos explorar as inovações que estão moldando nosso futuro. O que te interessa?',
            education: 'Olá, estudante! Estou aqui para tornar a tecnologia mais interessante e fácil de entender. Sobre o que você gostaria de aprender?',
            career: 'Oi! Sou seu conselheiro de carreiras em tech. Posso ajudar você a descobrir oportunidades incríveis na área. Vamos conversar?'
        };
        
        this.addMessage(welcomeMessages[this.currentPrompt], 'bot');
    }
    
    async sendMessage() {
        const messageInput = document.getElementById('messageInput');
        const message = messageInput.value.trim();
        
        if (!message || this.isTyping) return;
        
        // Add user message
        this.addMessage(message, 'user');
        messageInput.value = '';
        
        // Show typing indicator
        this.showTypingIndicator();
        
        try {
            const response = await this.callOpenAI(message);
            this.hideTypingIndicator();
            this.addMessage(response, 'bot');
        } catch (error) {
            this.hideTypingIndicator();
            this.addMessage('Desculpe, ocorreu um erro ao processar sua mensagem. Verifique sua conexão e tente novamente.', 'bot');
            console.error('Erro na API:', error);
        }
    }
    
    async callOpenAI(userMessage) {
        this.messages.push({ role: 'user', content: userMessage });
        
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${this.apiKey}`
            },
            body: JSON.stringify({
                model: 'gpt-3.5-turbo',
                messages: [
                    { role: 'system', content: this.prompts[this.currentPrompt].system },
                    ...this.messages.slice(-10) // Keep last 10 messages for context
                ],
                max_tokens: 1000,
                temperature: 0.7
            })
        });
        
        if (!response.ok) {
            throw new Error(`API Error: ${response.status}`);
        }
        
        const data = await response.json();
        const assistantMessage = data.choices[0].message.content;
        
        this.messages.push({ role: 'assistant', content: assistantMessage });
        
        return assistantMessage;
    }
    
    addMessage(content, sender) {
        const messagesContainer = document.getElementById('chatMessages');
        const messageDiv = document.createElement('div');
        messageDiv.className = `message ${sender}-message`;
        
        const messageContent = document.createElement('div');
        messageContent.className = 'message-content';
        
        // Format message content (handle code blocks, etc.)
        const formattedContent = this.formatMessage(content);
        messageContent.innerHTML = formattedContent;
        
        messageDiv.appendChild(messageContent);
        messagesContainer.appendChild(messageDiv);
        
        // Scroll to bottom
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }
    
    formatMessage(content) {
        // Convert markdown-style code blocks to HTML
        content = content.replace(/```(\w+)?\n([\s\S]*?)```/g, '<pre><code>$2</code></pre>');
        content = content.replace(/`([^`]+)`/g, '<code>$1</code>');
        
        // Convert line breaks to paragraphs
        const paragraphs = content.split('\n\n').filter(p => p.trim());
        return paragraphs.map(p => `<p>${p.replace(/\n/g, '<br>')}</p>`).join('');
    }
    
    showTypingIndicator() {
        this.isTyping = true;
        const messagesContainer = document.getElementById('chatMessages');
        
        const typingDiv = document.createElement('div');
        typingDiv.className = 'message bot-message typing-indicator';
        typingDiv.id = 'typingIndicator';
        
        typingDiv.innerHTML = `
            <div class="message-content">
                <div class="typing-indicator">
                    <span>Digitando</span>
                    <div class="typing-dots">
                        <span></span>
                        <span></span>
                        <span></span>
                    </div>
                </div>
            </div>
        `;
        
        messagesContainer.appendChild(typingDiv);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
        
        // Disable send button
        document.getElementById('sendMessage').disabled = true;
    }
    
    hideTypingIndicator() {
        this.isTyping = false;
        const typingIndicator = document.getElementById('typingIndicator');
        if (typingIndicator) {
            typingIndicator.remove();
        }
        
        // Enable send button
        document.getElementById('sendMessage').disabled = false;
    }
    
    resetChat() {
        this.messages = [];
        this.displayWelcomeMessage();
    }
    
    showAssistantSelector() {
        // Create modal overlay
        const overlay = document.createElement('div');
        overlay.className = 'modal-overlay';
        overlay.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>Escolher Assistente Especializado</h3>
                    <button class="modal-close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="assistant-options">
                        <div class="assistant-option" data-prompt="programming">
                            <div class="option-icon">💻</div>
                            <h4>Programação</h4>
                            <p>Mentor especializado em linguagens, algoritmos e desenvolvimento</p>
                        </div>
                        <div class="assistant-option" data-prompt="technology">
                            <div class="option-icon">🚀</div>
                            <h4>Tecnologia</h4>
                            <p>Especialista em inovações e tendências tecnológicas</p>
                        </div>
                        <div class="assistant-option" data-prompt="education">
                            <div class="option-icon">🎓</div>
                            <h4>Educação Tech</h4>
                            <p>Educador focado em alunos do ensino médio</p>
                        </div>
                        <div class="assistant-option" data-prompt="career">
                            <div class="option-icon">💼</div>
                            <h4>Carreira Tech</h4>
                            <p>Conselheiro de carreiras em tecnologia</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        document.body.appendChild(overlay);
        
        // Add event listeners
        overlay.querySelector('.modal-close').addEventListener('click', () => {
            document.body.removeChild(overlay);
        });
        
        overlay.addEventListener('click', (e) => {
            if (e.target === overlay) {
                document.body.removeChild(overlay);
            }
        });
        
        overlay.querySelectorAll('.assistant-option').forEach(option => {
            option.addEventListener('click', () => {
                const promptType = option.dataset.prompt;
                this.selectPrompt(promptType);
                document.body.removeChild(overlay);
            });
        });
    }
    
    downloadChatHistory() {
        if (this.messages.length === 0) {
            alert('Não há mensagens para baixar. Inicie uma conversa primeiro!');
            return;
        }
        
        // Generate chat content
        let chatContent = `CONVERSA COM ASSISTENTE IA TECH\n`;
        chatContent += `Assistente: ${this.prompts[this.currentPrompt].name}\n`;
        chatContent += `Data: ${new Date().toLocaleString('pt-BR')}\n`;
        chatContent += `${'='.repeat(50)}\n\n`;
        
        // Add welcome message
        const welcomeMessages = {
            programming: 'Olá! Sou seu mentor de programação. Posso ajudar com linguagens, algoritmos, projetos e muito mais. Qual é sua dúvida?',
            technology: 'Oi! Sou especialista em tecnologia. Vamos explorar as inovações que estão moldando nosso futuro. O que te interessa?',
            education: 'Olá, estudante! Estou aqui para tornar a tecnologia mais interessante e fácil de entender. Sobre o que você gostaria de aprender?',
            career: 'Oi! Sou seu conselheiro de carreiras em tech. Posso ajudar você a descobrir oportunidades incríveis na área. Vamos conversar?'
        };
        
        chatContent += `ASSISTENTE: ${welcomeMessages[this.currentPrompt]}\n\n`;
        
        // Add conversation messages
        this.messages.forEach((message, index) => {
            const sender = message.role === 'user' ? 'USUÁRIO' : 'ASSISTENTE';
            const content = message.content.replace(/\n/g, '\n           '); // Indent continuation lines
            chatContent += `${sender}: ${content}\n\n`;
        });
        
        chatContent += `${'='.repeat(50)}\n`;
        chatContent += `Conversa exportada em ${new Date().toLocaleString('pt-BR')}\n`;
        chatContent += `Matrix Tech - Assistente IA Especializado\n`;
        
        // Create and download file
        const blob = new Blob([chatContent], { type: 'text/plain;charset=utf-8' });
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        
        const timestamp = new Date().toISOString().slice(0, 19).replace(/:/g, '-');
        const filename = `chat-${this.prompts[this.currentPrompt].name.toLowerCase().replace(' ', '-')}-${timestamp}.txt`;
        
        link.href = url;
        link.download = filename;
        link.style.display = 'none';
        
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        URL.revokeObjectURL(url);
        
        // Show success message
        this.showNotification('Chat baixado com sucesso!', 'success');
    }
    
    showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification ${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Remove after 3 seconds
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => {
                if (document.body.contains(notification)) {
                    document.body.removeChild(notification);
                }
            }, 300);
        }, 3000);
    }
}

// Initialize everything
document.addEventListener('DOMContentLoaded', () => {
    console.log('🚀 Iniciando Matrix Tech...');
    
    // Matrix Rain PRIMEIRO!
    const matrixRain = new MatrixRain();
    
    // Outros sistemas
    new Navigation();
    new ScrollAnimations();
    new ChatAI(); // Initialize chat system
    
    // CTA Button
    const ctaButton = document.querySelector('.cta-button');
    if (ctaButton) {
        ctaButton.addEventListener('click', () => {
            document.querySelector('#technology').scrollIntoView({ 
                behavior: 'smooth' 
            });
        });
    }
    
    console.log('✅ Matrix Tech Online!');
});

// Performance
window.addEventListener('load', () => {
    console.log('🔋 Todos os sistemas carregados!');
});
