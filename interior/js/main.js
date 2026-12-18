// 모바일 메뉴
const toggle = document.querySelector(".menu-toggle");
if (toggle) {
  toggle.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    toggle.setAttribute("aria-expanded", open);
  });
}

// 히어로 슬라이더
const slides = [...document.querySelectorAll(".slide")];
if (slides.length > 1) {
  const caption = document.querySelector(".hero-caption span");
  let index = 0;
  let timer;
  const show = (next) => {
    slides[index].classList.remove("is-active");
    index = (next + slides.length) % slides.length;
    slides[index].classList.add("is-active");
    if (caption) caption.textContent = slides[index].dataset.caption;
  };
  const play = () => {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 5500);
  };
  document.querySelector(".hero-arrow.prev").addEventListener("click", () => { show(index - 1); play(); });
  document.querySelector(".hero-arrow.next").addEventListener("click", () => { show(index + 1); play(); });
  play();
}

// 포트폴리오 필터
const chips = [...document.querySelectorAll(".chip")];
chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.toggle("is-active", c === chip));
    const filter = chip.dataset.filter;
    document.querySelectorAll(".card[data-type]").forEach((card) => {
      card.hidden = filter !== "all" && card.dataset.type !== filter;
    });
  });
});

// 상담 신청 폼 (샘플: 실제 전송 없음)
const form = document.querySelector(".form");
if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector(".form-done").hidden = false;
    form.reset();
  });
}

// 스크롤 등장 효과
const targets = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-in");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  targets.forEach((el) => observer.observe(el));
} else {
  targets.forEach((el) => el.classList.add("is-in"));
}
