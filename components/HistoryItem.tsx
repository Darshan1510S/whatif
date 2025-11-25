import React from 'react';
import { Star, Clock, ArrowRight, Trash2 } from 'lucide-react';
import { ScenarioRecord } from '../types';

interface HistoryItemProps {
  item: ScenarioRecord;
  onSelect: (item: ScenarioRecord) => void;
  onToggleSave: (id: string, e: React.MouseEvent) => void;
  onDelete: (id: string, e: React.MouseEvent) => void;
}

export const HistoryItem: React.FC<HistoryItemProps> = ({ item, onSelect, onToggleSave, onDelete }) => {
  return (
    <div 
      onClick={() => onSelect(item)}
      className="group relative flex flex-col sm:flex-row sm:items-center justify-between p-4 bg-white dark:bg-slate-800 rounded-lg border border-gray-200 dark:border-slate-700 hover:border-primary-500 dark:hover:border-primary-500 cursor-pointer transition-all hover:shadow-md gap-4"
    >
      <div className="flex-1 min-w-0">
        <h4 className="font-medium text-gray-900 dark:text-gray-100 truncate text-lg">
          {item.scenarioText}
        </h4>
        <div className="flex items-center gap-2 mt-1 text-xs text-gray-500 dark:text-gray-400">
          <Clock className="w-3 h-3" />
          <span>{new Date(item.timestamp).toLocaleDateString()} at {new Date(item.timestamp).toLocaleTimeString()}</span>
        </div>
      </div>
      
      <div className="flex items-center gap-2 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity">
        <button
          onClick={(e) => onDelete(item.id, e)}
          className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-full transition-colors"
          title="Delete"
        >
          <Trash2 className="w-5 h-5" />
        </button>
        <button
          onClick={(e) => onToggleSave(item.id, e)}
          className={`p-2 rounded-full transition-colors ${
            item.isSaved 
              ? 'text-yellow-400 hover:text-yellow-500' 
              : 'text-gray-400 hover:text-yellow-400 hover:bg-yellow-50 dark:hover:bg-yellow-900/20'
          }`}
          title={item.isSaved ? "Unsave" : "Save"}
        >
          <Star className={`w-5 h-5 ${item.isSaved ? 'fill-current' : ''}`} />
        </button>
        <div className="p-2 text-primary-500">
          <ArrowRight className="w-5 h-5" />
        </div>
      </div>
      
      {/* Mobile visible save indicator if saved */}
      {item.isSaved && (
        <div className="absolute top-4 right-4 sm:hidden">
          <Star className="w-4 h-4 text-yellow-400 fill-current" />
        </div>
      )}
    </div>
  );
};
