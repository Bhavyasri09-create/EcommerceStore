let products = [];

let cart =
JSON.parse(localStorage.getItem("cart"))
|| [];

function displayProducts(productsToShow){

    const container =
    document.getElementById("products");

    container.innerHTML="";

    productsToShow.forEach(product=>{

        container.innerHTML += `
<div class="card">

<img src="${product.image}" width="100%">

<h3>${product.name}</h3>

<p>₹${product.price}</p>

<button onclick="addToCart(${product.id})">
Add To Cart
</button>

</div>
`;
    });
}

displayProducts(products);

function addToCart(id){

    const existingItem = cart.find(item => item.id === id);

    if(existingItem){
        existingItem.quantity += 1;
    }
    else{
        const item = products.find(p => p.id === id);

        cart.push({
            ...item,
            quantity:1
        });
    }

    document.getElementById("cartCount")
    .innerText = cart.reduce((sum,item)=>sum+item.quantity,0);

    alert("Added To Cart");
    localStorage.setItem(
"cart",
JSON.stringify(cart)
);
}

function viewCart(){

    document.getElementById("cartModal")
    .style.display="block";

    let html="";

    let total=0;

    cart.forEach(item=>{

        total += item.price * item.quantity;

       html += `
<div style="margin-bottom:15px">

<b>${item.name}</b>
- ₹${item.price}

<br><br>

<button onclick="decreaseQty(${item.id})">➖</button>

${item.quantity}

<button onclick="increaseQty(${item.id})">➕</button>

<button onclick="removeItem(${item.id})">
❌
</button>

</div>
`;
    });

    document.getElementById("cartItems")
    .innerHTML=html;

    document.getElementById("totalPrice")
    .innerText=total;
}

function closeCart(){

    document.getElementById("cartModal")
    .style.display="none";
}

function placeOrder(){

    alert("Order Successful ✅");

    cart=[];

    document.getElementById("cartCount")
    .innerText=0;

    closeCart();
}

document.getElementById("search")
.addEventListener("input",function(){

    let value =
    this.value.toLowerCase();

    let filtered =
    products.filter(product =>
        product.name.toLowerCase()
        .includes(value)
    );

    displayProducts(filtered);
});
function removeItem(id){

    cart = cart.filter(item => item.id !== id);

    document.getElementById("cartCount")
    .innerText = cart.reduce((sum,item)=>sum+item.quantity,0);

    viewCart();
}
function increaseQty(id){

    const item = cart.find(item => item.id === id);

    item.quantity++;

    viewCart();
}

function decreaseQty(id){

    const item = cart.find(item => item.id === id);

    if(item.quantity > 1){
        item.quantity--;
    }

    viewCart();
}
function filterProducts(category){

    if(category==="all"){
        displayProducts(products);
        return;
    }

    const filtered = products.filter(
        product => product.name === category
    );

    displayProducts(filtered);
}

function toggleDarkMode(){

    document.body.classList.toggle("dark-mode");

    localStorage.setItem(
        "darkMode",
        document.body.classList.contains("dark-mode")
    );
}

if(localStorage.getItem("darkMode")==="true"){

    document.body.classList.add("dark-mode");

}
async function loadProducts(){

    const response =
    await fetch("http://localhost:3000/products");

    products =
    await response.json();

    displayProducts(products);
}

loadProducts();