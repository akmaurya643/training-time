


let close = document.querySelector('#close')
let navbar = document.querySelector('#navbar')
let menuIcon = document.querySelector('#menu1')
let card = document.querySelector('#box-container')
let cardBox3 = document.querySelector('#card-box3')
let quotes = document.querySelector('#quotes')
// console.log(card3)
let first = document.querySelector('#best-card-container')

menuIcon.addEventListener("click", () => {
    navbar.style.display = "flex"
    menuIcon.style.display = "none"
    close.style.display = "flex"

})


close.addEventListener("click", () => {
    navbar.style.display = "none"
    close.style.display = "none"
    menuIcon.style.display = "flex"
})

async function prodcut1() {
    let productData = await fetch('https://dummyjson.com/products?limit=12')
    let response = await productData.json();
    let card1 = response.products
    let discountedPrice = 0;
    let increasePrice = 0;
    let card_box = "";
    card1.forEach((items, key) => {

        increasePrice = items.price + 100;
        discountedPrice = ((increasePrice * items.discountPercentage) / 100).toFixed(2)
var onclik = "onclick='addToCart(" + JSON.stringify(items).replace(/'/g, "&apos;") + ")'";
        card_box += `  <div class="card-box">
                    <a href="./aboutBox/about.html?id=${items.id}">
                    <div class="card-product-image">
                        <img src="${items.thumbnail}" alt="">
                    </div>
                    </a>
                    <div class="card-product-name">
                        <h4>${items.title}</h4>
                        <span class="old-price">$${increasePrice}</span>
                        <span class="price">$${(increasePrice - discountedPrice).toFixed(2)}</span>
                        <span class="price-off">${items.discountPercentage}% OFF</span>
                    </div>
                    <div class="add-to-card">
                        <div class="input-box">
                            <input type="number" placeholder="1">
                        </div>
                        <div class="add-btn" ${onclik}>
                            <button class=""><span><i class="ri-shopping-cart-fill"></i> </span>Add to Card</button>
                        </div>
                        <div class="like-btn">
                            <button>
                                <i class="ri-heart-3-line"></i>
                            </button>
                        </div>
                    </div>
                </div>`
    })
    first.innerHTML = card_box;
}
prodcut1();

// second

async function prodcut2() {
    let productData = await fetch('https://dummyjson.com/products/category/home-decoration?limit=30')
    let response = await productData.json()
    let card3 = response.products
    // console.log(card3[0])

    let card3_bpx = ''
    let discountedPrice = 0;
    let increasePrice = 0;
    card3.forEach((items, key) => {

        increasePrice = items.price + 100;
        discountedPrice = ((increasePrice * items.discountPercentage) / 100).toFixed(2)
var oclik = "onclick='addToCart(" + JSON.stringify(items).replace(/'/g, "&apos;") + ")'";
        card3_bpx += `<div class="swiper-slide">
                            <div class="card-box2">
                            <a href="./aboutBox/about.html?id=${items.id}">
                                <div class="card-product-image">
                                    <img src="${items.thumbnail}"
                                        alt="">
                                </div>
                                </a>
                                <div class="card-product-name">
                                    <h4>${items.title}</h4>
                                    <span class="old-price">${increasePrice}</span>
                                    <span class="price">$${(increasePrice - discountedPrice).toFixed(2)}</span>
                                    <span class="price-off">${items.discountPercentage}% OFF</span>
                                </div>
                                <div class="add-to-card2">
                                    <div class="input-box">
                                        <input type="number" placeholder="1">
                                    </div>
                                    <div class="add-btn" ${oclik}>
                                        <button class=""><span><i class="ri-shopping-cart-fill"></i> </span>Add to
                                            Card</button>
                                    </div>
                                    <div class="like-btn">
                                        <button>
                                            <i class="ri-heart-3-line"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>`
    })
    cardBox3.innerHTML = card3_bpx
    // console.log(card3_bpx)
}
prodcut2()




async function name() {
    let productData = await fetch('https://dummyjson.com/products')
    let response = await productData.json()
    let card2 = response.products
    // console.log(card2[7][id])

    let HTMl_bpx = ''
    let discountedPrice = 0;
    card2.forEach((items, key) => {

        // const discount = Math.round(item.discountPercentage);
        discountedPrice = ((items.price * items.discountPercentage) / 100).toFixed(2);
        var oclik = "onclick='addToCart(" + JSON.stringify(items).replace(/'/g, "&apos;") + ")'";
        HTMl_bpx += `<div class="swiper-slide" >

                            <div class="card-box2" id="${key.id}">
                            <a href="./aboutBox/about.html?id=${items.id}">
                                <div class="card-product-image">
                                    <img src="${items.images}"
                                        alt="">
                                </div>
                                </a>
                                <div class="card-product-name">
                                    <h4>Product Item Name</h4>
                                    <span class="old-price">${items.price}</span>
                                    <span class="price">${(items.price - discountedPrice).toFixed(2)}</span>
                                    <span class="price-off">${items.discountPercentage}% OFF</span>
                                </div>
                                <div class="add-to-card2">
                                    <div class="input-box">
                                        <input type="number" placeholder="1">
                                    </div>
                                    <div class="add-btn" ${oclik}>
                                        <button class=""><span><i class="ri-shopping-cart-fill"></i> </span>Add to
                                            Card</button>
                                    </div>
                                    <div class="like-btn">
                                        <button>
                                            <i class="ri-heart-3-line"></i>
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>`
    })
    card.innerHTML = HTMl_bpx
}
name()


function goDetails(item) {
    console.log(item);

    localStorage.setItem("prodcut", JSON.stringify(item))
    // window.location.href = "";
}

// function getProductDetails(){
//     const product = localStorage.getItem("prodcut");
//     console.log("product from storate",JSON.parse(product))
// }
// getProductDetails();






async function textTitle() {
    let text = await fetch(`https://dummyjson.com/quotes?limit=34`)
    console.log("text", text)
    let response = await text.json()
    let text_quotes = response.quotes

    let text_box = ''

    text_quotes.forEach((items) => {
        text_box += ` <div class="swiper-slide">
                            <div class="text-conent">
                                <p>"${items.quote}"</p>
                                <h3>${items.author}</h3>
                            </div>
                        </div>`
    })
    quotes.innerHTML = text_box;
    // console.log(text_box)
}
textTitle()








  function addToCart(product) {
    let pro  = { ...product, quantity: 1 };
    console.log("pro", pro)
    let cartItems = JSON.parse(localStorage.getItem('cart')) || [];
console.log("cartItems", cartItems)

    let existingItemIndex = cartItems.findIndex(item => item.id === pro.id);
    console.log("existingItemIndex", existingItemIndex)
    console.log("existingItem", cartItems[existingItemIndex])
// return;
    if (existingItemIndex !== -1) {
        let existingItem = cartItems[existingItemIndex];

        if (existingItem.quantity >= 5) {
            alert("You have already added 5 quantity to " + existingItem.title + " item");
            return;
        }

        existingItem.quantity += 1;
        cartItems[existingItemIndex] = existingItem;
    } else {
        cartItems.push(pro);
    }

    localStorage.setItem('cart', JSON.stringify(cartItems));
    alert('Item added to cart!');
}