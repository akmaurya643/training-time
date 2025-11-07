const first = document.getElementById('first')
async function prodcut1() {
    let productData = await fetch('https://dummyjson.com/products?limit=500')
    // console.log(productData)
    let response = await productData.json();
    // console.log(response)
    let card1 = response.products
    // console.log(card1)
    let discountedPrice = 0;
    let increasePrice = 0;
    let card_box = "";
    // console.log(card1)
    card1.forEach((items, key) => {

        increasePrice = items.price + 100;
        discountedPrice = ((increasePrice * items.discountPercentage) / 100).toFixed(2)
  var oclik = "onclick='addToCart(" + JSON.stringify(items).replace(/'/g, "&apos;") + ")'";
        card_box += ` <div class="card-box">
                       <a href="../aboutBOX/about.html?id=${items.id}">
                         <div class="card-product-image3">
                            <img src="${items.thumbnail}" alt="">
                        </div>
                       </a>
                        <div class="card-product-name">
                            <h4>${items.title}</h4>
                            <span class="old-price">$${increasePrice}</span>
                            <span class="price">$${(increasePrice - discountedPrice).toFixed(2)}</span>
                            <span class="price-off">${items.discountPercentage}% OFF</span>
                        </div>
                        <div class="add-to-card3">
                            <div class="input-box2">
                                <input type="number" placeholder="1">
                            </div>
                            <div class="add-btn">
                                <button class="" ${oclik}"><svg width="18" height="18"><use xlink:href="#cart"></use></svg> <span>Add to Card</span></button>
                            </div>
                            <div class="like-btn">
                                <button>
                                    <svg width="18" height="18">
                                        <use xlink:href="#heart"></use>
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>`
    })
    first.innerHTML = card_box;
}
prodcut1();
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
 

