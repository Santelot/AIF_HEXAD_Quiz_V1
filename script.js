document.addEventListener('DOMContentLoaded', () => {

    // --- DATOS DEL TEST HEXAD (Adaptados al español mexicano para 8-17 años) ---

    // HEXAD-24: Test Detallado
    const hexad24Items = [
        // Filántropo (Philanthropist)
        { type: 'Philanthropist', text: 'Me hace feliz poder ayudar a los demás.' },
        { type: 'Philanthropist', text: 'Me gusta ayudar a otros a entender cómo hacer cosas nuevas.' },
        { type: 'Philanthropist', text: 'Me gusta compartir lo que sé.' },
        { type: 'Philanthropist', text: 'Me importa que las demás personas estén bien.' },
        // Socializador (Socialiser)
        { type: 'Socialiser', text: 'Para mí es importante platicar y convivir con los demás.' },
        { type: "Socialiser", text: 'Me gusta ser parte de un equipo.' },
        { type: 'Socialiser', text: 'Es importante para mí sentir que pertenezco a un grupo.' },
        { type: 'Socialiser', text: 'Disfruto hacer actividades con más gente.' },
        // Espíritu Libre (Free Spirit)
        { type: 'Free Spirit', text: 'Para mí es importante hacer las cosas a mi manera.' },
        { type: 'Free Spirit', text: 'Muchas veces, hago las cosas solo por curiosidad.' },
        { type: 'Free Spirit', text: 'Me encanta probar cosas nuevas.' },
        { type: 'Free Spirit', text: 'Ser independiente es muy importante para mí.' },
        // Logrador (Achiever)
        { type: 'Achiever', text: 'Me gusta superar retos y obstáculos.' },
        { type: 'Achiever', text: 'Para mí es importante terminar por completo mis tareas.' },
        { type: 'Achiever', text: 'Me cuesta trabajo dejar un problema sin encontrar la solución.' },
        { type: 'Achiever', text: 'Me gusta volverme un experto en las tareas difíciles.' },
        // Jugador (Player)
        { type: 'Player', text: 'Me gustan las competencias donde puedo ganar un premio.' },
        { type: 'Player', text: 'Los premios y las recompensas me motivan mucho.' },
        { type: 'Player', text: 'Para mí es importante que mi esfuerzo valga la pena y me den algo a cambio.' },
        { type: 'Player', text: 'Si la recompensa es buena, me esforzaré mucho.' },
        // Disruptor (Disruptor)
        { type: 'Disruptor', text: 'Me gusta hacer bromas y provocar a los demás.' },
        { type: 'Disruptor', text: 'Me gusta preguntar por qué las cosas son como son y si se pueden cambiar.' },
        { type: 'Disruptor', text: 'A veces me veo a mí mismo como un rebelde.' },
        { type: 'Disruptor', text: 'No me gusta seguir las reglas al pie de la letra.' }
    ];

    // HEXAD-12: Test Breve
    const hexad12Items = [
        { type: 'Disruptor', text: 'A veces me veo a mí mismo como un rebelde.' },
        { type: 'Disruptor', text: 'No me gusta seguir las reglas al pie de la letra.' },
        { type: 'Philanthropist', text: 'Me importa que las demás personas estén bien.' },
        { type: 'Philanthropist', text: 'Me hace feliz poder ayudar a los demás.' },
        { type: 'Achiever', text: 'Me gusta volverme un experto en las tareas difíciles.' },
        { type: 'Achiever', text: 'Me gusta ganar, incluso cuando es muy difícil.' },
        { type: 'Free Spirit', text: 'Ser independiente es muy importante para mí.' },
        { type: 'Free Spirit', text: 'Para mí es importante hacer las cosas a mi manera.' },
        { type: 'Socialiser', text: 'Me gusta ser parte de un equipo.' },
        { type: 'Socialiser', text: 'Disfruto hacer actividades con más gente.' },
        { type: 'Player', text: 'Los premios y las recompensas me motivan mucho.' },
        { type: 'Player', text: 'Si la recompensa es buena, me esforzaré mucho.' }
    ];
    
    // Nombres para mostrar en los resultados
    const profileNames = {
        Philanthropist: 'Filántropo',
        Socialiser: 'Socializador',
        FreeSpirit: 'Espíritu Libre',
        Achiever: 'Logrador',
        Player: 'Jugador',
        Disruptor: 'Disruptor'
    };
    
    // Colores para los perfiles en el gráfico y tarjetas
    const profileColors = {
        Philanthropist: 'var(--color-philanthropist)',
        Socialiser: 'var(--color-socialiser)',
        FreeSpirit: 'var(--color-free-spirit)',
        Achiever: 'var(--color-achiever)',
        Player: 'var(--color-player)',
        Disruptor: 'var(--color-disruptor)'
    };
    
    // Opciones de respuesta para la escala Likert
    const likertOptions = [
        { text: 'Totalmente en desacuerdo', score: 1 }, { text: 'En desacuerdo', score: 2 },
        { text: 'Un poco en desacuerdo', score: 3 }, { text: 'Ni de acuerdo ni en desacuerdo', score: 4 },
        { text: 'Un poco de acuerdo', score: 5 }, { text: 'De acuerdo', score: 6 },
        { text: 'Totalmente de acuerdo', score: 7 }
    ];

    // --- VARIABLES DE ESTADO Y ELEMENTOS DEL DOM ---
    let currentQuestions = [];
    let currentQuestionIndex = 0;
    let userScores = {};
    let chartInstance = null;
    
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultsScreen = document.getElementById('results-screen');
    
    const startDetailedBtn = document.getElementById('start-detailed-btn');
    const startBriefBtn = document.getElementById('start-brief-btn');
    const restartBtn = document.getElementById('restart-btn');
    
    const questionText = document.getElementById('question-text');
    const likertScaleContainer = document.getElementById('likert-scale-container');
    const progressBar = document.getElementById('progress-bar');
    
    const resultsChartCtx = document.getElementById('results-chart').getContext('2d');
    const profileSummaryContainer = document.getElementById('profile-summary-container');

    // --- LÓGICA DEL QUIZ ---

    function initializeScores() {
        userScores = { Philanthropist: 0, Socialiser: 0, FreeSpirit: 0, Achiever: 0, Player: 0, Disruptor: 0 };
    }

    function startQuiz(mode) {
        initializeScores();
        currentQuestionIndex = 0;
        
        if (mode === 'detailed') {
            currentQuestions = [...hexad24Items].sort(() => Math.random() - 0.5); // Aleatorizar preguntas
        } else {
            currentQuestions = [...hexad12Items].sort(() => Math.random() - 0.5); // Aleatorizar preguntas
        }
        
        startScreen.classList.remove('active');
        resultsScreen.classList.remove('active');
        quizScreen.classList.add('active');
        showQuestion();
    }
    
    function showQuestion() {
        if (currentQuestionIndex >= currentQuestions.length) {
            showResults();
            return;
        }

        likertScaleContainer.innerHTML = '';
        const q = currentQuestions[currentQuestionIndex];
        questionText.innerText = q.text;

        likertOptions.forEach(option => {
            const btn = document.createElement('button');
            btn.className = 'likert-btn';
            btn.innerText = option.text;
            btn.onclick = () => selectAnswer(option.score, q.type, btn);
            likertScaleContainer.appendChild(btn);
        });

        updateProgressBar();
    }
    
    function selectAnswer(score, type, clickedButton) {
        if (userScores.hasOwnProperty(type)) {
            userScores[type] += score;
        }
        
        // Deshabilitar todos los botones y marcar el seleccionado
        document.querySelectorAll('.likert-btn').forEach(btn => btn.classList.add('disabled'));
        clickedButton.classList.remove('disabled');
        clickedButton.classList.add('selected');

        setTimeout(() => {
            currentQuestionIndex++;
            showQuestion();
        }, 500); // Pequeña pausa para feedback visual
    }
    
    function updateProgressBar() {
        const progress = (currentQuestionIndex / currentQuestions.length) * 100;
        progressBar.style.width = `${progress}%`;
    }
    
    function showResults() {
        progressBar.style.width = '100%';
        quizScreen.classList.remove('active');
        resultsScreen.classList.add('active');

        // Ordenar perfiles por puntuación
        const sortedProfiles = Object.entries(userScores).sort(([, a], [, b]) => b - a);
        
        displayChart();
        displayProfileSummary(sortedProfiles);
    }
    
    function displayChart() {
        if (chartInstance) {
            chartInstance.destroy();
        }

        const labels = Object.keys(userScores).map(key => profileNames[key] || key);
        const data = Object.values(userScores);
        const backgroundColors = Object.keys(userScores).map(key => profileColors[key] || '#FFFFFF');

        chartInstance = new Chart(resultsChartCtx, {
            type: 'radar',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Puntuación de Perfil',
                    data: data,
                    backgroundColor: 'rgba(0, 255, 255, 0.2)',
                    borderColor: 'var(--primary-neon)',
                    borderWidth: 2,
                    pointBackgroundColor: 'var(--primary-neon)',
                    pointBorderColor: '#fff',
                    pointHoverBackgroundColor: '#fff',
                    pointHoverBorderColor: 'var(--primary-neon)'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        angleLines: { color: 'rgba(255, 255, 255, 0.3)' },
                        grid: { color: 'rgba(255, 255, 255, 0.2)' },
                        pointLabels: {
                            color: 'var(--text-color)',
                            font: { family: "'Roboto Mono', monospace", size: 11 }
                        },
                        ticks: { display: false, backdropColor: 'transparent' }
                    }
                },
                plugins: {
                    legend: { display: false },
                    tooltip: { enabled: true }
                }
            }
        });
    }
    
    function displayProfileSummary(sorted) {
        profileSummaryContainer.innerHTML = '';
        if (sorted[0] && sorted[0][1] > 0) {
            const [profileKey, score] = sorted[0];
            const name = profileNames[profileKey] || profileKey;
            const color = profileColors[profileKey] || '#FFFFFF';
            const card = document.createElement('div');
            card.className = 'profile-card profile-card--primary';
            card.style.borderColor = color;
            card.innerHTML = `<h3 style="color:${color}; text-shadow: 0 0 8px ${color};">Perfil Primario: ${name}</h3><p>${getProfileDescription(profileKey)}</p>`;
            profileSummaryContainer.appendChild(card);
        }
        if (sorted[1] && sorted[1][1] > 0) {
            const [profileKey, score] = sorted[1];
            const name = profileNames[profileKey] || profileKey;
            const color = profileColors[profileKey] || '#FFFFFF';
            const card = document.createElement('div');
            card.className = 'profile-card profile-card--secondary';
            card.style.borderColor = color;
            card.innerHTML = `<h3 style="color:${color}; text-shadow: 0 0 8px ${color};">Perfil Secundario: ${name}</h3><p>${getProfileDescription(profileKey)}</p>`;
            profileSummaryContainer.appendChild(card);
        }
    }
    
    function getProfileDescription(profileKey) {
        const descriptions = {
            Philanthropist: "Te motiva ayudar a los demás. Sientes una gran satisfacción al compartir, enseñar y ver que las personas a tu alrededor están bien. ¡Tu motor es el altruismo!",
            Socialiser: "¡Disfrutas de la compañía! Te encanta interactuar, hacer amigos y sentir que eres parte de una comunidad. Trabajar en equipo y compartir experiencias es lo tuyo.",
            FreeSpirit: "Amas la libertad, la creatividad y la exploración. Te gusta descubrir cosas por tu cuenta, expresarte a tu manera y encontrar secretos que nadie más ha visto.",
            Achiever: "Te encantan los retos. Disfrutas aprender cosas nuevas, superar obstáculos y volverte cada vez mejor en lo que haces. Para ti, el progreso y la maestría son la mayor recompensa.",
            Player: "Te motivan las recompensas y los premios. Eres competitivo y te esfuerzas al máximo cuando sabes que hay un objetivo claro que te dará puntos, insignias o un lugar en el podio.",
            Disruptor: "Te gusta probar los límites y ver qué pasa si cambias las reglas. Eres curioso, te gusta cuestionar las cosas y a veces, para mejorar algo, ¡hay que agitarlo un poco!"
        };
        return descriptions[profileKey] || "Tienes una mezcla de talentos única.";
    }

    function resetAndGoHome() {
        resultsScreen.classList.remove('active');
        quizScreen.classList.remove('active');
        startScreen.classList.add('active');
        if (chartInstance) {
            chartInstance.destroy();
        }
    }

    // --- EVENT LISTENERS ---
    startDetailedBtn.addEventListener('click', () => startQuiz('detailed'));
    startBriefBtn.addEventListener('click', () => startQuiz('brief'));
    restartBtn.addEventListener('click', resetAndGoHome);
    
    // El script de partículas puede ir aquí, sin cambios
    const canvas = document.getElementById('particle-canvas');
    if (canvas) {
        const ctx = canvas.getContext('2d');
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
        let particlesArray;
        
        function initParticles() {
            particlesArray = [];
            let num = (canvas.height * canvas.width) / 9000;
            for (let i = 0; i < num; i++) {
                let size = (Math.random() * 2) + 1; let x = (Math.random() * innerWidth); let y = (Math.random() * innerHeight);
                let dirX = (Math.random() * .4) - .2; let dirY = (Math.random() * .4) - .2;
                let color = `rgba(0, 255, 255, 0.1)`;
                particlesArray.push(new Particle(x, y, dirX, dirY, size, color));
            }
        }

        class Particle {
            constructor(x, y, dirX, dirY, size, color) { this.x = x; this.y = y; this.dirX = dirX; this.dirY = dirY; this.size = size; this.color = color; }
            draw() { ctx.beginPath(); ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false); ctx.fillStyle = this.color; ctx.fill(); }
            update() { if (this.x > canvas.width || this.x < 0) { this.dirX = -this.dirX; } if (this.y > canvas.height || this.y < 0) { this.dirY = -this.dirY; } this.x += this.dirX; this.y += this.dirY; this.draw(); }
        }

        function animateParticles() { requestAnimationFrame(animateParticles); ctx.clearRect(0, 0, innerWidth, innerHeight); particlesArray.forEach(p => p.update()); }
        window.addEventListener('resize', () => { canvas.width = innerWidth; canvas.height = innerHeight; initParticles(); });
        initParticles();
        animateParticles();
    }
});
