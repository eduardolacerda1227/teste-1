// Função para rolar até o formulário
function scrollToForm() {
    document.getElementById('contato').scrollIntoView({ behavior: 'smooth' });
}

// Função para validar email
function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email);
}

// Função para validar telefone
function validarTelefone(telefone) {
    const regex = /^[\d\s\-\(\)]{10,}$/;
    return regex.test(telefone.replace(/\D/g, ''));
}

// Tratamento do formulário
document.getElementById('formContato').addEventListener('submit', function(e) {
    e.preventDefault();

    // Capturar dados
    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const servico = document.getElementById('servico').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Validações
    if (!nome) {
        alert('Por favor, insira seu nome');
        return;
    }

    if (!validarEmail(email)) {
        alert('Por favor, insira um email válido');
        return;
    }

    if (!validarTelefone(telefone)) {
        alert('Por favor, insira um telefone válido (mínimo 10 dígitos)');
        return;
    }

    if (!mensagem) {
        alert('Por favor, descreva seu projeto');
        return;
    }

    // Preparar dados para envio
    const dadosLead = {
        nome: nome,
        email: email,
        telefone: telefone,
        servico: servico || 'Não especificado',
        mensagem: mensagem,
        data: new Date().toLocaleString('pt-BR')
    };

    // Aqui você pode enviar para um servidor/API
    console.log('Lead capturado:', dadosLead);

    // Armazenar no localStorage como exemplo
    let leads = JSON.parse(localStorage.getItem('leads')) || [];
    leads.push(dadosLead);
    localStorage.setItem('leads', JSON.stringify(leads));

    // Exibir mensagem de sucesso
    const formContato = document.getElementById('formContato');
    const msgSucesso = document.getElementById('mensagemSucesso');
    
    formContato.style.display = 'none';
    msgSucesso.style.display = 'block';

    // Limpar formulário
    this.reset();

    // Reaparecer formulário após 3 segundos
    setTimeout(() => {
        msgSucesso.style.display = 'none';
        formContato.style.display = 'block';
    }, 3000);
});

// Adicionar animação ao scrollar
window.addEventListener('scroll', function() {
    const cards = document.querySelectorAll('.servico-card, .stat-item, .galeria-item');
    
    cards.forEach(card => {
        const rect = card.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom > 0;
        
        if (isVisible) {
            card.style.opacity = '1';
        }
    });
});

// Formatar telefone enquanto digita
document.getElementById('telefone').addEventListener('input', function(e) {
    let valor = e.target.value.replace(/\D/g, '');
    
    if (valor.length > 11) {
        valor = valor.slice(0, 11);
    }
    
    if (valor.length > 7) {
        valor = valor.slice(0, 7) + '-' + valor.slice(7);
    }
    
    if (valor.length > 3) {
        valor = '(' + valor.slice(0, 2) + ') ' + valor.slice(2);
    }
    
    e.target.value = valor;
});

// Mensagem no console
console.log('Landing Page da ConstrutoraPRO carregada com sucesso!');
console.log('Leads armazenados:', JSON.parse(localStorage.getItem('leads')) || []);

// ========== GRÁFICOS COM CHART.JS ==========

// Inicializar gráficos quando o DOM está pronto
document.addEventListener('DOMContentLoaded', function() {
    initCharts();
});

