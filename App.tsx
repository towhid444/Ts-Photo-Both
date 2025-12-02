import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { ImageUploader } from './components/ImageUploader';
import { ProfessionSelector } from './components/ProfessionSelector';
import { LoginScreen } from './components/LoginScreen';
import { AdminPanel } from './components/AdminPanel';
import { generateAvatar } from './services/geminiService';
import { MODIFIERS, DEFAULT_CONFIG } from './constants';
import { Wand2, Download, RefreshCw, AlertCircle, Settings2, Sparkles, Image as ImageIcon, Coins, ShieldCheck } from 'lucide-react';
import { User, AppConfig } from './types';

const App: React.FC = () => {
  // Config State
  const [config, setConfig] = useState<AppConfig>(DEFAULT_CONFIG);

  // Auth State
  const [user, setUser] = useState<User | null>(null);
  const [loadingAuth, setLoadingAuth] = useState(true);
  const [showAdminPanel, setShowAdminPanel] = useState(false);

  // App State
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [selectedProfessionId, setSelectedProfessionId] = useState<string | null>(null);
  const [modifiers, setModifiers] = useState<Set<string>>(new Set([MODIFIERS[0], MODIFIERS[2]])); 
  const [isGenerating, setIsGenerating] = useState(false);
  const [resultImage, setResultImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [credits, setCredits] = useState<number>(0);

  // Initialize Config & Session
  useEffect(() => {
    // Load config from local storage or use default
    const savedConfig = localStorage.getItem('ts_photo_config');
    if (savedConfig) {
      setConfig(JSON.parse(savedConfig));
    } else {
      localStorage.setItem('ts_photo_config', JSON.stringify(DEFAULT_CONFIG));
    }

    // Check session
    const storedUser = localStorage.getItem('ts_photo_user');
    if (storedUser) {
      const parsedUser = JSON.parse(storedUser);
      setUser(parsedUser);
      loadCredits(parsedUser.email);
    }
    setLoadingAuth(false);
  }, []);

  const updateConfig = (newConfig: AppConfig) => {
    setConfig(newConfig);
    localStorage.setItem('ts_photo_config', JSON.stringify(newConfig));
  };

  const loadCredits = (email: string) => {
    const storageKey = `credits_${email}`;
    const savedCredits = localStorage.getItem(storageKey);
    
    if (savedCredits) {
      setCredits(parseInt(savedCredits, 10));
    } else {
      // Use config for initial credits
      const initial = config.initialCredits || DEFAULT_CONFIG.initialCredits;
      localStorage.setItem(storageKey, initial.toString());
      setCredits(initial);
    }
  };

  const updateCredits = (newAmount: number) => {
    if (!user) return;
    setCredits(newAmount);
    localStorage.setItem(`credits_${user.email}`, newAmount.toString());
  };

  const handleLogin = (loggedInUser: User) => {
    setUser(loggedInUser);
    localStorage.setItem('ts_photo_user', JSON.stringify(loggedInUser));
    loadCredits(loggedInUser.email);
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('ts_photo_user');
    setSelectedImage(null);
    setResultImage(null);
    setShowAdminPanel(false);
  };

  const toggleModifier = (mod: string) => {
    const newMods = new Set(modifiers);
    if (newMods.has(mod)) {
      newMods.delete(mod);
    } else {
      newMods.add(mod);
    }
    setModifiers(newMods);
  };

  const handleGenerate = async () => {
    if (!selectedImage || !selectedProfessionId || !user) return;

    if (credits < config.creditCost) {
      setError(`অপর্যাপ্ত ক্রেডিট! প্রতিটি ছবির জন্য ${config.creditCost} ক্রেডিট প্রয়োজন। (Insufficient credits! You need ${config.creditCost} credits)`);
      return;
    }

    setIsGenerating(true);
    setError(null);
    setResultImage(null);
    
    // Deduct credits optimistically
    updateCredits(credits - config.creditCost);

    const profession = config.professions.find(p => p.id === selectedProfessionId);
    if (!profession) {
        setIsGenerating(false);
        setError("Profession not found");
        return;
    }

    try {
      const generatedImage = await generateAvatar(
        selectedImage,
        profession,
        Array.from(modifiers)
      );
      setResultImage(generatedImage);
    } catch (err: any) {
      // Refund credits if generation failed
      updateCredits(credits + config.creditCost);
      setError(err.message || "An unexpected error occurred");
    } finally {
      setIsGenerating(false);
    }
  };

  const handleDownload = () => {
    if (resultImage) {
      const link = document.createElement('a');
      link.href = resultImage;
      link.download = `pro-avatar-${selectedProfessionId}-${Date.now()}.png`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  };

  if (loadingAuth) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
  }

  if (!user) {
    return <LoginScreen onLogin={handleLogin} />;
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {showAdminPanel ? (
        <AdminPanel config={config} onUpdateConfig={updateConfig} onClose={() => setShowAdminPanel(false)} />
      ) : (
        <>
          <Header credits={credits} user={user} onLogout={handleLogout} />
          
          {/* Admin Banner */}
          {user.role === 'admin' && (
            <div className="bg-slate-900 text-slate-300 py-2 px-4 text-center text-sm font-medium flex justify-center items-center gap-4">
              <span>You are logged in as Administrator</span>
              <button 
                onClick={() => setShowAdminPanel(true)}
                className="bg-indigo-600 text-white px-3 py-1 rounded text-xs hover:bg-indigo-500 transition-colors flex items-center gap-2"
              >
                <ShieldCheck className="w-3 h-3" /> Open Admin Panel
              </button>
            </div>
          )}

          <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              
              {/* Left Column: Controls */}
              <div className="lg:col-span-5 space-y-8">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 space-y-6">
                  
                  <ImageUploader 
                    selectedImage={selectedImage} 
                    onImageSelect={(img) => {
                      setSelectedImage(img);
                      setResultImage(null);
                    }} 
                  />

                  <ProfessionSelector 
                    professions={config.professions}
                    selectedId={selectedProfessionId} 
                    onSelect={setSelectedProfessionId} 
                  />

                  {/* Modifiers Section */}
                  <div className="w-full">
                    <label className="flex items-center gap-2 text-sm font-medium text-slate-700 mb-3">
                      <Settings2 className="w-4 h-4" />
                      ৩. অতিরিক্ত সেটিংস (Optional Settings)
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {MODIFIERS.map((mod, idx) => (
                        <button
                          key={idx}
                          onClick={() => toggleModifier(mod)}
                          className={`text-xs px-3 py-1.5 rounded-full border transition-colors ${
                            modifiers.has(mod)
                              ? 'bg-indigo-100 border-indigo-200 text-indigo-800'
                              : 'bg-white border-slate-200 text-slate-600 hover:border-indigo-200'
                          }`}
                        >
                          {mod.split(',')[0]}...
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Generate Button */}
                  <button
                    onClick={handleGenerate}
                    disabled={!selectedImage || !selectedProfessionId || isGenerating || credits < config.creditCost}
                    className={`w-full py-4 rounded-xl flex items-center justify-center gap-2 text-white font-semibold text-lg shadow-lg transition-all transform active:scale-[0.98] ${
                      !selectedImage || !selectedProfessionId || isGenerating || credits < config.creditCost
                        ? 'bg-slate-300 cursor-not-allowed shadow-none'
                        : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 shadow-indigo-200'
                    }`}
                  >
                    {isGenerating ? (
                      <>
                        <RefreshCw className="w-5 h-5 animate-spin" />
                        প্রসেসিং হচ্ছে...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-5 h-5" />
                        জেনারেট করুন ({config.creditCost} <Coins className="w-4 h-4 inline fill-white/50" />)
                      </>
                    )}
                  </button>
                  
                  {credits < config.creditCost && !isGenerating && (
                    <p className="text-center text-red-500 text-sm font-medium">
                      আপনার পর্যাপ্ত ক্রেডিট নেই।
                    </p>
                  )}

                  {error && (
                    <div className="bg-red-50 text-red-700 p-4 rounded-xl border border-red-100 flex items-start gap-3 text-sm">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold">দুঃখিত, সমস্যা হয়েছে (Error)</p>
                        <p>{error}</p>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Preview/Result */}
              <div className="lg:col-span-7">
                <div className="bg-white rounded-2xl shadow-sm border border-slate-100 p-6 h-full min-h-[500px] flex flex-col">
                  <h2 className="text-lg font-semibold text-slate-800 mb-4 flex justify-between items-center">
                    <span>ফলাফল (Result)</span>
                    {resultImage && (
                        <span className="text-xs text-slate-400 font-normal bg-slate-50 px-2 py-1 rounded">Cost: {config.creditCost} Credits</span>
                    )}
                  </h2>
                  
                  <div className="flex-1 flex items-center justify-center bg-slate-50 rounded-xl border-2 border-dashed border-slate-200 relative overflow-hidden group">
                    {resultImage ? (
                      <>
                        <img 
                          src={resultImage} 
                          alt="Generated Avatar" 
                          className="max-h-full max-w-full object-contain shadow-2xl rounded-lg"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors pointer-events-none" />
                      </>
                    ) : (
                      <div className="text-center text-slate-400 p-8">
                        {isGenerating ? (
                          <div className="flex flex-col items-center gap-4">
                            <div className="relative">
                              <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin"></div>
                              <div className="absolute inset-0 flex items-center justify-center">
                                <Sparkles className="w-6 h-6 text-indigo-600 animate-pulse" />
                              </div>
                            </div>
                            <p className="text-slate-600 font-medium animate-pulse">
                              এআই আপনার নতুন লুক তৈরি করছে...<br/>
                              <span className="text-sm font-normal text-slate-500">এটি ১০-১৫ সেকেন্ড সময় নিতে পারে</span>
                            </p>
                          </div>
                        ) : (
                          <>
                            <div className="bg-slate-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-4">
                              <ImageIcon className="w-10 h-10 text-slate-300" />
                            </div>
                            <p>বাম পাশের প্যানেল থেকে ছবি এবং পেশা নির্বাচন করে "Generate" বাটনে ক্লিক করুন।</p>
                          </>
                        )}
                      </div>
                    )}
                  </div>

                  {/* Action Bar */}
                  {resultImage && (
                    <div className="mt-6 flex justify-end">
                      <button
                        onClick={handleDownload}
                        className="flex items-center gap-2 bg-slate-900 text-white px-6 py-2.5 rounded-xl hover:bg-slate-800 transition-colors shadow-lg shadow-slate-200 font-medium"
                      >
                        <Download className="w-4 h-4" />
                        ডাউনলোড করুন (Download)
                      </button>
                    </div>
                  )}
                </div>
              </div>

            </div>
          </main>
          
          {/* Footer */}
          <footer className="bg-white border-t border-slate-200 mt-auto py-6">
            <div className="max-w-7xl mx-auto px-4 text-center text-slate-500 text-sm">
              <p>© {new Date().getFullYear()} Ts Photo Both. Powered by Google Gemini 2.5</p>
              <p className="mt-1 text-xs">Note: AI generation may vary. Please maintain original face visibility for best results.</p>
            </div>
          </footer>
        </>
      )}
    </div>
  );
};

export default App;
