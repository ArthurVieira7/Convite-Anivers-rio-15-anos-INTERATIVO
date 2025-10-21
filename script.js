// Configura a data do evento (25 de novembro de 2023)
const eventDate = new Date('November 15, 2025 20:00:00').getTime();

// Atualiza a contagem regressiva a cada segundo
const countdownFunction = setInterval(function() {
    // Obtém a data e hora atual
    const now = new Date().getTime();
    
    // Encontra a distância entre agora e a data do evento
    const distance = eventDate - now;
    
    // Cálculos de tempo para dias, horas, minutos e segundos
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);
    
    // Exibe o resultado nos elementos com id correspondente
    document.getElementById("days").innerHTML = formatTime(days);
    document.getElementById("hours").innerHTML = formatTime(hours);
    document.getElementById("minutes").innerHTML = formatTime(minutes);
    document.getElementById("seconds").innerHTML = formatTime(seconds);
    
    // Se a contagem regressiva terminar, exibe uma mensagem
    if (distance < 0) {
        clearInterval(countdownFunction);
        document.querySelector(".countdown-container").innerHTML = "<h3>A festa já começou!</h3>";
    }
}, 1000);

// Função para formatar o tempo (adiciona zero à esquerda se necessário)
function formatTime(time) {
    return time < 10 ? `0${time}` : time;
}

// Adiciona efeitos de interação aos botões
document.querySelectorAll('.action-button').forEach(button => {
    button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-5px)';
    });
    
    button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0)';
    });
});

// Adiciona efeito de confete ao clicar no número 15
document.querySelector('.age-number').addEventListener('click', function() {
    createConfetti();
});

// Função para criar efeito de confete
function createConfetti() {
    const colors = ['#4a90e2', '#87ceeb', '#b3d9ff', '#add8e6', '#e6f2ff'];
    const confettiCount = 100;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.className = 'confetti';
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.animationDuration = (Math.random() * 3 + 2) + 's';
        confetti.style.opacity = Math.random() * 0.5 + 0.5;
        confetti.style.width = Math.random() * 10 + 5 + 'px';
        confetti.style.height = Math.random() * 10 + 5 + 'px';
        
        document.body.appendChild(confetti);
        
        // Remove o confetti após a animação
        setTimeout(() => {
            confetti.remove();
        }, 5000);
    }
}

// Adiciona estilo CSS para o confetti
const style = document.createElement('style');
style.textContent = `
    .confetti {
        position: fixed;
        top: -10px;
        width: 10px;
        height: 10px;
        opacity: 0.7;
        animation: fall linear forwards;
        z-index: 1000;
        pointer-events: none;
    }
    
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
        }
    }
`;
document.head.appendChild(style);

// Efeito de digitação no subtítulo
const subtitle = document.querySelector('.subtitle');
const originalText = subtitle.textContent;
subtitle.textContent = '';

let i = 0;
const typeWriter = () => {
    if (i < originalText.length) {
        subtitle.textContent += originalText.charAt(i);
        i++;
        setTimeout(typeWriter, 50);
    }
};

// Inicia o efeito de digitação quando a página carrega
window.addEventListener('load', () => {
    setTimeout(typeWriter, 1000);
});