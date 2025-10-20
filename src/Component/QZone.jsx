import React from 'react';
import swimmingImg from '../assets/swimming.png'
import classImg from '../assets/class.png'
import playImg from '../assets/playground.png'
import bg from '../assets/bg.png'


const QZone = () => {
    return (
        <div className="space-y-8">
            <div className='bg-base-200 p-2'>
                <h2 className='font-bold'>Q-Zone</h2>
                <div className="flex flex-col items-center space-y-8">
                    <img src={swimmingImg} alt="" />
                    <img src={classImg} alt="" />
                    <img src={playImg} alt="" />
                </div>
            </div>
            <div className="flex flex-col items-center">
                <img src={bg} alt="" />

            </div>
        </div>
    );
};

export default QZone;