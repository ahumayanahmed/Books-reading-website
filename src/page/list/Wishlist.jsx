import React, { useContext, useEffect, useState } from "react";
import { Bookscontext } from "../../context/Context";

const Wishlist = ({sort}) => {

  const { wiselist, setwiselist } = useContext(Bookscontext);


const [filtresort,setfiltresort]=useState(wiselist)

useEffect(()=>{

if(sort){
    if(sort==='pages'){
const sortDate= [...wiselist].sort((a,b)=>a.totalPages-b.totalPages)

setfiltresort(sortDate)
    }
    else if(sort==='Rating'){
const sortRate= [...wiselist].sort((a,b)=>b.rating - a.rating)
setfiltresort(sortRate)

    }
}

},[sort,wiselist])

  // Remove book from wishlist
  const removeBook = (id) => {
    const updatedList = filtresort.filter((book) => book.bookId !== id);
    setwiselist(updatedList);
  };

  // Empty Wishlist UI
  if (!filtresort || filtresort.length === 0) {
    return (
      <div className="flex justify-center items-center h-[60vh]">
        <div className="bg-base-200 border rounded-2xl p-10 text-center shadow-lg">
          <h2 className="text-3xl font-bold mb-3">📚 Wishlist Empty</h2>

          <p className="text-gray-500 mb-4">
            You haven't added any books to your wishlist yet.
          </p>

          <button className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full">
            Browse Books
          </button>

        </div>
      </div>
    );
  }

  return (
    <div className="py-6">

      {filtresort.map((book) => (

        <div key={book.bookId} className="w-[85%] mx-auto my-4">

          <div className="flex gap-6 bg-base-200 border rounded-xl p-6 items-center">

            {/* Image */}
            <div className="bg-gray-200 p-4 rounded-xl">
              <img
                className="h-28 object-contain"
                src={book.image}
                alt={book.bookName}
              />
            </div>

            {/* Book Info */}
            <div className="flex-1">

              <h2 className="text-xl font-bold">
                {book.bookName}
              </h2>

              <p className="text-gray-500">
                By : {book.author}
              </p>

              {/* Tags */}
              <div className="flex gap-2 mt-2">
                {book.tags?.map((tag, index) => (
                  <span
                    key={index}
                    className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm"
                  >
                    #{tag}
                  </span>
                ))}
              </div>

              {/* Info */}
              <div className="flex gap-6 mt-2 text-gray-600 text-sm">

                <p>📍 Year: {book.yearOfPublishing}</p>

                <p>👨‍💼 Publisher: {book.publisher}</p>

                <p>📄 Page: {book.totalPages}</p>

              </div>

              {/* Bottom */}
              <div className="flex gap-3 mt-3 items-center">

                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                  Category: {book.category}
                </span>

                <span className="bg-orange-100 text-orange-600 px-3 py-1 rounded-full text-sm">
                  Rating: {book.rating}
                </span>

                <button className="bg-green-500 hover:bg-green-600 text-white px-4 py-1 rounded-full">
                  View Details
                </button>

                <button
                  onClick={() => removeBook(book.bookId)}
                  className="bg-red-500 hover:bg-red-600 text-white px-4 py-1 rounded-full"
                >
                  Remove
                </button>

              </div>

            </div>

          </div>

        </div>

      ))}

    </div>
  );
};

export default Wishlist;