import './custom.scss';
import * as bootstrap from 'bootstrap';
// критерий 1

// Критерий 4: полные данные о президентах с интересными фактами
const presidentsData = [
    {
        name: "Эммануэль Макрон",
        period: "2017 — настоящее время",
        party: "Вперёд, Республика!",
        bio: "Эммануэль Макрон - французский государственный деятель, президент Франции с 14 мая 2017 года. Самый молодой президент в истории Франции. Бывший инвестиционный банкир, министр экономики. Основатель партии 'Вперёд, Республика!'.",
        image: "./images/makaron.jpg",
        fact: "Макрон женился на своей школьной учительнице Бриджит, которая старше его на 24 года. Они познакомились, когда ему было 15 лет, а она преподавала ему французскую литературу и драму."
    },
    {
        name: "Франсуа Олланд",
        period: "2012 — 2017", 
        party: "Социалистическая партия",
        bio: "Франсуа Олланд - французский государственный и политический деятель, президент Франции с 15 мая 2012 по 14 мая 2017 года. Ранее занимал пост первого секретаря Социалистической партии. Выпускник знаменитой парижской школы HEC и Института политических исследований.",
        image: "./images/olland.jpg",
        fact: "Олланд был первым президентом Франции, который не женился во время своего пребывания в должности. Он расстался с Валери Триервейлер после скандала с её публикацией в Twitter, а затем начал отношения с актрисой Жюли Гайе."
    },
    {
        name: "Николя Саркози",
        period: "2007 — 2012",
        party: "Союз за народное движение", 
        bio: "Николя Саркози - французский государственный и политический деятель, президент Франции с 16 мая 2007 по 15 мая 2012 года. Сын венгерского иммигранта, известный своей жесткой позицией по вопросам иммиграции и безопасности. До избрания президентом занимал посты министра внутренних дел и финансов.",
        image: "./images/sarkosi.jpg",
        fact: "Саркози известен своей энергичной манерой правления и получил прозвище 'Сарко-электрик'. Он женат третьим браком на бывшей топ-модели Карле Бруни. Его рост составляет всего 165 см, что делает его одним из самых низкорослых французских президентов."
    },
    {
        name: "Жак Ширак",
        period: "1995 — 2007", 
        party: "Объединение в поддержку республики",
        bio: "Жак Ширак - французский государственный и политический деятель, президент Франции с 17 мая 1995 по 16 мая 2007 года. Занимал пост премьер-министра три раза. Известен своим противодействием войне в Ираке в 2003 году. Мэр Парижа с 1977 по 1995 год.",
        image: "./images/shirak.jpg",
        fact: "Ширак коллекционировал азиатское искусство и был известным ценителем японской культуры. Он свободно говорил по-русски, изучал его в молодости. В 2011 году был осужден за растрату государственных средств - первый случай в истории Франции, когда бывший президент получил обвинительный приговор."
    },
    {
        name: "Франсуа Миттеран",
        period: "1981 — 1995",
        party: "Социалистическая партия",
        bio: "Франсуа Миттеран - французский государственный и политический деятель, президент Франции с 21 мая 1981 по 17 мая 1995 года. Самый долгоправящий президент Пятой Республики. Известен проведением масштабных социальных реформ, отменой смертной казни и строительством знаковых архитектурных проектов в Париже.",
        image: "./images/francuzik.jpg",
        fact: "Миттеран тайно боролся с раком простаты в течение последних лет своего президентства. Он скрывал свою болезнь от общественности и даже от большинства министров. У него была внебрачная дочь Мазарин, о существовании которой французская публика узнала только после его смерти."
    }
];

// Текущий индекс президента
let currentPresidentIndex = 0;

// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM loaded - initializing app');
    initializeApp();
});

function initializeApp() {
    generatePresidentCards();
    initializeToast();
    initializeModal();
    initializePopovers();
    initializeNavigation();
    
    console.log('App initialized successfully');
}

// Инициализация Toast
function initializeToast() {
    const downloadToast = document.getElementById('downloadToast');
    if (downloadToast) {
        const toast = new bootstrap.Toast(downloadToast);
        
        const toastBtn = document.getElementById('liveToastBtn');
        if (toastBtn) {
            toastBtn.addEventListener('click', function() {
                toast.show();
            });
        }
        console.log('Toast initialized');
    }
}

// Инициализация модального окна
function initializeModal() {
    const modalElement = document.getElementById('presidentModal');
    
    if (modalElement) {
        // Обработчик открытия модального окна
        modalElement.addEventListener('show.bs.modal', function(event) {
            const button = event.relatedTarget;
            if (button && button.hasAttribute('data-index')) {
                currentPresidentIndex = parseInt(button.getAttribute('data-index'));
                updateModalContent(currentPresidentIndex);
            }
        });

        // Обработчики для кнопок навигации
        const prevBtn = document.getElementById('prevPresident');
        const nextBtn = document.getElementById('nextPresident');
        
        if (prevBtn) prevBtn.addEventListener('click', showPreviousPresident);
        if (nextBtn) nextBtn.addEventListener('click', showNextPresident);
        
        console.log('Modal initialized');
    }
}

// Инициализация Popover (критерий 3)
function initializePopovers() {
    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');
    
    popoverTriggerList.forEach(function(popoverTriggerEl) {
        new bootstrap.Popover(popoverTriggerEl, {
            trigger: 'hover focus',
            placement: 'top',
            container: 'body'
        });
    });
    
    console.log('Popovers initialized:', popoverTriggerList.length);
}

