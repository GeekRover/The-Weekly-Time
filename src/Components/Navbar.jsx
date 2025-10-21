import React from 'react';
import { NavLink } from 'react-router';

const Navbar = () => {
    return (
        <div className='flex justify-evenly'>
            <a href="/">The Weekly Time</a>
            <nav className='flex items-center gap-4 font-semibold'>
                <NavLink to={'/'}>Home</NavLink>
                <NavLink to={'/auth'}>Auth</NavLink>
            </nav>
            <button className='btn btn-secondary'>Login</button>
        </div>
    );
};

export default Navbar;