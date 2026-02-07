// Esperar a que el DOM esté completamente cargado
document.addEventListener('DOMContentLoaded', function() {
    // Elementos del DOM
    const botonSi = document.getElementById('si');
    const botonNo = document.getElementById('no');
    const mensajeSecreto = document.getElementById('mensajeSecreto');
    const corazonesFlotantes = document.querySelector('.corazones-flotantes');
    
    // Corazones flotantes
    function crearCorazonFlotante() {
        const corazon = document.createElement('div');
        corazon.classList.add('corazon-flotante');
        corazon.innerHTML = '❤';
        
        // Posición aleatoria
        const posX = Math.random() * 100;
        const tamaño = Math.random() * 30 + 20;
        const duracion = Math.random() * 5 + 5;
        const delay = Math.random() * 5;
        
        corazon.style.left = posX + 'vw';
        corazon.style.fontSize = tamaño + 'px';
        corazon.style.animationDuration = duracion + 's';
        corazon.style.animationDelay = delay + 's';
        
        // Color aleatorio entre tonos rosas y rojos
        const colores = ['#ff4d8d', '#ff6b9d', '#ff9ec0', '#ffcce0', '#ff3366'];
        const colorAleatorio = colores[Math.floor(Math.random() * colores.length)];
        corazon.style.color = colorAleatorio;
        
        corazonesFlotantes.appendChild(corazon);
        
        // Eliminar después de la animación
        setTimeout(() => {
            corazon.remove();
        }, (duracion + delay) * 1000);
    }
    
    // Crear corazones flotantes periódicamente
    setInterval(crearCorazonFlotante, 300);
    
    // Crear algunos corazones al inicio
    for (let i = 0; i < 15; i++) {
        setTimeout(() => crearCorazonFlotante(), i * 200);
    }
    
    // Botón SÍ
    botonSi.addEventListener('click', function() {
        // Mostrar mensaje secreto con animación
        mensajeSecreto.style.display = 'block';
        
        // Efecto de confeti
        for (let i = 0; i < 50; i++) {
            setTimeout(() => {
                const confeti = document.createElement('div');
                confeti.innerHTML = '✨';
                confeti.style.position = 'fixed';
                confeti.style.fontSize = Math.random() * 20 + 10 + 'px';
                confeti.style.left = Math.random() * 100 + 'vw';
                confeti.style.top = '-50px';
                confeti.style.zIndex = '9999';
                confeti.style.color = ['#ff4d8d', '#ffcc00', '#66ff66', '#6699ff'][Math.floor(Math.random() * 4)];
                confeti.style.opacity = '0.9';
                confeti.style.pointerEvents = 'none';
                
                document.body.appendChild(confeti);
                
                // Animación de caída
                const animacion = confeti.animate([
                    { transform: 'translateY(0) rotate(0deg)', opacity: 1 },
                    { transform: `translateY(${window.innerHeight + 100}px) rotate(${Math.random() * 360}deg)`, opacity: 0 }
                ], {
                    duration: Math.random() * 3000 + 2000,
                    easing: 'cubic-bezier(0.215, 0.61, 0.355, 1)'
                });
                
                // Eliminar después de la animación
                animacion.onfinish = () => confeti.remove();
            }, i * 100);
        }
        
        // Ocultar botones
        botonSi.style.display = 'none';
        botonNo.style.display = 'none';
        
        // Reproducir sonido de éxito (si está permitido)
        try {
            const audio = new Audio('https://assets.mixkit.co/sfx/preview/mixkit-happy-crowd-laugh-464.mp3');
            audio.volume = 0.3;
            audio.play();
        } catch(e) {
            console.log("No se pudo reproducir el audio");
        }
    });
    
    // Botón NO (huye)
    botonNo.addEventListener('mouseover', function() {
        // Mover el botón a una posición aleatoria
        const anchoVentana = window.innerWidth - this.offsetWidth;
        const altoVentana = window.innerHeight - this.offsetHeight;
        
        const nuevaX = Math.random() * anchoVentana;
        const nuevaY = Math.random() * altoVentana;
        
        // Aplicar transición suave
        this.style.transition = 'left 0.5s ease-out, top 0.5s ease-out';
        this.style.position = 'fixed';
        this.style.left = nuevaX + 'px';
        this.style.top = nuevaY + 'px';
        
        // Efecto visual de rechazo
        this.style.background = 'linear-gradient(to right, #ff6666, #ff9999)';
        this.style.color = 'white';
        
        // Crear corazón roto que cae
        const corazonRoto = document.createElement('div');
        corazonRoto.innerHTML = '💔';
        corazonRoto.style.position = 'fixed';
        corazonRoto.style.fontSize = '30px';
        corazonRoto.style.left = (nuevaX + this.offsetWidth/2) + 'px';
        corazonRoto.style.top = (nuevaY + this.offsetHeight/2) + 'px';
        corazonRoto.style.zIndex = '9999';
        corazonRoto.style.pointerEvents = 'none';
        
        document.body.appendChild(corazonRoto);
        
        // Animación de caída del corazón roto
        const animacion = corazonRoto.animate([
            { transform: 'translateY(0) scale(1)', opacity: 1 },
            { transform: 'translateY(100px) scale(0.5)', opacity: 0 }
        ], {
            duration: 1500,
            easing: 'cubic-bezier(0.55, 0.085, 0.68, 0.53)'
        });
        
        // Eliminar después de la animación
        animacion.onfinish = () => corazonRoto.remove();
        
        // Sonido de rechazo (opcional)
        try {
           
        } catch(e) {
            
        }
    });
    
    // Efecto adicional al hacer clic en el botón NO (por si acaso)
    botonNo.addEventListener('click', function() {
        // Moverlo de nuevo
        const anchoVentana = window.innerWidth - this.offsetWidth;
        const altoVentana = window.innerHeight - this.offsetHeight;
        
        const nuevaX = Math.random() * anchoVentana;
        const nuevaY = Math.random() * altoVentana;
        
        this.style.left = nuevaX + 'px';
        this.style.top = nuevaY + 'px';
        
        // Mensaje persuasivo
        const mensajes = [
            "No"
        ];
        
        const mensajeAleatorio = mensajes[Math.floor(Math.random() * mensajes.length)];
        this.innerHTML = `<i class="fas fa-heart-broken"></i> ${mensajeAleatorio} <i class="fas fa-heart-broken"></i>`;
        
        // Restaurar el texto después de un tiempo
        setTimeout(() => {
            this.innerHTML = '<i class="fas fa-heart-broken"></i> No <i class="fas fa-heart-broken"></i>';
        }, 2000);
    });
    
    // Efecto al pasar el ratón sobre el botón SÍ
    botonSi.addEventListener('mouseover', function() {
        this.style.transform = 'scale(1.05)';
    });
    
    botonSi.addEventListener('mouseout', function() {
        this.style.transform = 'scale(1)';
    });
});