import React, { useState, useEffect } from "react";

const CookieBanner: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const cookieAccepted = localStorage.getItem("cookie-accepted");
    if (cookieAccepted !== "true") {
      setIsVisible(true);
    }
  }, []);

  const handleAccept = () => {
    localStorage.setItem("cookie-accepted", "true");
    setIsVisible(false);
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-0 left-0 w-full bg-gray-800 text-white p-4 flex justify-between items-center z-50">
      <p className="text-sm">
        <span className="font-bold">Fake Cookie Banner: </span>
        We use cookies to improve your experience on our site. By accepting, you
        agree to our use of cookies.
      </p>
      <button
        className="bg-white text-black px-4 py-2 rounded hover:bg-blue-600"
        data-cy="accept-cookies"
        id="accept-cookies"
        onClick={handleAccept}
      >
        Accept
      </button>
    </div>
  );
};

export default CookieBanner;
