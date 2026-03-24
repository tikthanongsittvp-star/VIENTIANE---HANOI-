



const menu = document.querySelector('.nav-links');
const btn = document.querySelector('.icon');

btn.addEventListener('click', () => {
  menu.classList.toggle('active');
});



function createSlider(sliderElement) {
    const container = sliderElement.querySelector('.contener');
    const images = container.querySelectorAll('img');
    const dots = sliderElement.querySelectorAll('.dot');
    const prevBtn = sliderElement.querySelector('.prev');
    const nextBtn = sliderElement.querySelector('.next');

    let index = 0;

    function showImage(i) {
        index = i;
        if(index < 0) index = images.length - 1;
        if(index >= images.length) index = 0;
        container.style.transform = `translateX(-${index * 100}%)`;

        dots.forEach(dot => dot.classList.remove('active'));
        dots[index].classList.add('active');
    }

    prevBtn.addEventListener('click', () => showImage(index - 1));
    nextBtn.addEventListener('click', () => showImage(index + 1));
    dots.forEach((dot, i) => dot.addEventListener('click', () => showImage(i)));

    setInterval(() => showImage(index + 1), 3000); 
}

document.querySelectorAll('section.poster_img, search.school_img').forEach(slider => createSlider(slider));


