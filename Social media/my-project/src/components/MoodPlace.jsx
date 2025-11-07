import React from 'react';

const moodBasedPlaces = [
  { mood: "Adventurous", places: ["Mountains", "Jungle Safari", "Hiking Trails", "Desert Safari", "Rafting Zone"] },
  { mood: "Romantic", places: ["Beach", "Hill Station", "Lakeside", "Sunset Point", "Couple Resort"] },
  { mood: "Spiritual", places: ["Temple", "Ashram", "Meditation Center", "Holy River", "Church"] },
  { mood: "Relaxing", places: ["Spa Retreat", "Resort", "Backwaters", "Countryside", "Quiet Cafe"] },
  { mood: "Cultural", places: ["Heritage Fort", "Museum", "Palace", "Handicraft Village", "Art Gallery"] },
  { mood: "Urban/Modern", places: ["Mall", "Amusement Park", "Night Club", "Cinema", "Food Street"] }
];

const MoodPlace = () => {
  return (
    <div className="w-[90%] flex-wrap gap-3  h-auto sm:overflow-auto p-3 bg-gray-900/95 flex  justify-around rounded-3xl absolute md:left-0 left-[2.7rem] top-[9.2rem] list-place ">
      {moodBasedPlaces.map((group, idx) => (
        <div key={idx} className="">
          <h2 className="text-[16px] h-auto font-bold text-blue-700 ">{group.mood}</h2>
          <ul className="p-1 rounded bg-blue-200 shadow flex flex-wrap">
            {group.places.map((place, index) => (
              <li key={index} className="bg-blue-240 m-[5px] p-1 md:text-[12px]  sm:text-[2px] rounded hover:bg-blue-100 cursor-pointer transition">
                {place}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};

export default MoodPlace;
