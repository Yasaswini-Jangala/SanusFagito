import {categories as foodItem} from './GenerateHTMLForItems';
console.log(foodItem);
function displayItems() {
  var starter = document.getElementById('starter');
  var vegeterian = document.getElementById('vegeterian');
  var mushroom = document.getElementById('mushroom');
  var semiVeg = document.getElementById('semiVeg');
  var iceCream = document.getElementById('iceCream');
  var cake = document.getElementById('cake');
  var milkShake = document.getElementById('milkShake');
  const starterData = foodItem.starter;
  const vegeterianData = foodItem.vegeterian;
  const mushroomData = foodItem.mushroom;
  const semiVegData = foodItem.semiVeg;
  const iceCreamData = foodItem.iceCream;
  const cakeData = foodItem.cake;
  const milkShakeData = foodItem.milkShake;
  console.log('Starter Data:', starterData);
  console.log('Vegeterian Data:', vegeterianData);
  console.log('Mushroom Data:', mushroomData);
  console.log('SemiVeg Data:', semiVegData);
  console.log('IceCream Data:', iceCreamData);
  console.log('Cake Data:', cakeData);
  console.log('MilkShake Data:', milkShakeData);
  starterData.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.classList.add('item-card');
    itemCard.innerHTML = `
      <div class="card-top">
        <i class="fa fa-star" class="rating">${item.rating}</i>
        <i class="fa fa-heart-o add-to-card"></i>
      </div>
      <img src="Items/starter/${item.Name}.jpeg" alt="${item.Name}">
      <p class="item-name">${item.Name.split('-')[1]}</p>
      <p class="item-price">Price: ₹${item.price}</p>
    `;
    starter.appendChild(itemCard);
  });
  vegeterianData.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.classList.add('item-card');
    itemCard.innerHTML = `
      <div class="card-top">
        <i class="fa fa-star" class="rating">${item.rating}</i>
        <i class="fa fa-heart-o add-to-card"></i>
      </div>
      <img src="Items/vegeterian/${item.Name}.jpeg" alt="${item.Name}">
      <p class="item-name">${item.Name.split('-')[1]}</p>
      <p class="item-price">Price: ₹${item.price}</p>
    `;
    vegeterian.appendChild(itemCard);
  });
  mushroomData.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.classList.add('item-card');
    itemCard.innerHTML = `
      <div class="card-top">
        <i class="fa fa-star" class="rating">${item.rating}</i>
        <i class="fa fa-heart-o add-to-card"></i>
      </div>
      <img src="Items/mushroom/${item.Name}.jpeg" alt="${item.Name}">
      <p class="item-name">${item.Name.split('-')[1]}</p>
      <p class="item-price">Price: ₹${item.price}</p>
    `;
    mushroom.appendChild(itemCard);
  });
  semiVegData.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.classList.add('item-card');
    itemCard.innerHTML = `
      <div class="card-top">
        <i class="fa fa-star" class="rating">${item.rating}</i>
        <i class="fa fa-heart-o add-to-card"></i>
      </div>
      <img src="Items/semiVeg/${item.Name}.jpeg" alt="${item.Name}">
      <p class="item-name">${item.Name.split('-')[1]}</p>
      <p class="item-price">Price: ₹${item.price}</p>
    `;
    semiVeg.appendChild(itemCard);
  });
  iceCreamData.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.classList.add('item-card');
    itemCard.innerHTML = `
      <div class="card-top">
        <i class="fa fa-star" class="rating">${item.rating}</i>
        <i class="fa fa-heart-o add-to-card"></i>
      </div>
      <img src="Items/iceCream/${item.Name}.jpeg" alt="${item.Name}">
      <p class="item-name">${item.Name.split('-')[1]}</p>
      <p class="item-price">Price: ₹${item.price}</p>
    `;
    iceCream.appendChild(itemCard);
  });
  cakeData.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.classList.add('item-card');
    itemCard.innerHTML = `
      <div class="card-top">
        <i class="fa fa-star" class="rating">${item.rating}</i>
        <i class="fa fa-heart-o add-to-card"></i>
      </div>
      <img src="Items/cake/${item.Name}.jpeg" alt="${item.Name}">
      <p class="item-name">${item.Name.split('-')[1]}</p>
      <p class="item-price">Price: ₹${item.price}</p>
    `;
    cake.appendChild(itemCard);
  });
  milkShakeData.forEach(item => {
    const itemCard = document.createElement('div');
    itemCard.classList.add('item-card');
    itemCard.innerHTML = `
      <div class="card-top">
        <i class="fa fa-star" class="rating">${item.rating}</i>
        <i class="fa fa-heart-o add-to-card"></i>
      </div>
      <img src="Items/milkShake/${item.Name}.jpeg" alt="${item.Name}">
      <p class="item-name">${item.Name.split('-')[1]}</p>
      <p class="item-price">Price: ₹${item.price}</p>
    `;
    milkShake.appendChild(itemCard);
  });
}
displayItems();