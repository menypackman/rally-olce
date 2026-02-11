import React, { useState, useEffect } from 'react';
import { Package, CheckCircle, AlertCircle, ArrowRight, Trophy, Clock, Truck, ShoppingCart, Factory, MapPin, Globe, Heart, ShieldAlert, UserPlus, RefreshCcw, TrendingUp } from 'lucide-react';

const STATIONS_DATA = [
  { id: 1, name: "Proveedor de Materias Primas", icon: <Package className="w-6 h-6" />, desc: "Origen y negociación de insumos." },
  { id: 2, name: "Compras Internacionales", icon: <Globe className="w-6 h-6" />, desc: "Incoterms, contratos y moneda." },
  { id: 3, name: "Planeación de la Demanda", icon: <Clock className="w-6 h-6" />, desc: "Pronósticos y análisis de ventas." },
  { id: 4, name: "Producción", icon: <Factory className="w-6 h-6" />, desc: "Transformación de materia prima." },
  { id: 5, name: "Aseguramiento de Calidad", icon: <CheckCircle className="w-6 h-6" />, desc: "Inspección y estándares." },
  { id: 6, name: "Empaque y Embalaje", icon: <Package className="w-6 h-6" />, desc: "Protección para el transporte." },
  { id: 7, name: "Transporte y Flete", icon: <Truck className="w-6 h-6" />, desc: "Movimiento de carga pesada." },
  { id: 8, name: "Aduanas", icon: <MapPin className="w-6 h-6" />, desc: "Regulación y comercio exterior." },
  { id: 9, name: "Almacenaje (WMS)", icon: <Package className="w-6 h-6" />, desc: "Gestión de inventarios y picking." },
  { id: 10, name: "Logística Nacional", icon: <MapPin className="w-6 h-6" />, desc: "Distribución interna y rutas." },
  { id: 11, name: "Punto de Venta", icon: <ShoppingCart className="w-6 h-6" />, desc: "Comercialización y atención." },
  { id: 12, name: "Cliente Final (JIT)", icon: <Trophy className="w-6 h-6" />, desc: "Entrega y satisfacción total." }
];

