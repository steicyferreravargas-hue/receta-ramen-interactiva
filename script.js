const recipeSteps = [
  {
    time: 0,
    title: "Bienvenido a la cocina",
    type: "Preparación",
    description: "Alista tus utensilios y sumérgete en el arte del Tonkotsu tradicional. La clave del éxito radica en la paciencia y el fuego lento.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
    ingredient: {
      name: "Agua Filtrada y Huesos",
      amount: "2 kg de huesos de cerdo + 4 litros de agua",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=150&q=80"
    }
  },
  {
    time: 15,
    title: "Blanqueado de los Huesos",
    type: "Paso 1",
    description: "Hierve los huesos a fuego alto durante 10 minutos para eliminar impurezas. Desecha el agua y lava muy bien los huesos bajo el grifo.",
    image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=800&q=80",
    ingredient: {
      name: "Huesos de Cerdo Limpios",
      amount: "2 kg (fémur y articulaciones)",
      image: "https://images.unsplash.com/photo-1544025162-d76694265947?w=150&q=80"
    }
  },
  {
    time: 30,
    title: "El Caldo Concentrado",
    type: "Paso 2",
    description: "Cubre nuevamente los huesos con agua limpia. Agrega cebolla, jengibre y ajo. Mantén un hervor intenso durante un mínimo de 8 a 12 horas.",
    image: "https://images.unsplash.com/photo-1603105037880-880cd4edfb0d?w=800&q=80",
    ingredient: {
      name: "Aromáticos",
      amount: "1 cebolla, 50g jengibre, 1 cabeza de ajo",
      image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=150&q=80"
    }
  },
  {
    time: 45,
    title: "Preparación del Chashu (Panceta)",
    type: "Paso 3",
    description: "Enrolla la panceta de cerdo y dórala. Simmeréala en salsa de soya, mirin, sake y azúcar hasta que quede extremadamente tierna.",
    image: "https://images.unsplash.com/photo-1514944288352-fffac99f0bdf?w=800&q=80",
    ingredient: {
      name: "Panceta de Cerdo & Tare",
      amount: "800g panceta + 100ml Soya y Mirin",
      image: "https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=150&q=80"
    }
  },
  {
    time: 60,
    title: "Cocción de los Fideos Ramen",
    type: "Paso 4",
    description: "Hierve fideos frescos en abundante agua sin sal durante solo 1 a 2 minutos para mantener una textura 'al dente' perfecta.",
    image: "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?w=800&q=80",
    ingredient: {
      name: "Fideos Alcalinos Frescos",
      amount: "4 porciones (120g por persona)",
      image: "https://images.unsplash.com/photo-1612927601601-6638404737ce?w=150&q=80"
    }
  },
  {
    time: 75,
    title: "Emplatado y Servido",
    type: "Paso Final",
    description: "Vierte la base de salsa (Tare) en el tazón, añade el caldo emulsionado caliente, sirve los fideos y corona con panceta, huevo marinado y cebollín.",
    image: "https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=800&q=80",
    ingredient: {
      name: "Toppings Finales",
      amount: "Ajitsuke Tamago (Huevo) + Cebollín",
      image: "https://images.unsplash.com/photo-1525351484163-7529414344d8?w=150&q=80"
    }
  }
];

// Elementos DOM
const audio = document.getElementById('bg-music');
const btnPlayPause = document.getElementById('btn-play-pause');
const playIcon = document.getElementById('play-icon');
const playText = document.getElementById('play-text');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const progressFill = document.getElementById('progress-fill');
const progressContainer = document.getElementById('progress-container');
const timelineList = document.getElementById('timeline-list');

const stepImage = document.getElementById('step-image');
const stepTypeBadge = document.getElementById('step-type-badge');
const stepCounter = document.getElementById('step-counter');
const stepTitle = document.getElementById('step-title');
const stepDescription = document.getElementById('step-description');
const ingredientImg = document.getElementById('ingredient-img');
const ingredientName = document.getElementById('ingredient-name');
const ingredientAmount = document.getElementById('ingredient-amount');

