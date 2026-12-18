// 펼침 메뉴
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

// 첫 화면에서는 헤더를 투명하게 둔다
const header = document.querySelector(".header");
const onScroll = () => header.classList.toggle("is-top", window.scrollY < 40);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// 상담 예약 폼 (샘플: 실제 전송 없음)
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