// Критерий 8:Инициализация навигации
function initializeNavigation() {
    // Обработчик клавиатуры
    document.addEventListener('keydown', function(event) {
        const modal = document.getElementById('presidentModal');
        if (modal && modal.classList.contains('show')) {
            if (event.key === 'ArrowLeft') {
                event.preventDefault();
                showPreviousPresident();
            } else if (event.key === 'ArrowRight') {
                event.preventDefault();
                showNextPresident();
            }
        }
    });
}

// Обновление содержимого модального окна
function updateModalContent(index) {
    const president = presidentsData[index];
    
    if (president) {
        console.log('Updating modal with president:', president.name);
        
        // Обновляем все поля модального окна
        document.getElementById('modalTitle').textContent = `Информация о ${president.name}`;
        document.getElementById('modalPresidentName').textContent = president.name;
        document.getElementById('modalPeriod').innerHTML = `<i class="fas fa-calendar-alt me-2" aria-hidden="true"></i>${president.period}`;
        document.getElementById('modalParty').textContent = president.party;
        document.getElementById('modalBio').textContent = president.bio;
        document.getElementById('modalFact').textContent = president.fact;
        document.getElementById('modalCounter').textContent = `${index + 1}/${presidentsData.length}`;
        document.getElementById('modalPeriodBadge').textContent = president.period.split('—')[0].trim();
        
        // Устанавливаем изображение с обработкой ошибок
        const modalImage = document.getElementById('modalImage');
        modalImage.src = president.image;
        modalImage.alt = `Портрет ${president.name}`;
        
        // Обработчик ошибки загрузки изображения
        modalImage.onerror = function() {
            console.error('Failed to load image:', president.image);
            // Создаем SVG заглушку
            this.src = 'data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjM1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTgiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qn9C+0LTQuNC90LjRgdGC0LXRgNGB0LrQuDwvdGV4dD48L3N2Zz4=';
        };
        
        // Обновляем состояние кнопок навигации
        updateNavigationButtons(index);
        
        console.log('Modal content updated for:', president.name);
    } else {
        console.error('President not found at index:', index);
    }
}

// Показать предыдущего президента
function showPreviousPresident() {
    if (currentPresidentIndex > 0) {
        currentPresidentIndex--;
        updateModalContent(currentPresidentIndex);
    }
}

// Показать следующего президента  
function showNextPresident() {
    if (currentPresidentIndex < presidentsData.length - 1) {
        currentPresidentIndex++;
        updateModalContent(currentPresidentIndex);
    }
}

// Обновление состояния кнопок навигации
function updateNavigationButtons(index) {
    const prevBtn = document.getElementById('prevPresident');
    const nextBtn = document.getElementById('nextPresident');
    
    if (prevBtn) {
        prevBtn.disabled = index === 0;
        prevBtn.classList.toggle('disabled', index === 0);
    }
    if (nextBtn) {
        nextBtn.disabled = index === presidentsData.length - 1;
        nextBtn.classList.toggle('disabled', index === presidentsData.length - 1);
    }
}

// Функция для генерации карточек президентов
function generatePresidentCards() {
    const container = document.getElementById('presidentsContainer');
    
    if (!container) {
        console.error('Container not found');
        return;
    }
    
    container.innerHTML = ''; // Очищаем контейнер
    
    const cardColors = ['1', '2', '3', '4', '5'];
    
    presidentsData.forEach((president, index) => {
        const colorClass = cardColors[index % cardColors.length];
        
        // Критерий 3 cards
        const cardHTML = `
            <div class="col-12 col-sm-6 col-lg-4 col-xxxl" role="listitem">
                <div class="card card-custom h-100 border-card-${colorClass} position-relative">
                    <div class="position-relative overflow-hidden">
                        <img src="${president.image}" 
                             class="card-img-top" 
                             alt="Портрет ${president.name}"
                             style="height: 250px; object-fit: cover;"
                             onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzAwIiBoZWlnaHQ9IjI1MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSIjZGRkIi8+PHRleHQgeD0iNTAlIiB5PSI1MCUiIGZvbnQtc2l6ZT0iMTYiIGZpbGw9IiM5OTkiIHRleHQtYW5jaG9yPSJtaWRkbGUiIGR5PSIuM2VtIj7Qn9C+0LTQuNC90LjRgdGC0LXRgNGB0LrQuDwvdGV4dD48L3N2Zz4='">
                        <div class="card-type">Президент</div>
                    </div>
                    <div class="card-body bg-card-${colorClass} d-flex flex-column">
                        <h3 class="card-title h5">${president.name}</h3>
                        <p class="card-text text-muted mb-2"><small>${president.period}</small></p>
                        <p class="card-text flex-grow-1">${president.bio.substring(0, 120)}...</p>
                        <div class="mt-auto">
                            <button class="btn btn-primary btn-sm detail-btn" 
                                    data-bs-toggle="modal" 
                                    data-bs-target="#presidentModal"
                                    data-index="${index}"
                                    aria-label="Подробнее о ${president.name}">
                                Подробнее
                            </button>
                            <button class="btn btn-outline-secondary btn-sm ms-2 awards-btn"
                                    data-bs-toggle="popover"
                                    data-bs-title="Награды ${president.name}"
                                    data-bs-content="Большой крест ордена Почётного легиона и другие государственные награды"
                                    aria-label="Информация о наградах ${president.name}">
                                Награды
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML += cardHTML;
    });
    
    setTimeout(() => {
        initializePopovers();
    }, 100);
}