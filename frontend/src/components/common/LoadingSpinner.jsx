import React from 'react';
import {
  GridLoader,
  ClipLoader,
  PulseLoader,
  BeatLoader
} from 'react-spinners';

const loaderMap = {
  grid: GridLoader,
  clip: ClipLoader,
  pulse: PulseLoader,
  beat: BeatLoader
};

const LoadingSpinner = ({
  loaderType = 'grid',
  color = '#e11d48',
  size = 15,
  fullScreen = false,
  position = 'center',
  loadingText = '',
  loadingTextColor = 'text-gray-500',
  overlay = false, // <-- New prop
  overlayOpacity = 0.5,
  className = ''
}) => {
  const LoaderComponent = loaderMap[loaderType] || GridLoader;

  let wrapperClasses = 'flex w-full ' + className;

  if (fullScreen && position === 'center') {
    wrapperClasses += ' justify-center items-center min-h-screen';
  } else if (!fullScreen && position === 'top') {
    wrapperClasses += ' justify-center py-6';
  } else if (!fullScreen && position === 'center') {
    wrapperClasses += ' justify-center items-center';
  } else if (position === 'inline') {
    wrapperClasses += ' inline-flex items-center';
  }

  return (
    <div className={fullScreen ? 'relative' : ''}>
      {overlay && (
        <div
          className='absolute inset-0 bg-black'
          style={{ opacity: overlayOpacity }}
        />
      )}
      <div className={wrapperClasses}>
        <div className='flex flex-col items-center gap-2 z-10'>
          <LoaderComponent color={color} size={size} />
          {loadingText && (
            <span className={`text-sm ${loadingTextColor}`}>{loadingText}</span>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoadingSpinner;
