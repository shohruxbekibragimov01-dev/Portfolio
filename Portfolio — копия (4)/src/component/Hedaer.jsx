import React from 'react';
import { Link, NavLink } from 'react-router-dom';

function Header() {
  return (
    <nav className="absolute top-0 right-0 flex items-center p-6 z-10">

< div className='flex gap-8 text-white font-medium text-sm'>
      <NavLink className="hover:underline" to="/" className={({isActive}) => isActive ? "text-blue-500" : "text-white"}>Bosh menyu</NavLink>
      <NavLink className="hover:underline" to="/aboutMe" className={({isActive}) => isActive ? "text-blue-500" : "text-white"}>Men Haqimda</NavLink>
      <NavLink className="hover:underline" to="/Skills" className={({isActive}) => isActive ? "text-blue-500" : "text-white"}>Ko'nikmalar</NavLink>
      <NavLink className="hover:underline" to="/contact" className={({isActive}) => isActive ? "text-blue-500" : "text-white"}></NavLink>
       <Link 
        to="/contact" 
        className="ml-8 bg-white text-black px-6 py-2 rounded-full font-bold text-xs tracking-wider hover:bg-gray-200 transition-colors"
      >
        Men bilan bog'lanish
      </Link> 
      </div>
    </nav>
  );
}

export default Header;