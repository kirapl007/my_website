// Находим кнопку на странице
const buyButton = document.querySelector('.buy-button');

// Добавляем событие клика
buyButton.addEventListener('click', () => {
    alert('Товар добавлен в корзину!');
});