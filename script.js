// script.js
document.addEventListener('DOMContentLoaded', function() {
    // ===== VARIABLES GLOBALES =====
    let currentQuestion = 0;
    let score = 0;
    let userAnswers = [];
    
    // ===== DATOS DE LA APLICACIÓN =====
    const valores = [
        {
            id: 1,
            nombre: "Respeto",
            categoria: "social",
            color: "#4361ee",
            descripcion: "El respeto es la consideración y valoración hacia los demás, sus derechos, opiniones y propiedades.",
            ejemplos: ["Escuchar atentamente cuando otros hablan", "Tratar a todos con educación", "Respetar las diferencias"],
            importancia: "Fundamental para la convivencia armónica en sociedad."
        },
        {
            id: 2,
            nombre: "Responsabilidad",
            categoria: "personal",
            color: "#7209b7",
            descripcion: "Cumplir con nuestros deberes y obligaciones de manera consciente y comprometida.",
            ejemplos: ["Hacer las tareas a tiempo", "Cumplir promesas", "Asumir consecuencias de nuestros actos"],
            importancia: "Desarrolla la confianza y la autonomía personal."
        },
        {
            id: 3,
            nombre: "Honestidad",
            categoria: "moral",
            color: "#f72585",
            descripcion: "Actuar con sinceridad, transparencia y veracidad en todas nuestras acciones.",
            ejemplos: ["Decir la verdad siempre", "No tomar lo que no es nuestro", "Ser transparente en nuestras intenciones"],
            importancia: "Base de la confianza en las relaciones humanas."
        },
        {
            id: 4,
            nombre: "Solidaridad",
            categoria: "social",
            color: "#4cc9f0",
            descripcion: "Apoyar y ayudar a quienes lo necesitan, mostrando empatía y compromiso.",
            ejemplos: ["Ayudar a un compañero con dificultades", "Participar en actividades comunitarias", "Apoyar causas justas"],
            importancia: "Fortalecimiento del tejido social y sentido de comunidad."
        },
        {
            id: 5,
            nombre: "Perseverancia",
            categoria: "personal",
            color: "#f8961e",
            descripcion: "Mantener el esfuerzo y la constancia para alcanzar nuestros objetivos.",
            ejemplos: ["Seguir intentando ante las dificultades", "No rendirse fácilmente", "Mantener la disciplina"],
            importancia: "Clave para el éxito personal y profesional."
        },
        {
            id: 6,
            nombre: "Tolerancia",
            categoria: "social",
            color: "#2a9d8f",
            descripcion: "Aceptar y respetar las diferencias de opinión, cultura, religión y formas de vida.",
            ejemplos: ["Escuchar opiniones diferentes", "Respetar diversas culturas", "Aceptar que no todos piensan igual"],
            importancia: "Esencial para la convivencia en sociedades diversas."
        },
        {
            id: 7,
            nombre: "Empatía",
            categoria: "social",
            color: "#e9c46a",
            descripcion: "Capacidad de ponerse en el lugar del otro y comprender sus sentimientos.",
            ejemplos: ["Escuchar activamente", "Mostrar comprensión", "Ofrecer apoyo emocional"],
            importancia: "Mejora las relaciones interpersonales y reduce conflictos."
        },
        {
            id: 8,
            nombre: "Gratitud",
            categoria: "personal",
            color: "#e76f51",
            descripcion: "Reconocer y agradecer las cosas buenas que recibimos de los demás.",
            ejemplos: ["Dar las gracias", "Reconocer el esfuerzo ajeno", "Valorar lo que tenemos"],
            importancia: "Fomenta relaciones positivas y bienestar emocional."
        },
        {
            id: 9,
            nombre: "Humildad",
            categoria: "moral",
            color: "#2a9d8f",
            descripcion: "Reconocer nuestras limitaciones y virtudes sin soberbia ni falsa modestia.",
            ejemplos: ["Aceptar errores", "Reconocer el mérito ajeno", "Aprender de los demás"],
            importancia: "Permite el crecimiento personal y las relaciones auténticas."
        },
        {
            id: 10,
            nombre: "Paciencia",
            categoria: "personal",
            color: "#8ac926",
            descripcion: "Capacidad de esperar con calma y tolerar las dificultades sin quejas.",
            ejemplos: ["Esperar turno pacíficamente", "Mantener la calma en situaciones difíciles", "No desesperarse"],
            importancia: "Reduce el estrés y mejora la toma de decisiones."
        },
        {
            id: 11,
            nombre: "Justicia",
            categoria: "moral",
            color: "#118ab2",
            descripcion: "Actuar con equidad y dar a cada quien lo que le corresponde.",
            ejemplos: ["Tratar a todos por igual", "Defender derechos", "Ser imparcial en decisiones"],
            importancia: "Base para una sociedad equitativa y ordenada."
        },
        {
            id: 12,
            nombre: "Cooperación",
            categoria: "social",
            color: "#9b5de5",
            descripcion: "Trabajar en equipo para lograr objetivos comunes.",
            ejemplos: ["Colaborar en proyectos grupales", "Compartir recursos", "Apoyar el trabajo en equipo"],
            importancia: "Multiplica los resultados y fortalece las relaciones."
        }
    ];

    const quizQuestions = [
        {
            pregunta: "¿Qué valor demuestras cuando escuchas atentamente a un compañero que tiene una opinión diferente a la tuya?",
            opciones: [
                "Respeto",
                "Responsabilidad",
                "Honestidad",
                "Perseverancia"
            ],
            respuestaCorrecta: 0,
            explicacion: "El respeto implica valorar y considerar las opiniones de los demás, incluso cuando son diferentes a las nuestras."
        },
        {
            pregunta: "Si encuentras una cartera con dinero en la calle y decides buscar al dueño para devolvérsela, ¿qué valor estás practicando?",
            opciones: [
                "Solidaridad",
                "Honestidad",
                "Tolerancia",
                "Cooperación"
            ],
            respuestaCorrecta: 1,
            explicacion: "La honestidad consiste en actuar con integridad y devolver lo que no nos pertenece."
        },
        {
            pregunta: "Cuando continúas intentando resolver un problema difícil aunque te hayas equivocado varias veces, ¿qué valor demuestras?",
            opciones: [
                "Paciencia",
                "Perseverancia",
                "Gratitud",
                "Empatía"
            ],
            respuestaCorrecta: 1,
            explicacion: "La perseverancia es mantener el esfuerzo constante a pesar de las dificultades o fracasos."
        },
        {
            pregunta: "¿Qué valor practicas cuando ayudas a un compañero que está teniendo dificultades con una tarea escolar?",
            opciones: [
                "Responsabilidad",
                "Solidaridad",
                "Justicia",
                "Humildad"
            ],
            respuestaCorrecta: 1,
            explicacion: "La solidaridad implica apoyar y ayudar a quienes lo necesitan, mostrando empatía y compromiso."
        },
        {
            pregunta: "Si reconoces que te has equivocado y pides disculpas sinceramente, ¿qué valor estás demostrando?",
            opciones: [
                "Honestidad",
                "Humildad",
                "Respeto",
                "Tolerancia"
            ],
            respuestaCorrecta: 1,
            explicacion: "La humildad nos permite reconocer nuestros errores y aprender de ellos."
        }
    ];

    // ===== FUNCIONES DE NAVEGACIÓN =====
    function initNavigation() {
        // Navegación entre secciones
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = document.querySelectorAll('.section');
        
        navLinks.forEach(link => {
            link.addEventListener('click', function(e) {
                e.preventDefault();
                
                // Remover clase active de todos los enlaces y secciones
                navLinks.forEach(l => l.classList.remove('active'));
                sections.forEach(s => s.classList.remove('active'));
                
                // Agregar clase active al enlace clickeado
                this.classList.add('active');
                
                // Mostrar sección correspondiente
                const targetSection = this.getAttribute('data-section');
                document.getElementById(targetSection).classList.add('active');
                
                // Cerrar menú móvil si está abierto
                document.querySelector('.nav').classList.remove('active');
                document.querySelector('.menu-toggle').classList.remove('active');
            });
        });
        
        // Menú móvil
        const menuToggle = document.getElementById('menuToggle');
        const nav = document.querySelector('.nav');
        
        menuToggle.addEventListener('click', function() {
            nav.classList.toggle('active');
            this.classList.toggle('active');
        });
        
        // Botón "Comenzar Aprendizaje"
        document.getElementById('startLearning').addEventListener('click', function() {
            document.querySelector('.nav-link[data-section="valores"]').click();
        });
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN VALORES =====
    function initValoresSection() {
        const valuesContainer = document.getElementById('valuesContainer');
        const filterButtons = document.querySelectorAll('.filter-btn');
        
        // Cargar valores en la grid
        function loadValues(filter = 'all') {
            valuesContainer.innerHTML = '';
            
            const filteredValues = filter === 'all' 
                ? valores 
                : valores.filter(valor => valor.categoria === filter);
            
            filteredValues.forEach(valor => {
                const valueCard = document.createElement('div');
                valueCard.className = 'value-card';
                valueCard.innerHTML = `
                    <div class="value-header" style="background-color: ${valor.color}">
                        <i class="fas fa-${getValueIcon(valor.nombre)} fa-3x"></i>
                        <h3>${valor.nombre}</h3>
                    </div>
                    <div class="value-body">
                        <p>${valor.descripcion}</p>
                        <div class="value-tags">
                            <span class="value-tag" style="background-color: ${valor.color}20; color: ${valor.color}">
                                ${valor.categoria.charAt(0).toUpperCase() + valor.categoria.slice(1)}
                            </span>
                        </div>
                    </div>
                `;
                
                valueCard.addEventListener('click', () => openValueModal(valor));
                valuesContainer.appendChild(valueCard);
            });
        }
        
        // Filtrar valores
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                filterButtons.forEach(btn => btn.classList.remove('active'));
                this.classList.add('active');
                loadValues(this.getAttribute('data-filter'));
            });
        });
        
        // Cargar valores inicialmente
        loadValues();
    }
    
    function getValueIcon(valueName) {
        const icons = {
            'Respeto': 'handshake',
            'Responsabilidad': 'check-circle',
            'Honestidad': 'user-shield',
            'Solidaridad': 'hands-helping',
            'Perseverancia': 'trophy',
            'Tolerancia': 'users',
            'Empatía': 'heart',
            'Gratitud': 'thanks',
            'Humildad': 'user-friends',
            'Paciencia': 'clock',
            'Justicia': 'balance-scale',
            'Cooperación': 'people-carry'
        };
        return icons[valueName] || 'star';
    }
    
    function openValueModal(valor) {
        const modal = document.getElementById('valueModal');
        const modalBody = document.getElementById('modalBody');
        
        modalBody.innerHTML = `
            <div class="modal-header" style="background-color: ${valor.color}; color: white; padding: 2rem; text-align: center;">
                <i class="fas fa-${getValueIcon(valor.nombre)} fa-4x"></i>
                <h2>${valor.nombre}</h2>
            </div>
            <div class="modal-content" style="padding: 2rem;">
                <h3>Descripción</h3>
                <p>${valor.descripcion}</p>
                
                <h3>Importancia</h3>
                <p>${valor.importancia}</p>
                
                <h3>Ejemplos prácticos</h3>
                <ul>
                    ${valor.ejemplos.map(ejemplo => `<li>${ejemplo}</li>`).join('')}
                </ul>
                
                <div class="modal-actions" style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-primary" onclick="closeModal()">Cerrar</button>
                </div>
            </div>
        `;
        
        modal.style.display = 'flex';
    }
    
    function closeModal() {
        document.getElementById('valueModal').style.display = 'none';
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN ENSEÑANZAS =====
// En tu archivo script.js - FUNCIÓN CORREGIDA
function initEnsenanzasSection() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanels = document.querySelectorAll('.tab-panel');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const targetTab = this.getAttribute('data-tab');
            
            // Remover active de todos los botones y paneles
            tabButtons.forEach(btn => btn.classList.remove('active'));
            tabPanels.forEach(panel => panel.classList.remove('active'));
            
            // Agregar active al botón clickeado
            this.classList.add('active');
            
            // Mostrar panel correspondiente
            document.getElementById(targetTab).classList.add('active');
        });
    });
    
    // CORRECCIÓN: Manejar todos los botones de respuesta
    document.addEventListener('click', function(e) {
        if (e.target.classList.contains('show-answer-btn')) {
            const button = e.target;
            const answer = button.nextElementSibling;
            
            if (answer && answer.classList.contains('answer')) {
                // Alternar visibilidad
                const isVisible = answer.style.display === 'block';
                answer.style.display = isVisible ? 'none' : 'block';
                button.textContent = isVisible ? 'Ver respuesta sugerida' : 'Ocultar respuesta';
                
                // Agregar animación suave
                if (!isVisible) {
                    answer.style.opacity = '0';
                    answer.style.transform = 'translateY(-10px)';
                    
                    setTimeout(() => {
                        answer.style.opacity = '1';
                        answer.style.transform = 'translateY(0)';
                    }, 50);
                }
            }
        }
    });
   }

    // ===== FUNCIONALIDAD DE LA SECCIÓN EVALUACIÓN =====
    function initEvaluacionSection() {
        const quizContent = document.getElementById('quizContent');
        const quizResults = document.getElementById('quizResults');
        const totalQuestions = document.getElementById('totalQuestions');
        
        totalQuestions.textContent = quizQuestions.length;
        
        function loadQuestion() {
            if (currentQuestion >= quizQuestions.length) {
                showResults();
                return;
            }
            
            const question = quizQuestions[currentQuestion];
            quizContent.innerHTML = `
                <div class="question">
                    <h3>${question.pregunta}</h3>
                </div>
                <div class="options">
                    ${question.opciones.map((opcion, index) => `
                        <div class="option" data-index="${index}">
                            ${opcion}
                        </div>
                    `).join('')}
                </div>
                <div class="quiz-actions" style="margin-top: 2rem; text-align: center;">
                    <button class="btn btn-primary" id="nextQuestion" ${currentQuestion === quizQuestions.length - 1 ? 'style="display: none;"' : ''}>
                        Siguiente pregunta
                    </button>
                    <button class="btn btn-primary" id="showResults" ${currentQuestion < quizQuestions.length - 1 ? 'style="display: none;"' : ''}>
                        Ver resultados
                    </button>
                </div>
            `;
            
            updateProgress();
            
            // Agregar event listeners a las opciones
            document.querySelectorAll('.option').forEach(option => {
                option.addEventListener('click', function() {
                    document.querySelectorAll('.option').forEach(opt => opt.classList.remove('selected'));
                    this.classList.add('selected');
                    userAnswers[currentQuestion] = parseInt(this.getAttribute('data-index'));
                });
            });
            
            // Botón siguiente pregunta
            document.getElementById('nextQuestion')?.addEventListener('click', nextQuestion);
            document.getElementById('showResults')?.addEventListener('click', showResults);
        }
        
        function nextQuestion() {
            if (userAnswers[currentQuestion] === undefined) {
                alert('Por favor selecciona una respuesta antes de continuar.');
                return;
            }
            
            currentQuestion++;
            loadQuestion();
        }
        
        function showResults() {
            if (userAnswers[currentQuestion] === undefined && currentQuestion < quizQuestions.length) {
                alert('Por favor selecciona una respuesta antes de ver los resultados.');
                return;
            }
            
            // Calcular puntaje
            score = 0;
            quizQuestions.forEach((question, index) => {
                if (userAnswers[index] === question.respuestaCorrecta) {
                    score++;
                }
            });
            
            const percentage = Math.round((score / quizQuestions.length) * 100);
            
            quizContent.style.display = 'none';
            quizResults.style.display = 'block';
            quizResults.innerHTML = `
                <h3>Resultados del Quiz</h3>
                <div class="score-circle" style="width: 150px; height: 150px; border-radius: 50%; background: conic-gradient(var(--primary) ${percentage}%, var(--gray-light) 0); display: flex; align-items: center; justify-content: center; margin: 2rem auto; position: relative;">
                    <div style="width: 120px; height: 120px; background: white; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-direction: column;">
                        <span style="font-size: 2rem; font-weight: bold;">${percentage}%</span>
                        <span style="font-size: 0.8rem;">${score}/${quizQuestions.length}</span>
                    </div>
                </div>
                <p>${getResultMessage(percentage)}</p>
                <div class="results-actions" style="margin-top: 2rem;">
                    <button class="btn btn-primary" id="restartQuiz">Intentar de nuevo</button>
                </div>
            `;
            
            document.getElementById('restartQuiz').addEventListener('click', restartQuiz);
        }
        
        function getResultMessage(percentage) {
            if (percentage >= 90) return '¡Excelente! Demuestras un gran entendimiento de los valores.';
            if (percentage >= 70) return '¡Muy bien! Tienes un buen conocimiento de los valores.';
            if (percentage >= 50) return 'Bien, pero puedes mejorar. Sigue aprendiendo sobre los valores.';
            return 'No te rindas. Sigue practicando y aprendiendo sobre los valores.';
        }
        
        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            userAnswers = [];
            quizContent.style.display = 'block';
            quizResults.style.display = 'none';
            loadQuestion();
        }
        
        function updateProgress() {
            const progress = ((currentQuestion + 1) / quizQuestions.length) * 100;
            document.getElementById('quizProgress').style.width = `${progress}%`;
            document.getElementById('currentQuestion').textContent = currentQuestion + 1;
        }
        
        // Inicializar quiz
        loadQuestion();
    }

    // ===== FUNCIONALIDAD DE LA SECCIÓN JUEGOS =====
    function initJuegosSection() {
        const gameButtons = document.querySelectorAll('[data-game]');
        const gameArea = document.getElementById('gameArea');
        
        gameButtons.forEach(button => {
            button.addEventListener('click', function() {
                const gameType = this.getAttribute('data-game');
                loadGame(gameType);
            });
        });
        
        function loadGame(gameType) {
            switch(gameType) {
                case 'memory':
                    loadMemoryGame();
                    break;
                case 'sorting':
                    loadSortingGame();
                    break;
                case 'riddles':
                    loadRiddlesGame();
                    break;
            }
        }
        
        function loadMemoryGame() {
            gameArea.innerHTML = `
                <h3>Memoria de Valores</h3>
                <p>Encuentra las parejas de valores y sus definiciones.</p>
                <div class="memory-board" style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 10px; margin: 2rem 0;">
                    <!-- Las tarjetas se generarían dinámicamente -->
                </div>
                <p style="text-align: center; color: var(--gray);">¡Próximamente disponible!</p>
            `;
        }
        
        function loadSortingGame() {
            gameArea.innerHTML = `
                <h3>Clasifica los Valores</h3>
                <p>Arrastra cada valor a su categoría correspondiente.</p>
                <div class="sorting-game">
                    <!-- El juego de clasificación se implementaría aquí -->
                </div>
                <p style="text-align: center; color: var(--gray);">¡Próximamente disponible!</p>
            `;
        }
        
        function loadRiddlesGame() {
            gameArea.innerHTML = `
                <h3>Adivinanzas de Valores</h3>
                <p>Resuelve acertijos relacionados con valores.</p>
                <div class="riddles-game">
                    <!-- Las adivinanzas se mostrarían aquí -->
                </div>
                <p style="text-align: center; color: var(--gray);">¡Próximamente disponible!</p>
            `;
        }
    }

    // ===== ANIMACIONES Y EFECTOS =====
    function initAnimations() {
        // Animación de números en estadísticas
        const statNumbers = document.querySelectorAll('.stat-number');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumber(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        });
        
        statNumbers.forEach(stat => observer.observe(stat));
        
        function animateNumber(element) {
            const target = parseInt(element.getAttribute('data-target'));
            const duration = 2000;
            const step = target / (duration / 16);
            let current = 0;
            
            const timer = setInterval(() => {
                current += step;
                if (current >= target) {
                    element.textContent = target;
                    clearInterval(timer);
                } else {
                    element.textContent = Math.floor(current);
                }
            }, 16);
        }
        
        // Efectos hover en tarjetas
        const cards = document.querySelectorAll('.value-card, .feature-card, .game-card');
        cards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-5px)';
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0)';
            });
        });
    }

    // ===== INICIALIZACIÓN =====
    function init() {
        initNavigation();
        initValoresSection();
        initEnsenanzasSection();
        initEvaluacionSection();
        initJuegosSection();
        initAnimations();
        
        // Cerrar modal al hacer clic fuera
        document.getElementById('valueModal').addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
        
        // Cerrar modal con la tecla Escape
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape') {
                closeModal();
            }
        });
    }

    // ===== INICIAR APLICACIÓN =====
    init();
});

// Hacer la función closeModal disponible globalmente para los botones del modal
window.closeModal = function() {
    document.getElementById('valueModal').style.display = 'none';
};