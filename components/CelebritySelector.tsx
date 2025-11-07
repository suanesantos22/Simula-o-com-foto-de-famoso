import React from 'react';
import type { Celebrity } from '../types';

interface CelebritySelectorProps {
  selectedCelebrity: Celebrity | null;
  onSelect: (celebrity: Celebrity) => void;
}

const celebrities: { name: Celebrity; image: string }[] = [
  { name: 'Messi', image: 'https://media.gq-magazine.co.uk/photos/5d13ad52976fa37793f36a24/1:1/w_1080,h_1080,c_limit/messi-gq-11apr19_b.jpg' },
  { name: 'Neymar', image: 'https://i.dailymail.co.uk/1s/2022/09/27/14/62858883-0-image-a-40_1664286766467.jpg' },
  { name: 'Luan Santana', image: 'https://portalpopline.com.br/wp-content/uploads/2023/11/luan-santana-billboard-brasil-2023.jpg' },
  { name: 'Marília Mendonça', image: 'https://s2.glbimg.com/pZ0769z-zVj2L3w9t2L9u-5-u_M=/0x0:1080x1350/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2021/4/Q/y2Z1f7Q9qo2kMnaS3ALg/marilia.jpg' },
];

export const CelebritySelector: React.FC<CelebritySelectorProps> = ({ selectedCelebrity, onSelect }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
      {celebrities.map(({ name, image }) => (
        <button
          key={name}
          onClick={() => onSelect(name)}
          className={`relative overflow-hidden p-2 rounded-lg border-2 transition-all duration-300 ease-in-out transform focus:outline-none focus:ring-4 focus:ring-purple-500/50
            ${selectedCelebrity === name ? 'border-purple-500 scale-105 shadow-lg' : 'border-gray-600 hover:border-purple-400 hover:scale-105'}`}
        >
          <img
            src={image}
            alt={name}
            className="w-full h-40 object-cover object-top rounded-md"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
          <span className="absolute bottom-3 left-3 text-white text-lg font-bold">{name}</span>
           {selectedCelebrity === name && (
            <div className="absolute top-2 right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center border-2 border-white">
              <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
              </svg>
            </div>
          )}
        </button>
      ))}
    </div>
  );
};