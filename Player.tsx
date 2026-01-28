import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Server, 
  RefreshCw, 
  MessageSquare,
  Zap,
  Play,
  ShieldAlert,
  Info,
  Layers,
  ListVideo,
  ChevronRight
} from 'lucide-react';
import { VideoServer } from './types';

// Serveurs triés par performance et satisfaction utilisateur (Vidsrc.cc en 1)
const servers: (VideoServer & { quality: string, features: string[], recommended?: boolean })[] = [
  { 
    name: 'Serveur Pro (Vidsrc.cc)', 
    quality: '1080p Ultra',
    features: ['Stable', 'Rapide', 'STFR'],
    recommended: true,
    urlGenerator: (id, type, s, e) => 
      type === 'tv' 
      ? `https://vidsrc.cc/v2/embed/tv/${id}/${s}/${e}` 
      : `https://vidsrc.cc/v2/embed/movie/${id}`
  },
  { 
    name: 'Serveur VF (2Embed)', 
    quality: 'HD',
    features: ['Spécial VF', 'Legacy'],
    urlGenerator: (id, type, s, e) => 
      type === 'tv'
      ? `https://www.2embed.cc/embedtv/${id}&s=${s}&e=${e}`
      : `https://www.2embed.cc/embed/${id}`
  },
  { 
    name: 'Serveur HD (Embed.su)', 
    quality: '1080p',
    features: ['Multi-Lang', 'Subtitles'],
    urlGenerator: (id, type, s, e) => 
      type === 'tv'
      ? `https://embed.su/embed/tv/${id}/${s}/${e}`
      : `https://embed.su/embed/movie/${id}`
  },
  { 
    name: 'Secours (Vidsrc.to)', 
    quality: 'HD/4K',
    features: ['Ads Heavy', 'High Qual'],
    urlGenerator: (id, type, s, e) => 
      type === 'tv'
      ? `https://vidsrc.to/embed/tv/${id}/${s}/${e}`
      : `https://vidsrc.to/embed/movie/${id}`
  }
];