const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');

let currentIndex = 0;

// Inicialización de la aplicación
function initApp() {
  renderTimeline();
  updateStepUI(0);

  audio.addEventListener('loadedmetadata', () => {
    totalTimeEl.textContent = formatTime(audio.duration);
  });
}

function renderTimeline() {
  timelineList.innerHTML = '';
  recipeSteps.forEach((step, index) => {
    const li = document.createElement('li');
    li.className = `timeline-item ${index === 0 ? 'active' : ''}`;
    li.textContent = `${index + 1}. ${step.title}`;
    li.addEventListener('click', () => userNavigateToStep(index));
    timelineList.appendChild(li);
  });
}

// Actualiza los componentes de texto e imágenes en la interfaz
function updateStepUI(index) {
  currentIndex = index;
  const item = recipeSteps[currentIndex];

  stepImage.src = item.image;
  stepImage.alt = item.title;
  stepTypeBadge.textContent = item.type;
  stepCounter.textContent = `Paso ${currentIndex + 1} de ${recipeSteps.length}`;
  stepTitle.textContent = item.title;
  stepDescription.textContent = item.description;

  ingredientImg.src = item.ingredient.image;
  ingredientImg.alt = item.ingredient.name;
  ingredientName.textContent = item.ingredient.name;
  ingredientAmount.textContent = item.ingredient.amount;

  const items = timelineList.querySelectorAll('.timeline-item');
  items.forEach((el, idx) => {
    el.classList.toggle('active', idx === currentIndex);
  });
}

// Control Play/Pause
btnPlayPause.addEventListener('click', () => {
  if (audio.paused) {
    audio.play();
    playIcon.textContent = '⏸';
    playText.textContent = 'Pausar Receta';
  } else {
    audio.pause();
    playIcon.textContent = '▶';
    playText.textContent = 'Continuar Receta';
  }
});

// Sincronización Automática
// SOLO cambia el paso automáticamente si la música SE ESTÁ REPRODUCIENDO
audio.addEventListener('timeupdate', () => {
  const currentTime = audio.currentTime;
  currentTimeEl.textContent = formatTime(currentTime);

  if (audio.duration) {
    const progressPercent = (currentTime / audio.duration) * 100;
    progressFill.style.width = `${progressPercent}%`;
  }

  // Evalúa el tiempo solo si la música no está pausada
  if (!audio.paused) {
    for (let i = recipeSteps.length - 1; i >= 0; i--) {
      if (currentTime >= recipeSteps[i].time) {
        if (currentIndex !== i) {
          updateStepUI(i);
        }
        break;
      }
    }
  }
});

// Manejo de Navegación Manual (Sincronizado vs Independiente)
function userNavigateToStep(index) {
  if (index >= 0 && index < recipeSteps.length) {
    updateStepUI(index);

    // Si la música está sonando, saltamos el audio al tiempo del paso
    if (!audio.paused) {
      audio.currentTime = recipeSteps[index].time;
    }
    // Si la música está pausada, permitimos la lectura libre sin mover el audio
  }
}

// Click en la barra de progreso
progressContainer.addEventListener('click', (e) => {
  const rect = progressContainer.getBoundingClientRect();
  const clickX = e.clientX - rect.left;
  const width = rect.width;
  const newTime = (clickX / width) * audio.duration;
  audio.currentTime = newTime;
  
  // Buscar el paso equivalente al hacer click en la barra
  for (let i = recipeSteps.length - 1; i >= 0; i--) {
    if (newTime >= recipeSteps[i].time) {
      updateStepUI(i);
      break;
    }
  }
});

// Botones Anterior y Siguiente
btnPrev.addEventListener('click', () => userNavigateToStep(currentIndex - 1));
btnNext.addEventListener('click', () => userNavigateToStep(currentIndex + 1));

// Formateador de tiempo MM:SS
function formatTime(seconds) {
  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);
  return `${min.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
}

document.addEventListener('DOMContentLoaded', initApp);