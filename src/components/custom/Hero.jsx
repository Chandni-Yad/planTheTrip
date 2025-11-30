import React from 'react'
import {Button} from '@/components/ui/button'
import { Link } from 'react-router-dom'
const Hero = () => {
  return (
    <div  className='flex flex-col p-2 gap-7 lg:mx-56 lg:px-9 '>
        <h1 className='text-[50px] text-center mt-16'><span className='text-[#f55655] '>
            Discover Your Next Adventure With AI:
        </span>
            Personalized Itienaries at Your FingerTips
            </h1>
        <p className='text-xl text-gray-500 text-center'>Your personal trip planner and travel curator,creating custom itienaries tailored to your interest and budget</p>
        <Link  className="w-1/2 mx-auto" to={'/create-trip'}>

        <Button className='w-full'>Get Started,It's Free</Button>
        </Link>
    </div>
  )
}

export default Hero