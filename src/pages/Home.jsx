import React, {useEffect, useState} from 'react'
import appwriteService from "../appwrite/config";
import {Container} from '../components';
import { Postcard } from '../components';

function Home() {
    const [posts, setPosts] = useState([])

    useEffect(() => {
        appwriteService.getPosts().then((posts) => {
            if (posts) {
                setPosts(posts.documents)
            }
        })
    }, [])
  
    if (posts.length === 0) {
        return (
            <div className="w-full py-8 mt-4 text-center">
                <Container>
                    {/* <div className="flex flex-wrap">
                        <div className="p-8 w-full">
                            <h1 className="text-2xl font-bold hover:text-red-500">
                                Please Login
                            </h1>
                        </div>
                    </div> */}
                    <div className=' flex  flex-col items-center rounded justify-center bg-white'>
                        <h2 className="
                        mt-6 text-xl md:text-2xl font-semibold
                        text-gray-900 text-center
                        tracking-widest
                        hover:text-amber-600
                        transition duration-300
                        ">
                        This is a Blogging Platform
                        </h2>
                        <h2 className="
  text-2xl font-semibold text-gray-900 text-center
  transition-all duration-300 ease-in-out
  hover:text-amber-600 hover:tracking-wide
">
  Log in to share your story
</h2>


                        <div className=' flex rounded-3xl bg-grey-600 justify-center p-12'>
                           <img src="wel.png" alt="" className='w-[70%] rounded-3xl
                          hover:shadow-xl shadow-xl ml-10
                          hover:shadow-gray-50 transition duration-300'/>
                        </div>

                         <p class="max-w-4xl mx-auto text-center text-gray-700 leading-relaxed text-lg">
  Welcome to a modern blogging platform designed for creators who love simplicity and speed.
  This platform lets you write, publish, and manage blog posts with ease—no clutter, no distractions.
  <br /><br />
  Built using <span class="font-semibold text-blue-400">React {"  "}</span> ,{" "}
  <span class="font-semibold text-yellow-500">JavaScript </span>, and{"  "}
  <span class="font-semibold text-red-300">Tailwind CSS</span>,
  it delivers a fast, responsive, and smooth user experience across all devices.
  From clean layouts to intuitive navigation, everything is crafted to keep the focus on your content.
  <br /><br />
  Whether you’re sharing ideas, tutorials, or stories, this platform gives you a reliable space
  to express yourself and connect with readers.
  <br /><br />
  <span class="font-semibold text-gray-900">
    Start writing. Your words matter.
  </span>
</p>

                    </div>

                    
                </Container>
            </div>
        )
    }
    return (
        <div className='w-full py-8'>
            <Container>
                <div className='flex flex-wrap'>
                    {posts.map((post) => (
                        <div key={post.$id} className='p-2 w-1/4'>
                            <Postcard {...post} />
                        </div>
                    ))}
                </div>
            </Container>
        </div>
    )
}

export default Home