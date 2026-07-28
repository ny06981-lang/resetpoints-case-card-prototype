const photoCopy = {
  1: {
    kicker: "Фото 1 / 5",
    title: "Welcome-зона и летний код выезда",
    note: "декор, навигация, первое ощущение события",
    src: "./assets/case-bank-offsite-01-welcome.jpg",
    alt: "Декор welcome-зоны на летнем оффсайте крупного банка",
    position: "50% 50%",
  },
  2: {
    kicker: "Фото 2 / 5",
    title: "Командная игра без неловкости",
    note: "легкое вовлечение вместо жесткого тимбилдинга",
    src: "./assets/case-bank-offsite-02-team-game.jpg",
    alt: "Участники играют в командную игру в шатре",
    position: "50% 48%",
  },
  3: {
    kicker: "Фото 3 / 5",
    title: "Общий круг на открытой площадке",
    note: "люди смешиваются между командами и общаются свободнее",
    src: "./assets/case-bank-offsite-03-outdoor-circle.jpg",
    alt: "Участники оффсайта общаются на открытой площадке у воды",
    position: "50% 45%",
  },
  4: {
    kicker: "Фото 4 / 5",
    title: "Тихая зона для восстановления",
    note: "чай, разговоры и паузы между активными блоками",
    src: "./assets/case-bank-offsite-04-tea-zone.jpg",
    alt: "Чайная зона на корпоративном оффсайте",
    position: "50% 50%",
  },
  5: {
    kicker: "Фото 5 / 5",
    title: "Вечер, который стал общим воспоминанием",
    note: "музыка, танцы, легкость и финальное единение",
    src: "./assets/case-bank-offsite-05-evening.jpg",
    alt: "Вечерняя программа с музыкой и танцами",
    position: "50% 48%",
  },
};

const hero = document.querySelector("[data-active-photo]");
const heroImage = hero.querySelector(".photo-image");
const slots = document.querySelectorAll("[data-photo]");

slots.forEach((slot) => {
  slot.addEventListener("click", () => {
    const photoId = slot.dataset.photo;
    const copy = photoCopy[photoId];

    slots.forEach((item) => item.classList.toggle("active", item === slot));
    hero.dataset.variant = photoId;
    heroImage.src = copy.src;
    heroImage.alt = copy.alt;
    heroImage.style.objectPosition = copy.position;
    hero.querySelector(".photo-kicker").textContent = copy.kicker;
    hero.querySelector("strong").textContent = copy.title;
    hero.querySelector("small").textContent = copy.note;
  });
});
