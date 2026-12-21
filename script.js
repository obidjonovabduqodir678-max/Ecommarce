let products = [];
let cartList = document.querySelector("#cart");
let totalOutput = document.querySelector("#total");
let cart = [];

async function getProducts() {
    try{
        let res = await fetch(`https://fakestoreapi.com/products/`);
        let data = await res.json()

        products = data;

        products = data.map(product => ({
            ...product,
            liked: false
        }));

        console.log(data);
        
        render();
    }catch(err){
        console.log(err);
        
    }
}

getProducts()   

function render() {
    productsContent.innerHTML ="";

    products.forEach((product, index) =>{
        productsContent.innerHTML += `
            <div class="card">
                <img src="${product.image}" alt="${product.title}">
                <h3>${product.title}</h3>
                <p>${product.price} $</p>
                <button class="${product.liked ? "liked" : ""}" onclick="toggleLike(${index})">❤</button>
                <button onclick="addToCart(${index})">🛒 Add</button>
            </div>
        `
    })

    cartList.innerHTML = "";

    cart.forEach((item, index) => {
        cartList.innerHTML += `
            <li>
                ${item.title} x ${item.count} =
                ${item.price * item.count} $
                <button onclick="removeFromCart(${index})">🗑️</button>
            </li>
        `;
    });

    let total = cart.reduce((sum, item) => sum + item.price * item.count, 0);

    totalOutput.textContent = `Total: ${total.toFixed(2)} $`;
}

let productsContent = document.querySelector("#products");

function toggleLike(index){
    products[index].liked = !products[index].liked;

    render();
}

function addToCart(index){

    let product = products[index];

    let item = cart.find((item) => item.title == product.title);

    if(item){
        item.count += 1;
    }else{
        cart.push({
            title: product.title,
            price: product.price,
            count: 1
        });
    }

    render();
}

function removeFromCart(index){
    cart.splice(index, 1);

    render();
}