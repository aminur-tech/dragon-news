import React from 'react';
import Header from '../Component/Header';
import RightSite from '../Component/RightSite';
import { useLoaderData, useParams } from 'react-router';
import NewsDetailsCard from '../Component/NewsDetailsCard';

const NewsDetails = () => {
    const newsDetails = useLoaderData()
    const {id} = useParams()
     const news = newsDetails.find((item) => item.id == id);

    return (
        <div>
            <header>
                <Header></Header>
            </header>
            <main className='grid grid-cols-12 w-11/12 gap-4 py-5 mx-auto'>
                <section className='col-span-9'>
                    <h2 className='font-bold'>News details</h2>
                    <NewsDetailsCard news={news}></NewsDetailsCard>
                </section>
                <aside className='col-span-3'>
                    <RightSite></RightSite>
                </aside>
            </main>
        </div>
    );
};

export default NewsDetails;