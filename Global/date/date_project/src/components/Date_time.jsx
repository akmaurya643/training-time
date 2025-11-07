import React from 'react'

const Date_time = () => {
  return (
    <div className='flex justify-center items-center w-full h-screen bg-black/40'>
      <div className="bg-amber-50 p-3 rounded-2xl w-5xl h-[344px] flex gap-1 flex-wrap overflow-auto">
        <div className="w-12.5 h-12.5 flex justify-center items-center bg-red-500 rounded-2xl shadow-2xl shadow-black">
          <p className='text-2xl font-bold'>1</p>
        </div>
        <div className="w-12.5 h-12.5 flex justify-center items-center bg-red-500 rounded-2xl shadow-2xl shadow-black">
          <p className='text-2xl font-bold'>2</p>
        </div>
      </div>
    </div>
  )
}

export default Date_time
