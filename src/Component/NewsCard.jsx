
import React from 'react';
import { FaEye, FaRegBookmark, FaShareAlt, FaStar } from 'react-icons/fa';
import { Link } from 'react-router';

const NewsCard = ({ news }) => {
  const {
    id,
    title,
    author,
    thumbnail_url,
    details,
    rating,
    total_view,
    tags,
  } = news;

  // Format date
  const formattedDate = new Date(author.published_date).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

  return (
    <div className="border rounded-xl shadow-md p-4 bg-white hover:shadow-lg transition">
      {/* Author Section */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-3">
          <img
            src={author.img}
            alt="author"
            className="w-10 h-10 rounded-full object-cover"
          />
          <div>
            <h3 className="font-semibold text-sm">{author.name}</h3>
            <p className="text-gray-500 text-xs">{formattedDate}</p>
          </div>
        </div>
        <div className="flex gap-3 text-gray-600">
          <FaShareAlt className="cursor-pointer hover:text-blue-600" />
          <FaRegBookmark className="cursor-pointer hover:text-blue-600" />
        </div>
      </div>

      {/* Title */}
      <h2 className="font-bold text-lg mb-3 text-gray-800">{title}</h2>

      {/* Image */}
      <img
        src={thumbnail_url}
        alt="news"
        className="rounded-lg mb-3 w-full h-52 object-cover"
      />

      {/* Tags */}
      <div className="flex flex-wrap gap-2 mb-2">
        {tags.map((tag, i) => (
          <span
            key={i}
            className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded-full"
          >
            #{tag}
          </span>
        ))}
      </div>

      {/* Description */}
      <p className="text-sm text-gray-700 mb-2">
        {details.slice(0, 180)}...
      </p>

      <Link to={`/news-details/${id}`} className="text-orange-600 text-sm font-medium cursor-pointer hover:underline">
        Read More
      </Link>

      {/* Footer */}
      <div className="flex justify-between items-center mt-3 text-gray-600 text-sm">
        <div className="flex items-center text-orange-500">
          {[...Array(rating.number)].map((_, i) => (
            <FaStar key={i} />
          ))}
          <span className="ml-2 text-gray-800">{rating.number}.0</span>
        </div>
        <div className="flex items-center gap-2">
          <FaEye />
          <span>{total_view}</span>
        </div>
      </div>
    </div>
    );
};


export default NewsCard;