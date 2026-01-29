const cards = document.querySelectorAll("[data-card]");

cards.forEach(card => {
    card.addEventListener("click", () => {
        cards.forEach(c => {
            c.classList.remove("active");
            c.querySelector("input").checked = false;
        });

        card.classList.add("active");
        card.querySelector("input").checked = true;
    });
});
