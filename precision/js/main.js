// 모바일 메뉴
const toggle = document.querySelector(".menu-toggle");
const setMenu = (open) => {
  document.body.classList.toggle("menu-open", open);
  toggle.setAttribute("aria-expanded", open);
  toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
};
toggle.addEventListener("click", () => setMenu(!document.body.classList.contains("menu-open")));
document.querySelectorAll(".gnb a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") setMenu(false);
});

// 메인 첫 화면에서는 헤더를 투명하게, 스크롤하면 맨 위로 버튼을 보인다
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
  const dots = [...hero.querySelectorAll(".hero-dots button")];
  let index = 0;
  let timer;
  const show = (next) => {
    slides[index].classList.remove("is-on");
    dots[index].classList.remove("is-on");
    dots[index].removeAttribute("aria-current");
    index = (next + slides.length) % slides.length;
    slides[index].classList.add("is-on");
    // 진행 막대 애니메이션을 처음부터 다시 시작한다
    void dots[index].offsetWidth;
    dots[index].classList.add("is-on");
    dots[index].setAttribute("aria-current", "true");
  };
  const start = () => {
    clearInterval(timer);
    timer = setInterval(() => show(index + 1), 6000);
  };
  dots.forEach((dot, i) => dot.addEventListener("click", () => { show(i); start(); }));
  start();
}

// 서브 메뉴: 보고 있는 구역을 표시한다
const subLinks = [...document.querySelectorAll(".subnav a[href^='#']")];
if (subLinks.length && "IntersectionObserver" in window) {
  const mark = (id) => subLinks.forEach((a) => a.classList.toggle("is-on", a.getAttribute("href") === `#${id}`));
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => { if (entry.isIntersecting) mark(entry.target.id); });
  }, { rootMargin: "-45% 0px -50% 0px" });
  subLinks.forEach((a) => {
    const target = document.querySelector(a.getAttribute("href"));
    if (target) spy.observe(target);
  });
}

// 제품 분류 필터
const filterBox = document.querySelector(".filters");
if (filterBox) {
  const buttons = [...filterBox.querySelectorAll("button")];
  const items = [...document.querySelectorAll(".products .product")];
  buttons.forEach((button) => button.addEventListener("click", () => {
    const cat = button.dataset.filter;
    buttons.forEach((b) => {
      b.classList.toggle("is-on", b === button);
      b.setAttribute("aria-pressed", b === button);
    });
    items.forEach((item) => { item.hidden = cat !== "all" && item.dataset.cat !== cat; });
  }));
}

// 견적 문의 폼 (샘플: 실제로 전송하지 않는다)
const form = document.querySelector(".form");
if (form) {
  const date = form.querySelector("input[type='date']");
  if (date) {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    const pad = (n) => String(n).padStart(2, "0");
    date.min = `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  }
  const file = form.querySelector("input[type='file']");
  const fileName = form.querySelector(".file-name");
  const resetFileName = () => { if (fileName) fileName.textContent = "선택한 파일 없음"; };
  if (file && fileName) {
    file.addEventListener("change", () => {
      const names = [...file.files].map((f) => f.name);
      if (names.length) fileName.textContent = names.join(", ");
      else resetFileName();
    });
  }
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    form.querySelector(".form-done").hidden = false;
    form.reset();
    resetFileName();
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
