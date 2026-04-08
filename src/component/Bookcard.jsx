import React from "react";
import { Link } from "react-router";

const BookCard = ({ book }) => {
  const { bookName, author, image, rating, category, tags } = book;

  return (
    <Link to={`/bookdetails/${book.bookId}`} className="card bg-base-100 shadow-xl p-4 rounded-xl w-72">
      
      {/* Image */}
      <div className="bg-gray-100 p-6 rounded-xl flex justify-center">
        <img className="w-32" src={image} alt={bookName} />
      </div>

      {/* Tags */}
      <div className="flex gap-2 mt-4">
        {tags.map((tag, index) => (
          <span
            key={index}
            className="bg-green-100 text-green-600 text-sm px-3 py-1 rounded-full"
          >
            {tag}
          </span>
        ))}
      </div>

      {/* Title */}
      <h2 className="text-xl font-bold mt-3">{bookName}</h2>

      {/* Author */}
      <p className="text-gray-500">By : {author}</p>

      <hr className="my-3" />

      {/* Category and Rating */}
      <div className="flex justify-between items-center">
        <p>{category}</p>

        <div className="flex items-center gap-1">
          <span>{rating}</span>
          ⭐
        </div>
      </div>
    </Link>
  );
};

export default BookCard;