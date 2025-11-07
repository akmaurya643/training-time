function displayCart() {
    const addCard = document.getElementById('addcard');
    let cart = JSON.parse(localStorage.getItem('cart')) || [];

let productData2 = ""
let increasePrice = ''
 cart.forEach(item => {
increasePrice = item.price + 100
  var oclik = "onclick='addToCart(" + JSON.stringify(item).replace(/'/g, "&apos;") + ", this)'";
  productData2 +=  `   <tr>
                        <td class="card-product-list">
                            <div class="image-main-box">
                                <div class="image-box">

                                    <img src="${item.thumbnail}"
                                        alt="product name" class="img-fluid">

                                </div>
                                <div class="card-detail">
                                    <h3 class="card-title">
                                        <a href="#" class="text-decoration-none">${item.title}</a>
                                    </h3>
                                </div>
                            </div>
                        </td>

                        <td class="quantity-main">

                            <div class="input-group">

                                <button type="button" ${oclik} class="btn-number" data-type="minus">
                                    <svg width="16" height="16">
                                        <use xlink:href="#minus"></use>
                                    </svg>
                                </button>


                                <input type="text" id="quantity" name="quantity" class="form-control" value=${item.quantity}>


                                <button type="button" ${oclik} class="btn-number" data-type="plus" data-field="">
                                    <svg width="16" height="16">
                                        <use xlink:href="#plus"></use>
                                    </svg>
                                </button>


                            </div>
                        </td>
                        <td class="price-box">
                            <div class="total-price">
                                <span class="money text-dark">product :- $${increasePrice}</span>
                                <span class="money text-dark">QTY:- $${(increasePrice*item.quantity).toFixed(2)}</span>
                            </div>
                        </td>
                        <td class="delete-card">
                            <div class="card-remove">
                                <a href="#">
                                    <svg width="24" height="24">
                                        <use xlink:href="#trash"></use>
                                    </svg>
                                </a>
                            </div>
                        </td>
                    </tr>`

});
    
   addCard.innerHTML = productData2
//    console.log(productData2)
}

 
displayCart();
setInterval(()=>{
    displayCart();
},10000)

function addToCart(product, e) {
    let type = e.getAttribute("data-type");
    let pro  = { ...product, quantity: 1 };
    let cartItems = JSON.parse(localStorage.getItem('cart')) || [];

    let existingItemIndex = cartItems.findIndex(item => item.id === pro.id);
    if (existingItemIndex !== -1) {
        let existingItem = cartItems[existingItemIndex];

        if(type=="plus"){
            if (existingItem.quantity >= 5) {
                alert("You have already added 5 quantity to " + existingItem.title + " item");
                return;
            }
            existingItem.quantity += 1;
        }else if(type=="minus"){
            if(existingItem.quantity==1){
                alert("Not allowed");
                return;
            }
            existingItem.quantity -= 1;
        }
        cartItems[existingItemIndex] = existingItem;
    } else {
        cartItems.push(pro);
    }
    localStorage.setItem('cart', JSON.stringify(cartItems));
    displayCart();
}