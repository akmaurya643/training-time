// import React, { useState, useEffect } from "react";
// import "./ImageSlider2.css"; // CSS separate file

// const images = [
//   "https://picsum.photos/id/1015/800/500",
//   "https://picsum.photos/id/1016/800/500",
//   "https://picsum.photos/id/1018/800/500",
//   "https://picsum.photos/id/1020/800/500",
// ];

// const ImageSlider2 = () => {
//   const [current, setCurrent] = useState(0);

//   useEffect(() => {
//     const interval = setInterval(() => {
//       setCurrent((prev) => (prev + 1) % images.length);
//     }, 3000); 
//     return () => clearInterval(interval);
//   }, []);

//   return (
//     <div className="slider-container">
//       {images.map((img, index) => {
//         // Calculate width based on position
//         let width = "0%";
//         if (index === current) width = "80%";
//         else if (index === (current + 1) % images.length) width = "20%";

//         return (
//           <img
//             key={index}
//             src={img}
//             alt={`Slide ${index}`}
//             className="slide"
//             style={{
//               width: width,
//               opacity: width === "0%" ? 0 : 1,
//               zIndex: index === current ? 2 : 1,
//             }}
//           />
//         );
//       })}
//     </div>
//   );
// };

// export default ImageSlider2;






/* .slider-container {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 100%;
  overflow: hidden;
  gap: .4rem;
  height: 500px;
  position: relative;
  background: #000;
}

.slide {
  height: 100%;
  width: 100%;
  object-fit: cover;
  border-radius: 10px;
  transition: all 0.8s ease;
  
}

.imageBox{
      
    width: 100%;
    height: 300px;
    background-color: red;
} 
 */