import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX, Music } from 'lucide-react';
import { weddingData } from '../data/weddingData';

interface AudioPlayerProps {
  autoPlayTrigger?: boolean;
}

export const AudioPlayer: React.FC<AudioPlayerProps> = ({ autoPlayTrigger }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const timerIdRef = useRef<number | null>(null);

  // Soft oriental harp / acoustic chord synthesizer using Web Audio API
  const startAmbientSynth = () => {
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!audioContextRef.current) {
        audioContextRef.current = new AudioCtx();
      }
      const ctx = audioContextRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Traditional soothing oriental pentatonic notes (in Hz): D, F, G, A, C, D
      const scale = [293.66, 349.23, 392.0, 440.0, 523.25, 587.33, 698.46];
      let noteIndex = 0;

      const playNote = () => {
        if (!ctx || ctx.state === 'closed') return;

        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        // Warm sine/triangle mixture for acoustic harp warmth
        osc.type = 'triangle';
        const freq = scale[noteIndex % scale.length];
        noteIndex = (noteIndex + Math.floor(Math.random() * 3) + 1) % scale.length;
        osc.frequency.setValueAtTime(freq, ctx.currentTime);

        const currentVol = isMuted ? 0 : 0.08;
        gain.gain.setValueAtTime(0.001, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(currentVol, ctx.currentTime + 0.4);
        gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 2.8);

        osc.connect(gain);
        gain.connect(ctx.destination);

        osc.start(ctx.currentTime);
        osc.stop(ctx.currentTime + 3.0);

        // Schedule next gentle chime
        const nextTime = Math.random() * 1200 + 1000;
        timerIdRef.current = window.setTimeout(playNote, nextTime);
      };

      playNote();
      setIsPlaying(true);
    } catch (e) {
      console.warn('Web Audio playback error:', e);
    }
  };

  const stopAmbientSynth = () => {
    if (timerIdRef.current) {
      clearTimeout(timerIdRef.current);
      timerIdRef.current = null;
    }
    if (audioContextRef.current && audioContextRef.current.state === 'running') {
      audioContextRef.current.suspend();
    }
    setIsPlaying(false);
  };

  const togglePlay = () => {
    if (isPlaying) {
      stopAmbientSynth();
    } else {
      startAmbientSynth();
    }
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  // Trigger when parent signals opening invitation
  useEffect(() => {
    if (autoPlayTrigger && !isPlaying) {
      startAmbientSynth();
    }
    return () => {
      if (timerIdRef.current) clearTimeout(timerIdRef.current);
    };
  }, [autoPlayTrigger]);

  return (
    <div className="fixed bottom-5 right-5 z-40 flex items-center gap-2 bg-burgundy-950/90 backdrop-blur-md border border-gold-500/40 rounded-full px-3.5 py-2 shadow-gold-md transition-all duration-300 hover:border-gold-400">
      <div className="flex items-center gap-2 text-gold-300">
        <Music className={`w-4 h-4 ${isPlaying ? 'animate-bounce text-gold-400' : 'text-gold-500/60'}`} />
        <span className="text-xs font-cinzel font-medium hidden sm:inline text-gold-200">
          {weddingData.meta.musicTitle}
        </span>
      </div>

      <div className="flex items-center gap-1.5 border-l border-gold-500/30 pl-2">
        <button
          onClick={togglePlay}
          aria-label={isPlaying ? 'Pause music' : 'Play ambient music'}
          className="text-xs font-cinzel px-2.5 py-1 rounded-full bg-gold-500/20 text-gold-300 hover:bg-gold-500/30 transition-colors cursor-pointer"
        >
          {isPlaying ? 'Pause' : 'Play'}
        </button>
        <button
          onClick={toggleMute}
          aria-label={isMuted ? 'Unmute music' : 'Mute music'}
          className="p-1 rounded-full text-gold-300 hover:text-gold-100 hover:bg-gold-500/20 transition-colors cursor-pointer"
        >
          {isMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5" />}
        </button>
      </div>
    </div>
  );
};
