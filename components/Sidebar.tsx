
import React, { useState } from 'react';
import { BookConfig, INITIAL_BOOK_CONFIG, BookType } from '../types';
import { Upload, RotateCcw, Play, Pause, Settings2, Image as ImageIcon, Sparkles, Sun, Layers, Palette, HelpCircle } from 'lucide-react';

interface SidebarProps {
  config: BookConfig;
  setConfig: React.Dispatch<React.SetStateAction<BookConfig>>;
}

const Sidebar: React.FC<SidebarProps> = ({ config, setConfig }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof BookConfig) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setConfig(prev => ({ ...prev, [field]: event.target?.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const updateConfig = (field: keyof BookConfig, value: any) => {
    setConfig(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="w-80 h-full bg-zinc-900 border-r border-zinc-800 flex flex-col overflow-y-auto p-6 custom-scrollbar">
      <div className="flex items-center gap-2 mb-8">
        <div className="bg-blue-600 p-2 rounded-lg">
          <Settings2 size={24} className="text-white" />
        </div>
        <h1 className="text-xl font-bold text-white tracking-tight">Book Studio</h1>
      </div>

      <section className="space-y-8">
        {/* Image Info Section */}
        <div className="p-4 bg-blue-900/20 border border-blue-500/30 rounded-xl">
          <h2 className="text-xs font-bold text-blue-400 uppercase tracking-wider mb-2 flex items-center gap-2">
            <HelpCircle size={14} /> Optimal Image Ratios
          </h2>
          <ul className="text-[11px] text-zinc-400 space-y-1.5 leading-relaxed">
            <li>• <span className="text-zinc-200 font-medium">Front/Back:</span> {config.width.toFixed(1)} : {config.height.toFixed(1)} (e.g. {(config.width * 1000).toFixed(0)}x{(config.height * 1000).toFixed(0)}px)</li>
            <li>• <span className="text-zinc-200 font-medium">Spine:</span> {config.thickness.toFixed(2)} : {config.height.toFixed(1)} (e.g. {(config.thickness * 1000).toFixed(0)}x{(config.height * 1000).toFixed(0)}px)</li>
            <li className="pt-1 text-blue-400/80 italic">* Ratios update automatically as you adjust dimensions.</li>
          </ul>
        </div>

        {/* Dimensions Section (Moved to Top) */}
        <div>
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Layers size={14} /> Dimensions
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm text-zinc-400">Width</label>
                <span className="text-sm text-blue-400 font-mono">{config.width.toFixed(2)}</span>
              </div>
              <input type="range" min="0.5" max="3" step="0.1" value={config.width} onChange={(e) => updateConfig('width', parseFloat(e.target.value))} className="w-full accent-blue-500" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm text-zinc-400">Height</label>
                <span className="text-sm text-blue-400 font-mono">{config.height.toFixed(2)}</span>
              </div>
              <input type="range" min="1" max="4" step="0.1" value={config.height} onChange={(e) => updateConfig('height', parseFloat(e.target.value))} className="w-full accent-blue-500" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm text-zinc-400">Thickness</label>
                <span className="text-sm text-blue-400 font-mono">{config.thickness.toFixed(2)}</span>
              </div>
              <input type="range" min="0.1" max="1.5" step="0.05" value={config.thickness} onChange={(e) => updateConfig('thickness', parseFloat(e.target.value))} className="w-full accent-blue-500" />
            </div>
          </div>
        </div>

        {/* Assets Section */}
        <div>
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <ImageIcon size={14} /> Mockup Assets
          </h2>
          <div className="space-y-4">
            {/* Front Cover */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Front Cover</label>
              <div className="relative group">
                <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'frontCover')} className="hidden" id="front-upload" />
                <label htmlFor="front-upload" className="flex items-center justify-center gap-2 w-full p-3 border-2 border-dashed border-zinc-700 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-zinc-800 transition-all">
                  <Upload size={18} className="text-zinc-400" />
                  <span className="text-sm text-zinc-400">Upload Front</span>
                </label>
                {config.frontCover && (
                  <div className="mt-2 relative rounded overflow-hidden h-20 border border-zinc-700">
                    <img src={config.frontCover} className="w-full h-full object-cover" />
                    <button onClick={() => updateConfig('frontCover', null)} className="absolute top-1 right-1 bg-red-500/80 p-1 rounded text-white text-[10px]">Remove</button>
                  </div>
                )}
              </div>
            </div>

            {/* Spine */}
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-300">Spine</label>
              <div className="relative group">
                <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'spine')} className="hidden" id="spine-upload" />
                <label htmlFor="spine-upload" className="flex items-center justify-center gap-2 w-full p-3 border-2 border-dashed border-zinc-700 rounded-lg cursor-pointer hover:border-blue-500 hover:bg-zinc-800 transition-all">
                  <Upload size={18} className="text-zinc-400" />
                  <span className="text-sm text-zinc-400">Upload Spine</span>
                </label>
                {config.spine && (
                  <div className="mt-2 relative rounded overflow-hidden h-10 border border-zinc-700">
                    <img src={config.spine} className="w-full h-full object-cover" />
                    <button onClick={() => updateConfig('spine', null)} className="absolute top-1 right-1 bg-red-500/80 p-1 rounded text-white text-[10px]">Remove</button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Material Section */}
        <div>
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Palette size={14} /> Material & Texture
          </h2>
          <div className="space-y-4">
            <div className="flex gap-2">
              {(['hardcover', 'softcover'] as BookType[]).map((type) => (
                <button
                  key={type}
                  onClick={() => updateConfig('bookType', type)}
                  className={`flex-1 p-2 text-xs font-medium rounded-lg border transition-all ${config.bookType === type ? 'bg-blue-600 border-blue-500 text-white' : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:bg-zinc-700'}`}
                >
                  {type.charAt(0).toUpperCase() + type.slice(1)}
                </button>
              ))}
            </div>
            
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm text-zinc-400">Roughness</label>
                <span className="text-sm text-blue-400 font-mono">{config.roughness.toFixed(2)}</span>
              </div>
              <input type="range" min="0" max="1" step="0.01" value={config.roughness} onChange={(e) => updateConfig('roughness', parseFloat(e.target.value))} className="w-full accent-blue-500" />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm text-zinc-400">Metalness</label>
                <span className="text-sm text-blue-400 font-mono">{config.metalness.toFixed(2)}</span>
              </div>
              <input type="range" min="0" max="1" step="0.01" value={config.metalness} onChange={(e) => updateConfig('metalness', parseFloat(e.target.value))} className="w-full accent-blue-500" />
            </div>
          </div>
        </div>

        {/* Lighting Section */}
        <div>
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4 flex items-center gap-2">
            <Sun size={14} /> Lighting
          </h2>
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <label className="text-sm text-zinc-400">Intensity</label>
                <span className="text-sm text-blue-400 font-mono">{config.lightIntensity.toFixed(2)}</span>
              </div>
              <input type="range" min="0" max="10" step="0.1" value={config.lightIntensity} onChange={(e) => updateConfig('lightIntensity', parseFloat(e.target.value))} className="w-full accent-blue-500" />
            </div>

            <div className="space-y-2">
              <label className="text-sm text-zinc-400">Light Color</label>
              <div className="flex gap-2">
                {['#ffffff', '#ffedbc', '#e0f2fe', '#fecaca'].map((color) => (
                  <button
                    key={color}
                    onClick={() => updateConfig('lightColor', color)}
                    className={`w-8 h-8 rounded-full border-2 transition-all ${config.lightColor === color ? 'border-blue-500 scale-110' : 'border-transparent hover:scale-105'}`}
                    style={{ backgroundColor: color }}
                  />
                ))}
                <input 
                  type="color" 
                  value={config.lightColor} 
                  onChange={(e) => updateConfig('lightColor', e.target.value)}
                  className="w-8 h-8 rounded-full bg-transparent border-none cursor-pointer"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Animation Section */}
        <div>
          <h2 className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-4">Animation</h2>
          <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-xl border border-zinc-700/50">
            <span className="text-sm font-medium text-zinc-200">Auto Rotate</span>
            <button 
              onClick={() => updateConfig('autoRotate', !config.autoRotate)}
              className={`p-2 rounded-lg transition-all ${config.autoRotate ? 'bg-blue-600 text-white' : 'bg-zinc-700 text-zinc-400'}`}
            >
              {config.autoRotate ? <Pause size={20} /> : <Play size={20} />}
            </button>
          </div>
        </div>

        <button 
          onClick={() => setConfig(prev => ({ ...prev, ...INITIAL_BOOK_CONFIG }))}
          className="flex items-center justify-center gap-2 w-full p-3 bg-zinc-800 text-zinc-400 rounded-lg hover:bg-zinc-700 transition-colors"
        >
          <RotateCcw size={18} />
          <span className="text-sm font-medium">Reset Defaults</span>
        </button>
      </section>

      <div className="mt-auto pt-8 border-t border-zinc-800 text-[10px] text-zinc-600 text-center">
        Powered by Three.js & Gemini
      </div>
    </div>
  );
};

export default Sidebar;
