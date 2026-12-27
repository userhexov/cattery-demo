const burger = document.getElementById('burger');
const navMenu = document.getElementById('navMenu');

burger?.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  burger.setAttribute('aria-expanded', String(open));
});

navMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    burger?.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('.faq-trigger').forEach((trigger) => {
  const content = trigger.nextElementSibling;

  trigger.addEventListener('click', () => {
    const isOpen = trigger.getAttribute('aria-expanded') === 'true';

    document.querySelectorAll('.faq-trigger').forEach((other) => {
      if (other !== trigger) {
        other.setAttribute('aria-expanded', 'false');
        other.nextElementSibling.style.height = '';
      }
    });

    trigger.setAttribute('aria-expanded', String(!isOpen));
    content.style.height = isOpen ? '' : content.scrollHeight + 'px';
  });
});

document.getElementById('contactForm')?.addEventListener('submit', (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  form.querySelector('#formSuccess').hidden = false;
  form.reset();
});

/* ---------- отзывы: данные для карточки ---------- */
const reviews = [];

reviews.push({
  pet: 'Арчи', owner: 'Мария, Санкт-Петербург', photo: 'assets/img/cat-3.avif',
  full: 'Забрали котика в прошлом году. Здоровый, ласковый, уши как у летучей мыши. Элла отвечала на вопросы даже спустя месяцы, помогала с кормом и первым визитом к ветеринару.',
  chat: [
    ['owner', 'Здравствуйте! Арчи уже дома, всё хорошо. Подскажите, чем кормить в первые недели?'],
    ['breeder', 'Привет! Рада, что добрался. Оставьте текущий корм ещё на две недели, потом можно плавно переводить. Анкету с рекомендациями я прислала в чат выше.'],
    ['owner', 'Спасибо! И ещё вопрос про прививку в 4 месяца.'],
    ['breeder', 'К этому возрасту нужна ревакцинация. Скинула памятку и контакты нашего врача — он принимает и в Питере.']
  ],
  comment: 'Комментарий покупателя: котёнок приехал спокойным, уже приученным к лотку и когтеточке. Ни разу не пожалели.'
});

reviews.push({
  pet: 'Белла', owner: 'Ирина, Казань', photo: 'assets/img/cat-4.avif',
  full: 'Первый кот в доме, боялись всего. Нам подобрали котёнка с самым спокойным характером и дали инструкцию на первые недели: обустройство квартиры, игры, знакомство с ребёнком.',
  chat: [
    ['owner', 'Здравствуйте, у нас маленький ребёнок. Белла нормально отнесётся?'],
    ['breeder', 'Смотрите на характер: эта девочка очень терпеливая. Первые дни — отдельная комната, потом знакомство через запах и спокойные игры под присмотром.'],
    ['owner', 'Поняли, спасибо. Уже три дня вместе, всё спокойно!'],
    ['breeder', 'Отлично! Если что-то будет меняться в поведении, пишите в любое время.']
  ],
  comment: 'Комментарий покупателя: удивило, насколько честно рассказали о характере. Никаких сюрпризов, всё совпало.'
});

reviews.push({
  pet: 'Тигра', owner: 'Антон, Екатеринбург', photo: 'assets/img/cat-5.avif',
  full: 'Котёнок приехал с полным пакетом документов и любимыми игрушками. Видно, что к помёту относятся как к своим детям. Помогли с перевозкой и встретили в аэропорту.',
  chat: [
    ['owner', 'Добрый день! Подскажите, как лучше перевозить в другой город?'],
    ['breeder', 'Есть два варианта: с сопровождением или доверенным лицом. Подготовлю справку и переноску, встретим в аэропорту.'],
    ['owner', 'Тигра долетел отлично, спасибо огромное!'],
    ['breeder', 'Ура! Первые дни держите его в тихой комнате, и пишите, если что-то смущает.']
  ],
  comment: 'Комментарий покупателя: документы были готовы заранее, никакой спешки и давления по оплате.'
});

reviews.push({
  pet: 'Мира', owner: 'Ольга, Москва', photo: 'assets/img/cat-1.avif',
  full: 'Очень аккуратный питомник: все документы заранее, никакой спешки и давления по оплате. Пригласили приехать посмотреть котят живьём, показали родителей.',
  chat: [
    ['owner', 'Можно приехать посмотреть до брони?'],
    ['breeder', 'Конечно, лучше по записи в выходные. Покажу родителей и помёт, всё расскажу про уход.'],
    ['owner', 'Спасибо, нам всё понравилось. Бронируем Миру!'],
    ['breeder', 'Отлично! Пришлю договор и список того, что нужно подготовить дома заранее.']
  ],
  comment: 'Комментарий покупателя: понравилось, что не пытались продать «самого лучшего», а честно показали всех котят.'
});

