import React, {useEffect,useState} from 'react'
import {Container,Postcard} from '../components'
import appwriteService from '../appwrite/config'

function AllPost() {
    const [posts,setPosts] = useState([])
    useEffect(()=>{},[])
    appwriteService.getPost([]).then((posts)=>{
        if(posts)
            setPosts(posts.documents)
    })
  return (
    <div className='py-8'>
        <Container>
            <div className='flex flex-wrap'>
                {posts.map((post)=>{
                    <div key={post.$id} className='p-2 w-/4 '>
                        
                        <Postcard post={post}/>

                    </div>
                })}
            </div>
        </Container>
    </div>
  )
}

export default AllPost