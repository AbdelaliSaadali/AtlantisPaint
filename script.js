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
            // When blur is active, set products as active (but don't override contact)
            if (!navbut[2].classList.contains('active')) {
                navbut[0].classList.remove('active');
                navbut[1].classList.add('active');
                navbut[2].classList.remove('active');
                navbut[3].classList.remove('active');
            }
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
            // When blur is not active, set home as active
            navbut[0].classList.add('active');
            navbut[1].classList.remove('active');
            navbut[2].classList.remove('active');
            navbut[3].classList.remove('active');
        }
    })
}, sectionOneOptions);

sectionOneObserver.observe(backImg);

//shop observer - only handles transition to contact
const product = document.getElementById('pro-container');
const productOptions = {};
const productObserver = new IntersectionObserver(function(
    entries,
    productObserver) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                // Don't override the blur logic for home/products
                // Only remove contact active if we're back in products
                navbut[2].classList.remove('active');
            }else {
                // Don't remove products active - let blur logic handle it
            }
        })
}, productOptions);
productObserver.observe(product);


//contact observer 
const contact = document.getElementById('contact');
console.log('Contact element found:', contact); // Debug

const contactOptions = {
    rootMargin: "0px 0px -200px 0px"
};
const contactObserver = new IntersectionObserver(function(
    entries,
    contactObserver) {
        entries.forEach(entry => {
            console.log('Contact observer triggered:', entry.isIntersecting); // Debug
            if(entry.isIntersecting) {
                // Only set contact as active if we're not at the very top of the page
                const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
                if (scrollTop > 100) {
                    console.log('Setting contact as active'); // Debug
                    navbut[0].classList.remove('active');
                    navbut[1].classList.remove('active');
                    navbut[2].classList.add('active');
                    navbut[3].classList.remove('active');
                }
            }else {
                // When contact is not visible, remove its active class
                console.log('Removing contact active'); // Debug
                navbut[2].classList.remove('active');
            }
        })
}, contactOptions);

if (contact) {
    contactObserver.observe(contact);
    console.log('Contact observer attached'); // Debug
} else {
    console.log('Contact element not found!'); // Debug
}

// favorites code
// export const heartIcon = document.getElementById('heartIcon');