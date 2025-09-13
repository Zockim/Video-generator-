
import React from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface LoadingIndicatorProps {
  message: string;
}

const LoadingIndicator: React.FC<LoadingIndicatorProps> = ({ message }) => {
  return (
    <div className="flex flex-col items-center justify-center p-8 text-center space-y-4">
      <SpinnerIcon className="w-12 h-12 text-cyan-400" />
      <p className="text-lg font-medium text-gray-300">Generating Your Video</p>
      <p className="text-gray-400 min-h-[40px]">{message}</p>
    </div>
  );
};

export default LoadingIndicator;
