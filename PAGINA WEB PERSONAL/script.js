// Menú desplegable
function toggleMenu() {
    document.getElementById("sideMenu").classList.toggle("open");
}
function closeMenu() {
    document.getElementById("sideMenu").classList.remove("open");
}

// Animación de texto al hacer scroll (magia)
const animatedTexts = document.querySelectorAll('.animate-text');
const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        } else {
            entry.target.classList.remove('visible');
        }
    });
});
animatedTexts.forEach(el => observer.observe(el));

// Barras de habilidades animadas con interacción mágica y contador
const bars = document.querySelectorAll('.bar');
bars.forEach(bar => {
    const percent = parseInt(bar.getAttribute('data-percent'));
    let interval;
    let current = 0;

    // Crear un elemento para mostrar el porcentaje numérico
    const counter = document.createElement('div');
    counter.classList.add('counter');
    counter.style.position = 'absolute';
    counter.style.top = '-30px';
    counter.style.width = '100%';
    counter.style.textAlign = 'center';
    counter.style.fontWeight = 'bold';
    bar.appendChild(counter);

    bar.addEventListener('mouseenter', () => {
        // Reinicia todas las barras y contadores
        bars.forEach(b => {
            b.style.setProperty('height', "0%");
            const c = b.querySelector('.counter');
            if (c) c.textContent = "0%";
        });

        current = 0;
        clearInterval(interval);
        interval = setInterval(() => {
            if (current >= percent) {
                clearInterval(interval);
            } else {
                current++;
                bar.style.setProperty('height', current + "%");
                bar.style.setProperty('--height', current + "%");
                counter.textContent = current + "%";
            }
        }, 20); // velocidad de subida mágica
    });

    bar.addEventListener('mouseleave', () => {
        clearInterval(interval);
        let down = current;
        interval = setInterval(() => {
            if (down <= 0) {
                clearInterval(interval);
            } else {
                down--;
                bar.style.setProperty('height', down + "%");
                bar.style.setProperty('--height', down + "%");
                counter.textContent = down + "%";
            }
        }, 20); // velocidad de bajada mágica
    });
});

// Alternar tema oscuro/claro
function toggleTheme() {
    const body = document.body;
    const icon = document.getElementById("themeIcon");
    const header = document.querySelector("header");

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {
        icon.textContent = "☀️";
        header.style.backgroundImage = "url('imagenes/Ciudad moderna oscuro.png')";
    } else {
        icon.textContent = "🌙";
        header.style.backgroundImage = "url('imagenes/Ciudad moderna clara.png')";
    }
}
// Establecer imagen clara al cargar la página
document.querySelector("header").style.backgroundImage = "url('imagenes/Ciudad moderna clara.png')";