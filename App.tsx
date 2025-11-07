import React, { useState, useCallback } from 'react';
import { ImageUploader } from './components/ImageUploader';
import { CelebritySelector } from './components/CelebritySelector';
import { GeneratedImage } from './components/GeneratedImage';
import { generateCelebrityImage } from './services/geminiService';
import type { Celebrity, ImageData, Interaction } from './types';
import { SparklesIcon, UserGroupIcon } from './components/icons';
import { InteractionSelector } from './components/InteractionSelector';

const App: React.FC = () => {
  const [uploadedImage, setUploadedImage] = useState<ImageData | null>(null);
  const [selectedCelebrity, setSelectedCelebrity] = useState<Celebrity | null>(null);
  const [selectedInteraction, setSelectedInteraction] = useState<Interaction>('hug');
  const [generatedImageUrl, setGeneratedImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleImageUpload = (imageData: ImageData) => {
    setUploadedImage(imageData);
    setGeneratedImageUrl(null);
    setError(null);
  };

  const handleGenerateClick = useCallback(async () => {
    if (!uploadedImage || !selectedCelebrity) {
      setError('Please upload an image and select a celebrity.');
      return;
    }

    setIsLoading(true);
    setError(null);
    setGeneratedImageUrl(null);

    try {
      const imageUrl = await generateCelebrityImage(uploadedImage, selectedCelebrity, selectedInteraction);
      setGeneratedImageUrl(imageUrl);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred during image generation.');
    } finally {
      setIsLoading(false);
    }
  }, [uploadedImage, selectedCelebrity, selectedInteraction]);

  const isButtonDisabled = !uploadedImage || !selectedCelebrity || isLoading;

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8 font-sans">
      <header className="w-full max-w-5xl text-center mb-8">
        <h1 className="text-4xl sm:text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-500 to-red-500">
          Celebrity Photo Booth
        </h1>
        <p className="text-gray-400 mt-2 text-lg">
          Get a photo with your favorite star!
        </p>
      </header>

      <main className="w-full max-w-5xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="flex flex-col space-y-6 bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700">
          <div>
            <h2 className="text-2xl font-semibold mb-3 flex items-center">
              1. Choose Your Celebrity
            </h2>
            <CelebritySelector
              selectedCelebrity={selectedCelebrity}
              onSelect={setSelectedCelebrity}
            />
          </div>
           <div>
            <h2 className="text-2xl font-semibold mb-3">2. Choose the Interaction</h2>
             <InteractionSelector 
                selectedInteraction={selectedInteraction}
                onSelect={setSelectedInteraction}
             />
          </div>

          <div>
            <h2 className="text-2xl font-semibold mb-3">3. Upload Your Photo</h2>
            <ImageUploader onImageUpload={handleImageUpload} />
          </div>
           <button
            onClick={handleGenerateClick}
            disabled={isButtonDisabled}
            className={`w-full flex items-center justify-center py-3 px-6 text-lg font-semibold rounded-lg transition-all duration-300 ease-in-out ${
              isButtonDisabled
                ? 'bg-gray-600 cursor-not-allowed text-gray-400'
                : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white shadow-md hover:shadow-lg transform hover:-translate-y-1'
            }`}
          >
            <SparklesIcon className="w-6 h-6 mr-2" />
            {isLoading ? 'Generating...' : 'Generate Photo'}
          </button>
        </div>

        <div className="bg-gray-800 p-6 rounded-2xl shadow-lg border border-gray-700 flex flex-col justify-center items-center min-h-[400px] lg:min-h-0">
           <h2 className="text-2xl font-semibold mb-4 text-center">Your Masterpiece</h2>
          <GeneratedImage
            imageUrl={generatedImageUrl}
            isLoading={isLoading}
            error={error}
          />
        </div>
      </main>
      
      <footer className="w-full max-w-5xl text-center mt-12 text-gray-500 text-sm">
        <p>Powered by Google Gemini. For entertainment purposes only.</p>
      </footer>
    </div>
  );
};

export default App;