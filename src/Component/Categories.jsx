import React, { use } from 'react';
import { NavLink } from 'react-router';

const category = fetch('/categories.json').then(res => res.json())
const Categories = () => {
    const categories = use(category)
    // console.log(categories)
    
    return (
        <div >
            <h1 className='font-bold'>All Categories ({categories.length})</h1>
            <div className='grid grid-cols-1 gap-4 mt-4'>
                {
                    categories.map(category=><NavLink key={category.id} className='btn bg-base-100 border-0 hover:bg-base-200 text-accent font-semibold' to={`category/${category.id}`}>{category.name}</NavLink>)
                }
            </div>
            
        </div>
    );
};

export default Categories;