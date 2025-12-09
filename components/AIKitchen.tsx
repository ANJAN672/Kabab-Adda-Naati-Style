import React, { useState, useRef } from 'react';
import { Wand2, Video, Upload, Loader2, Download, Sparkles } from 'lucide-react';
import { editImageWithGemini, generateVideoWithVeo, fileToBase64 } from '../services/geminiService';

const AIKitchen: React.FC = () => {
  const [mode, setMode] = useState<'edit' | 'video'>('edit');
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedMimeType, setSelectedMimeType] = useState<string>('image/jpeg');
  const [prompt, setPrompt] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      try {
        const base64 = await fileToBase64(file);
        setSelectedImage(base64);
        setSelectedMimeType(file.type);
        setResultUrl(null);
        setError(null);
      } catch (err) {
        setError('Failed to load image');
      }
    }
  };

  const handleGenerate = async () => {
    if (!selectedImage) return;
    setIsLoading(true);
    setError(null);
    setResultUrl(null);

    try {
      if (mode === 'edit') {
        const editedImage = await editImageWithGemini(selectedImage, prompt || "Enhance this food image", selectedMimeType);
        setResultUrl(editedImage);
      } else {
        const videoUrl = await generateVideoWithVeo(selectedImage, selectedMimeType, prompt);
        setResultUrl(videoUrl);
      }
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className="py-12 bg-stone-950 min-h-screen text-stone-100">
      <div className="max-w-5xl mx-auto px-4">
        <div className="text-center mb-12">
          <span className="text-amber-500 font-bold tracking-widest uppercase">Experimental</span>
          <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2">The AI Kitchen</h2>
          <p className="text-stone-400 mt-4 max-w-2xl mx-auto">
            Use our cutting-edge AI to remix your food photos or bring them to life. Powered by Gemini & Veo.
          </p>
        </div>

        {/* Mode Toggle */}
        <div className="flex justify-center gap-4 mb-10">
          <button
            onClick={() => { setMode('edit'); setResultUrl(null); setError(null); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
              mode === 'edit' ? 'bg-amber-600 text-white shadow-lg shadow-amber-900/50' : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
            }`}
          >
            <Wand2 className="w-5 h-5" />
            Remix Image
          </button>
          <button
            onClick={() => { setMode('video'); setResultUrl(null); setError(null); }}
            className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
              mode === 'video' ? 'bg-amber-600 text-white shadow-lg shadow-amber-900/50' : 'bg-stone-800 text-stone-400 hover:bg-stone-700'
            }`}
          >
            <Video className="w-5 h-5" />
            Animate with Veo
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-stone-900 p-6 md:p-8 rounded-2xl border border-stone-800 shadow-xl">
          {/* Input Section */}
          <div className="space-y-6">
            <div 
              className="border-2 border-dashed border-stone-700 rounded-xl h-64 flex flex-col items-center justify-center cursor-pointer hover:border-amber-500 hover:bg-stone-800/50 transition-all relative overflow-hidden group"
              onClick={() => fileInputRef.current?.click()}
            >
              {selectedImage ? (
                <img 
                  src={`data:${selectedMimeType};base64,${selectedImage}`} 
                  alt="Preview" 
                  className="w-full h-full object-cover"
                />
              ) : (
                <>
                  <Upload className="w-10 h-10 text-stone-500 mb-2 group-hover:text-amber-500" />
                  <p className="text-stone-400 font-medium">Click to upload an image</p>
                  <p className="text-xs text-stone-600 mt-1">JPG, PNG supported</p>
                </>
              )}
              <input 
                type="file" 
                ref={fileInputRef} 
                onChange={handleFileChange} 
                className="hidden" 
                accept="image/*"
              />
              {selectedImage && (
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity">
                   <span className="text-white font-medium flex items-center gap-2"><Upload className="w-4 h-4"/> Change Image</span>
                </div>
              )}
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-stone-300 uppercase tracking-wide">
                {mode === 'edit' ? 'Magic Prompt' : 'Animation Prompt (Optional)'}
              </label>
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder={mode === 'edit' ? "e.g., Add a retro filter, remove the background..." : "e.g., Steam rising from the food, cinematic slow motion..."}
                className="w-full bg-stone-950 border border-stone-700 rounded-lg p-4 text-stone-200 focus:outline-none focus:border-amber-500 min-h-[100px] resize-none"
              />
            </div>

            <button
              onClick={handleGenerate}
              disabled={!selectedImage || isLoading}
              className={`w-full py-4 rounded-lg font-bold uppercase tracking-wider flex items-center justify-center gap-2 transition-all ${
                !selectedImage || isLoading 
                  ? 'bg-stone-800 text-stone-500 cursor-not-allowed' 
                  : 'bg-amber-600 hover:bg-amber-700 text-white shadow-lg hover:shadow-amber-900/20'
              }`}
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  {mode === 'edit' ? 'Remixing...' : 'Generating Video...'}
                </>
              ) : (
                <>
                  {mode === 'edit' ? <Wand2 className="w-5 h-5" /> : <Video className="w-5 h-5" />}
                  {mode === 'edit' ? 'Generate Remix' : 'Create Video'}
                </>
              )}
            </button>
            
            {error && (
              <div className="p-4 bg-red-900/20 border border-red-900/50 rounded-lg text-red-200 text-sm">
                Error: {error}
              </div>
            )}
            
            {mode === 'video' && (
              <p className="text-xs text-stone-500 text-center">
                * Video generation may take a few minutes. Requires a paid account key.
              </p>
            )}
          </div>

          {/* Result Section */}
          <div className="bg-stone-950 rounded-xl border border-stone-800 flex items-center justify-center min-h-[400px] relative overflow-hidden">
            {isLoading ? (
              <div className="text-center space-y-4">
                <Loader2 className="w-12 h-12 text-amber-500 animate-spin mx-auto" />
                <p className="text-stone-400 animate-pulse">The AI is cooking...</p>
              </div>
            ) : resultUrl ? (
              <div className="w-full h-full relative group">
                {mode === 'edit' ? (
                  <img src={resultUrl} alt="Result" className="w-full h-full object-contain" />
                ) : (
                  <video src={resultUrl} controls autoPlay loop className="w-full h-full object-contain" />
                )}
                <a 
                  href={resultUrl} 
                  download={mode === 'edit' ? "remix.png" : "video.mp4"}
                  className="absolute bottom-4 right-4 bg-white text-black p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-stone-200"
                >
                  <Download className="w-6 h-6" />
                </a>
              </div>
            ) : (
              <div className="text-center text-stone-600 px-6">
                <Sparkles className="w-16 h-16 mx-auto mb-4 opacity-20" />
                <p>Your creation will appear here.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIKitchen;
