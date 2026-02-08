import React, { useId } from 'react'
import { forwardRef } from 'react'

const Input =forwardRef(function Input({
    label,
    type='text',
    className="",
    ...props 
},
ref)
{
   const id=useId();
 
    return (
          <div className='w-full'>
            {
                label&& 
                <label className='inline-block pl-1 mb-2 font-medium text-gray-700'
                htmlFor={id}>
                    {label}
                </label>
                
            }
            <input
             type={type}
             className={`w-full px-4 py-2 border border-gray-300 rounded-lg ${className}`}
            ref={ref}
            {...props}
            id={id}
            />
            
          </div>
    )

})

export default Input;