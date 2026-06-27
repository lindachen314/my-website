const audiences = [
  {
    name: "服务型创业者",
    image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=180&q=86",
    alt: "女性创业者肖像",
    label: "资源链接 · 私域成交",
    quote:
      "已经有产品和经验，但缺少稳定获客、信任承接和同频合作，需要把个人能力放进更高质量的关系网络。"
  },
  {
    name: "实体空间主理人",
    image: "https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=180&q=86",
    alt: "实体空间女性主理人肖像",
    label: "线下沙龙 · 体验转化",
    quote:
      "有空间、有用户、有审美，但希望把活动变成可持续的流量入口、会员入口和合作入口。"
  },
  {
    name: "城市资源合伙人",
    image: "https://images.unsplash.com/photo-1548142813-c348350df52b?auto=format&fit=crop&w=180&q=86",
    alt: "城市资源合伙人肖像",
    label: "城市链接 · 长期共创",
    quote:
      "在本地有资源、有影响力，想借助平台体系组织女创业者活动，沉淀城市资源和商业机会。"
  }
];

const avatar = document.querySelector("#avatar");
const quoteName = document.querySelector("#quote-name");
const quoteText = document.querySelector("#quote-text");
const label = document.querySelector(".stars");
const dots = [...document.querySelectorAll(".dots button")];
const navButtons = document.querySelectorAll("[data-direction]");
let currentSlide = 0;

function renderAudience(index) {
  currentSlide = (index + audiences.length) % audiences.length;
  const audience = audiences[currentSlide];

  avatar.src = audience.image;
  avatar.alt = audience.alt;
  quoteName.textContent = audience.name;
  label.textContent = audience.label;
  quoteText.textContent = audience.quote;

  dots.forEach((dot, dotIndex) => {
    dot.classList.toggle("active", dotIndex === currentSlide);
  });
}

navButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const step = button.dataset.direction === "next" ? 1 : -1;
    renderAudience(currentSlide + step);
  });
});

dots.forEach((dot) => {
  dot.addEventListener("click", () => {
    renderAudience(Number(dot.dataset.slide));
  });
});
