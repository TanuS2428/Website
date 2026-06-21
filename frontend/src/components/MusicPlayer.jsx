import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';

const MusicPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.4);
  const [isMuted, setIsMuted] = useState(false);
  const audioRef = useRef(null);

  useEffect(() => {
    // Initialise audio stream
    audioRef.current = new Audio('https://www.soundhelix.com/examples/mp3/SoundHelix-Song-8.mp3');
    audioRef.current.loop = true;
    audioRef.current.volume = volume;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(err => console.log('Audio playback user interaction required first', err));
    }
    setIsPlaying(!isPlaying);
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const handleVolumeChange = (e) => {
    const newVolume = parseFloat(e.target.value);
    setVolume(newVolume);
    if (newVolume > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 flex items-center gap-3 p-3 rounded-full border border-[rgba(243,167,18,0.25)] bg-[rgba(10,17,40,0.8)] backdrop-blur-md shadow-lg shadow-[rgba(0,0,0,0.4)]">
      <button 
        onClick={togglePlay} 
        className="p-2 rounded-full bg-gradient-to-r from-[#F3A712] to-[#D4AF37] text-[#0a1128] hover:scale-105 transition-transform shadow-[0_0_10px_rgba(243,167,18,0.4)]"
        title={isPlaying ? "Pause Music" : "Play Music"}
        style={{ border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
      >
        {isPlaying ? <Pause size={18} /> : <Play size={18} />}
      </button>

      <div className="flex items-center gap-2">
        <button 
          onClick={toggleMute} 
          className="text-[#e2e8f0] hover:text-[#F3A712] transition-colors"
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' }}
        >
          {isMuted || volume === 0 ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
        <input 
          type="range" 
          min="0" 
          max="1" 
          step="0.05" 
          value={isMuted ? 0 : volume} 
          onChange={handleVolumeChange} 
          className="w-16 h-1 bg-[rgba(255,255,255,0.2)] rounded-lg appearance-none cursor-pointer accent-[#F3A712]"
          style={{ outline: 'none' }}
        />
      </div>
      
      {isPlaying && (
        <span className="text-[10px] text-[#F3A712] pr-1 hidden sm:inline animate-pulse">
          Playing Music 🎵
        </span>
      )}
    </div>
  );
};

export default MusicPlayer;
