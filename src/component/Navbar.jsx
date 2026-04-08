import React from 'react';
import { Link ,NavLink} from 'react-router';


const Navbar = () => {
    return (
        <div className='container mx-auto'>
            <div className=" navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow space-y-0.5">
        <li><NavLink to={'/'} className={({isActive})=> isActive ? "text-green-500 border border-green-500":""} >Home</NavLink></li>
      
      <li><NavLink to={'/books'} className={({isActive})=> isActive ? "text-green-500 border border-green-500":""}>List Books</NavLink></li>
      <li><NavLink to={'/page-to-read'} className={({isActive})=> isActive ? "text-green-500 border border-green-500":""}>pages to Read</NavLink></li>
      </ul>
    </div>
    <a className="btn btn-ghost text-xl font-bold">Book Vibe</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal space-x-3 px-1">
      <li><NavLink to={'/'} className={({isActive})=> isActive ? "text-green-500 border border-green-500":""} >Home</NavLink></li>
      
      <li><NavLink to={'/books'} className={({isActive})=> isActive ? "text-green-500 border border-green-500":""}>List Books</NavLink></li>
      <li><NavLink to={'/page-to-read'} className={({isActive})=> isActive ? "text-green-500 border border-green-500":""}>pages to Read</NavLink></li>
    </ul>
  </div>
  <div className=" gap-2 navbar-end">
    <a className="btn bg-[#23BE0A] text-white rounded-xl">Sign In</a>
    <a className='btn bg-[#59C6D2] text-white rounded-xl'>Sign Up</a>
  </div>
</div>


        </div>
    );
};

export default Navbar;