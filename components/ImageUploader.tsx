
import React, { useState, useCallback, useRef } from 'react';
import type { ImageData } from '../types';
import { UploadIcon, XCircleIcon } from './icons';

interface ImageUploaderProps {
  onImageUpload: (imageData: ImageData) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ onImageUpload }) => {
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = useCallback((event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
        setError('Please select a valid image file.');
        setPreviewUrl(null);
        return;
    }

    if (file.size > 4 * 1024 * 1024) { // 4MB limit
        setError('Image size should be less than 4MB.');
        setPreviewUrl(null);
        return;
    }

    setError(null);
    const reader = new FileReader();
    reader.onload = () => {
      const base64String = (reader.result as string).split(',')[1];
      setPreviewUrl(reader.result as string);
      onImageUpload({ base64: base64String, mimeType: file.type });
    };
    reader.onerror = () => {
        setError('Failed to read the file.');
        console.error('FileReader error');
    }
    reader.readAsDataURL(file);
  }, [onImageUpload]);

  const handleRemoveImage = () => {
    setPreviewUrl(null);
    setError(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
    // Note: We don't call onImageUpload(null) here to avoid complexity in App state. 
    // The App component should handle clearing the image when a new one is uploaded.
  };

  return (
    <div className="w-full">
      <div className="relative group w-full h-64 border-2 border-dashed border-gray-600 rounded-lg flex justify-center items-center transition-colors duration-300 hover:border-purple-500 bg-gray-700/50 hover:bg-gray-700">
        {!previewUrl && (
          <div className="text-center">
            <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
            <p className="mt-2 text-sm text-gray-400">
              <span className="font-semibold text-purple-400">Click to upload</span> or drag and drop
            </p>
            <p className="text-xs text-gray-500">PNG, JPG, WEBP up to 4MB</p>
          </div>
        )}
        {previewUrl && (
          <>
            <img src={previewUrl} alt="Preview" className="object-contain h-full w-full rounded-md p-2" />
            <button
              onClick={handleRemoveImage}
              className="absolute top-2 right-2 p-1 bg-gray-900/50 rounded-full text-white hover:bg-red-500/80 transition-all opacity-0 group-hover:opacity-100"
              aria-label="Remove image"
            >
              <XCircleIcon className="w-6 h-6" />
            </button>
          </>
        )}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/png, image/jpeg, image/webp"
          onChange={handleFileChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
      </div>
      {error && <p className="text-red-400 text-sm mt-2">{error}</p>}
    </div>
  );
};
