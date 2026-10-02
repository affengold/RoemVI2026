function openPanel(element) {

    const category = element.id;

    document.getElementById("panel-title").textContent =
        element.dataset.title;

    const items = document.querySelectorAll(".grid-item");

    items.forEach(item => {

        const link = item.querySelector("a");

        if (link && link.dataset.category === category) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }

    });

    document.getElementById("panel").classList.add("open");
}

function closePanel() {
    document.getElementById("panel").classList.remove("open");
}