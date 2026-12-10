const topnav = document.getElementById("topnav");

document.addEventListener("mousemove", function(event) {

    if (event.clientY <= 10) {
        topnav.classList.add("show");
    } else if (event.clientY > 80) {
        topnav.classList.remove("show");
    }

});
