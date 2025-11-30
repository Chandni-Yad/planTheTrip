import React from 'react'
import{ Button} from '@/components/ui/button'

const Header = () => {
  return (
    <div className='p-2 flex justify-between px-5 gap-3 shadow-sm items-center' >
        <img src="/logo.svg" alt="" />
        <div>
        <Button>Signin</Button>
        </div>
    </div>
  )
}

export default Header