const cardData = [
{ src: "Starter.png", name: "Starter" },
{ src: "Vegeterian.png", name: "Vegetarian" },
{ src: "Mushroom.png", name: "Mushroom" },
{ src: "SemiVeg.png", name: "Semi Veg" },
{ src: "IceCream.png", name: "Ice Cream" },
{ src: "Cake.png", name: "Cake" },
{ src: "MilkShake.png", name: "Milk Shake" }
];
function generateCards() {
const container = document.getElementById('cards-container');
if (!container) {
    console.error('Error: No element with id "cards-container" found.');
    return;
}
cardData.forEach(card => {
    const cardDiv = document.createElement('div');
    cardDiv.className = 'list-card';
    const img = document.createElement('img');
    img.src = card.src;
    img.alt = "List";
    const link = document.createElement('a');
    link.href = "";
    link.className = 'list-name';
    link.textContent = card.name;
    cardDiv.appendChild(img);
    cardDiv.appendChild(link);
    container.appendChild(cardDiv);
});
}
window.onload = generateCards;