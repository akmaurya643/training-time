import React from 'react'
import friends1 from '/friends/friend-1.jpg'
import friends2 from '/friends/friend-2.jpg'
import friends3 from '/friends/friend-3.jpg'
import friends4 from '/friends/friend-4.jpg'
import friends5 from '/friends/friend-5.jpg'
const Friends = () => {
  const friendsList = [
    { img: friends1, name: "avnish" },
    { img: friends2, name: "avnish" },
    { img: friends3, name: "avnish" },
    { img: friends4, name: "avnish" },
    { img: friends5, name: "avnish" },
  ]
  return (
    <div className='sticky hidden xl:flex items-start justify-staet flex-1'>
      <div className="sticky top-10 flex flex-col w-full gap-3 rounded-3xl border bg-white p-3 text-center md:w-5/6">
        <h3 className="text-4xl font-semibold">Friends</h3>
        <ul className="flex w-full flex-col gap-5">
          {friendsList.map((friend, index) => (
            <li key={index} className='flex cursor-pointer flex-wrap items-center justify-between gap-5 rounded-3xl bg-gray-100 p-3 transition-all duration-300 hover:bg-gray-200'>
              <div className="flex items-center gap-5">
                <img src={friend.img} alt="" className='w-8 rounded-full md:w-10 ' />
                <span className='text-gl font-semibold'>{friend.name}</span>
              </div>
              <button className='rounded-3xl text-[12px] bg-blue-500 hover:bg-blue-400 p-1 text-white transition-all duration-300 '>Message</button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default Friends
