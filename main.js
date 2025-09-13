let menu = document.querySelector(".menu");
let menu_box = document.querySelector(".menu-box");

menu_box.style.right = "-215px";

menu.onclick = function () {
    if (menu_box.style.right === "-215px") {
        menu_box.style.right = "-19px";
        menu.innerHTML = '<i class="fa-solid fa-xmark"></i>';
    } else {
        menu_box.style.right = "-215px";
        menu.innerHTML = '<i class="fa-sharp fa-solid fa-bars"></i>';
    }
};

menu_box.querySelectorAll('a').forEach((link) => {
    link.onclick = function () {
        menu_box.style.right = "-215px";
        menu.innerHTML = '<i class="fa-sharp fa-solid fa-bars"></i>';
    };
});