const App = () => {
  const [shuffledStations, setShuffledStations] = useState([]);
  const [orderedStations, setOrderedStations] = useState([]);
  const [gameStarted, setGameStarted] = useState(false);
  const [showResult, setShowResult] = useState(false);
  const [gameOver, setGameOver] = useState(false);
  const [timer, setTimer] = useState(0);
  const [attempts, setAttempts] = useState(3);
  const [error, setError] = useState(null);
  const [penaltyActive, setPenaltyActive] = useState(false);
  
  // Estados para la penalización acumulativa por equipo
  const [retryCount, setRetryCount] = useState(0); 

  const shuffleInitial = () => {
    const shuffled = [...STATIONS_DATA].sort(() => Math.random() - 0.5);
    setShuffledStations(shuffled);
  };

  useEffect(() => {
    shuffleInitial();
  }, []);

  useEffect(() => {
    let interval;
    if (gameStarted && !showResult && !gameOver) {
      interval = setInterval(() => {
        setTimer(t => t + 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [gameStarted, showResult, gameOver]);

  const addToSequence = (station) => {
    if (orderedStations.find(s => s.id === station.id)) return;
    setOrderedStations([...orderedStations, station]);
    setShuffledStations(shuffledStations.filter(s => s.id !== station.id));
  };

  const removeFromSequence = (station) => {
    setOrderedStations(orderedStations.filter(s => s.id !== station.id));
    setShuffledStations([...shuffledStations, station]);
  };

  const checkOrder = () => {
    if (orderedStations.length < STATIONS_DATA.length) {
      setError("¡Cadena incompleta!");
      setTimeout(() => setError(null), 3000);
      return;
    }

    const isCorrect = orderedStations.every((s, index) => s.id === STATIONS_DATA[index].id);
    
    if (isCorrect) {
      setShowResult(true);
    } else {
      const newAttempts = attempts - 1;
      setAttempts(newAttempts);
      setTimer(t => t + 15);
      setPenaltyActive(true);
      
      if (newAttempts <= 0) {
        setGameOver(true);
      } else {
        setError(`Orden incorrecto. +15s penalización. Quedan ${newAttempts} intentos.`);
        setTimeout(() => {
          setError(null);
          setPenaltyActive(false);
        }, 3000);
      }
    }
  };

  // Función para reset total (Nuevo Equipo)
  const startNewTeam = () => {
    shuffleInitial();
    setOrderedStations([]);
    setShowResult(false);
    setGameOver(false);
    setTimer(0);
    setAttempts(3);
    setRetryCount(0); // Reinicia contador de penalizaciones
    setGameStarted(true);
    setPenaltyActive(false);
  };

  // Función para REINTENTAR (Acumula 1 minuto extra por cada vez)
  const retrySameTeam = () => {
    const nextRetryLevel = retryCount + 1;
    setRetryCount(nextRetryLevel);
    
    shuffleInitial();
    setOrderedStations([]);
    setShowResult(false);
    setGameOver(false);
    
    // El tiempo base es 1 minuto por cada reintento realizado
    setTimer(nextRetryLevel * 60); 
    setAttempts(3);
    setGameStarted(true);
    setPenaltyActive(false);
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  if (!gameStarted) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans text-white">
        <div className="max-w-2xl w-full bg-slate-800 rounded-3xl shadow-2xl p-10 text-center border border-slate-700">
          <div className="bg-blue-500/20 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-blue-400">
            <Package size={40} />
          </div>
          <h1 className="text-4xl font-black mb-4 uppercase italic tracking-tighter text-blue-500">Estación 12: JIT</h1>
          <p className="text-slate-400 mb-8 font-medium">Demuestra la eficiencia de tu cadena de suministro.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700 text-left">
              <UserPlus className="text-blue-400 mb-2" />
              <h4 className="font-bold text-sm uppercase">Nuevo Equipo</h4>
              <p className="text-xs text-slate-500">Inicia cronómetro en 0:00 sin penalizaciones previas.</p>
            </div>
            <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700 text-left">
              <TrendingUp className="text-orange-400 mb-2" />
              <h4 className="font-bold text-sm uppercase">Dificultad Acumulada</h4>
              <p className="text-xs text-slate-500">Cada vez que el equipo reinicie, sumará +1 minuto al tiempo base.</p>
            </div>
          </div>

          <button 
            onClick={startNewTeam}
            className="w-full bg-blue-600 hover:bg-blue-500 text-white font-black py-5 rounded-2xl transition-all shadow-lg uppercase text-xl"
          >
            Iniciar Operación
          </button>
        </div>
      </div>
    );
  }

  if (gameOver) {
    return (
      <div className="min-h-screen bg-red-950 flex items-center justify-center p-4 font-sans">
        <div className="max-w-xl w-full bg-white rounded-3xl shadow-2xl p-10 text-center">
          <AlertCircle className="w-16 h-16 text-red-600 mx-auto mb-6" />
          <h2 className="text-3xl font-black text-slate-800 mb-2 uppercase">¡CADENA ROTA!</h2>
          <p className="text-slate-600 mb-8">Se agotaron los intentos de validación para este ciclo.</p>
          
          <div className="space-y-3">
            <button 
              onClick={retrySameTeam}
              className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-4 px-10 rounded-xl transition-all w-full flex items-center justify-center gap-2"
            >
              <RefreshCcw size={20} /> Reintentar Equipo (+{retryCount + 1} min base)
            </button>
            <button 
              onClick={() => setGameStarted(false)}
              className="bg-slate-100 hover:bg-slate-200 text-slate-500 font-bold py-3 px-10 rounded-xl transition-all w-full text-sm"
            >
              Finalizar Turno
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (showResult) {
    return (
      <div className="min-h-screen bg-green-50 flex items-center justify-center p-4 font-sans">
        <div className="max-w-2xl w-full bg-white rounded-3xl shadow-2xl p-10 text-center border-4 border-green-400">
          <Trophy className="w-16 h-16 text-green-600 mx-auto mb-6 animate-bounce" />
          <h1 className="text-5xl font-black text-slate-900 mb-2 uppercase tracking-tighter">¡ÉXITO LOGÍSTICO!</h1>
          <p className="text-xl text-green-600 font-bold mb-8 italic">KPI Cumplido: Entrega a Tiempo</p>
          
          <div className="bg-slate-900 rounded-2xl p-8 mb-8 grid grid-cols-2 gap-4 text-white">
            <div className="border-r border-slate-700">
              <p className="text-slate-500 text-[10px] uppercase font-bold mb-1">Tiempo Final</p>
              <p className="text-4xl font-mono font-bold text-blue-400">{formatTime(timer)}</p>
            </div>
            <div>
              <p className="text-slate-500 text-[10px] uppercase font-bold mb-1">Reintentos Realizados</p>
              <p className="text-4xl font-mono font-bold text-orange-400">{retryCount}</p>
            </div>
          </div>

          <button 
            onClick={() => setGameStarted(false)}
            className="bg-slate-800 hover:bg-slate-900 text-white font-bold py-4 px-12 rounded-2xl transition-all"
          >
            Siguiente Equipo
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 p-6 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Dashboard */}
        <div className="flex flex-col md:flex-row justify-between items-stretch mb-8 gap-4">
          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex-1 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-3 rounded-xl ${retryCount > 0 ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                <Clock size={24} />
              </div>
              <div>
                <p className="text-[10px] uppercase font-bold text-slate-400">
                   Tiempo {retryCount > 0 ? `(Base +${retryCount} min)` : '(Normal)'}
                </p>
                <p className={`text-2xl font-mono font-black ${penaltyActive ? 'text-red-600 animate-pulse' : 'text-slate-800'}`}>
                  {formatTime(timer)}
                </p>
              </div>
            </div>
            {penaltyActive && <span className="text-red-600 font-black text-xs">+15s Error</span>}
          </div>

          <div className="bg-white p-4 rounded-2xl shadow-sm border border-slate-200 flex-1 flex items-center gap-3">
            <div className="p-3 bg-red-100 rounded-xl text-red-600">
              <Heart size={24} />
            </div>
            <div>
              <p className="text-[10px] uppercase font-bold text-slate-400">Validaciones en este ciclo</p>
              <div className="flex gap-1 mt-1">
                {[...Array(3)].map((_, i) => (
                  <Heart key={i} className={`w-6 h-6 ${i < attempts ? 'fill-red-500 text-red-500' : 'text-slate-200'}`} />
                ))}
              </div>
            </div>
          </div>

          <button 
            onClick={checkOrder}
            className="bg-slate-900 hover:bg-black text-white font-black py-4 px-10 rounded-2xl shadow-lg transition-all flex items-center justify-center gap-3 active:scale-95"
          >
            <CheckCircle className="text-green-400" /> VALIDAR
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Disponibles */}
          <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-black text-slate-800 uppercase tracking-widest flex items-center gap-2">
                <Package className="text-blue-500" size={18} /> Eslabones
              </h3>
              {error && <span className="text-red-500 text-xs font-bold animate-bounce">{error}</span>}
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-[55vh] overflow-y-auto pr-2">
              {shuffledStations.map((station) => (
                <button
                  key={station.id}
                  onClick={() => addToSequence(station)}
                  className="p-3 bg-slate-50 hover:bg-blue-50 border border-slate-200 hover:border-blue-300 rounded-xl text-left transition-all flex items-center gap-3 group"
                >
                  <div className="text-slate-400 group-hover:text-blue-500 transition-colors">
                    {station.icon}
                  </div>
                  <span className="font-bold text-slate-700 text-[11px] uppercase truncate">{station.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Cadena */}
          <div className="bg-slate-900 p-6 rounded-3xl shadow-2xl relative overflow-hidden">
             <div className="absolute top-0 right-0 p-4">
                <div className="px-3 py-1 bg-orange-500/20 border border-orange-500/30 rounded-full">
                   <p className="text-[10px] text-orange-400 font-bold uppercase tracking-widest">Reintentos: {retryCount}</p>
                </div>
             </div>
            <h3 className="text-sm font-black text-white mb-6 uppercase tracking-widest flex items-center gap-2">
              <ArrowRight className="text-green-400" size={18} /> Cadena de Suministro
            </h3>
            <div className="space-y-2 max-h-[55vh] overflow-y-auto pr-2">
              {orderedStations.map((station, index) => (
                <div key={station.id} className="flex items-center gap-3 animate-in slide-in-from-right-2">
                  <div className="w-6 h-6 rounded bg-blue-600 text-white flex items-center justify-center font-bold text-[10px]">
                    {index + 1}
                  </div>
                  <div className="flex-1 bg-slate-800/50 p-3 rounded-xl border border-slate-700 flex items-center justify-between">
                    <span className="text-slate-300 font-bold text-[11px] uppercase tracking-wider">{station.name}</span>
                    <button onClick={() => removeFromSequence(station)} className="text-slate-500 hover:text-red-400 px-2 font-black">×</button>
                  </div>
                </div>
              ))}
              {orderedStations.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-slate-600 font-bold text-[10px] uppercase tracking-widest">
                    Selecciona el origen (Materia Prima)
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;