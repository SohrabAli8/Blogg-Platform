import React from 'react'
import { useNavigate,Link } from 'react-router'
import { useSelector } from 'react-redux'
import {Logo,LogoutBtn} from '../index'
import {Container} from '../index'
function Header() {

    const authStatus = useSelector((state) => state.auth.status)    
    const navigate = useNavigate()
        const navItem=[
            {name:'Home',
                slug:'/',
            active:true
            },
            {
                name:'Login',
                slug:'/login',
                active:!authStatus
            },
            {
                name:'SignUp',
                slug:'/signup',
                active:!authStatus
            },
            {
                name:'All Posts',
                slug:'/all-posts',
                active:authStatus

            },
            {
                name:'Add-Post',
                slug:'/add-post',
                active:authStatus
            }


        ]
  return (
    <header className='mt-10'>
    <Container>
   
        <nav className="grid grid-cols-3 items-center rounded shadow p-2">

    <div className='mr-4'>
    <Link to='/'>
    <Logo />
    
    </Link>
    </div>
    <ul className='flex ml-auto'>
        {navItem.map((item)=>
        item.active && <li key={item.name}>
            <button  onClick={()=>navigate(item.slug)}
                className='mx-2 px-6 p-2 rounded-2xl hover:text-green-200'>
                {item.name}
            </button>
        </li>
        )}
    {authStatus && <li className='ml-2'>
        <LogoutBtn/>
        </li>}

    </ul>
    
    </nav>

    </Container>


    </header>
  )
}
export default Header