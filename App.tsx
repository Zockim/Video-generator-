
import React, { useState, useCallback } from 'react';
import { generateVideo } from './services/geminiService';
import VideoPromptForm from './components/VideoPromptForm';
import LoadingIndicator from './components/LoadingIndicator';
import VideoPlayer from './components/VideoPlayer';
import { AppState } from './types';
import { FilmIcon } from './components/icons/FilmIcon';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.IDLE);
  const [prompt, setPrompt] = useState<string>('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [aspectRatio, setAspectRatio] = useState<string>('16:9');
  const [videoLength, setVideoLength] = useState<number>(5);
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [progressMessage, setProgressMessage] = useState<string>('');

  const handleProgress = (message: string) => {
    setProgressMessage(message);
  };

  const handleGenerate = useCallback(async () => {
    if (!prompt) {
      setError('Please enter a prompt.');
      return;
    }
    if (isNaN(videoLength) || videoLength < 5 || videoLength > 8) {
      setError('Video length must be a number between 5 and 8 seconds.');
      return;
    }
    setAppState(AppState.GENERATING);
    setError(null);
    setVideoUrl(null);
    setProgressMessage('Initializing video generation...');

    try {
      const videoBlobUrl = await generateVideo(prompt, imageFile, aspectRatio, videoLength, 'veo-2.0-generate-001', handleProgress);
      setVideoUrl(videoBlobUrl);
      setAppState(AppState.SUCCESS);
    } catch (err) {
      console.error(err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred.');
      setAppState(AppState.ERROR);
    }
  }, [prompt, imageFile, aspectRatio, videoLength]);

  const handleReset = () => {
    setAppState(AppState.IDLE);
    setPrompt('');
    setImageFile(null);
    setAspectRatio('16:9');
    setVideoLength(5);
    setVideoUrl(null);
    setError(null);
    setProgressMessage('');
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8 font-sans">
      <div className="w-full max-w-2xl mx-auto">
        <header className="text-center mb-8">
          <div className="flex items-center justify-center gap-4 mb-2">
            <FilmIcon className="w-10 h-10 text-cyan-400" />
            <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-cyan-400 to-purple-500 text-transparent bg-clip-text">
              Veo Video Generation
            </h1>
          </div>
          <p className="text-gray-400 text-lg">
            Bring your ideas to life with AI-powered video.
          </p>
        </header>

        <main className="bg-gray-800/50 backdrop-blur-sm rounded-2xl shadow-2xl shadow-cyan-500/10 p-6 sm:p-8 transition-all duration-300">
          {appState === AppState.IDLE && (
            <VideoPromptForm
              prompt={prompt}
              onPromptChange={setPrompt}
              onFileChange={setImageFile}
              onSubmit={handleGenerate}
              isLoading={false}
              aspectRatio={aspectRatio}
              onAspectRatioChange={setAspectRatio}
              videoLength={videoLength}
              onVideoLengthChange={setVideoLength}
            />
          )}

          {appState === AppState.GENERATING && (
            <LoadingIndicator message={progressMessage} />
          )}

          {appState === AppState.SUCCESS && videoUrl && (
            <VideoPlayer src={videoUrl} onReset={handleReset} />
          )}

          {appState === AppState.ERROR && error && (
            <div className="text-center">
              <p className="text-red-400 text-lg mb-4">{error}</p>
              <button
                onClick={handleReset}
                className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-6 rounded-lg transition-colors"
              >
                Try Again
              </button>
            </div>
          )}
          
           {appState === AppState.IDLE && error && (
             <div className="text-center mt-4">
                <p className="text-red-400 text-sm">{error}</p>
             </div>
           )}

        </main>
      </div>
    </div>
  );
};

export default App;
