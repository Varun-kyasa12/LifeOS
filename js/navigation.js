/* ==========================================
   LifeOS Navigation Module
========================================== */

document.addEventListener("DOMContentLoaded", () => {

    initializeNavigation();

});

/* ==========================================
   Initialize Navigation
========================================== */

function initializeNavigation() {

    const navItems = document.querySelectorAll(".nav-item");
    const pages = document.querySelectorAll(".page");

    navItems.forEach(button => {

        button.addEventListener("click", () => {

            const targetPage = button.dataset.page;

            /* Remove active class */

            navItems.forEach(item => item.classList.remove("active"));

            /* Add active class */

            button.classList.add("active");

            /* Hide all pages */

            pages.forEach(page => {

                page.classList.remove("active-page");

            });

            /* Show selected page */

            const selectedPage = document.getElementById(targetPage);

            if(selectedPage){

                selectedPage.classList.add("active-page");

            }

        });

    });

}