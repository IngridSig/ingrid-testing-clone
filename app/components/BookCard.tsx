import Link from "next/link";
import React from "react";

interface BookCardProps {
  id: string;
  title: string;
  author: string;
  imageUrl: string;
}

const BookCard: React.FC<BookCardProps> = ({ id, title, author, imageUrl }) => {
  return (
    <div className="relative bg-white border border-gray-200 rounded-lg shadow-lg overflow-hidden max-w-[16rem] mx-auto">
      <img
        src={imageUrl}
        className="w-[16rem] h-auto object-cover"
        alt={title}
      />

      <div className="p-6">
        <h3 className="text-lg font-bold text-gray-900">{title}</h3>
        <p className="mt-2 mb-5 text-gray-600">{author}</p>
        <Link
          href={`/book/${id}`}
          className="px-4 py-2 bg-black text-white font-semibold rounded-full hover:bg-gray-800 hover:text-white"
        >
          View product
        </Link>
      </div>
    </div>
  );
};

export default BookCard;
