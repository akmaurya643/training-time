'use client'
import Date_time from "./components/Date_time"
import {useState, useEffect } from "react"
import {getPosts} from "./api/index.js"


function App() {
const [data, setData] = useState(null)
useEffect(() =>{
getPosts().then((posts) => setData(posts))
},[])


  return (
    <>
    <div className="">
      {
        data ? data.map((e)=> <li>{e.title}</li>):<p> no Data</p>
      }
    </div>
      <Date_time/>
    </>
  )
}

export default App
