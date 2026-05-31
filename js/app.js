// app.js — Interactividad mínima para la página de Lady Gaga
// - Scroll suave al hacer clic en el menú
// - Efecto al presionar el botón hero
// - Mensaje en consola

console.log("Lady Gaga Fan Page cargada correctamente");

// Scroll suave para enlaces de navegación
document.addEventListener('DOMContentLoaded', function(){
  const links = document.querySelectorAll('.nav__link');
  links.forEach(link => {
    link.addEventListener('click', function(e){
      e.preventDefault();
      const targetId = this.getAttribute('href').slice(1);
      const target = document.getElementById(targetId);
      if(target){
        target.scrollIntoView({behavior:'smooth', block:'start'});
      }
    });
  });

  // Efecto pequeño al presionar el botón hero
  const exploreBtn = document.getElementById('exploreBtn');
  if(exploreBtn){
    exploreBtn.addEventListener('click', function(){
      this.classList.add('btn--pressed');
      // animación breve
      setTimeout(()=> this.classList.remove('btn--pressed'), 200);
      // llevar al contenido de biografía
      const bio = document.getElementById('bio');
      if(bio){ bio.scrollIntoView({behavior:'smooth', block:'start'}); }
    });
  }
});
