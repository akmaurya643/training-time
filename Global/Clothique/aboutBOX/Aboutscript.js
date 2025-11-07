let DescriptionBox = document.getElementById('Description-box');
let AdditionalInformationBox = document.getElementById('Additional-Information-box');
let CustomerReviews = document.getElementById('Customer-Reviews');
let DescripationBtn = document.getElementById('Description');
let AdditionalBtn = document.getElementById('Additional');
let CustomerBtn = document.getElementById('Customer');

DescripationBtn.addEventListener("click", () => {

    DescriptionBox.style.display = "flex"
    CustomerReviews.style.display = "none"
    AdditionalInformationBox.style.display = "none"

});

AdditionalBtn.addEventListener("click", () => {

    DescriptionBox.style.display = "none"
    CustomerReviews.style.display = "none"
    AdditionalInformationBox.style.display = "flex"

});

CustomerBtn.addEventListener("click", () => {

    DescriptionBox.style.display = "none"
    CustomerReviews.style.display = "flex"
    AdditionalInformationBox.style.display = "none"
});
async function getProductDetails() {
    let main2 = document.getElementById('section-hero');
    const urlParams = new URLSearchParams(window.location.search);
    const myParam = urlParams.get('id');

    let productData = await fetch('https://dummyjson.com/products/'+myParam)
    let show = await productData.json()
// console.log(show.products[2])
    let  increasePrice = show.price + 100;
    let  discountedPrice = ((increasePrice * show.discountPercentage) / 100).toFixed(2)
    let main_box = '';
    
   main_box = ` <div class="about-hero">
            <div class="about-nav">
                <p><a href="#">Home</a> / <a href="#">Pages</a> / Single Product</p>
            </div>
            <div class="about-product-container">
                <div class="about-left">
                <div class="image-bg">
                    <img id="image-product" src="${show.thumbnail}" alt="">
                    </div>
                </div>
                <div class="about-right">
                    <div class="Product-information">
                        <h1 id="heading">${show.title}</h1>
                        <div class="rating-box">
                            <span class="rating">
                                <svg width="24" height="24" class="text-warning">
                                    <use xlink:href="#star-full"></use>
                                </svg>
                                <svg width="24" height="24" class="text-warning">
                                    <use xlink:href="#star-full"></use>
                                </svg>
                                <svg width="24" height="24" class="text-warning">
                                    <use xlink:href="#star-full"></use>
                                </svg>
                                <svg width="24" height="24" class="text-warning">
                                    <use xlink:href="#star-full"></use>
                                </svg>
                                <svg width="24" height="24" class="text-warning">
                                    <use xlink:href="#star-half"></use>
                                </svg>
                            </span>
                            <span class="rating-count">(${show.rating})</span>
                        </div>
                        <div class="price-box">
                            <span class="price">$${(increasePrice-discountedPrice).toFixed(2)}</span>
                            <span class="priceDiscount">$${increasePrice}</span>
                        </div>
                        <p>${show.description}</p>

                        <div class="color-toggle">
                            <h4>Color:</h4>

                            <input type="radio" class="btn-check" name="options-color" id="option5">
                            <label class="btn" for="option5">Green</label>

                            <input type="radio" class="btn-check" name="options-color" id="option6">
                            <label class="btn" for="option6">Orange</label>

                            <input type="radio" class="btn-check" name="options-color" id="option7">
                            <label class="btn" for="option7">Red</label>

                            <input type="radio" class="btn-check" name="options-color" id="option8">
                            <label class="btn" for="option8">Black</label>
                        </div>

                        <div class="swatch">
                            <h4>Size:</h4>
                            <input type="radio" class="btn-check" name="options-size" id="option9">
                            <label class="btn" for="option9">XL</label>

                            <input type="radio" class="btn-check" name="options-size" id="option10">
                            <label class="btn" for="option10">L</label>

                            <input type="radio" class="btn-check" name="options-size" id="option11">
                            <label class="btn" for="option11">M</label>

                            <input type="radio" class="btn-check" name="options-size" id="option12">
                            <label class="btn" for="option12">S</label>
                        </div>


                        <div class="product-quantity">
                            <div class=""><em>2 in stock</em></div>
                            <div class="stock-button-wrap">

                                <div class="input-group-product-qty">
                                    <button>
                                        <svg width="20" height="20">
                                            <use xlink:href="#minus"></use>
                                        </svg>
                                    </button>
                                    <input type="text" id="quantity" name="quantity" class="" value="1" min="1"
                                        max="100">
                                    <button>
                                        <svg width="20" height="20">
                                            <use xlink:href="#plus"></use>
                                        </svg>
                                    </button>
                                </div>


                                <div class="qty-button">
                                    <button type="submit" class=" btn-button btn-buy ">Buy now</button>
                                    <button type="submit" name="add-to-cart" value="1269" class="btn-button btn-add">Add
                                        to
                                        cart</button>
                                </div>
                            </div>
                        </div>
                        <div class="meta-product">
                            <div class="meta">
                                <h6>SKU:</h6>
                                <span>1223</span>
                            </div>
                            <div class="meta">
                                <h6>Category:</h6>
                                <a href="#">Category 1</a>, <a href="#"> Category 1</a>
                            </div>
                            <div class="meta">
                                <h6>Tags:</h6>
                                <a href="#">Tag 1</a>, <a href="#"> Tag 2</a>
                            </div>
                        </div>
                    </div>






                </div>
            </div>
        </div>`
    main2.innerHTML = main_box
    // console.log(main2)
}
getProductDetails()



