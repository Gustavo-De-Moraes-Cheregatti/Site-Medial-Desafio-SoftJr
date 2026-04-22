// Funcionamento do menu hamburguer

// Mostra quando clica
function showsidebar() {
    const sidebar =document.querySelector('.menu_hamburguer')
    sidebar.style.display = 'flex'
}

// Esconde quando clica
function hideSidebar() {
    const sidebar =document.querySelector('.menu_hamburguer')
    sidebar.style.display = 'none'
}

const track = document.querySelector('.carousel-track');
const slides = Array.from(track.children);
let startX = 0;
let currentTranslate = 0;
let prevTranslate = 0;
let currentIndex = 0;

// Eventos de toque para Mobile
track.addEventListener('touchstart', touchStart);
track.addEventListener('touchmove', touchMove);
track.addEventListener('touchend', touchEnd);


// Carrossel arrastável
function touchStart(event) {
  startX = event.touches[0].clientX;
  track.style.transition = 'none';
}

function touchMove(event) {
  const currentX = event.touches[0].clientX;
  const diffX = currentX - startX;
  currentTranslate = prevTranslate + diffX;
  
  // Aplica o movimento em tempo real
  track.style.transform = `translateX(${currentTranslate}px)`;
}

function touchEnd() {
  track.style.transition = 'transform 0.3s ease-out';
  const movedBy = currentTranslate - prevTranslate;

  // Se arrastar mais de 100px, muda de slide
  if (movedBy < -100 && currentIndex < slides.length - 1) {
    currentIndex += 1;
  }
  if (movedBy > 100 && currentIndex > 0) {
    currentIndex -= 1;
  }

  setPositionByIndex();
}

function setPositionByIndex() {
  currentTranslate = currentIndex * -track.offsetWidth;
  prevTranslate = currentTranslate;
  track.style.transform = `translateX(${currentTranslate}px)`;
}
