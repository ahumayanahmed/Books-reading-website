import { use, useContext } from "react";
import { useParams } from "react-router";
import { Bookscontext } from "../context/Context";

const Albooks = fetch("/data/booksData.json").then(res => res.json());

const BookDetails = () => {
  
const {storebook,setstorebook,handler,wishandler} = useContext(Bookscontext)



  const books = use(Albooks);   
  const { id } = useParams();   

  const book = books.find(b => b.bookId == id); 



  const {
    bookName,
    author,
    image,
    review,
    totalPages,
    rating,
    category,
    tags,
    publisher,
    yearOfPublishing
  } = book;

  return (
    <div className="w-[85%] mx-auto grid md:grid-cols-2 gap-10 py-10">

      {/* Left Image */}
      <div className="bg-gray-100 rounded-2xl flex items-center justify-center p-10">
        <img className="w-64" src={image} alt={bookName} />
      </div>

      {/* Right Content */}
      <div>

        <h1 className="text-4xl font-bold">{bookName}</h1>

        <p className="text-gray-500 mt-2">By : {author}</p>

        <hr className="my-4"/>

        <p className="font-medium">{category}</p>

        <hr className="my-4"/>

        {/* Review */}
        <p>
          <span className="font-bold">Review :</span> {review}
        </p>

        {/* Tags */}
        <div className="flex gap-3 mt-4 items-center">
          <p className="font-semibold">Tag</p>

          {tags.map((tag, index) => (
            <span
              key={index}
              className="bg-green-100 text-green-600 px-3 py-1 rounded-full text-sm"
            >
              #{tag}
            </span>
          ))}
        </div>

        <hr className="my-6"/>

        {/* Book Info */}
        <div className="space-y-2 text-gray-600">

          <p>
            Number of Pages :
            <span className="font-semibold text-black ml-2">
              {totalPages}
            </span>
          </p>

          <p>
            Publisher :
            <span className="font-semibold text-black ml-2">
              {publisher}
            </span>
          </p>

          <p>
            Year of Publishing :
            <span className="font-semibold text-black ml-2">
              {yearOfPublishing}
            </span>
          </p>

          <p>
            Rating :
            <span className="font-semibold text-black ml-2">
              {rating}
            </span>
          </p>

        </div>

        {/* Buttons */}
        <div className="flex gap-4 mt-6">

          <button onClick={()=>handler(book)} className="border px-6 py-2 rounded-lg font-medium hover:bg-gray-100">
            Read
          </button>

          <button onClick={()=>wishandler(book)} className="bg-teal-500 text-white px-6 py-2 rounded-lg font-medium hover:bg-teal-600">
            Wishlist
          </button>

        </div>

      </div>
    </div>
  );
};

export default BookDetails;