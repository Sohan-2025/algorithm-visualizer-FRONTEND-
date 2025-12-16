import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, Code, Zap, Search, ArrowUpDown } from 'lucide-react';
import { useRive, useStateMachineInput } from '@rive-app/react-canvas';
import './App.css';


function App(){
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
  const isPlayingRef = useRef(false);
  // Rive Animation Setup
  const { rive, RiveComponent } = useRive({
  src: 'https://public.rive.app/community/runtime-files/2063-4080-avatar-pack-use-case.riv',
  stateMachines: 'State Machine 1',
  autoplay: true,
});

const happyInput = useStateMachineInput(
  rive ?? null,
  'State Machine 1',
  'happy'
);

const thinkingInput = useStateMachineInput(
  rive ?? null,
  'State Machine 1',
  'Look'
);

  const sortingAlgorithms = {
    bubble: {
      name: 'Bubble Sort',
      complexity: 'O(n²)',
      code: `function bubbleSort(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < arr.length - i - 1; j++) {
      if (arr[j] > arr[j + 1]) {
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
      }
    }
  }
  return arr;
}`
    },
    quick: {
      name: 'Quick Sort',
      complexity: 'O(n log n)',
      code: `function quickSort(arr, low = 0, high = arr.length - 1) {
  if (low < high) {
    const pi = partition(arr, low, high);
    quickSort(arr, low, pi - 1);
    quickSort(arr, pi + 1, high);
  }
  return arr;
}`
    },
    insertion: {
      name: 'Insertion Sort',
      complexity: 'O(n²)',
      code: `function insertionSort(arr) {
  for (let i = 1; i < arr.length; i++) {
    const key = arr[i];
    let j = i - 1;
    while (j >= 0 && arr[j] > key) {
      arr[j + 1] = arr[j];
      j--;
    }
    arr[j + 1] = key;
  }
  return arr;
}`
    }
  };

  const searchingAlgorithms = {
    linear: {
      name: 'Linear Search',
      complexity: 'O(n)',
      code: `function linearSearch(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === target) {
      return i;
    }
  }
  return -1;
}`
    },
    binary: {
      name: 'Binary Search',
      complexity: 'O(log n)',
      code: `function binarySearch(arr, target) {
  let left = 0;
  let right = arr.length - 1;
  
  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (arr[mid] === target) {
      return mid;
    } else if (arr[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }
  return -1;
}`
    }
  };

// Generate array on mount
useEffect(() => {
  generateArray();
}, []);

// Thinking animation → while algorithm is running
useEffect(() => {
  if (!rive || !thinkingInput) return;
  thinkingInput.value = isPlaying;
}, [isPlaying, rive, thinkingInput]);

// Happy animation → algorithm finished or target found
useEffect(() => {
  if (!rive || !happyInput) return;

  if (
    (sorted.length === array.length && array.length > 0) ||
    found !== -1
  ) {
    happyInput.value = true;

    const timer = setTimeout(() => {
      happyInput.value = false;
    }, 1200);

    return () => clearTimeout(timer);
  }
}, [sorted, found, array.length, rive, happyInput]);

// Optional: swapping feedback animation
useEffect(() => {
  if (!rive || !happyInput) return;

  if (swapping.length > 0) {
    happyInput.value = true;
  }
}, [swapping, rive, happyInput]);

  const generateArray = () => {
    const newArray = Array.from({ length: 30 }, () => Math.floor(Math.random() * 100) + 10);
    setArray(newArray);
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setSearching(-1);
    setFound(-1);
    setTarget(null);
    setIsPlaying(false);
    isPlayingRef.current = false;
  };

  const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

  const bubbleSort = async (arr) => {
    const newArr = [...arr];
    const n = newArr.length;
    
    for (let i = 0; i < n; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        if (!isPlayingRef.current) return;
        
        setComparing([j, j + 1]);
        await sleep(101 - speed);
        
        if (newArr[j] > newArr[j + 1]) {
          setSwapping([j, j + 1]);
          [newArr[j], newArr[j + 1]] = [newArr[j + 1], newArr[j]];
          setArray([...newArr]);
          await sleep(101 - speed);
          setSwapping([]);
        }
        
        setComparing([]);
      }
      setSorted(prev => [...prev, n - i - 1]);
    }
    setSorted(Array.from({ length: n }, (_, i) => i));
  };

  const quickSort = async (arr, low = 0, high = arr.length - 1) => {
    if (low < high && isPlayingRef.current) {
      const pi = await partition(arr, low, high);
      await quickSort(arr, low, pi - 1);
      await quickSort(arr, pi + 1, high);
    }
  };

  const partition = async (arr, low, high) => {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
      if (!isPlayingRef.current) return i + 1;
      
      setComparing([j, high]);
      await sleep(101 - speed);
      
      if (arr[j] < pivot) {
        i++;
        setSwapping([i, j]);
        [arr[i], arr[j]] = [arr[j], arr[i]];
        setArray([...arr]);
        await sleep(101 - speed);
        setSwapping([]);
      }
      
      setComparing([]);
    }
    
    setSwapping([i + 1, high]);
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    setArray([...arr]);
    await sleep(101 - speed);
    setSwapping([]);
    setSorted(prev => [...prev, i + 1]);
    
    return i + 1;
  };

  const insertionSort = async (arr) => {
    const newArr = [...arr];
    
    for (let i = 1; i < newArr.length; i++) {
      const key = newArr[i];
      let j = i - 1;
      
      setComparing([i]);
      await sleep(101 - speed);
      
      while (j >= 0 && newArr[j] > key) {
        if (!isPlayingRef.current) return;
        
        setSwapping([j, j + 1]);
        newArr[j + 1] = newArr[j];
        setArray([...newArr]);
        await sleep(101 - speed);
        setSwapping([]);
        j--;
      }
      
      newArr[j + 1] = key;
      setArray([...newArr]);
      setComparing([]);
      setSorted(prev => [...prev, j + 1]);
    }
    setSorted(Array.from({ length: newArr.length }, (_, i) => i));
  };

  const linearSearch = async (arr, target) => {
    for (let i = 0; i < arr.length; i++) {
      if (!isPlayingRef.current) return;
      
      setSearching(i);
      await sleep(101 - speed);
      
      if (arr[i] === target) {
        setFound(i);
        setSearching(-1);
        return;
      }
    }
    setSearching(-1);
  };

  const binarySearch = async (arr, target) => {
    const sortedArr = [...arr].sort((a, b) => a - b);
    setArray(sortedArr);
    await sleep(500);
    
    let left = 0;
    let right = sortedArr.length - 1;
    
    while (left <= right) {
      if (!isPlayingRef.current) return;
      
      const mid = Math.floor((left + right) / 2);
      setSearching(mid);
      setComparing([left, right]);
      await sleep(101 - speed);
      
      if (sortedArr[mid] === target) {
        setFound(mid);
        setSearching(-1);
        setComparing([]);
        return;
      } else if (sortedArr[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    
    setSearching(-1);
    setComparing([]);
  };

  const startVisualization = async () => {
    setIsPlaying(true);
    isPlayingRef.current = true;
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setSearching(-1);
    setFound(-1);
    
    if (mode === 'sort') {
      const newArr = [...array];
      
      if (algorithm === 'bubble') {
        await bubbleSort(newArr);
      } else if (algorithm === 'quick') {
        await quickSort(newArr);
        if (isPlayingRef.current) {
          setSorted(Array.from({ length: newArr.length }, (_, i) => i));
        }
      } else if (algorithm === 'insertion') {
        await insertionSort(newArr);
      }
    } else {
      const searchTarget = target || array[Math.floor(Math.random() * array.length)];
      setTarget(searchTarget);
      
      if (algorithm === 'linear') {
        await linearSearch(array, searchTarget);
      } else if (algorithm === 'binary') {
        await binarySearch(array, searchTarget);
      }
    }
    
    setIsPlaying(false);
    isPlayingRef.current = false;
  };

  const stopVisualization = () => {
    setIsPlaying(false);
    isPlayingRef.current = false;
  };

  const getBarColor = (index) => {
    if (found === index) return 'bg-green-500';
    if (searching === index) return 'bg-yellow-500';
    if (sorted.includes(index)) return 'bg-purple-500';
    if (swapping.includes(index)) return 'bg-red-500';
    if (comparing.includes(index)) return 'bg-blue-500';
    return 'bg-gradient-to-t from-indigo-500 to-purple-500';
  };

  const currentAlgo = mode === 'sort' ? sortingAlgorithms[algorithm] : searchingAlgorithms[algorithm];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 text-white p-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-8">
          <h1 className="text-5xl font-bold mb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-pink-600">
            Algorithm Visualizer
          </h1>
          <p className="text-gray-400">Interactive sorting & searching visualization</p>
          {/* Rive Algorithm State Indicator */}
<div
  style={{
    width: "120px",
    height: "120px",
    position: "absolute",
    top: 20,
    right: 20,
  }}
>
  <RiveComponent />
</div>


        </div>

        <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 mb-6 border border-purple-500/20">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <label className="block text-sm font-medium mb-2">Mode</label>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    setMode('sort');
                    setAlgorithm('bubble');
                    generateArray();
                  }}
                  disabled={isPlaying}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    mode === 'sort'
                      ? 'bg-purple-600 shadow-lg shadow-purple-500/50'
                      : 'bg-slate-700 hover:bg-slate-600'
                  } ${isPlaying ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <ArrowUpDown className="inline w-4 h-4 mr-1" />
                  Sort
                </button>
                <button
                  onClick={() => {
                    setMode('search');
                    setAlgorithm('linear');
                    generateArray();
                  }}
                  disabled={isPlaying}
                  className={`flex-1 px-4 py-2 rounded-lg font-medium transition-all ${
                    mode === 'search'
                      ? 'bg-purple-600 shadow-lg shadow-purple-500/50'
                      : 'bg-slate-700 hover:bg-slate-600'
                  } ${isPlaying ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  <Search className="inline w-4 h-4 mr-1" />
                  Search
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Algorithm</label>
              <select
                value={algorithm}
                onChange={(e) => setAlgorithm(e.target.value)}
                className="w-full px-4 py-2 bg-slate-700 rounded-lg border border-purple-500/30 focus:border-purple-500 focus:outline-none"
                disabled={isPlaying}
              >
                {mode === 'sort' ? (
                  <>
                    <option value="bubble">Bubble Sort</option>
                    <option value="quick">Quick Sort</option>
                    <option value="insertion">Insertion Sort</option>
                  </>
                ) : (
                  <>
                    <option value="linear">Linear Search</option>
                    <option value="binary">Binary Search</option>
                  </>
                )}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Speed: {speed}%</label>
              <input
                type="range"
                min="1"
                max="100"
                value={speed}
                onChange={(e) => setSpeed(Number(e.target.value))}
                className="w-full h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer slider"
              />
            </div>

            <div className="flex gap-2">
              <button
                onClick={isPlaying ? stopVisualization : startVisualization}
                className="flex-1 px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 rounded-lg font-medium hover:shadow-lg hover:shadow-green-500/50 transition-all"
              >
                {isPlaying ? <Pause className="inline w-4 h-4" /> : <Play className="inline w-4 h-4" />}
              </button>
              <button
                onClick={generateArray}
                className="px-4 py-2 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-lg font-medium hover:shadow-lg hover:shadow-blue-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                disabled={isPlaying}
              >
                <RotateCcw className="w-4 h-4" />
              </button>
              <button
                onClick={() => setShowCode(!showCode)}
                className={`px-4 py-2 rounded-lg font-medium transition-all ${
                  showCode
                    ? 'bg-gradient-to-r from-purple-500 to-pink-600 shadow-lg shadow-purple-500/50'
                    : 'bg-slate-700 hover:bg-slate-600'
                }`}
              >
                <Code className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-4 mb-6 border border-purple-500/20">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <span className="text-lg font-bold text-purple-400">{currentAlgo.name}</span>
              <span className="ml-4 text-sm text-gray-400">Time Complexity: {currentAlgo.complexity}</span>
              <span className="ml-4 text-xs text-green-400">✨ Powered by Rive Animation</span>
            </div>
            {mode === 'search' && target !== null && (
              <div className="text-lg">
                Target: <span className="font-bold text-yellow-400">{target}</span>
                {found !== -1 && <span className="ml-4 text-green-400">✓ Found at index {found}!</span>}
              </div>
            )}
            <div className="flex gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-blue-500 rounded"></div>
                <span>Comparing</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-red-500 rounded"></div>
                <span>Swapping</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-purple-500 rounded"></div>
                <span>Sorted</span>
              </div>
              {mode === 'search' && (
                <>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-yellow-500 rounded"></div>
                    <span>Searching</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 bg-green-500 rounded"></div>
                    <span>Found</span>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-8 mb-6 border border-purple-500/20">
          <div className="flex items-end justify-center gap-1 h-96">
            {array.map((value, idx) => (
              <div
                key={idx}
                className="relative flex-1 max-w-12 transition-all duration-300 ease-out transform hover:scale-105"
                style={{
                  height: `${(value / 110) * 100}%`,
                }}
              >
                <div className={`h-full ${getBarColor(idx)} rounded-t-lg shadow-lg relative group`}>
                  <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-slate-900 px-2 py-1 rounded text-xs font-bold whitespace-nowrap">
                    {value}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {showCode && (
          <div className="bg-slate-800/50 backdrop-blur-lg rounded-2xl p-6 border border-purple-500/20">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Code className="w-5 h-5 text-purple-400" />
                Implementation
              </h3>
              <Zap className="w-5 h-5 text-yellow-400" />
            </div>
            <pre className="bg-slate-900 p-4 rounded-lg overflow-x-auto">
              <code className="text-sm text-green-400 font-mono">{currentAlgo.code}</code>
            </pre>
          </div>
        )}
      </div>
      
    </div>
  );
};

export default App;