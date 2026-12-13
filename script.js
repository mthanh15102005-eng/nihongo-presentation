
const pages = document.querySelectorAll(".page");

let currentPage = 0;

function showPage(index) {

    if (index < 0 || index >= pages.length) {
        return;
    }

    pages[currentPage].classList.remove("active");

    currentPage = index;

    pages[currentPage].classList.add("active");

    document.getElementById("pageNumber").textContent =
        (currentPage + 1) + " / " + pages.length;

    window.scrollTo(0, 0);
}

function movePage(number) {
    showPage(currentPage + number);
}

document.addEventListener("keydown", function(event) {

    if (event.key === "ArrowRight") {
        movePage(1);
    }

    if (event.key === "ArrowLeft") {
        movePage(-1);
    }

});
