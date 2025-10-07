import React from "react";

const Loading: React.FC = () => {
  return (
    <div className="mt-96 mb-96">
      <div className="mx-auto border-gray-300 h-20 w-20 animate-spin rounded-full border-8 border-t-blue-600"></div>
      <h1 className="text-3xl text-center text-gray-700 mt-8">Loading...</h1>
    </div>
  );
};

export default Loading;
