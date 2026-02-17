const burgerMenuBtn = document.getElementById('burger-menu');
const defaultNavigation = document.getElementById('default-navigation');
const responsiveNavigation = document.getElementById('responsive-navigation');

const firstBurgerLine = document.getElementById('first-line-burger')
const middleBurgerLine = document.getElementById('second-line-burger')
const thirdBurgerLine = document.getElementById('third-line-burger')

if (burgerMenuBtn) {
    burgerMenuBtn.addEventListener('click', () => {
        responsiveNavigation.classList.toggle('hidden');

        firstBurgerLine.classList.toggle('first-line-burger-rotation')
        middleBurgerLine.classList.toggle('hidden');
        thirdBurgerLine.classList.toggle('third-line-burger-rotation');
    })
}