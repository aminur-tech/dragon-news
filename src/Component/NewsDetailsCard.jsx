import React from 'react';
import { Link } from 'react-router';

const NewsDetailsCard = ({news}) => {
    // console.log(news)
    const { title, thumbnail_url, details, category_id } = news;
    return (
        <div>
            <div className="max-w-3xl mx-auto bg-white shadow-md rounded-lg overflow-hidden border border-gray-200 mb-6">
                {/* Image */}
                <img
                    src={thumbnail_url}
                    alt={title}
                    className="w-full h-64 object-cover"
                />

                {/* Content */}
                <div className="p-6">
                    {/* Title */}
                    <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-4 leading-snug">
                        {title}
                    </h2>


                    {/* Description */}
                    <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-4">
                        {details}
                    </p>


                    {/* Button */}
                    <div className="mt-6">
                        <Link
                            to={`/category/${category_id}`}
                            className="inline-block bg-rose-600 hover:bg-rose-700 text-white font-medium text-sm px-5 py-2 rounded-md transition"
                        >
                            ← All news in this category
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default NewsDetailsCard;