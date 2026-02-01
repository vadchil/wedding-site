import { useState, useRef, useEffect } from 'react';
import { FaMusic, FaPause, FaPlay, FaVolumeUp, FaVolumeMute, FaTimes } from 'react-icons/fa';

export const AudioPlayer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(0.3);
  const [isVisible, setIsVisible] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = isMuted ? 0 : volume;
    }
  }, [volume, isMuted]);

  const handlePlayPause = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(() => {
          console.log('Autoplay prevented');
        });
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleMute = () => {
    setIsMuted(!isMuted);
  };

  return (
    <>
      <audio
        ref={audioRef}
        loop
        src="https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
      />

      {isVisible && (
        <div className="fixed bottom-4 right-4 md:bottom-8 md:right-8 z-40 flex items-center gap-2 bg-white rounded-full p-2 shadow-lg border-2 border-primary">
          <button
            onClick={handlePlayPause}
            className="bg-primary hover:bg-accent text-white p-3 rounded-full transition-all duration-300 transform hover:scale-110"
            title={isPlaying ? 'Pause' : 'Play'}
          >
            {isPlaying ? <FaPause size={16} /> : <FaPlay size={16} />}
          </button>

          <div className="hidden sm:flex items-center gap-2 px-2">
            <button
              onClick={handleMute}
              className="text-primary hover:text-accent transition-colors"
              title={isMuted ? 'Unmute' : 'Mute'}
            >
              {isMuted ? <FaVolumeMute size={14} /> : <FaVolumeUp size={14} />}
            </button>
            <input
              type="range"
              min="0"
              max="1"
              step="0.1"
              value={isMuted ? 0 : volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 h-1 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-primary"
            />
          </div>

          <div className="hidden md:flex items-center gap-1 px-2 text-primary text-sm">
            <FaMusic size={12} />
            <span>Now Playing</span>
          </div>

          <button
            onClick={() => setIsVisible(false)}
            className="text-accent hover:text-primary transition-colors p-2"
            title="Close"
          >
            <FaTimes size={14} />
          </button>
        </div>
      )}
    </>
  );
};
