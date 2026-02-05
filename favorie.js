// import heartIcon from "./script.js";
document.addEventListener('DOMContentLoaded', () => {
    const titlee = document.querySelector('#cart h2');
    titlee.textContent = 'Your favorites list is empty';

    // Find the heart icon
    const heartIcon = document.getElementById('heartIcon');
    alert('The script is linked to this page ' + heartIcon);

    // Add click event listener to the heart icon
    heartIcon.addEventListener('click', () => { 
        alert('event listened');
        titlee.textContent = 'Your favorite products';
        addProductToFavorites();
    });

    function addProductToFavorites() {
        console.log('Adding favorites');
        const newRow = document.createElement('tr');
        newRow.innerHTML = `
            <td><i class='bx bx-x-circle'></i></td>
            <td><img src="image/imgproduct/img1.png" alt=""></td>
            <td>Product X</td>
        `;

        const favoritesTable = document.querySelector('#cart tbody');
        favoritesTable.appendChild(newRow);
    }
});

//removing rows
document.addEventListener('DOMContentLoaded', () => {
    // Add click event listener to x-circle icons
    const removeIcons = document.querySelectorAll('#cart tbody .bx-x-circle');
    removeIcons.forEach(icon => {
        icon.addEventListener('click', (event) => {
            const row = icon.closest('tr'); // Find the closest row to the clicked icon
            row.remove(); // Remove the row from the DOM
        });
    });
});

