import React, { use } from 'react';
import BookCard from './Bookcard';
const Albooks= fetch("data/booksData.json").then(res=>res.json())
const Allbooks = () => {
const books = use(Albooks)

    return (
        <div>
        <h2 className='mt-6 text-center font-semibold text-6xl'>Books</h2>

        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6 w-[85%] mx-auto">
        {
            books.map(book => (
                <BookCard key={book.bookId} book={book}/>
            ))
        }
        </div>

    </div>
    );
};

export default Allbooks;