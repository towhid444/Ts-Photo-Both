import React, { useRef } from 'react';
import { Upload, Image as ImageIcon, X } from 'lucide-react';

interface ImageUploaderProps {
  selectedImage: string | null;
  onImageSelect: (base64: string | null) => void;
}

export const ImageUploader: React.FC<ImageUploaderProps> = ({ selectedImage, onImageSelect }) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onImageSelect(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onImageSelect(null);
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="w-full">
      <label className="block text-sm font-medium text-slate-700 mb-2">
        ১. আপনার ছবি আপলোড করুন (Upload Photo)
      </label>
      
      {!selectedImage ? (
        <div 
          onClick={() => fileInputRef.current?.click()}
          className="border-2 border-dashed border-slate-300 rounded-xl p-8 hover:border-indigo-500 hover:bg-indigo-50 transition-colors cursor-pointer flex flex-col items-center justify-center text-center h-64"
        >
          <div className="bg-white p-4 rounded-full shadow-sm mb-4">
            <Upload className="w-8 h-8 text-indigo-600" />
          </div>
          <p className="text-slate-900 font-medium mb-1">এখানে ক্লিক করে ছবি নির্বাচন করুন</p>
          <p className="text-slate-500 text-sm">JPG, PNG format supports</p>
        </div>
      ) : (
        <div className="relative rounded-xl overflow-hidden border border-slate-200 shadow-sm group h-64 bg-slate-100 flex items-center justify-center">
          <img 
            src={selectedImage} 
            alt="Uploaded preview" 
            className="h-full w-full object-contain"
          />
          <button 
            onClick={handleClear}
            className="absolute top-2 right-2 bg-black/50 hover:bg-red-600 text-white p-2 rounded-full transition-colors backdrop-blur-sm"
          >
            <X className="w-5 h-5" />
          </button>
          <div className="absolute bottom-2 left-2 bg-black/60 text-white text-xs px-2 py-1 rounded backdrop-blur-sm">
            Original Image
          </div>
        </div>
      )}
      
      <input 
        type="file" 
        ref={fileInputRef} 
        onChange={handleFileChange} 
        accept="image/*" 
        className="hidden" 
      />
    </div>
  );
};
