const foods = [
{
id:1,
name:"Burger",
image:"https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400",
description:"Cheesy Veg Burger",
price:199,
rating:4.5
},

{
id:2,
name:"Pizza",
image:"https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400",
description:"Delicious Pizza",
price:299,
rating:4.8
},

{
id:3,
name:"Pasta",
image:"https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=400",
description:"Creamy White Sauce Pasta",
price:249,
rating:4.4
}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

let container = document.getElementById("foodContainer");

if(container){

foods.forEach(food=>{

container.innerHTML += `

<div class="col-md-4 mb-4">

<div class="card h-100 shadow">

<img src="${food.image}"
class="card-img-top"
height="250">

<div class="card-body">

<h4>${food.name}</h4>

<p>${food.description}</p>

<p><strong>₹${food.price}</strong></p>

<p>⭐ ${food.rating}</p>

<button class="btn btn-success"
onclick="addToCart(${food.id})">
Add To Cart
</button>

</div>

</div>

</div>

`;

});

}
function addToCart(id){

let food = foods.find(item => item.id === id);

let existingItem = cart.find(item => item.id === id);

if(existingItem){
existingItem.quantity++;
}
else{
cart.push({
...food,
quantity:1
});
}

localStorage.setItem("cart", JSON.stringify(cart));

alert(food.name + " added to cart");
}
let cartContainer = document.getElementById("cartItems");

if(cartContainer){

displayCart();

}

function increaseQty(id){

let item = cart.find(item => item.id === id);

item.quantity++;

localStorage.setItem("cart", JSON.stringify(cart));

displayCart();

}

function decreaseQty(id){

let item = cart.find(item => item.id === id);

if(item.quantity > 1){
item.quantity--;
}

localStorage.setItem("cart", JSON.stringify(cart));

displayCart();

}

function displayCart(){

cartContainer.innerHTML="";

let total = 0;

cart.forEach((item)=>{

total += item.price * item.quantity;

cartContainer.innerHTML += `

<div class="card p-3 mb-3">

<h4>${item.name}</h4>

<p>Price : ₹${item.price}</p>

<p>Quantity : ${item.quantity}</p>

<div class="mt-2">

<button class="btn btn-success px-3"
onclick="increaseQty(${item.id})">+</button>

<button class="btn btn-danger px-3"
onclick="decreaseQty(${item.id})">-</button>

</div>

</div>

`;

});

document.getElementById("total").innerHTML =
"Total Amount : ₹" + total;

}

let summaryItems = document.getElementById("summaryItems");

if(summaryItems){

let total = 0;

cart.forEach(item => {

total += item.price * item.quantity;

summaryItems.innerHTML += `
<div class="card p-3 mb-3">
<h4>${item.name}</h4>
<p>Price : ₹${item.price}</p>
<p>Quantity : ${item.quantity}</p>
</div>
`;

});

document.getElementById("summaryTotal").innerHTML =
"Total Amount : ₹" + total;

}

async function placeOrder(){

document.getElementById("message").innerHTML =
"Processing Order...";

let orderPromise = new Promise((resolve)=>{

setTimeout(()=>{

resolve();

},3000);

});

await orderPromise;

let orderId = Math.floor(Math.random()*100000);

document.getElementById("message").innerHTML =
"✅ Order Confirmed! Order ID : " + orderId;

localStorage.removeItem("cart");

}