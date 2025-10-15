export default function ErrorMessage({ onRetry }) {
    return (
      <div className="flex flex-col items-center justify-center h-screen bg-red-100">
        <div className="text-red-600 text-2xl font-semibold mb-4">
          Oops! Something went wrong.
        </div>
        <p className="text-gray-700 mb-6"> We couldn't load the data. Please try again later.</p>
        {onRetry && (
          <button
            onClick={onRetry}
            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition"
          >
            Retry
          </button>
        )}
      </div>
    );
  }
