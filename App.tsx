import React, { useState, useEffect } from 'react';
import { HashRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  BrainCircuit, 
  History as HistoryIcon, 
  Home, 
  Moon, 
  Sun, 
  Sparkles,
  Loader2,
  Bookmark,
  Github
} from 'lucide-react';
import { predictScenario } from './services/geminiService';
import { ScenarioRecord } from './types';
import { OutcomeCard } from './components/OutcomeCard';
import { HistoryItem } from './components/HistoryItem';

// --- Local Storage Hooks ---
function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error(error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.error(error);
    }
  };

  return [storedValue, setValue] as const;
}

// --- Layout Components ---
const Navbar: React.FC<{ darkMode: boolean; toggleTheme: () => void }> = ({ darkMode, toggleTheme }) => {
  const location = useLocation();
  
  const isActive = (path: string) => location.pathname === path ? 'text-primary-600 dark:text-primary-400 bg-primary-50 dark:bg-primary-900/20' : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200';

  return (
    <nav className="sticky top-0 z-50 w-full bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-gray-200 dark:border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <Link to="/" className="flex items-center gap-2">
            <div className="p-2 bg-gradient-to-br from-primary-500 to-indigo-600 rounded-lg text-white">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900 dark:text-white hidden sm:block">
              Scenario<span className="text-primary-500">Predictor</span>
            </span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-4">
            <Link 
              to="/" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/')}`}
            >
              <Home className="w-4 h-4" />
              <span className="hidden sm:inline">Predict</span>
            </Link>
            <Link 
              to="/history" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/history')}`}
            >
              <HistoryIcon className="w-4 h-4" />
              <span className="hidden sm:inline">History</span>
            </Link>
            <Link 
              to="/saved" 
              className={`px-3 py-2 rounded-md text-sm font-medium transition-colors flex items-center gap-2 ${isActive('/saved')}`}
            >
              <Bookmark className="w-4 h-4" />
              <span className="hidden sm:inline">Saved</span>
            </Link>
            
            <div className="h-6 w-px bg-gray-200 dark:bg-slate-700 mx-2"></div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-slate-800 transition-colors"
              aria-label="Toggle Theme"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

// --- Pages ---

const PredictPage: React.FC<{ 
  onPredict: (s: string) => Promise<void>; 
  isLoading: boolean; 
  currentScenario: ScenarioRecord | null 
}> = ({ onPredict, isLoading, currentScenario }) => {
  const [input, setInput] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onPredict(input);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl sm:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 dark:from-white dark:to-gray-400 mb-4">
          What happens if...?
        </h1>
        <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
          Enter any scenario, idea, or "what if" question. Our AI will analyze the timeline and predict the future outcomes.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="mb-12 relative max-w-2xl mx-auto">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-indigo-600 rounded-lg blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
          <div className="relative flex bg-white dark:bg-slate-800 rounded-lg shadow-xl overflow-hidden ring-1 ring-black/5">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="e.g., What if humans could communicate telepathically?"
              className="flex-1 block w-full border-0 py-4 pl-6 pr-4 text-gray-900 dark:text-white bg-transparent placeholder:text-gray-400 focus:ring-0 text-lg sm:text-xl"
              disabled={isLoading}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              className="px-8 bg-primary-600 hover:bg-primary-700 dark:bg-primary-600 dark:hover:bg-primary-500 text-white font-semibold transition-colors flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isLoading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <Sparkles className="w-5 h-5" />
                  <span className="hidden sm:inline">Predict</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>

      {currentScenario && (
        <div className="space-y-8 animate-fade-in">
           <div className="flex items-center justify-center gap-3 mb-8">
             <div className="h-px bg-gray-200 dark:bg-slate-700 flex-1"></div>
             <span className="text-sm font-medium text-gray-500 uppercase tracking-wider">Analysis Results</span>
             <div className="h-px bg-gray-200 dark:bg-slate-700 flex-1"></div>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <OutcomeCard type="positive" content={currentScenario.prediction.positiveOutcome} />
              <OutcomeCard type="negative" content={currentScenario.prediction.negativeOutcome} />
              <OutcomeCard type="likely" content={currentScenario.prediction.mostLikelyResult} />
              <OutcomeCard type="twist" content={currentScenario.prediction.unexpectedTwist} />
           </div>
           
           <div className="mt-6">
             <OutcomeCard type="advice" content={currentScenario.prediction.strategicAdvice} />
           </div>
        </div>
      )}

      {/* Empty State / Prompt Suggestions */}
      {!currentScenario && !isLoading && (
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mt-12">
          {['What if dinosaurs never went extinct?', 'What if I quit my job to travel?', 'What if the internet stopped working?'].map((suggestion, idx) => (
            <button
              key={idx}
              onClick={() => { setInput(suggestion); }}
              className="p-4 text-sm text-left rounded-lg bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 hover:shadow-md transition-all text-gray-600 dark:text-gray-300"
            >
              "{suggestion}"
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

const HistoryList: React.FC<{ 
  title: string;
  items: ScenarioRecord[]; 
  onSelect: (item: ScenarioRecord) => void;
  onToggleSave: (id: string, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
}> = ({ title, items, onSelect, onToggleSave, onDelete }) => {
  if (items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 px-4">
        <div className="p-4 bg-gray-100 dark:bg-slate-800 rounded-full mb-4">
          <HistoryIcon className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No {title.toLowerCase()} found</h3>
        <p className="text-gray-500 dark:text-gray-400 text-center max-w-sm">
          Once you generate predictions, they will appear here.
        </p>
        <Link to="/" className="mt-6 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700 transition-colors">
          Create New Prediction
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
        {title === 'Saved' ? <Bookmark className="w-6 h-6 text-yellow-500" /> : <HistoryIcon className="w-6 h-6" />}
        {title}
      </h2>
      <div className="space-y-4">
        {items.map(item => (
          <HistoryItem 
            key={item.id} 
            item={item} 
            onSelect={onSelect} 
            onToggleSave={onToggleSave}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  );
};

const Footer: React.FC = () => (
  <footer className="mt-auto py-8 bg-white dark:bg-slate-900 border-t border-gray-200 dark:border-slate-800">
    <div className="max-w-7xl mx-auto px-4 text-center">
       <p className="text-gray-500 dark:text-gray-400 text-sm flex items-center justify-center gap-2">
         Powered by Google Gemini <span className="w-1 h-1 bg-gray-400 rounded-full"></span> 
         <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-primary-500 transition-colors">
            <Github className="w-4 h-4 inline" />
         </a>
       </p>
    </div>
  </footer>
);

// --- Main App ---

export default function App() {
  const [darkMode, setDarkMode] = useLocalStorage('darkMode', true);
  const [history, setHistory] = useLocalStorage<ScenarioRecord[]>('predictionHistory', []);
  const [currentScenario, setCurrentScenario] = useState<ScenarioRecord | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [darkMode]);

  const handlePredict = async (scenarioText: string) => {
    setIsLoading(true);
    setCurrentScenario(null);
    
    try {
      const prediction = await predictScenario(scenarioText);
      const newRecord: ScenarioRecord = {
        id: crypto.randomUUID(),
        scenarioText,
        timestamp: Date.now(),
        prediction,
        isSaved: false,
      };
      
      setHistory(prev => [newRecord, ...prev]);
      setCurrentScenario(newRecord);
    } catch (error) {
      alert("Something went wrong with the AI prediction. Please check your API key and quota.");
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setHistory(prev => prev.map(item => 
      item.id === id ? { ...item, isSaved: !item.isSaved } : item
    ));
    // Also update current if it matches
    if (currentScenario?.id === id) {
      setCurrentScenario(prev => prev ? { ...prev, isSaved: !prev.isSaved } : null);
    }
  };

  const deleteItem = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this prediction?")) {
      setHistory(prev => prev.filter(item => item.id !== id));
      if (currentScenario?.id === id) {
        setCurrentScenario(null);
      }
    }
  };

  const selectHistoryItem = (item: ScenarioRecord) => {
    setCurrentScenario(item);
    // Need to navigate programmatically if using a ref, but here we just render based on route.
    // In this simple structure, we can just let the Link navigate to home and pass state,
    // but React Router's state is ephemeral.
    // Instead, we use a simple hack: clicking an item in history goes to Home.
    window.location.hash = '/';
  };

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 dark:bg-slate-950 flex flex-col transition-colors duration-300">
        <Navbar darkMode={darkMode} toggleTheme={() => setDarkMode(!darkMode)} />
        
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={
              <PredictPage 
                onPredict={handlePredict} 
                isLoading={isLoading} 
                currentScenario={currentScenario} 
              />
            } />
            <Route path="/history" element={
              <HistoryList 
                title="History"
                items={history} 
                onSelect={selectHistoryItem} 
                onToggleSave={toggleSave}
                onDelete={deleteItem}
              />
            } />
            <Route path="/saved" element={
              <HistoryList 
                title="Saved"
                items={history.filter(h => h.isSaved)} 
                onSelect={selectHistoryItem} 
                onToggleSave={toggleSave}
                onDelete={deleteItem}
              />
            } />
          </Routes>
        </main>

        <Footer />
      </div>
    </Router>
  );
}
