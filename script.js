const hamburger = document.querySelector('.hamburger');
const navContainer = document.getElementById('nav-container');
const body = document.body;

 
hamburger.addEventListener('click', () => {
    navContainer.classList.toggle('mobile-active');
    
 
    body.classList.toggle('no-scroll');
    
 
    const icon = hamburger.querySelector('i');
    if (navContainer.classList.contains('mobile-active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
    } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

 
const navItems = document.querySelectorAll('.nav-item');

navItems.forEach(item => {
    item.addEventListener('click', function() {
 
        navItems.forEach(nav => nav.classList.remove('active'));
        this.classList.add('active');
        
 
        if (window.innerWidth <= 992) {
            navContainer.classList.remove('mobile-active');
            body.classList.remove('no-scroll');
            hamburger.querySelector('i').classList.remove('fa-xmark');
            hamburger.querySelector('i').classList.add('fa-bars');
        }
    });
});

 
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});