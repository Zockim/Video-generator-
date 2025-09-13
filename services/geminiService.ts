import { GoogleGenAI } from "@google/genai";

const POLLING_INTERVAL_MS = 10000; // 10 seconds

const loadingMessages = [
  "Warming up the digital director's chair...",
  "Scripting the first few scenes...",
  "Casting digital actors for their roles...",
  "Setting up virtual cameras and lighting...",
  "The AI is storyboarding your prompt...",
  "Rendering initial frames, this can take a moment...",
  "Compositing visual effects and layers...",
  "This is a complex scene, adding extra detail...",
  "Applying color grading and soundscapes...",
  "Finalizing the edit, almost there!",
];

// Helper to convert File to base64
const fileToBase64 = (file: File): Promise<{ base64: string; mimeType: string }> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => {
      const result = reader.result as string;
      const base64 = result.split(',')[1];
      resolve({ base64, mimeType: file.type });
    };
    reader.onerror = (error) => reject(error);
  });
};

export const generateVideo = async (
  prompt: string,
  imageFile: File | null,
  aspectRatio: string,
  videoLength: number,
  videoModel: string,
  onProgress: (message: string) => void
): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable is not set.");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  let imagePayload;
  if (imageFile) {
    onProgress("Processing uploaded image...");
    const { base64, mimeType } = await fileToBase64(imageFile);
    imagePayload = {
      imageBytes: base64,
      mimeType: mimeType,
    };
  }

  onProgress("Sending request to the video model...");
  let operation;
  try {
    operation = await ai.models.generateVideos({
      model: videoModel,
      prompt: prompt,
      image: imagePayload,
      config: {
        numberOfVideos: 1,
        aspectRatio: aspectRatio,
        durationSeconds: videoLength,
      }
    });
  } catch (error) {
    console.error("Error on initial video generation request:", error);
    if (error instanceof Error && (error.message.includes("429") || error.message.includes("RESOURCE_EXHAUSTED"))) {
      throw new Error("Your API key has exceeded its usage limit. Please check your Google AI Studio account for more details or wait for your quota to reset.");
    }
    throw error;
  }


  let messageIndex = 0;
  onProgress(loadingMessages[messageIndex]);
  const messageInterval = setInterval(() => {
    messageIndex = (messageIndex + 1) % loadingMessages.length;
    onProgress(loadingMessages[messageIndex]);
  }, 7000);

  while (!operation.done) {
    await new Promise(resolve => setTimeout(resolve, POLLING_INTERVAL_MS));
    try {
      operation = await ai.operations.getVideosOperation({ operation: operation });
    } catch (error) {
       clearInterval(messageInterval);
       console.error("Error during polling:", error);
       if (error instanceof Error && (error.message.includes("429") || error.message.includes("RESOURCE_EXHAUSTED"))) {
         throw new Error("Your API key has exceeded its usage limit. Please check your Google AI Studio account for more details or wait for your quota to reset.");
       }
       throw new Error("Failed to get operation status. The process may have failed on the backend.");
    }
  }

  clearInterval(messageInterval);
  onProgress("Finalizing video...");

  if (!operation.response?.generatedVideos?.[0]?.video?.uri) {
    console.error("API did not return a video URI.", operation);
    throw new Error("Video generation failed. No video URI was returned.");
  }
  
  const downloadLink = operation.response.generatedVideos[0].video.uri;

  onProgress("Downloading generated video...");
  const response = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
  if (!response.ok) {
    throw new Error(`Failed to download video: ${response.statusText}`);
  }

  const videoBlob = await response.blob();
  return URL.createObjectURL(videoBlob);
};