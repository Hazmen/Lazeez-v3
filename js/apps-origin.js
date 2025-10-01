let first = document.getElementById("vstup");
let letter1 = document.querySelector(".lL");
let meet = document.getElementById("meet");
const accordions = document.querySelectorAll('.list-menu');


const cardCounters = new Map();

class CardCounter {
  constructor(cardElement, id) {
    this.card = cardElement;
    this.id = id; // Уникальный идентификатор
    this.amount = cardElement.querySelector('.amount');
    this.addBtn = cardElement.querySelector('.add');
    this.removeBtn = cardElement.querySelector('.remove');
    this.value = 0;

    this.update();

    this.addBtn.addEventListener('click', () => {
      this.value++;
      this.update();
    });

    this.removeBtn.addEventListener('click', () => {
      if (this.value > 0) {
        this.value--;
        this.update();
      }
    });
  }

  update() {
    this.amount.innerHTML = `${this.value} шт.`;
  }

  getValue() {
    return this.value;
  }

  setValue(newValue) {
    this.value = newValue;
    this.update();
  }
}

// Создаем счетчики с уникальными ID
document.querySelectorAll('.card').forEach((card, index) => {
  const uniqueId = `card_${index + 1}`;
  const counter = new CardCounter(card, uniqueId);
  cardCounters.set(uniqueId, counter);
});

// Теперь можно получить значения по уникальному имени:
console.log(cardCounters.get('card_1').getValue()); // Счетчик первой карточки
console.log(cardCounters.get('card_2').getValue()); // Счетчик второй карточки

// add.addEventListener('click', function(){
//   if (counter >= 0) {
//     amount.innerHTML = `${counter++} шт.`;
//   }
// })

// remove.addEventListener('click', function(){
//   if (counter >= 1) {
//     amount.innerHTML = `${--counter} шт.`;
//   }
// })

function wrapForward(trigger) {
    iteration++;
    trigger.wrapping = true;
    trigger.scroll(trigger.start + 1);
}
document.addEventListener('DOMContentLoaded', () => {
  const spans = Array.from(document.querySelectorAll('#meet > span'));
  if (!spans.length) return;

  const stepSeconds = 0.08; // задержка между буквами в секундах (подправь по вкусу)
  let order = 0;

  spans.forEach((el) => {
    // не анимируем специально помеченный пробел
    if (el.id === 'lSPACE') return;

    el.classList.add('drop-letter');
    el.style.animationDelay = `${(order * stepSeconds).toFixed(2)}s`;
    order++;
  });
});


accordions.forEach(acc => {
  const header = acc.querySelector('.list-header');
  const content = acc.querySelector('.list-body');

  header.addEventListener('click', () => {
    const isOpen = content.style.maxHeight && content.style.maxHeight !== '0px'; // текущее состояние

    // Закрываем все блоки
    accordions.forEach(a => {
      const c = a.querySelector('.list-body');
      const h = a.querySelector('.list-header');
      c.style.maxHeight = null;
      c.classList.remove('open');
      h.classList.remove('active');
    });

    // Если кликнутый блок был закрыт → открываем его
    if (!isOpen) {
      content.style.maxHeight = content.scrollHeight + 'px';
      content.classList.add('open');
      header.classList.add('active');
    }
  });
});

document.querySelector('.carousel-btn.left').addEventListener('click', () => {
  activeIndex = (activeIndex - 1 + cards.length) % cards.length;
  updateCarousel();
});

document.querySelector('.carousel-btn.right').addEventListener('click', () => {
  activeIndex = (activeIndex + 1) % cards.length;
  updateCarousel();
});

updateCarousel();