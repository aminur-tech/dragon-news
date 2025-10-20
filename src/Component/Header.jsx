import React from 'react';
import Logo from "../assets/logo.png";

const Header = () => {
    const today = new Date();

    const weekday = today.toLocaleDateString('en-US', { weekday: 'long' });
    const month = today.toLocaleDateString('en-US', { month: 'long' });
    const day = today.toLocaleDateString('en-US', { day: 'numeric' });
    const year = today.toLocaleDateString('en-US', { year: 'numeric' });

    return (
        <div className="flex justify-center items-center flex-col gap-1 mt-4">
            <img src={Logo} alt="Logo" />
            <p className="text-accent font-semibold">Journalism Without Fear or Favour</p>

            {/* Date with two colors */}
            <p className="text-lg">
                <span className="text-red-500 font-bold">{weekday}</span>,{' '}
                <span className="text-accent">{month} {day}, {year}</span>
            </p>
        </div>
    );
};

export default Header;
