import React from 'react';

interface VideoPlayerProps {
  src: string;
  onReset: () => void;
}

const VideoPlayer: React.FC<VideoPlayerProps> = ({ src, onReset }) => {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = src;
    link.setAttribute('download', 'generated-video.mp4');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center space-y-6">
      <h2 className="text-2xl font-semibold text-center text-gray-200">Your Video is Ready!</h2>
      <div className="w-full aspect-video rounded-lg overflow-hidden bg-black shadow-lg">
        <video src={src} controls autoPlay loop className="w-full h-full object-contain">
          Your browser does not support the video tag.
        </video>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
        <button
          onClick={handleDownload}
          className="w-full sm:w-auto py-3 px-6 border border-cyan-500 rounded-lg shadow-sm text-sm font-medium text-cyan-400 bg-gray-800 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 transition-all"
        >
          Download Video
        </button>
        <button
          onClick={onReset}
          className="w-full sm:w-auto py-3 px-6 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 transition-all"
        >
          Create Another Video
        </button>
      </div>
    </div>
  );
};

export default VideoPlayer;