reviews.push({
  pet: 'Типпа', owner: 'Дмитрий, Сочи', photo: 'assets/img/cat-6.avif',
  full: 'Созванивались три раза до покупки, рассказывали про характер и здоровье честно, без идеализации. Отдельное спасибо за список «что купить до переезда» — сэкономил кучу денег.',
  chat: [
    ['owner', 'Мы в Сочи, переживаем из-за жары. Девон нормально переносит?'],
    ['breeder', 'Да, но кондиционер и тень нужны обязательно. Скину памятку по жаре и по уходу за ушами.'],
    ['owner', 'Спасибо! Типпа уже освоилась и спит на подоконнике :)'],
    ['breeder', 'Классика! Присылайте фото, мне очень приятно видеть, как они растут.']
  ],
  comment: 'Комментарий покупателя: три созвона — это по-честному. Никто не торопил с решением.'
});

reviews.push({
  pet: 'Гром', owner: 'Наталья, Минск', photo: 'assets/img/cat-2.avif',
  full: 'Котёнок переехал в Минск, нам помогли с перевозкой и документами. Через полгода прислали открытку на день рождения и спросили фото. Ощущение большой семьи, а не «сделки».',
  chat: [
    ['owner', 'Здравствуйте, какие документы нужны для перевозки в Беларусь?'],
    ['breeder', 'Метрика, ветпаспорт с прививками и справка о здоровье. Соберу список и подскажу проверенных перевозчиков.'],
    ['owner', 'Гром приехал спокойный, всё прошло хорошо!'],
    ['breeder', 'Спасибо, что написали! Присылайте фото на день рождения — у нас традиция такая :)']
  ],
  comment: 'Комментарий покупателя: после покупки не пропали. Это подкупает больше всего.'
});

/* ---------- модалка ---------- */
const modal = document.getElementById('siteModal');
const modalBody = document.getElementById('modalBody');
const modalNav = document.getElementById('modalNav');
const modalCounter = document.getElementById('modalCounter');
let modalIndex = null;

function reviewHTML(i) {
  const r = reviews[i];
  const chat = r.chat.map(([who, text]) =>
    `<div class="chat-msg chat-msg--${who}">${text}</div>`).join('');
  return `<div class="review-modal">
    <img class="review-modal-photo" src="${r.photo}" alt="${r.pet}">
    <div class="review-modal-head">
      <h3 class="review-modal-title">${r.pet}</h3>
      <div class="review-modal-owner">${r.owner}</div>
    </div>
    <p class="review-modal-text">${r.full}</p>
    <div class="chat-title">Переписка с заводчиком</div>
    <div class="chat">${chat}</div>
    <div class="buyer-comment">${r.comment}</div>
    <div class="modal-ai-note">Демо-контент сгенерирован AI.</div>
  </div>`;
}

function openModal(html, index = null) {
  modalBody.innerHTML = html;
  modalIndex = index;
  modalNav.hidden = index === null;
  if (index !== null) modalCounter.textContent = `${index + 1} / ${reviews.length}`;
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.hidden = true;
  modalBody.innerHTML = '';
  modalIndex = null;
  document.body.style.overflow = '';
}

function openReview(i) { openModal(reviewHTML(i), i); }
function stepReview(delta) {
  if (modalIndex === null) return;
  openReview((modalIndex + delta + reviews.length) % reviews.length);
}

modal.addEventListener('click', (e) => { if (e.target.dataset.close) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });
document.getElementById('modalPrev').addEventListener('click', () => stepReview(-1));
document.getElementById('modalNext').addEventListener('click', () => stepReview(1));

/* ---------- карточки отзывов, документов и галереи ---------- */
document.querySelectorAll('.review-open').forEach((btn) => {
  btn.addEventListener('click', () => openReview(Number(btn.dataset.review)));
});

document.getElementById('reviewsMore')?.addEventListener('click', (e) => {
  document.querySelectorAll('.review-item[hidden]').forEach((el) => { el.hidden = false; });
  e.currentTarget.closest('.reviews-more').hidden = true;
});

document.querySelectorAll('[data-doc]').forEach((btn) => {
  btn.addEventListener('click', () => openModal(`<div class="doc-modal">
    <h3 class="doc-title">${btn.dataset.doc}</h3>
    <p class="doc-modal-text">${btn.dataset.docText}</p>
    <div class="modal-ai-note">Демо-текст сгенерирован AI.</div>
  </div>`));
});

const strip = document.getElementById('galleryStrip');
document.getElementById('galleryPrev').addEventListener('click', () => strip.scrollBy({ left: -strip.clientWidth * 0.6, behavior: 'smooth' }));
document.getElementById('galleryNext').addEventListener('click', () => strip.scrollBy({ left: strip.clientWidth * 0.6, behavior: 'smooth' }));

document.querySelectorAll('.gallery-item img').forEach((img) => {
  img.addEventListener('click', () => openModal(`<img class="gallery-lightbox" src="${img.src}" alt="">`));
});
