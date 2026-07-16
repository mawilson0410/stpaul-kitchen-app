import React, { useEffect, useState, useRef } from 'react';
import socket from '../socket';
import { getFood } from '../api';
import type { FoodItem } from '../types';
import FoodIcon from '../components/FoodIcon';

const DisplayBoard: React.FC = () => {
  const [food, setFood] = useState<FoodItem[]>([]);
  const wakeLockRef = useRef<WakeLockSentinel | null>(null);

  useEffect(() => {
    getFood().then(setFood);
    socket.on('update', setFood);
    return () => { socket.off('update', setFood); };
  }, []);

  useEffect(() => {
    const requestWakeLock = async () => {
      try {
        // @ts-ignore
        if ('wakeLock' in navigator) {
          // @ts-ignore
          wakeLockRef.current = await navigator.wakeLock.request('screen');
        }
      } catch (err) {
        console.warn('Wake Lock not available:', err);
      }
    };
    requestWakeLock();

    return () => {
      if (wakeLockRef.current) {
        wakeLockRef.current.release();
      }
    };
  }, []);

  return (
    <div className="h-screen bg-gradient-to-br from-gray-900 to-gray-700 flex flex-col p-4 overflow-hidden">
      <h1 className="text-6xl font-extrabold text-white text-center drop-shadow-lg flex-shrink-0 mb-2">
        Available Food
      </h1>
      <div
        className="
          flex-1
          grid
          gap-6
          gap-y-10
          w-full
          px-2
          pt-10
          overflow-x-hidden
          overflow-y-auto
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-3
          lg:grid-cols-4
          xl:grid-cols-5
        "
        style={{ alignContent: 'start' }}
      >
        {food.map(item => (
          <div
            key={item.id}
            className="bg-white/95 rounded-3xl shadow-2xl flex flex-col items-center justify-center p-4 sm:p-6 min-h-0 w-full relative"
            style={{
              minHeight: 0,
              minWidth: 0,
              height: '18vw',
              maxHeight: 240,
              maxWidth: 320,
              width: '100%',
            }}
          >
            <FoodIcon name={item.name} size="lg" className="mb-2 -mt-10 relative z-10" />
            <div className="text-2xl sm:text-3xl font-bold text-gray-800 text-center break-words w-full mb-1 flex-shrink-0">
              {item.name}
            </div>
            <div
              className={`font-extrabold drop-shadow-xl flex-1 flex items-center justify-center ${
                item.count <= 3 ? 'text-red-500' : 'text-green-600'
              }`}
              style={{
                fontSize: 'clamp(2rem, 6vw, 7rem)'
              }}
            >
              {item.count}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default DisplayBoard;
