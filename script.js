const bar = document.getElementById('bar');
const mobile = document.getElementById('mobile');
const nav = document.getElementById('navbar');
const close = document.getElementById('close');

if (bar) {
    bar.addEventListener('click' , () => {
        nav.classList.add('active');
        mobile.classList.add('dis');
    })
}

if (close) {
    close.addEventListener('click' , () => {
        nav.classList.remove('active');
        mobile.classList.remove('dis');
    })
}

//blur affect on the nav
const mainNav = document.querySelector('nav');
const navbut = document.querySelectorAll('.navbut');
const backImg = document.querySelector('.img-con');
const lono = document.getElementById('lono');
const sectionOneOptions = {
    rootMargin: "-650px 0px 0px 0px"
};
const sectionOneObserver = new IntersectionObserver(function(
    entries, 
    sectionOneObserver) {
    entries.forEach(entry => {
        if(!entry.isIntersecting){
            mainNav.classList.add('blur');
            lono.classList.remove('lono');
            lono.classList.add('chlono');
            bar.classList.remove('trait1');
            bar.classList.add('trait2');
            Array.from(navbut).forEach(element => {
                element.classList.remove('normal');
                element.classList.remove('heart');
                element.classList.add('color-blur');
            });
        } else {
            mainNav.classList.remove('blur');
            lono.classList.add('lono');
            lono.classList.remove('chlono');
            bar.classList.remove('trait2');
            bar.classList.add('trait1');
            Array.from(navbut).forEach(element => {
                element.classList.remove('color-blur');
                element.classList.add('heart');
                element.classList.add('normal');
            });
        }
    })
}, sectionOneOptions);

sectionOneObserver.observe(backImg);


//shop observer
const product = document.getElementById('pro-container');
const productOptions = {};
const productObserver = new IntersectionObserver(function(
    entries,
    productObserver) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                navbut[0].classList.remove('active');
                navbut[1].classList.add('active');
                navbut[2].classList.remove('active');
                navbut[3].classList.remove('active');
            }else {
                navbut[1].classList.remove('active');
            }
        })
}, productOptions);
productObserver.observe(product);


//contact observer 
const contact = document.getElementById('contact');
const contactOptions = {
    rootMargin: "0px 0px -200px 0px"
};
const contactObserver = new IntersectionObserver(function(
    entries,
    contactObserver) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                navbut[0].classList.remove('active');
                navbut[1].classList.remove('active');
                navbut[2].classList.add('active');
                navbut[3].classList.remove('active');
            }else {
                navbut[2].classList.remove('active');
            }
        })
}, contactOptions);
contactObserver.observe(contact);

// favorites code
// export const heartIcon = document.getElementById('heartIcon');