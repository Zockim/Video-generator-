
import React, { useState } from 'react';
import { SpinnerIcon } from './icons/SpinnerIcon';

interface VideoPromptFormProps {
  prompt: string;
  onPromptChange: (value: string) => void;
  onFileChange: (file: File | null) => void;
  onSubmit: () => void;
  isLoading: boolean;
  aspectRatio: string;
  onAspectRatioChange: (value: string) => void;
  videoLength: number;
  onVideoLengthChange: (value: number) => void;
}

const AspectRatioButton: React.FC<{
  value: string;
  label: string;
  currentValue: string;
  onClick: (value: string) => void;
  disabled: boolean;
}> = ({ value, label, currentValue, onClick, disabled }) => {
  const isSelected = value === currentValue;
  return (
    <button
      type="button"
      onClick={() => onClick(value)}
      disabled={disabled}
      className={`w-full text-center py-2 px-3 rounded-lg border-2 transition-all duration-200 ${
        isSelected
          ? 'bg-cyan-500 border-cyan-400 text-white shadow-lg'
          : 'bg-gray-700/50 border-gray-600 hover:border-cyan-500 text-gray-300'
      } disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      <span className="font-semibold">{value}</span>
      <span className="block text-xs">{label}</span>
    </button>
  );
};


const VideoPromptForm: React.FC<VideoPromptFormProps> = ({
  prompt,
  onPromptChange,
  onFileChange,
  onSubmit,
  isLoading,
  aspectRatio,
  onAspectRatioChange,
  videoLength,
  onVideoLengthChange,
}) => {
  const [fileName, setFileName] = useState<string | null>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onFileChange(file);
      setFileName(file.name);
    } else {
      onFileChange(null);
      setFileName(null);
    }
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="prompt" className="block text-sm font-medium text-gray-300 mb-2">
          Video Prompt
        </label>
        <textarea
          id="prompt"
          rows={3}
          value={prompt}
          onChange={(e) => onPromptChange(e.target.value)}
          placeholder="e.g., A cinematic shot of a futuristic city at sunset"
          className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors placeholder-gray-500"
          disabled={isLoading}
        />
      </div>

      <div>
        <label htmlFor="video-length" className="block text-sm font-medium text-gray-300 mb-2">
          Video Length (seconds)
        </label>
        <input
          type="number"
          id="video-length"
          value={videoLength}
          onChange={(e) => onVideoLengthChange(parseInt(e.target.value, 10))}
          min="5"
          max="8"
          step="1"
          className="w-full bg-gray-900 border border-gray-600 rounded-lg p-3 focus:ring-2 focus:ring-cyan-500 focus:border-cyan-500 transition-colors placeholder-gray-500"
          disabled={isLoading}
        />
        <p className="text-xs text-gray-500 mt-2">The duration must be between 5 and 8 seconds.</p>
      </div>

      <div>
        <label htmlFor="image-upload" className="block text-sm font-medium text-gray-300 mb-2">
          Image (Optional)
        </label>
        <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md">
          <div className="space-y-1 text-center">
            <svg
              className="mx-auto h-12 w-12 text-gray-500"
              stroke="currentColor"
              fill="none"
              viewBox="0 0 48 48"
              aria-hidden="true"
            >
              <path
                d="M28 8H12a4 4 0 00-4 4v20m32-12v8m0 0v8a4 4 0 01-4 4H12a4 4 0 01-4-4v-4m32-4l-3.172-3.172a4 4 0 00-5.656 0L28 28M8 32l9.172-9.172a4 4 0 015.656 0L28 28m0 0l4 4m4-24h8m-4-4v8"
                strokeWidth={2}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <div className="flex text-sm text-gray-400">
              <label
                htmlFor="image-upload"
                className="relative cursor-pointer bg-gray-900 rounded-md font-medium text-cyan-400 hover:text-cyan-300 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-offset-gray-900 focus-within:ring-cyan-500"
              >
                <span>Upload a file</span>
                <input id="image-upload" name="image-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*" disabled={isLoading} />
              </label>
              <p className="pl-1">or drag and drop</p>
            </div>
            {fileName ? (
                <p className="text-xs text-green-400">{fileName}</p>
            ) : (
                <p className="text-xs text-gray-500">PNG, JPG, GIF up to 10MB</p>
            )}
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Aspect Ratio
        </label>
        <div className="grid grid-cols-3 gap-3">
          <AspectRatioButton value="16:9" label="Landscape" currentValue={aspectRatio} onClick={onAspectRatioChange} disabled={isLoading} />
          <AspectRatioButton value="9:16" label="Portrait" currentValue={aspectRatio} onClick={onAspectRatioChange} disabled={isLoading} />
          <AspectRatioButton value="1:1" label="Square" currentValue={aspectRatio} onClick={onAspectRatioChange} disabled={isLoading} />
        </div>
      </div>

      <div>
        <button
          type="submit"
          disabled={isLoading || !prompt}
          className="w-full flex justify-center items-center gap-2 py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-cyan-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          {isLoading ? (
            <>
              <SpinnerIcon className="w-5 h-5" />
              Generating...
            </>
          ) : (
            'Generate Video'
          )}
        </button>
      </div>
    </form>
  );
};

export default VideoPromptForm;
