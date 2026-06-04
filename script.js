const nav = document.querySelector('.navbar');
const links = document.querySelectorAll('.nav-links a, .btn');
const header = document.querySelector('.section--1');
const navHeight = nav.getBoundingClientRect().height;

links.forEach(link => link.addEventListener('click', function(e){
    e.preventDefault();
    const targetId = e.currentTarget.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    window.scrollTo({
        top: targetSection.offsetTop - navHeight,
        behavior: 'smooth'
    });
}));

const stickyNav = function(entries){
    const entry = entries[0];
    if(!entry.isIntersecting) nav.classList.add('sticky');
    else nav.classList.remove('sticky');
};

const headerObserver = new IntersectionObserver(stickyNav, {
    root: null,
    threshold:  0,
});

headerObserver.observe(header);