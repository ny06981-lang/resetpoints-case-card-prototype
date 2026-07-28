const photoCopy = {
  1: {
    kicker: "Фото 1 / 5",
    title: "Здесь будет главное фото",
    note: "шатер, декор, летний offsite",
  },
  2: {
    kicker: "Фото 2 / 5",
    title: "Командная игра без неловкости",
    note: "легкое вовлечение вместо жесткого тимбилдинга",
  },
  3: {
    kicker: "Фото 3 / 5",
    title: "Люди вне рабочих ролей",
    note: "живые портреты, прогулки, открытая площадка",
  },
  4: {
    kicker: "Фото 4 / 5",
    title: "Вечерняя программа в шатре",
    note: "BBQ, кавер-группа, бар, караоке",
  },
  5: {
    kicker: "Фото 5 / 5",
    title: "Теплый второй день",
    note: "SPA, вода, свободное общение и мягкий выезд",
  },
};

const hero = document.querySelector("[data-active-photo]");
const slots = document.querySelectorAll("[data-photo]");

slots.forEach((slot) => {
  slot.addEventListener("click", () => {
    const photoId = slot.dataset.photo;
    const copy = photoCopy[photoId];

    slots.forEach((item) => item.classList.toggle("active", item === slot));
    hero.dataset.variant = photoId;
    hero.querySelector(".photo-kicker").textContent = copy.kicker;
    hero.querySelector("strong").textContent = copy.title;
    hero.querySelector("small").textContent = copy.note;
  });
});
