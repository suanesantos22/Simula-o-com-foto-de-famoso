
import React from 'react';
import { PhotoIcon, ExclamationTriangleIcon } from './icons';

interface GeneratedImageProps {
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

export const GeneratedImage: React.FC<GeneratedImageProps> = ({ imageUrl, isLoading, error }) => {
  if (isLoading) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center text-center p-4">
        <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-purple-500 mb-4"></div>
        <p className="text-lg font-semibold text-gray-300">Generating your photo...</p>
        <p className="text-sm text-gray-500">This might take a moment.</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full h-full flex flex-col justify-center items-center text-center p-4 bg-red-900/20 border-2 border-red-500/50 rounded-lg">
        <ExclamationTriangleIcon className="w-12 h-12 text-red-400 mb-4" />
        <p className="text-lg font-semibold text-red-300">Oops! Something went wrong.</p>
        <p className="text-sm text-red-400 mt-1">{error}</p>
      </div>
    );
  }

  if (imageUrl) {
    return (
      <div className="w-full h-full">
        <img
          src={imageUrl}
          alt="Generated celebrity"
          className="w-full h-full object-contain rounded-lg animate-fade-in"
        />
        <style>{`
          @keyframes fade-in {
            0% { opacity: 0; transform: scale(0.95); }
            100% { opacity: 1; transform: scale(1); }
          }
          .animate-fade-in {
            animation: fade-in 0.5s ease-in-out;
          }
        `}</style>
      </div>
    );
  }

  return (
    <div className="w-full h-full flex flex-col justify-center items-center text-center p-4 text-gray-500">
      <PhotoIcon className="w-16 h-16 mb-4" />
      <p className="text-lg font-semibold">Your masterpiece will appear here</p>
      <p className="text-sm">Follow the steps on the left to create your photo.</p>
    </div>
  );
};
