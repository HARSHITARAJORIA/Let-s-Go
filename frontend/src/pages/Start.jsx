import React, { use, useContext } from 'react'
import { Link } from 'react-router-dom'
import { UserDataContext } from '../context/UserContext.jsx'


const Start = () => {
 
  return (
    
      <div className='h-full w-full bg-bottom bg-cover bg-[url(https://us.123rf.com/450wm/mfron/mfron1309/mfron130900055/22693151-view-of-highway-on-a-cloudy-day-poland.jpg?ver=6)] h-screen pt-8 w-full bg-red-400 flex justify-between flex-col'>
        <img className='w-22 ml-8' src="https://download.logo.wine/logo/Uber/Uber-Logo.wine.png"></img>
        
        <div className='bg-white py-5 px-4 pb-7'>
            <h2 className='text-3xl font-bold flex items-center justify-center'>Get Started with Uber</h2>
            <Link to='/login' className='flex items-center justify-center w-full bg-black text-white py-3 rounded mt-4'>Continue</Link>
        </div>
      </div>
    
    
  )
}

export default Start