function initCharts() {
    // Gráfico 1: Distribuição por Região
    const chartRegioes = document.getElementById('chartRegioes');
    if (chartRegioes) {
        new Chart(chartRegioes, {
            type: 'doughnut',
            data: {
                labels: ['Sudeste', 'Sul', 'Nordeste', 'Centro-Oeste', 'Norte'],
                datasets: [{
                    data: [45, 20, 18, 12, 5],
                    backgroundColor: [
                        '#e74c3c',
                        '#3498db',
                        '#2ecc71',
                        '#f39c12',
                        '#020202'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: { size: 12 },
                            padding: 15
                        }
                    }
                }
            }
        });
    }

    // Gráfico 2: Profissionais por Especialidade
    const chartEspecialidade = document.getElementById('chartEspecialidade');
    if (chartEspecialidade) {
        new Chart(chartEspecialidade, {
            type: 'pie',
            data: {
                labels: ['Eng. Civil', 'Eng. Elétrica', 'Eng. Mecânica', 'Arquitetura', 'Outras'],
                datasets: [{
                    data: [35, 25, 20, 12, 8],
                    backgroundColor: [
                        '#3498db',
                        '#e74c3c',
                        '#2ecc71',
                        '#f39c12',
                        '#95a5a6'
                    ],
                    borderColor: '#fff',
                    borderWidth: 2
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: {
                            font: { size: 12 },
                            padding: 15
                        }
                    }
                }
            }
        });
    }

    // Gráfico 3: Top 5 Estados
    const chartEstados = document.getElementById('chartEstados');
    if (chartEstados) {
        new Chart(chartEstados, {
            type: 'bar',
            data: {
                labels: ['SP', 'RJ', 'MG', 'RS', 'BA'],
                datasets: [{
                    label: 'Profissionais Ativos',
                    data: [280000, 150000, 120000, 95000, 85000],
                    backgroundColor: [
                        '#e74c3c',
                        '#3498db',
                        '#2ecc71',
                        '#f39c12',
                        '#9b59b6'
                    ],
                    borderRadius: 5,
                    borderSkipped: false
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: false
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            callback: function(value) {
                                return value.toLocaleString('pt-BR');
                            }
                        }
                    }
                }
            }
        });
    }

    // Gráfico 4: Crescimento Anual
    const chartCrescimento = document.getElementById('chartCrescimento');
    if (chartCrescimento) {
        new Chart(chartCrescimento, {
            type: 'line',
            data: {
                labels: ['2019', '2020', '2021', '2022', '2023', '2024', '2025'],
                datasets: [{
                    label: 'Profissionais Registrados',
                    data: [920000, 960000, 1010000, 1065000, 1120000, 1155000, 1191219],
                    borderColor: '#e74c3c',
                    backgroundColor: 'rgba(231, 76, 60, 0.1)',
                    tension: 0.4,
                    fill: true,
                    borderWidth: 3,
                    pointBackgroundColor: '#e74c3c',
                    pointBorderColor: '#fff',
                    pointBorderWidth: 2,
                    pointRadius: 6
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        labels: {
                            font: { size: 12 },
                            padding: 15
                        }
                    }
                },
                scales: {
                    y: {
                        beginAtZero: false,
                        ticks: {
                            callback: function(value) {
                                return (value / 1000).toFixed(0) + 'k';
                            }
                        }
                    }
                }
            }
        });
    }
}
let currentSlideIndex = 0;
let carouselAutoplayInterval;

function showSlide(index) {
    const slides = document.querySelectorAll('.carousel-slide');
    const dots = document.querySelectorAll('.dot');
    
    if (index >= slides.length) currentSlideIndex = 0;
    if (index < 0) currentSlideIndex = slides.length - 1;
    
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[currentSlideIndex].classList.add('active');
    dots[currentSlideIndex].classList.add('active');
}

function moveSlide(n) {
    clearInterval(carouselAutoplayInterval);
    currentSlideIndex += n;
    showSlide(currentSlideIndex);
    startAutoplay();
}

function currentSlide(n) {
    clearInterval(carouselAutoplayInterval);
    currentSlideIndex = n;
    showSlide(currentSlideIndex);
    startAutoplay();
}

function autoplay() {
    currentSlideIndex++;
    showSlide(currentSlideIndex);
}

function startAutoplay() {
    carouselAutoplayInterval = setInterval(autoplay, 5000); // Muda a cada 5 segundos
}

// Inicializar carrossel
if (document.querySelector('.carousel-wrapper')) {
    showSlide(currentSlideIndex);
    startAutoplay();
}
