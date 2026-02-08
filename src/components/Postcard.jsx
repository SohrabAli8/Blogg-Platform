import React from 'react'
import appwriteService from '../appwrite/config'
import {Link} from 'react-router-dom'
function Postcard({$id,title,featuredImage}) {
  return (
    <Link to={`/post/${$id}`} >
    <div className='border border-gray-300 rounded-lg overflow-hidden  p-4'>
        <div className='w-full justify-center mb-4'>
        <img src={appwriteService.getFilePreview(featuredImage)} alt={title} 
        className='rounded-xl'/>

        </div>
        <h2
        className='text-lg font-semibold text-gray-800'
        >{title}</h2>
        
        </div>   </Link>
  )
}

export default Postcard