// ===== HAMBURGUESA =====
const hamburger = document.querySelector('.hamburger');
const mobileMenu = document.querySelector('.mobile-menu');

if(hamburger && mobileMenu){
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
  });
}

// ===== FADE-IN CON GSAP =====
if(typeof gsap !== 'undefined' && document.querySelectorAll('.fade-in').length > 0){
  gsap.utils.toArray('.fade-in').forEach(elem => {
    gsap.from(elem, {
      opacity: 0,
      y: 50,
      duration: 1,
      scrollTrigger: {
        trigger: elem,
        start: "top 80%",
        toggleActions: "play none none none"
      }
    });
  });
}

// ===== MODO OSCURO =====
const btnModo = document.getElementById('modoOscuro');
const body = document.body;

// Cargar modo oscuro persistente
if(localStorage.getItem('modoOscuro') === 'true') {
  body.classList.add('dark');
}

if(btnModo){
  btnModo.addEventListener('click', () => {
    body.classList.toggle('dark');
    localStorage.setItem('modoOscuro', body.classList.contains('dark'));
  });
}

// ===== FORMULARIO CONTACTO =====
const formContacto = document.getElementById('contacto-form');
if(formContacto){
  formContacto.addEventListener('submit', function(e){
    e.preventDefault();
    alert("✅ ¡Gracias por tu mensaje! Te responderemos pronto.");
    this.reset();
  });
}

// ===== FORMULARIO VOLUNTARIADO =====
const formVoluntariado = document.getElementById('voluntariadoForm');
if(formVoluntariado){
  formVoluntariado.addEventListener('submit', function(e){
    e.preventDefault();
    const edadInput = document.getElementById('edad');
    const edad = edadInput ? parseInt(edadInput.value) : 0;
    let mensaje = '';
    if(edad >= 18){
      mensaje = '🎉 ¡Felicidades! Cumples con los requisitos para ser voluntario. Pronto te contactaremos.';
    } else {
      mensaje = '🙏 Gracias por tu interés. Actualmente los programas están dirigidos a mayores de edad.';
    }
    alert(mensaje);
    this.reset();
  });
}
