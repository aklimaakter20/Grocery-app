import React from 'react'
import { FaHeart } from "react-icons/fa";
import { RiShoppingBag4Fill } from "react-icons/ri";
import { FaSearch } from "react-icons/fa";


const Navbar = () => {
  return (
    <header className="bg-white">
        <nav class="max-w-[1400px]mx-auto px-10 h-[14vh] flex justify-between items-center ">
           {/* logo */}
            <a href="#" className='text-3xl font-semibold'>Gr<span className='text-orange-500'>o</span>cify</a>
            {/* Desktop Menu */}
            <ul className="flex items-center gap-x-15">
                <li>
                    <a href="#" className='font-semibold tracking-wider text-orange-500'>Home</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transi'>About Us</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transi'>Process</a>
                </li>
                <li>
                    <a href="#" className='font-semibold tracking-wider text-zinc-800 hover:text-orange-500 transi'>Contact Us</a>
                </li>
            </ul>
        {/* Nav-Action */}
        <div className='flex items-center gap-x-5'>
            {/* Input-field */}
        <div className='flex bg-red-300 px-2 py-1 rounded-full border-1 border-orange-500'>
            <input type="text" name='text' id='text' placeholder='Search' autoComplete='off'
             className='flex-1 h-[5vh] px-3 focus:outline-none' />
                <button className='bg-gradient-to-b from-orange-400 to-orange-500 text-white w-10 h-10 flex items-center justify-center rounded-full text-xl '>
                    <FaSearch />
                </button>
        </div>
        </div>
            <div>
            <a href="#" className='text-2xl text-zinc-800'><FaHeart /></a>
            <a href="#" className='text-2xl text-zinc-800'><RiShoppingBag4Fill /></a>
            </div>
            
        
        </nav>
    </header>
  )
}

export default Navbar
