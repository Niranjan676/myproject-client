import React from 'react'
import avatar from "../assets/images/avatar/man.png";
import dashboard from "../images/sidebar/dashboard.png"
import master from "../images/sidebar/master.png"
import { Link } from 'react-router-dom';

function Sidenavbar() {
  return (
    <div className='bg-[#08104A] w-full flex flex-col items-center py-4'>
      <div className='flex flex-col items-center gap-3 w-[80%] border-b border-gray-500 pb-4'>
        <img src={avatar} alt="" className='w-24 h-24'/>
        <h1 className='text-[#FFFFFF] text-xl uppercase'>Niranjan</h1>
      </div>
      <div className='py-5'>
        <ul>
          <li className='text-[#FFFFFF]'>
            <Link to="/" className='flex items-center gap-3 text-[22px]'>
              <span className=''>
                <img src={dashboard} />
              </span>
              Dashboard
            </Link>
          </li>
          <li className='text-[#FFFFFF]'><Link to="/" className='flex items-center gap-3 text-[22px]'><span><img src={master} className='w-6 h-6'/></span>Master</Link></li>
        </ul>
      </div>
    </div>
  )
}

export default Sidenavbar
