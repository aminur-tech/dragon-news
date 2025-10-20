
import { Link, NavLink } from 'react-router';
import userIcon from '../assets/user.png'
import { use } from 'react';
import { AuthContext } from '../Provider/AuthContext';

const Navbar = () => {
    const { user, logOut } = use(AuthContext)

    const handleLogOut = () => {
        logOut()
    }
    return (
        <div className='flex items-center justify-between gap-4'>
            <div className=''></div>
            <div className='flex items-center gap-4'>
                <NavLink to='/'>Home</NavLink>
                <NavLink to='/about'>About</NavLink>
                <NavLink to='/career'>Career</NavLink>
            </div>
            <div className='flex items-center gap-4'>
                <img src={`${user ? user.photoURL : userIcon}`} alt="" className='w-10' />
                {
                    user ? <button onClick={handleLogOut} className='btn'>LogOut</button> : <Link to='/auth/login' className='btn'>Login</Link>
                }
            </div>

        </div>
    );
};

export default Navbar;