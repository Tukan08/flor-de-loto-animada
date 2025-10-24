// Elementos del DOM
const toggleButton = document.getElementById('toggleAnimation');
const colorButton = document.getElementById('changeColor');
const lotusContainer = document.querySelector('.lotus-container');

// Estado de la animación
let isPaused = false;

// Colores disponibles
const colors = ['color-pink', 'color-purple', 'color-blue', 'color-white'];
let currentColorIndex = 0;

// Función para pausar/reanudar animación
toggleButton.addEventListener('click', () => {
    isPaused = !isPaused;
    
    if (isPaused) {
        lotusContainer.classList.add('paused');
        toggleButton.textContent = 'Reanudar Animación';
    } else {
        lotusContainer.classList.remove('paused');
        toggleButton.textContent = 'Pausar Animación';
    }
});

// Función para cambiar el color de la flor
colorButton.addEventListener('click', () => {
    // Remover clase de color actual
    colors.forEach(color => {
        lotusContainer.classList.remove(color);
    });
    
    // Cambiar al siguiente color
    currentColorIndex = (currentColorIndex + 1) % colors.length;
    lotusContainer.classList.add(colors[currentColorIndex]);
    
    // Efecto visual al cambiar
    colorButton.style.transform = 'scale(0.95)';
    setTimeout(() => {
        colorButton.style.transform = 'scale(1)';
    }, 100);
});

// Inicializar con el primer color
lotusContainer.classList.add(colors[0]);

// Efecto de partículas (opcional)
function createParticle() {
    const particle = document.createElement('div');
    particle.style.position = 'absolute';
    particle.style.width = '5px';
    particle.style.height = '5px';
    particle.style.background = 'rgba(255, 255, 255, 0.6)';
    particle.style.borderRadius = '50%';
    particle.style.pointerEvents = 'none';
    particle.style.left = Math.random() * 100 + '%';
    particle.style.top = '-10px';
    particle.style.animation = 'fall 5s linear';
    
    document.body.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
    }, 5000);
}

// Crear partículas periódicamente
setInterval(createParticle, 300);

// Añadir la animación de caída a las partículas
const style = document.createElement('style');
style.textContent = `
    @keyframes fall {
        to {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Mensaje de bienvenida en la consola
console.log('🌸 Flor de Loto Animada 🌸');
console.log('Controles disponibles:');
console.log('- Pausar/Reanudar: Detén o continúa las animaciones');
console.log('- Cambiar Color: Alterna entre diferentes colores de pétalos');
