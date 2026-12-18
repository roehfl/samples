// 전체 화면 메뉴
const toggle = document.querySelector(".menu-toggle");
const setMenu = (open) => {
  document.body.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
};
toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.querySelectorAll(".menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// 첫 화면에서는 헤더를 투명하게, 스크롤하면 맨 위로 버튼을 보인다
const header = document.querySelector(".header");
const toTop = document.querySelector(".to-top");
const onScroll = () => {
  header.classList.toggle("is-top", window.scrollY < 40);
  if (toTop) toTop.classList.toggle("is-on", window.scrollY > 600);
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();
if (toTop) toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

// 메인 슬라이더
const hero = document.querySelector(".hero");
if (hero) {
  const slides = [...hero.querySelectorAll(".slide")];
  const current = hero.querySelector(".count .now");
  let index = 0;
  let timer;
  const show = (next) => {
    slides[index].classList.remove("is-on");
    index = (next + slides.length) % slides.length;
    slides[index].classList.add("is-on");
    current.textContent = String(index + 1).padStart(2, "0");
  };
  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 6000);
  };
  hero.querySelector(".prev").addEventListener("click", () => { show(index - 1); start(); });
  hero.querySelector(".next").addEventListener("click", () => { show(index + 1); start(); });
  start();
}

// 객실 펼침 목록. 주소에 #객실이 있으면 그 객실을 연다
const rooms = document.querySelectorAll(".room");
const openRoom = (room, open) => {
  room.classList.toggle("is-open", open);
  room.querySelector("button").setAttribute("aria-expanded", open);
};
rooms.forEach((room) => {
  room.querySelector("button").addEventListener("click", () => openRoom(room, !room.classList.contains("is-open")));
});
const openFromHash = () => {
  const target = location.hash && document.querySelector(`.room${location.hash}`);
  if (target) openRoom(target, true);
};
if (rooms.length) {
  openFromHash();
  window.addEventListener("hashchange", openFromHash);
}

// 실시간 예약 버튼 (샘플: 외부 예약 페이지 대신 안내를 띄운다)
const toast = document.querySelector(".toast");
let toastTimer;
document.querySelectorAll("[data-reserve]").forEach((el) => {
  el.addEventListener("click", (event) => {
    event.preventDefault();
    toast.classList.add("is-on");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-on"), 4200);
  });
});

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
