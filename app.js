const images = [
    './img/Hero-img.png',  
    './img/here-main-img2.jpg',  
    './img/here-main-img3.jpg',  
    './img/here-main-img4.jpg'   
];

let currentIndex = 0;

const main = document.querySelector('main');
const leftBtn = document.querySelector('.main-left');
const rightBtn = document.querySelector('.main-right');
const indicators = document.querySelectorAll('.i-items i');

function updateCarousel() {
    main.style.backgroundImage = `url(${images[currentIndex]})`;

    indicators.forEach((dot, idx) => {
        if (idx === currentIndex) {
            dot.style.backgroundColor = 'red';
        } else {
            dot.style.backgroundColor = 'rgb(245, 244, 244)';
        }
    });
}

leftBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + images.length) % images.length;
    updateCarousel();
});

rightBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % images.length;
    updateCarousel();
});

indicators.forEach((dot, idx) => {
    dot.addEventListener('click', () => {
        currentIndex = idx;
        updateCarousel();
    });
});

updateCarousel();
