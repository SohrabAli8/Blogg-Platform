import React, { useState } from 'react'
import { useNavigate, Link } from "react-router-dom";
import { useDispatch } from 'react-redux'
import { useForm } from 'react-hook-form'
import authService from '../appwrite/auth'
import {Button,Logo,Input} from './index'
import { login as authLogin } from '../store/authSlice'
function Login() {
    const [error,setError] = useState('')
    const navigate=useNavigate()
    const dispatch=useDispatch()
    const {register,handleSubmit} = useForm()
    
   const login = async (data) => {
  setError("");
  try {
    const session = await authService.login(
      data.email,
      data.password
    );

    if (session) {
      const userData = await authService.getCurrentUser();
      if (userData) {
        dispatch(authLogin({ userData }));
        navigate("/");
      }
    }
  } catch (error) {
    setError(error.message);
  }
};

  return (
        <div
    className='flex items-center justify-center w-full'
    >
        <div className={`mx-auto w-full max-w-lg bg-white rounded-xl p-10 border border-black/10`}>
        <div className="mb-12 flex justify-center">
                    
        </div>
        <h2 className="text-center text-2xl font-bold leading-tight">Sign in to your account</h2>
        <p className="mt-2 text-center text-base text-black/60">
                    Don&apos;t have any account?&nbsp;
                   <Link to='/signup' 
            className="font-medium text-primary transition-all duration-200 hover:underline"
                    >
                   Sign Up
                   </Link>
        </p>
        {error && <p className='text-red-500 mt-8 text-center'>{error}</p>}
      <form onSubmit={handleSubmit(login)} className='mt-8' >
        <div className='space-y-5'>
          <Input
          label='Email'
          type='email'
          placeholder='Enter your email'
          {...register('email',{
            required:true,
            validate:{
              matchPattern:(value)=>  /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value)
               ||'Enter a Valid Email'
            }
          })}
          />
          <Input
          label='Password'
          type='password'
          placeholder='Enter your Password'
          {...register('password',{
            required:true,
          })}
          />
          <Button
          type='submit'
          className='w-full'
          >Sign In 
          </Button>
        </div>
      </form>
            </div>
    </div>

  )
}

export default Login