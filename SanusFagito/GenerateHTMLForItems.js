const categories = {
  starter: {
    itemCategory: "starter",
    items: [
      { id: 1, Name: "Starter-Momos", rating: 4.5, price: 29 },
      { id: 2, Name: "Starter-PaneerFry", rating: 4.6, price: 29 },
      { id: 3, Name: "Starter-PaneerManchuria", rating: 4.7, price: 29 },
      { id: 4, Name: "Starter-PaneerRoll", rating: 4.8, price: 29 }
    ]
  },
  vegeterian: {
    itemCategory: "vegeterian",
    items: [
      { id: 5, Name: "Vegeterian-Biryani", rating: 5, price: 60 },
      { id: 6, Name: "Vegeterian-Manchuria", rating: 4.9, price: 45 },
      { id: 7, Name: "Vegeterian-Noodles", rating: 4.8, price: 49 },
      { id: 8, Name: "Vegeterian-PalakPaneer", rating: 4.7, price: 39 },
      { id: 9, Name: "Vegeterian-PaneerNoodles", rating: 4.6, price: 70 }
    ]
  },
  mushroom: {
    itemCategory: "mushroom",
    items: [
      { id: 10, Name: "Mushroom-Masala", rating: 4.5, price: 25 },
      { id: 11, Name: "Mushroom-MushroomFry", rating: 4.4, price: 30 }
    ]
  },
  semiVeg: {
    itemCategory: "semiVeg",
    items: [
      { id: 12, Name: "SemiVeg-EggBiryani", rating: 4.1, price: 70 },
      { id: 13, Name: "SemiVeg-EggManchuria", rating: 4.2, price: 55 },
      { id: 14, Name: "SemiVeg-EggNoodles", rating: 4.3, price: 59 }
    ]
  },
  iceCream: {
    itemCategory: "iceCream",
    items: [
      { id: 15, Name: "IceCream-Butterscotch", rating: 4.9, price: 20 },
      { id: 16, Name: "IceCream-Vanilla", rating: 4.8, price: 22 },
      { id: 17, Name: "IceCream-Strawberry", rating: 4.7, price: 24 },
      { id: 18, Name: "IceCream-Chocolate", rating: 4.6, price: 26 },
      { id: 19, Name: "IceCream-Mango", rating: 4.5, price: 28 }
    ]
  },
  cake: {
    itemCategory: "cake",
    items: [
      { id: 20, Name: "Cake-BlackForest", rating: 4.9, price: 30 },
      { id: 21, Name: "Cake-RedVelvet", rating: 4.7, price: 32 },
      { id: 22, Name: "Cake-ChocoTruffle", rating: 4.5, price: 36 }
    ]
  },
  milkShake: {
    itemCategory: "milkShake",
    items: [
      { id: 23, Name: "MilkShake-Oreo", rating: 4, price: 25 },
      { id: 24, Name: "MilkShake-Nutella", rating: 4.2, price: 27 },
      { id: 25, Name: "MilkShake-KitKat", rating: 4.4, price: 31 }
    ]
  }
};
window.onload = function () {
  const container = document.getElementById('food-items');
  if (!container) {
    console.error('Error: No element with id "food-items" found.');
    return;
  }
  for (const category in categories) {
    const categoryData = categories[category];
    const categoryDiv = document.createElement('div');
    categoryDiv.classList.add('category'); // Use class instead of id
    const categoryName = document.createElement('p');
    categoryName.classList.add('category-name'); // Use class instead of id
    categoryName.textContent = categoryData.itemCategory.charAt(0).toUpperCase() + categoryData.itemCategory.slice(1);
    categoryDiv.appendChild(categoryName);
    if (categoryData.items && Array.isArray(categoryData.items)) {
      categoryData.items.forEach(item => {
        console.log(`Rendering item: ${item.Name}`); // Debug log
        const itemName = item.Name.split('-')[1];
        const formattedName = itemName.replace(/([A-Z])/g, ' $1').trim();
        const imagePath = `Items/${category}/${item.Name}.jpeg`;
        const itemCard = document.createElement('div');
        itemCard.classList.add('item-card'); // Use class instead of id
        itemCard.innerHTML = `
          <div class="card-top">
            <i class="fa fa-star" class="rating">${item.rating}</i>
            <i class="fa fa-heart-o add-to-cart"></i>
          </div>
          <img src="${imagePath}" alt="${formattedName}">
          <p class="item-name">${formattedName}</p>
          <p class="item-price">Price: ₹${item.price}</p>
        `;
        categoryDiv.appendChild(itemCard);
      });
    } else {
      console.error(`No items found for category: ${category}`);
    }
    container.appendChild(categoryDiv);
  }
};
export { categories };