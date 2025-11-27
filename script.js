document.addEventListener('DOMContentLoaded', () => {
    // 1. Variáveis de Estado e Duração
    let timer; // Variável para armazenar o setInterval
    let isRunning = false;
    let timeRemaining = 25 * 60; // Padrão: 25 minutos em segundos
    let currentPhase = 'focus';

    const phases = {
        'focus': 25 * 60,
        'short-break': 5 * 60,
        'long-break': 15 * 60
    };

    // 2. Elementos DOM
    const timeDisplay = document.getElementById('time');
    const timerLabel = document.getElementById('timer-label');
    const startBtn = document.getElementById('start-btn');
    const pauseBtn = document.getElementById('pause-btn');
    const resetBtn = document.getElementById('reset-btn');
    const phaseButtons = document.querySelectorAll('.phase-buttons button');
    const body = document.body;
    const fontDecreaseBtn = document.getElementById('font-decrease');
    const fontIncreaseBtn = document.getElementById('font-increase');
    const toggleThemeBtn = document.getElementById('toggle-theme');

    // Funções Core
    //-------------------------------------------

    /**
     * @description Atualiza o display do tempo em formato MM:SS.
     * (IHC: Feedback Visual Claro)
     */
    function updateDisplay() {
        const minutes = Math.floor(timeRemaining / 60).toString().padStart(2, '0');
        const seconds = (timeRemaining % 60).toString().padStart(2, '0');
        timeDisplay.textContent = `${minutes}:${seconds}`;
        document.title = `(${minutes}:${seconds}) | Pomodoro IHC`;
    }

    /**
     * @description Lógica principal do timer: decrementa o tempo e verifica o fim.
     */
    function tick() {
        if (timeRemaining > 0) {
            timeRemaining--;
        } else {
            // Tempo esgotado (IHC: Feedback Auditivo e Mudança de Estado)
            clearInterval(timer);
            isRunning = false;
            alert('Tempo esgotado! Hora de mudar de fase.'); // Substituir por som real em produção
            // Você pode adicionar aqui a lógica para mudar automaticamente de fase.
            startBtn.textContent = 'Iniciar';
        }
        updateDisplay();
    }

    /**
     * @description Inicia ou retoma o timer.
     */
    function startTimer() {
        if (!isRunning) {
            isRunning = true;
            timer = setInterval(tick, 1000);
            startBtn.textContent = 'Foco!'; // Feedback de estado
        }
    }

    /**
     * @description Pausa o timer.
     */
    function pauseTimer() {
        if (isRunning) {
            clearInterval(timer);
            isRunning = false;
            startBtn.textContent = 'Continuar'; // Feedback de estado
        }
    }

    /**
     * @description Troca a fase do Pomodoro (Foco/Pausa).
     * @param {string} newPhase - A nova fase ('focus', 'short-break', 'long-break').
     */
    function switchPhase(newPhase) {
        pauseTimer(); // Pausa antes de mudar
        currentPhase = newPhase;
        timeRemaining = phases[newPhase];
        timerLabel.textContent = newPhase.replace('-', ' ').toUpperCase();

        // Estilo e Feedback (IHC: Cores para Diferenciar Status)
        document.querySelector('.phase-buttons .active').classList.remove('active');
        document.querySelector(`[data-phase="${newPhase}"]`).classList.add('active');

        // Mudar cor do display para reforçar a fase
        const primaryColor = newPhase.includes('break') ? 
                             getComputedStyle(document.documentElement).getPropertyValue('--color-secondary') : 
                             getComputedStyle(document.documentElement).getPropertyValue('--color-primary');
                             
        timeDisplay.style.color = primaryColor;
        
        updateDisplay();
        startBtn.textContent = 'Iniciar';
    }

    // Funções de Acessibilidade (IHC: Ergonomia Cognitiva)
    //-------------------------------------------

    /**
     * @description Alterna entre o modo claro e escuro.
     */
    function toggleTheme() {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        body.setAttribute('data-theme', newTheme);
        // Atualiza a cor do display após mudar o tema
        switchPhase(currentPhase);
    }

    /**
     * @description Ajusta o tamanho da fonte do corpo (Ergonomia).
     * @param {number} delta - Valor a ser adicionado/subtraído ao tamanho da fonte.
     */
    function adjustFontSize(delta) {
        let currentSize = parseFloat(window.getComputedStyle(body).fontSize);
        let newSize = Math.max(12, Math.min(24, currentSize + delta)); // Limites de 12px a 24px

        // Usamos a propriedade CSS diretamente no body
        body.style.fontSize = `${newSize}px`;
    }

    // 3. Event Listeners
    //-------------------------------------------

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', () => switchPhase(currentPhase));
    toggleThemeBtn.addEventListener('click', toggleTheme);
    fontIncreaseBtn.addEventListener('click', () => adjustFontSize(1)); // Aumenta em 1px
    fontDecreaseBtn.addEventListener('click', () => adjustFontSize(-1)); // Diminui em 1px

    phaseButtons.forEach(button => {
        button.addEventListener('click', () => {
            const newPhase = button.getAttribute('data-phase');
            switchPhase(newPhase);
        });
    });

    // Inicialização
    switchPhase('focus'); // Define o estado inicial
});