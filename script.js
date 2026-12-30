$(document).ready(function(){
    $(window).scroll(function(){
        if(this.scrollY > 20){
            $('.navbar').addClass("sticky");
        }else{
            $('.navbar').removeClass("sticky");

        }
    });

// Toggle mobile navigation menu
$('.menu-btn').click(function(){
    $('.navbar .menu').toggleClass("active");
    $('.navbar i').toggleClass("active");
});

// Close mobile menu after clicking a navigation link
$('.navbar .menu li a').click(function(){
    $('.navbar .menu').removeClass("active");
    $('.navbar i').removeClass("active");
});

// typing animation script
var typed = new Typed(".typing", {
    strings: ["Frontend Developer", "Web Developer", "JavaScript Learner"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

var typed = new Typed(".typing-2", {
    strings: ["Frontend Developer", "Web Application Developer", "JavaScript Enthusiast"],
    typeSpeed: 100,
    backSpeed: 60,
    loop: true
});

// owl carousel script

$(`.carousel`).owlCarousel({
    margin: 20,
    loop: true,
    autoplayTimeout: 2000,
    autoplayHoverPause: true,
    responsive: {
        0:{
            items: 1,
            nav: false
        },
        600:{
            items: 2,
            nav: false
        },
        1000:{
            items: 3,
            nav: false
        }
    }

});

});

