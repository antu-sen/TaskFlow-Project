import { Link } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-zinc-950 flex items-center justify-center px-4">
      <div className="text-center max-w-md animate-fade-in-up">
        <p className="text-8xl font-extrabold text-blue-500 mb-4 select-none">
          404
        </p>

        <h1 className="text-2xl font-bold text-gray-900 dark:text-zinc-50 mb-2">
          Page not found
        </h1>
        <p className="text-gray-400 dark:text-zinc-500 text-sm mb-8">
          The page you are looking for doesn&apos;t exist or has been moved.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-500
              text-white text-sm font-medium rounded-lg transition-all duration-200
              hover:-translate-y-px active:scale-[0.98]"
          >
            <Home size={16} />
            Go to Dashboard
          </Link>
          <button
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-5 py-2.5
              bg-gray-100 hover:bg-gray-200 text-gray-700
              dark:bg-zinc-800 dark:hover:bg-zinc-700 dark:text-zinc-200
              text-sm font-medium rounded-lg transition-all duration-200
              hover:-translate-y-px active:scale-[0.98] cursor-pointer"
          >
            <ArrowLeft size={16} />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
