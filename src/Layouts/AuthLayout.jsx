
import React from 'react';
import { Link, NavLink, Outlet } from 'react-router';
import Navbar from '../Component/Navbar';


const AuthLayout = () => {
    return (
        <div className='w-11/12 mx-auto p-5 bg-base-200'>
            <Navbar></Navbar>
            <main>
                <Outlet></Outlet>
            </main>

        </div>
    );
};

export default AuthLayout;