// Menu Mobile Toggle
const navToggle = document.getElementById('navToggle');
const navMenu = document.getElementById('navMenu');

if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        navToggle.classList.toggle('active');
        
        // Atualizar atributo aria-label
        const isActive = navMenu.classList.contains('active');
        navToggle.setAttribute('aria-label', isActive ? 'Fechar menu' : 'Abrir menu');
    });
    
    // Fechar menu ao clicar em um link
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            navToggle.classList.remove('active');
            navToggle.setAttribute('aria-label', 'Abrir menu');
        });
    });
}

// Smooth Scroll para links internos
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        
        if (targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if (targetElement) {
            const headerOffset = 80;
            const elementPosition = targetElement.getBoundingClientRect().top;
            const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
            
            window.scrollTo({
                top: offsetPosition,
                behavior: 'smooth'
            });
        }
    });
});

// Formulário de Contato
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Coletar dados do formulário
        const formData = new FormData(this);
        const data = Object.fromEntries(formData.entries());
        
        // Validação simples
        if (!data.name || !data.email || !data.message) {
            alert('Por favor, preencha todos os campos.');
            return;
        }
        
        // Simulação de envio
        console.log('Dados do formulário:', data);
        
        // Mostrar mensagem de sucesso
        alert('Obrigado pelo seu contato! Em breve entraremos em contato.');
        
        // Limpar formulário
        this.reset();
        
        // Aqui você pode adicionar a lógica real de envio para um backend ou serviço de e-mail
    });
}

// Animação de scroll - Revelar elementos ao rolar
const revealElements = document.querySelectorAll('.feature-card, .testimonial-card, .about-content, .contact-content');

const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 150;
    
    revealElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        
        if (elementTop < windowHeight - elementVisible) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
};

// Adicionar estilos iniciais para animação
revealElements.forEach(element => {
    element.style.opacity = '0';
    element.style.transform = 'translateY(30px)';
    element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
});

window.addEventListener('scroll', revealOnScroll);
// Chamar uma vez no carregamento inicial
revealOnScroll();

// Header com sombra ao rolar
const header = document.querySelector('.header');

if (header) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            header.style.boxShadow = '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)';
        } else {
            header.style.boxShadow = '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)';
        }
    });
}

// Contador animado para estatísticas
const counters = document.querySelectorAll('.stat-number');
const speed = 200;

const animateCounters = () => {
    counters.forEach(counter => {
        const updateCount = () => {
            const target = counter.innerText.replace(/\D/g, ''); // Remove caracteres não numéricos
            const suffix = counter.innerText.replace(/[\d]/g, ''); // Mantém apenas sufixos como '+'
            
            if (!target) return;
            
            const count = +counter.getAttribute('data-count') || 0;
            const increment = target / speed;
            
            if (count < target) {
                counter.setAttribute('data-count', Math.ceil(count + increment));
                counter.innerText = Math.ceil(count + increment) + suffix;
                setTimeout(updateCount, 10);
            } else {
                counter.innerText = target + suffix;
            }
        };
        
        // Verificar se o elemento está visível
        const rect = counter.getBoundingClientRect();
        const isVisible = rect.top < window.innerHeight && rect.bottom >= 0;
        
        if (isVisible && !counter.getAttribute('data-animated')) {
            counter.setAttribute('data-animated', 'true');
            updateCount();
        }
    });
};

window.addEventListener('scroll', animateCounters);
// Chamar uma vez no carregamento
setTimeout(animateCounters, 500);

// Active Link na navegação
const sections = document.querySelectorAll('section[id]');

const highlightNavLink = () => {
    const scrollY = window.pageYOffset;
    
    sections.forEach(section => {
        const sectionHeight = section.offsetHeight;
        const sectionTop = section.offsetTop - 100;
        const sectionId = section.getAttribute('id');
        const correspondingNav = document.querySelector(`.nav-link[href="#${sectionId}"]`);
        
        if (correspondingNav) {
            if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
                correspondingNav.classList.add('active');
            } else {
                correspondingNav.classList.remove('active');
            }
        }
    });
};

window.addEventListener('scroll', highlightNavLink);

console.log('Landing Page carregada com sucesso! 🚀');
