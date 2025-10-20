import React from 'react';
import Marquee from 'react-fast-marquee';

const LatestNews = () => {
    return (
        <div className='flex items-center gap-2 bg-base-200 py-3 px-2'>
            <p className='bg-secondary p-2'>Latest</p>
          
             <Marquee speed={50} pauseOnClick={true} className='flex gap-6'>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis illo dolorum labore voluptate consequatur natus similique eligendi, fugiat nesciunt nam.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis illo dolorum labore voluptate consequatur natus similique eligendi, fugiat nesciunt nam.</p>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis illo dolorum labore voluptate consequatur natus similique eligendi, fugiat nesciunt nam.</p>
             </Marquee>
           
        </div>
    );
};

export default LatestNews;