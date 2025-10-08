import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Testimonials  from './components/Testimonials';
import reviews from './data';

function App() {
  

  return (
 <div className='flex flex-col justify-center w-[100vw] h-[100vh] rounded-md bg-gray-200 items-center '>
 <div className='text-center'>
    <h1 className='text-4xl font-bold   '>Our Testimonials</h1>
    <div className='bg-violet-400 h-[4px] w-1/5 mb-10  mx-auto gap-2'></div>
    <Testimonials reviews={reviews}/>
  </div>
 </div>
 

  )
}

export default App
