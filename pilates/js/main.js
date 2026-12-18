// 휴대폰 메뉴
const toggle = document.querySelector(".menu-toggle");
const setMenu = (open) => {
  document.body.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
};
toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// 첫 화면에서는 헤더를 투명하게, 하단 문의 버튼은 첫 화면과 문의 구역에서 숨긴다
const header = document.querySelector(".header");
const contact = document.querySelector("#contact");
const onScroll = () => {
  const y = window.scrollY;
  header.classList.toggle("is-top", y < 40);
  document.body.classList.toggle("at-top", y < window.innerHeight * 0.5);
  document.body.classList.toggle("at-contact", contact.getBoundingClientRect().top < window.innerHeight * 0.8);
};
window.addEventListener("scroll", onScroll, { passive: true });
window.addEventListener("resize", onScroll);
onScroll();

// 체험 레슨 문의 폼 (샘플: 실제 전송 없음)
const form = document.querySelector(".form");
form.addEventListener("submit", (event) => {
  event.preventDefault();
  const missing = [...form.querySelectorAll("[required]")].find((el) => !el.value.trim());
  if (missing) {
    missing.focus();
    return;
  }
  form.querySelector(".form-done").hidden = false;
  form.reset();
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
