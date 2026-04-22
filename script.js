const slider = document.querySelector('.slider');
const nextBtn = document.querySelector('.next');
const prevBtn = document.querySelector('.prev');

let scrollAmount = 0;
const cardWidth = 220; // card width + margin

nextBtn.addEventListener('click', () => {
    slider.scrollLeft += cardWidth;
});

prevBtn.addEventListener('click', () => {
    slider.scrollLeft -= cardWidth;
});
