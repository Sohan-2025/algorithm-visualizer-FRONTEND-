import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Code, Zap, Search, ArrowUpDown } from 'lucide-react';

function App() {
  const [array, setArray] = useState([]);
  const [algorithm, setAlgorithm] = useState('bubble');
  const [mode, setMode] = useState('sort');
  const [isPlaying, setIsPlaying] = useState(false);
  const [speed, setSpeed] = useState(50);
  const [comparing, setComparing] = useState([]);
  const [swapping, setSwapping] = useState([]);
  const [sorted, setSorted] = useState([]);
  const [searching, setSearching] = useState(-1);
  const [found, setFound] = useState(-1);
  const [target, setTarget] = useState(null);
  const [showCode, setShowCode] = useState(false);

  // ... REST OF THE CODE FROM THE ARTIFACT ...
  // (Copy the entire code from the artifact above)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      {/* ... REST OF JSX ... */}
    </div>
  );
}

export default App;