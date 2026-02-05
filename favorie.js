const bar = document.getElementById('bar');
const mobile = document.getElementById('mobile');
const nav = document.getElementById('navbar');
const close = document.getElementById('close');

if (bar) {
    bar.addEventListener('click', () => {
        nav.classList.add('active');
        mobile.classList.add('dis');
    });
}

if (close) {
    close.addEventListener('click', () => {
        nav.classList.remove('active');
        mobile.classList.remove('dis');
    });
}

// === Blur and Section Highlighting ===
const mainNav = document.querySelector('nav');
const navbut = document.querySelectorAll('.navbut');
const backImg = document.querySelector('.img-con');
const lono = document.getElementById('lono');

// Visibility state
let isHomeVisible = true;
let isProductsVisible = false;
let isContactVisible = false;

// === Function to Update Active Nav Item ===
function updateActiveNav() {
    navbut.forEach(btn => btn.classList.remove('active'));

    if (isContactVisible) {
        navbut[2].classList.add('active'); // Contact
    } else if (!isHomeVisible && isProductsVisible) {
        navbut[1].classList.add('active'); // Products
    } else if (isHomeVisible) {
        navbut[0].classList.add('active'); // Home
    }
}

// === SectionOne (Home) Observer ===
const sectionOneObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        isHomeVisible = entry.isIntersecting;

        if (!isHomeVisible) {
            mainNav.classList.add('blur');
            lono.classList.remove('lono');
            lono.classList.add('chlono');
            bar.classList.remove('trait1');
            bar.classList.add('trait2');
            navbut.forEach(el => {
                el.classList.remove('normal', 'heart');
                el.classList.add('color-blur');
            });
        } else {
            mainNav.classList.remove('blur');
            lono.classList.add('lono');
            lono.classList.remove('chlono');
            bar.classList.remove('trait2');
            bar.classList.add('trait1');
            navbut.forEach(el => {
                el.classList.remove('color-blur');
                el.classList.add('heart', 'normal');
            });
        }

        updateActiveNav();
    });
}, { rootMargin: "-650px 0px 0px 0px" });


if (backImg) {
    sectionOneObserver.observe(backImg);
}

// === Product Section Observer ===
const product = document.getElementById('pro-container');
const productObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        isProductsVisible = entry.isIntersecting;
        updateActiveNav();
    });
});
if (product) {
    productObserver.observe(product);
}

// === Contact Section Observer ===
const contact = document.getElementById('contact');
const contactObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        isContactVisible = entry.isIntersecting;
        updateActiveNav();
    });
}, { rootMargin: "0px 0px -200px 0px" });

if (contact) {
    contactObserver.observe(contact);
} else {
    // console.warn("Contact section not found"); // suppressed for cleanliness
}

// === Favorites Logic ===

// Function to handle adding/removing favorites
function toggleFavorite(event) {
    event.preventDefault(); // Prevent link navigation
    event.stopPropagation(); // Stop bubbling to parent click handlers

    const heartIcon = event.currentTarget; // The clicked icon
    const productCard = heartIcon.closest('.pro');

    if (!productCard) return;

    const productImage = productCard.querySelector('img').src;
    const productName = productCard.querySelector('.des h5').innerText;

    // Create a unique ID for the product using the image source
    // (since names are duplicated)
    const productId = productImage;

    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];

    // Check if product is already in favorites
    const existingIndex = favorites.findIndex(item => item.id === productId);

    if (existingIndex > -1) {
        // Remove from favorites
        favorites.splice(existingIndex, 1);
        heartIcon.classList.remove('bxs-heart'); // Solid heart
        heartIcon.classList.add('bx-heart');   // Outline heart
        heartIcon.style.color = ''; // Reset color
    } else {
        // Add to favorites
        favorites.push({
            id: productId,
            name: productName,
            image: productImage
        });
        heartIcon.classList.remove('bx-heart');
        heartIcon.classList.add('bxs-heart');
        heartIcon.style.color = 'red'; // Optional: make it red
    }

    localStorage.setItem('favorites', JSON.stringify(favorites));
}

