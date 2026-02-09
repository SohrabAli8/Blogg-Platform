import React, {useState} from 'react'
import authService from '../appwrite/auth'
import {Link ,useNavigate} from 'react-router-dom'
import {login} from '../store/authSlice'
import {Button, Input, Logo} from './index.js'
import {useDispatch} from 'react-redux'
import {useForm} from 'react-hook-form'

function Signup() {
    const navigate = useNavigate()
    const [error, setError] = useState("")
    const dispatch = useDispatch()
    const {register, handleSubmit} = useForm()

    const create = async(data) => {
        setError("")
        try {
            const userData = await authService.createAccount(data)
            if (userData) {
                const userDataa = await authService.getCurrentUser()
                if(userDataa) dispatch(login(userDataa));
                navigate("/")
            }
        } catch (error) {
            setError(error.message)
        }
    }

  return (<div className="flex m-8 items-center justify-center bg-gray-50 px-4">
  <div className="w-full max-w-md rounded-2xl bg-white p-4 shadow-lg">
    
 
    <div className="mb-8 text-center">
      <h2 className="text-3xl font-bold text-gray-900">
        Create your account
      </h2>
      <p className="mt-2 text-sm text-gray-500">
        Join the platform and start writing today
      </p>
    </div>

    {/* Error */}
    {error && (
      <div className="mb-6 rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
        {error}
      </div>
    )}

    {/* Form */}
    <form onSubmit={handleSubmit(create)} className="space-y-5">
      <Input
        label="Full name"
        placeholder="John Doe"
        {...register("name", { required: true })}
      />

      <Input
        label="Email address"
        type="email"
        placeholder="you@example.com"
        {...register("email", {
          required: true,
          validate: {
            matchPattern: (value) =>
              /^\w+([.-]?\w+)*@\w+([.-]?\w+)*(\.\w{2,3})+$/.test(value) ||
              "Enter a valid email address",
          },
        })}
      />

      <Input
        label="Password"
        type="password"
        placeholder="••••••••"
        {...register("password", { required: true })}
      />

        
      <Button
        type="submit"
        bgColor='bg-black'
        className="w-full bg-black py-2.5 text-white font-medium
                   hover:bg-gray-900 transition duration-200"
      >
        Create Account
      </Button>
    </form>


    <p className="mt-6 text-center text-sm text-gray-600">
      Already have an account?{" "}
      <Link
        to="/login"
        className="font-medium text-black hover:underline"
      >
        Sign in
      </Link>
    </p>
  </div>
</div>

  )
}

export default Signup