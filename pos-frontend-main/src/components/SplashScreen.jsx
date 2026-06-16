import React, { useEffect, useState } from 'react';

export default function SplashScreen() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(true);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="flex items-center justify-center h-screen bg-[#033a45] overflow-hidden relative">
      <div className={`${visible ? 'animate-fadeScale' : 'opacity-0'} relative`}>
        {/* Rotating SVG Circle */}
        <div className="relative w-[600px] h-[600px]">
          <svg viewBox="0 0 600 600" className="w-full h-full rotate-circle-text">
            <defs>
              <path
                id="circlePath"
                d="M 300,300 m 0,-200 a 200,200 0 1,1 0,400 a 200,200 0 1,1 0,-400"
              />
            </defs>
            <text fill="#c0e640" fontSize="24" fontWeight="bold" textAnchor="middle">
              <textPath href="#circlePath" startOffset="50%">
                Welcome to BroshTech POS System • Welcome to BroshTech POS System • Welcome to BroshTech POS System • Welcome to BroshTech POS System •
              </textPath>
            </text>
          </svg>

          {/* Center Icon */}
          <img
            src="/FavIconGunMetal.png"
            alt="Center Icon"
            className="w-32 h-32 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2"
          />
        </div>
      </div>

      <style>
        {`
          @keyframes fadeScale {
            0% {
              opacity: 0;
              transform: translateY(-20px) scale(0.9);
            }
            100% {
              opacity: 1;
              transform: translateY(0) scale(1);
            }
          }

          .animate-fadeScale {
            animation: fadeScale 1s ease-out forwards;
          }

          @keyframes rotateText {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
          }

          .rotate-circle-text {
            animation: rotateText 10s linear infinite;
            transform-origin: center;
          }
        `}
      </style>
    </div>
  );
}
