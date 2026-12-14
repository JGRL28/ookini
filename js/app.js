const navToggle = document.querySelector(".nav-toggle")
const navMenu = document.querySelector(".nav-menu")

navToggle.addEventListener("click", () => {
    navMenu.classList.toggle("nav-menu_visible")
})

const menuLinks = document.querySelectorAll('.nav-menu a[href^="#"]');

menuLinks.forEach(menuLinks => {
    menuLinks.addEventListener("click", function () {
        navMenu.classList.remove("nav-menu_visible")
    })
})

//  Selector con id 

document.getElementById("navegadorSelect").addEventListener("change", function () {
    var selectedOption = this.value;
    if (selectedOption !== "-- Elige una sección --") {
        window.location.href = selectedOption;
    }
});
// carga de imagen con lazy loading
document.addEventListener("DOMContentLoaded", function () {
    var observer = new IntersectionObserver(function (entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.backgroundImage = 'url("../img/Background.webp")';
                observer.unobserve(entry.target);
            }
        });
    }, { rootMargin: "100px" }); // Ajusta rootMargin según necesites

    document.querySelectorAll('body').forEach(el => {
        observer.observe(el);
    });
});
/*
(function(){
	var due_date = new Date('2026-12-13');
	var days_deadline = 1;
	
	var current_date = new Date();
	var utc1 = Date.UTC(due_date.getFullYear(), due_date.getMonth(), due_date.getDate());
	var utc2 = Date.UTC(current_date.getFullYear(), current_date.getMonth(), current_date.getDate());
	var days = Math.floor((utc2 - utc1) / (1000 * 60 * 60 * 24));
	
	if(days > 0) {
		var days_late = days_deadline-days;
		var opacity = (days_late*100/days_deadline)/100;
			opacity = (opacity < 0) ? 0 : opacity;
			opacity = (opacity > 1) ? 1 : opacity;
		if(opacity >= 0 && opacity <= 1) {
			document.getElementsByTagName("BODY")[0].style.opacity = opacity;
		}
		
	}
	
})()

*/


