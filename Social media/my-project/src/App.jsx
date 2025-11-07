import React from 'react'
import Navigation from './components/Navigation'
import Feed from './components/Feed'
import Friends from './components/Friends'
import ButtonNav from './components/ButtonNav'
import CountrySelect from './components/CountrySelect'
import Crud from './components/crud'

const App = () => {
  return (
    <>
    <div className='flex min-h-screen items-center justify-center md:flex-wrap w-full'>
      <main className='flex min-h-screen w-full'>
        <Navigation/>
        <Feed/>
        <Friends/>
        <ButtonNav/>
        
      </main>
    </div>
        {/* <Crud/>  */}
    </>
  )
}

export default App

