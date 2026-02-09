import { useState ,useEffect} from 'react'
import {useDispatch} from 'react-redux'
import authService from "./appwrite/auth";

import {Header} from './components'
import Footer from './components/Footer/Footer'
import './App.css'
import { login, logout } from './store/authSlice';
import { Outlet } from 'react-router-dom';
function App() {

      console.log("AUTH SERVICE:", authService);

      const [loading, setLoading]= useState(true);
      const dispatch= useDispatch();

    // App.jsx
useEffect(() => {
 

  authService.getCurrentUser()
    .then(user => {
      if (user) dispatch(login({ userData: user }))
      else dispatch(logout())
    })
    .finally(() => setLoading(false))
}, [])
      

      return !loading ?(
        <div className='min-h-screen flex flex-wrap content-between bg-yellow-200'>

        <div className='w-full block'>
          <Header/>
          <main>
            <Outlet />
          </main>
          <Footer/>
        </div>
        
        </div>
      ):null
}

export default App
