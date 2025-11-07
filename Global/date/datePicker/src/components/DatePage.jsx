import React from 'react'
import { useState, useEffect } from 'react'
import { dateList } from '../api/index.js'
const DatePage = () => {
   const [date, setDate] = useState(null);
console.log(setDate)
   useEffect(() => {
    dateList.then((posts) => setDate(posts))
   })
  return (
    <div className='flex justify-center text-center items-center w-full h-screen bg-black/40'>
      <div className="bg-amber-50 p-3 rounded-2xl w-5xl h-[344px] flex gap-1 flex-wrap overflow-auto">
        {
            date ? date.map((e)=> <div className="w-12.5 h-12.5 flex justify-center items-center bg-red-500 rounded-2xl shadow-2xl shadow-black">
          <p className='text-2xl font-bold'>{e.date}</p>
        </div> ):<p> no Data</p>
        }
        
       
      </div>
    </div>
  )
}

export default DatePage
