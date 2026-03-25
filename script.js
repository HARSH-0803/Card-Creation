const btn = document.getElementById("addCard");

btn.addEventListener("click", () => {
    createCard(
        "Test Video",
        "My Channel",
        12000,
        3,
        "12:10",
        "ASSESTS/Image of Thumbnail.avif"
    );
        alert("Here the button is Clicked so the new Thumbnail will be there!!")

});

function createCard(title, cName, views, monthsOld, duration, thumbnail) {

    const wrapper = document.getElementById("cardsWrapper");

    // Convert views (number → formatted text)
    let Main_View;
    if (views >= 1000000) {
        Main_View = Math.floor((views / 1000000).toFixed(1)) + "M";
    } else if (views >= 1000) {
        Main_View = Math.floor((views / 1000).toFixed(1)) + "K";
    } else {
        Main_View = views;
    }

    // Create card div
    const card = document.createElement("div");
    card.className = "container";

    card.innerHTML = `
        <div class="image">
            <img src="${thumbnail}" alt="Thumbnail">
            <span class="duration">${duration}</span>
        </div>
        <div class="column">
            <div class="header">${title}</div>
            <div class="details">
                ${cName} · ${Main_View} Views · ${monthsOld} months ago
            </div>
            <button style="margin-top:2.5vh;"class="button-delete">❌ Delete</button>
        </div>
    `;
    card.querySelector(".button-delete").addEventListener("click",(e)=>{
    e.stopPropagation();
    card.remove();
});

    wrapper.appendChild(card);
}

