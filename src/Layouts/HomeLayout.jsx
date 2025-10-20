import React from 'react';
import { Outlet, useNavigation } from 'react-router';
import Header from '../Component/Header';
import LatestNews from '../Component/LatestNews';
import Navbar from '../Component/Navbar';
import LeftSite from '../Component/LeftSite';
import RightSite from '../Component/RightSite';
import Loading from '../Component/Loading';


const Home_Layout = () => {
    const {state} = useNavigation()
    return (
        <div>
            <div>
                <Header></Header>
            </div>
            <div className='w-11/12 mt-4 mx-auto'>
                <LatestNews></LatestNews>
            </div>
            <div className='w-11/12 mt-4'>
                <Navbar></Navbar>
            </div>


            <main className='grid grid-cols-12 w-11/12 mx-auto mt-8 gap-6'>
                <aside className='col-span-3'>
                    <LeftSite></LeftSite>
                </aside>
                <section className='col-span-6'>
                   {state === 'loading' ? <Loading></Loading> : <Outlet></Outlet>}
                </section>
                <aside className='col-span-3'>
                    <RightSite></RightSite>
                </aside>
            </main>

        </div>
    );
};

export default Home_Layout;