var swiper = new Swiper(".mySwiper", {
            slidesPerView: 3,
            spaceBetween: 30,
            pagination: {
                el: ".swiper-pagination",
                type: "fraction",
            },
            breakpoints: {
                374: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                },
                   424: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                },
                465:{
                      slidesPerView: 1,
                    spaceBetween: 30,
                },
                640: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                1024: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
            },
            navigation: {
                nextEl: ".next",
                prevEl: ".prev",
            },
        });

        var swiper2 = new Swiper(".mySwiper2", {
            slidesPerView: 3,
            spaceBetween: 30,
            pagination: {
                el: ".swiper-pagination",
                type: "fraction",
            },
            breakpoints: {      
                374: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                },
                   424: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                },
                465:{
                      slidesPerView: 1,
                    spaceBetween: 30,
                },
                640: {
                    slidesPerView: 2,
                    spaceBetween: 40,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 4,
                    spaceBetween: 20,
                },
            },
            navigation: {
                nextEl: ".next2",
                prevEl: ".prev2",
            },
        });

        var swipe3 = new Swiper(".mySwiper3", {
            slidesPerView: 3,
            spaceBetween: 30,
            pagination: {
                el: ".swiper-pagination",
                type: "fraction",
            },
            breakpoints: {
                 374: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                },
                   424: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                },
                465: {
                    slidesPerView: 1,
                    spaceBetween: 20,
                },
                640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 3,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 20,
                },
            },
            navigation: {
                nextEl: ".next2",
                prevEl: ".prev2",
            },
        });

        var swiper4 = new Swiper(".mySwiper4", {
            slidesPerView: 3,
            spaceBetween: 30,
            pagination: {
                el: ".swiper-pagination",
                type: "fraction",
            },
            breakpoints: {
               374: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                },
                   424: {
                    slidesPerView: 1,
                    spaceBetween: 30,
                },
                640: {
                    slidesPerView: 2,
                    spaceBetween: 20,
                },
                768: {
                    slidesPerView: 2,
                    spaceBetween: 10,
                },
                1024: {
                    slidesPerView: 3,
                    spaceBetween: 30,
                },
            },
            navigation: {
                nextEl: ".next2",
                prevEl: ".prev2",
            },
        });



//         let card = document.querySelector('#box-container');

// async function name() {
//     try {
//         let productData = await fetch('https://dummyjson.com/products');
//         let response = await productData.json();
//         let products = response.products;

//         let HTML_box = '';

//         products.forEach((item, key) => {
//             const discountedPrice = (item.price - (item.price * item.discountPercentage / 100)).toFixed(2);

//             const discount = Math.round(item.discountPercentage);

//             HTML_box += `
//                 <div class="swiper-slide">
//                     <div class="card-box2" id="${item.id}">
//                         <div class="card-product-image">
//                             <img src="${item.thumbnail}" alt="${item.title}">
//                         </div>
//                         <div class="card-product-name">
//                             <h4>${item.title}</h4>
//                             <span class="old-price">$${item.price}</span>
//                             <span class="price">$${discountedPrice}</span>
//                             <span class="price-off">${discount}% OFF</span>
//                         </div>
//                         <div class="add-to-cart2">
//                             <div class="input-box">
//                                 <input type="number" placeholder="1" min="1" value="1">
//                             </div>
//                             <div class="add-btn">
//                                 <button>
//                                     <span><i class="ri-shopping-cart-fill"></i></span> Add to Cart
//                                 </button>
//                             </div>
//                             <div class="like-btn">
//                                 <button>
//                                     <i class="ri-heart-3-line"></i>
//                                 </button>
//                             </div>
//                         </div>
//                     </div>
//                 </div>`;
//         });

       
//         card.innerHTML = HTML_box;

//     } catch (error) {
//         console.error('Error fetching product data:', error);
//     }
// }


// name();













// let card = document.querySelector('#box-container')

// async function name() {
//     let productData = await fetch('https://dummyjson.com/products')
//     let response = await productData.json()
//     let   card2   = response.products


//     let HTMl_bpx = ''
//         let discountedPrice = 0;
//        card2.forEach((items, key) => {
        
//             // const discount = Math.round(item.discountPercentage);
//         discountedPrice = ((items.price*items.discountPercentage)/100).toFixed(2);
//         var oclik = "onclick='goDetails(" + JSON.stringify(items).replace(/'/g, "&apos;") + ")'";
//         HTMl_bpx += `<div class="swiper-slide" >

//                             <div class="card-box2" id="${key.id}">
//                                 <div class="card-product-image" ${oclik}>
//                                     <img src="${items.thumbnail}"
//                                         alt="">
//                                 </div>
//                                 <div class="card-product-name">
//                                     <h4>Product Item Name</h4>
//                                     <span class="old-price">${items.price}</span>
//                                     <span class="price">${(items.price-discountedPrice).toFixed(2)}</span>
//                                     <span class="price-off">${items.discountPercentage}% OFF</span>
//                                 </div>
//                                 <div class="add-to-card2">
//                                     <div class="input-box">
//                                         <input type="number" placeholder="1">
//                                     </div>
//                                     <div class="add-btn">
//                                         <button class=""><span><i class="ri-shopping-cart-fill"></i> </span>Add to
//                                             Card</button>
//                                     </div>
//                                     <div class="like-btn">
//                                         <button>
//                                             <i class="ri-heart-3-line"></i>
//                                         </button>
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>`
//        })
// card.innerHTML = HTMl_bpx
// }
// name()
// function goDetails(item){
//     console.log(item);
    
//     localStorage.setItem("prodcut", JSON.stringify(item))
//     // window.location.href = "";
// }