// Function to render favorites on favorites.html
function renderFavorites() {
    const favoritesList = document.getElementById('favorites-list');
    if (!favoritesList) return; // Not on favorites page

    const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favoritesList.innerHTML = ''; // Clear current list

    if (favorites.length === 0) {
        favoritesList.innerHTML = '<tr><td colspan="3">No favorites yet.</td></tr>';
        return;
    }

    favorites.forEach(product => {
        const tr = document.createElement('tr');

        // Remove button cell
        const tdRemove = document.createElement('td');
        const removeLink = document.createElement('a');
        removeLink.href = "#";
        const removeIcon = document.createElement('i');
        removeIcon.className = 'bx bx-x-circle';
        removeLink.appendChild(removeIcon);
        removeLink.onclick = (e) => {
            e.preventDefault();
            removeFromFavorites(product.id);
        };
        tdRemove.appendChild(removeLink);

        // Image cell
        const tdImage = document.createElement('td');
        const img = document.createElement('img');
        img.src = product.image;
        img.alt = product.name;
        tdImage.appendChild(img);

        // Name cell
        const tdName = document.createElement('td');
        tdName.innerText = product.name;

        tr.appendChild(tdRemove);
        tr.appendChild(tdImage);
        tr.appendChild(tdName);

        favoritesList.appendChild(tr);
    });
}

function removeFromFavorites(id) {
    let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
    favorites = favorites.filter(item => item.id !== id);
    localStorage.setItem('favorites', JSON.stringify(favorites));
    renderFavorites(); // Re-render logic
}

// Initialize
// Initialize function
function initFavorites() {
    console.log('Initializing Favorites Logic');
    // Attach listeners to heart icons on product pages
    const heartIcons = document.querySelectorAll('.pro .heart');
    heartIcons.forEach(icon => {
        icon.addEventListener('click', toggleFavorite);

        // Initialize state (check if already favorite)
        const productCard = icon.closest('.pro');
        if (productCard) {
            const productImage = productCard.querySelector('img').src;
            const productId = productImage; // matching logic in toggleFavorite
            const favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            if (favorites.some(item => item.id === productId)) {
                icon.classList.remove('bx-heart');
                icon.classList.add('bxs-heart');
                icon.style.color = 'red';
            }
        }
    });

    // Single Product Page Logic
    const singleProductBtn = document.querySelector('.single-pro-details button');
    if (singleProductBtn) {
        const mainImg = document.getElementById('MainImg');
        const productName = document.querySelector('.single-pro-details h4').innerText;

        // Helper to update button state
        const updateButtonState = (isFavorite) => {
            if (isFavorite) {
                singleProductBtn.innerText = 'Remove from favorite';
                singleProductBtn.style.backgroundColor = '#ff0000'; // Red color
                singleProductBtn.style.color = '#fff';
            } else {
                singleProductBtn.innerText = 'Add to favorite';
                singleProductBtn.style.backgroundColor = ''; // Reset to default (css)
                singleProductBtn.style.color = '';
            }
        };

        // Initialize state
        const productId = mainImg.src;
        console.log('Single Product Page detected. ID:', productId);

        let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
        const isFav = favorites.some(item => item.id === productId);
        updateButtonState(isFav);

        // Click handler
        singleProductBtn.addEventListener('click', () => {
            console.log('Button clicked');
            // Refresh favorites state
            let favorites = JSON.parse(localStorage.getItem('favorites')) || [];
            const existingIndex = favorites.findIndex(item => item.id === productId);

            if (existingIndex > -1) {
                // Remove
                favorites.splice(existingIndex, 1);
                updateButtonState(false);
                console.log('Removed from favorites');
            } else {
                // Add
                favorites.push({
                    id: productId,
                    name: productName,
                    image: productId // using src as id and image source
                });
                updateButtonState(true);
                console.log('Added to favorites');
            }
            localStorage.setItem('favorites', JSON.stringify(favorites));
        });
    }

    // Render favorites if we are on the favorites page
    renderFavorites();
}

// Run initialization
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initFavorites);
} else {
    initFavorites();
}