const Player: React.FC = () => {
  const { type, id } = useParams<{ type: 'movie' | 'tv'; id: string }>();
  const navigate = useNavigate();
  
  const [selectedServer, setSelectedServer] = useState(servers[0]);
  const [season, setSeason] = useState(1);
  const [episode, setEpisode] = useState(1);
  const [showSelector, setShowSelector] = useState(type === 'tv');
  const [key, setKey] = useState(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let wakeLock: any = null;
    if ('wakeLock' in navigator) {
      (navigator as any).wakeLock.request('screen').then((lock: any) => { wakeLock = lock; }).catch(() => {});
    }
    return () => { if (wakeLock) wakeLock.release(); };
  }, []);

  const handleReload = () => {
    setIsLoading(true);
    setKey(prev => prev + 1);
  };

  const startStreaming = () => {
    setShowSelector(false);
    setIsLoading(true);
  };

  if (!id || !type) return <div className="text-white pt-20 text-center font-bold">Flux introuvable.</div>;

  return (
    <div className="min-h-screen bg-[#050505] pt-20 pb-10 px-2 md:px-10 flex flex-col">
      {/* Sélecteur de Saison/Episode pour les Séries */}
      {showSelector && type === 'tv' && (
        <div className="fixed inset-0 z-[60] bg-black/95 flex items-center justify-center p-4 backdrop-blur-md">
          <div className="max-w-md w-full bg-zinc-900 border border-zinc-800 rounded-3xl p-8 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-12 h-12 bg-red-600 rounded-2xl flex items-center justify-center shadow-lg shadow-red-900/40">
                <Layers className="text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-black uppercase tracking-tight">Configuration</h2>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Série TV</p>
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <label className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-3 block">Saison</label>
                <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(s => (
                    <button 
                      key={s}
                      onClick={() => setSeason(s)}
                      className={`flex-shrink-0 w-12 h-12 rounded-xl border-2 transition-all font-black ${season === s ? 'bg-red-600 border-red-600 text-white' : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-500'}`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="text-zinc-500 text-[10px] font-black uppercase tracking-widest mb-3 block">Épisode</label>
                <div className="grid grid-cols-5 gap-2 max-h-40 overflow-y-auto pr-2 custom-scrollbar">
                  {Array.from({length: 24}, (_, i) => i + 1).map(e => (
                    <button 
                      key={e}
                      onClick={() => setEpisode(e)}
                      className={`h-10 rounded-lg border-2 transition-all text-xs font-bold ${episode === e ? 'bg-red-600 border-red-600 text-white' : 'bg-zinc-800 border-zinc-700 text-zinc-500 hover:border-zinc-500'}`}
                    >
                      {e}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                onClick={startStreaming}
                className="w-full py-4 bg-white text-black rounded-2xl font-black uppercase tracking-widest hover:bg-zinc-200 transition-all flex items-center justify-center gap-3 mt-4"
              >
                Lancer l'épisode <Play className="w-4 h-4 fill-black" />
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-7xl mx-auto w-full flex-grow">
        
        {/* Navigation & Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-4">
          <button 
            onClick={() => navigate(-1)} 
            className="flex items-center gap-2 text-zinc-500 hover:text-white transition-all font-bold group"
          >
            <ArrowLeft className="w-5 h-5 group-hover:-translate-x-1 transition-transform" /> 
            Retour
          </button>
          
          <div className="flex items-center gap-3">
            {type === 'tv' && (
              <button 
                onClick={() => setShowSelector(true)}
                className="flex items-center gap-2 px-4 py-2.5 bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-white rounded-xl text-xs font-black transition-all"
              >
                <ListVideo className="w-4 h-4 text-red-500" />
                S{season} : E{episode}
              </button>
            )}
            <button 
              onClick={handleReload}
              className="flex items-center gap-2 px-6 py-2.5 bg-[#e50914] hover:bg-[#ff0f1a] text-white rounded-xl text-xs font-black transition-all shadow-xl shadow-red-900/20 active:scale-95"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isLoading ? 'animate-spin' : ''}`} />
              RECHARGER
            </button>
          </div>
        </div>

        {/* Lecteur Principal */}
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-red-600/10 to-transparent blur-3xl rounded-3xl opacity-30"></div>
          
          <div className="relative w-full aspect-video bg-black rounded-2xl overflow-hidden border border-zinc-800 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.7)]">
            {isLoading && (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#050505] z-10">
                <div className="relative mb-6">
                  <div className="w-14 h-14 border-[3px] border-zinc-800 rounded-full"></div>
                  <div className="absolute top-0 left-0 w-14 h-14 border-[3px] border-red-600 border-t-transparent rounded-full animate-spin"></div>
                </div>
                <p className="text-zinc-500 font-black tracking-[0.2em] text-[10px] uppercase animate-pulse text-center">
                  Chargement via {selectedServer.name}<br/>
                  <span className="text-red-600 mt-2 block">{type === 'tv' ? `Saison ${season} • Épisode ${episode}` : 'Film Complet'}</span>
                </p>
              </div>
            )}
            <iframe
              key={`${selectedServer.name}-${id}-${season}-${episode}-${key}`}
              src={selectedServer.urlGenerator(id, type, season, episode)}
              className="w-full h-full"
              frameBorder="0"
              allowFullScreen
              title="Sey0x Player"
              referrerPolicy="origin"
              onLoad={() => setIsLoading(false)}
              allow="autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen"
            />
          </div>
        </div>

        {/* Section Contrôles & Aide */}
        <div className="mt-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Liste des Serveurs */}
          <div className="lg:col-span-3 space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-red-600/10 rounded-lg">
                <Server className="text-red-600 w-5 h-5" />
              </div>
              <h3 className="text-xl font-black uppercase tracking-tight">Sources de Diffusion</h3>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {servers.map((server) => (
                <button
                  key={server.name}
                  onClick={() => {
                    if (selectedServer.name !== server.name) {
                      setSelectedServer(server);
                      setIsLoading(true);
                    }
                  }}
                  className={`flex flex-col p-5 rounded-2xl border-2 transition-all relative overflow-hidden group ${
                    selectedServer.name === server.name 
                    ? 'bg-zinc-900 border-red-600 shadow-lg' 
                    : 'bg-zinc-900/30 border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex justify-between items-start mb-3">
                    <div className="flex items-center gap-3">
                      <span className={`font-black text-sm uppercase tracking-wider ${selectedServer.name === server.name ? 'text-red-500' : 'text-zinc-400'}`}>
                        {server.name}
                      </span>
                      {server.recommended && (
                        <span className="bg-red-600/20 text-red-500 text-[8px] px-2 py-0.5 rounded-md font-black uppercase border border-red-600/30">Recommandé</span>
                      )}
                    </div>
                    <span className="text-[10px] text-zinc-600 font-mono font-bold">{server.quality}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    {server.features.map(f => (
                      <span key={f} className="text-[9px] bg-black/60 text-zinc-500 px-2.5 py-1 rounded-md border border-zinc-800 font-bold uppercase tracking-tighter">
                        {f}
                      </span>
                    ))}
                  </div>

                  {selectedServer.name === server.name && (
                    <div className="absolute bottom-4 right-4">
                      <div className="w-8 h-8 rounded-full bg-red-600 flex items-center justify-center shadow-lg shadow-red-900/50">
                        <Play className="w-4 h-4 text-white fill-white ml-0.5" />
                      </div>
                    </div>
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Guide de confort */}
          <div className="space-y-4">
            <div className="bg-orange-600/5 border border-orange-600/20 p-6 rounded-2xl">
              <div className="flex items-center gap-2 text-orange-500 mb-4 font-black text-xs uppercase tracking-widest">
                <ShieldAlert className="w-4 h-4" /> Stop Pubs
              </div>
              <p className="text-zinc-400 text-[10px] leading-relaxed mb-4 font-bold">
                Le lecteur est libre. Si une fenêtre s'ouvre, fermez-la simplement. Pour le STFR, activez l'icône CC du lecteur.
              </p>
            </div>

            <div className="bg-blue-600/5 border border-blue-600/20 p-6 rounded-2xl">
              <div className="flex items-center gap-2 text-blue-400 mb-3 font-black text-xs uppercase tracking-widest">
                <MessageSquare className="w-4 h-4" /> Sous-titres
              </div>
              <p className="text-zinc-500 text-[11px] leading-relaxed italic">
                Cliquez sur l'icône <span className="text-white font-bold">CC</span> pour le français.
              </p>
            </div>
            
            {type === 'tv' && (
              <div className="bg-zinc-900/80 border border-zinc-800 p-6 rounded-2xl">
                <h4 className="text-zinc-400 text-[10px] font-black uppercase mb-3">Prochain Épisode</h4>
                <button 
                  onClick={() => {
                    setEpisode(prev => prev + 1);
                    setIsLoading(true);
                  }}
                  className="w-full py-3 bg-zinc-800 hover:bg-zinc-700 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all border border-zinc-700"
                >
                  Passer à l'épisode {episode + 1} <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Player;