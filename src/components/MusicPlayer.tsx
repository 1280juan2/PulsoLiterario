import { useRef, useState } from "react";
import { Play, Pause } from "lucide-react";

const MusicPlayer = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (playing) {
      audioRef.current.pause();
      setPlaying(false);
    } else {
      audioRef.current.play();
      setPlaying(true);
    }
  };

  return (
    <div className="fixed bottom-4 right-4 bg-black/60 backdrop-blur-md p-3 rounded-full shadow-lg flex items-center z-50">
      <button
        onClick={togglePlay}
        className="text-white hover:text-accent transition-colors"
      >
        {playing ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6" />}
      </button>

      {/* El audio está oculto, solo se controla con el botón */}
      <audio ref={audioRef} loop>
        <source src="/musica/fondo.mp3" type="audio/mpeg" />
        Tu navegador no soporta audio en HTML5.
      </audio>
    </div>
  );
};

export default MusicPlayer;
