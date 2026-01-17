import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex justify-center items-center p-4">
      <div className="relative w-12 h-12">
        <div className="absolute top-0 left-0 right-0 bottom-0 rounded-full border-4 border-slate-200"></div>
        <div className="absolute top-0 left-0 right-0 bottom-0 rounded-full border-4 border-teal-500 border-t-transparent animate-spin"></div>
      </div>
    </div>
  );
};

export default LoadingSpinner;