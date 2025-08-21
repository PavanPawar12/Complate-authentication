import React from 'react'
import Navibar from '../components/Navibar'
import Header from '../components/Header'


const Home = () => {
  return (
    <div  className='flex flex-col items-center justify-center min-h-screen bg-[url("/bg_img.png")] bg-cover bg-center'>
      <Navibar/>
      <Header/>
    </div>
  )
}

export default Home
