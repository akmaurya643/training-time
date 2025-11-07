import React from 'react';

const districts = [
  
  "Ajmer", "Alwar", "Banswara", "Baran", "Barmer", "Bharatpur", "Bhilwara",
  "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Dholpur", "Dungarpur",
  "Hanumangarh", "Jaipur", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu",
  "Jodhpur", "Karauli", "Kota", "Nagaur", "Pali", "Pratapgarh", "Rajsamand",
  "Sawai Madhopur", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"
];

const Place = () => {
  return (
    <div className="max-w-20 mx-auto list-place">
      <ul className="bg-blue-400 rounded-md h-85 absolute top-[9.2rem] left-[5rem] p-2 max-w-xs mx-auto overflow-auto">
        {districts.map((district, index) => (
          <li key={index} className="p-2 cursor-pointer hover:bg-gray-200 rounded">
            {district}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Place;
