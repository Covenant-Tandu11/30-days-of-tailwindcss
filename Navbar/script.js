const menuIcon = document.getElementById('menu-icon');
const navbar = document.getElementById('navbar');

menuIcon.addEventListener('click', ()=>{
    navbar.style.display = 'block';
    menuIcon.style.display = 'none';
})

