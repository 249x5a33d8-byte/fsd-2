let clickCount = 0;

const countClicks = () => {
  clickCount++;
  document.querySelector("#count").textContent = clickCount;
};

document
  .getElementById("clickBtn")
  .addEventListener("click", countClicks);

const cards = document.querySelectorAll('.card');
const colors = ['#ef4444', '#22c55e', '#3b82f6'];
cards.forEach((card, index) => {
  card.addEventListener('mouseenter', () => {
    card.style.backgroundColor=colors[index % colors.length];
    card.style.color = '#ffffffff';
  });

  card.addEventListener('mouseleave', () => {
    card.style.backgroundColor = '#eaeaea';
    card.style.color = '#000';
  });
});
