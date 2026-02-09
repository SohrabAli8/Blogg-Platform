import React from 'react'
import appwriteService from '../appwrite/config'
import {Link} from 'react-router-dom'
function Postcard({$id,title,featuredImage}) {
  return (
    <Link to={`/post/${$id}`} >
    <div className='border border-gray-300 rounded-lg overflow-hidden p-4
    hover:shadow-2xl transition duration-300'>
      
        <div className='w-full justify-center mb-4 item'>
        <img src={appwriteService.getFilePreview(featuredImage)} alt={title} 
        className='rounded-lg'/>

        </div>
<h2
  className="text-lg font-semibold text-amber-800/50 text-center 
           
             rounded-2xl"
>
  {title}
</h2>

        </div>   </Link>
  )
}

export default Postcard