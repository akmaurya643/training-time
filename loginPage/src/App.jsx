import React from 'react'
import './App.css'
import Login1 from './components/Login1.jsx'
import Register from './components/Register.jsx'

import CardData from './components/CardData.jsx'
const App = () => {
  return (
    <>
    <div className='App'>
      <Login1/>
      <Register/>
    </div>
      <CardData/>   
    </>
  )
}

export default App
