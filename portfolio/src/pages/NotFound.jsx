import { useLocation } from "react-router-dom";
import { useEffect } from "react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center animate-fade-in">
        <h1 className="text-7xl font-extrabold text-black mb-4">404</h1>
        <p className="text-2xl font-semibold text-gray-800 mb-2">
          Oops! Page Not Found
        </p>
        <p className="text-md text-gray-600 mb-6">
          The page <code className="bg-gray-200 px-2 py-1 rounded">{location.pathname}</code> does not exist.
        </p>
        <a
          href="/"
          className="inline-block bg-black text-white px-6 py-3 rounded-lg transition duration-300"
        >
           Back to Home
        </a>
      </div>
    </div>
  );
};

export default NotFound;
