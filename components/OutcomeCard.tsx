import React from 'react';
import { 
  CheckCircle, 
  AlertTriangle, 
  HelpCircle, 
  TrendingUp, 
  Lightbulb 
} from 'lucide-react';
import { OutcomeType, OutcomeConfig } from '../types';

interface OutcomeCardProps {
  type: OutcomeType;
  content: string;
}

const CONFIG: Record<OutcomeType, OutcomeConfig> = {
  positive: {
    title: 'Positive Outcome',
    color: 'text-green-600 dark:text-green-400',
    bgColor: 'bg-green-50',
    darkBgColor: 'dark:bg-green-900/20',
    borderColor: 'border-green-200 dark:border-green-800',
    iconName: 'check',
  },
  negative: {
    title: 'Potential Risks',
    color: 'text-red-600 dark:text-red-400',
    bgColor: 'bg-red-50',
    darkBgColor: 'dark:bg-red-900/20',
    borderColor: 'border-red-200 dark:border-red-800',
    iconName: 'alert',
  },
  twist: {
    title: 'Unexpected Twist',
    color: 'text-purple-600 dark:text-purple-400',
    bgColor: 'bg-purple-50',
    darkBgColor: 'dark:bg-purple-900/20',
    borderColor: 'border-purple-200 dark:border-purple-800',
    iconName: 'help',
  },
  likely: {
    title: 'Most Likely Result',
    color: 'text-blue-600 dark:text-blue-400',
    bgColor: 'bg-blue-50',
    darkBgColor: 'dark:bg-blue-900/20',
    borderColor: 'border-blue-200 dark:border-blue-800',
    iconName: 'trend',
  },
  advice: {
    title: 'Strategic Advice',
    color: 'text-amber-600 dark:text-amber-400',
    bgColor: 'bg-amber-50',
    darkBgColor: 'dark:bg-amber-900/20',
    borderColor: 'border-amber-200 dark:border-amber-800',
    iconName: 'bulb',
  },
};

const getIcon = (name: string, className: string) => {
  switch (name) {
    case 'check': return <CheckCircle className={className} />;
    case 'alert': return <AlertTriangle className={className} />;
    case 'help': return <HelpCircle className={className} />;
    case 'trend': return <TrendingUp className={className} />;
    case 'bulb': return <Lightbulb className={className} />;
    default: return null;
  }
};

export const OutcomeCard: React.FC<OutcomeCardProps> = ({ type, content }) => {
  const config = CONFIG[type];

  return (
    <div className={`p-6 rounded-xl border ${config.bgColor} ${config.darkBgColor} ${config.borderColor} shadow-sm hover:shadow-md transition-all duration-300`}>
      <div className="flex items-center gap-3 mb-3">
        {getIcon(config.iconName, `w-6 h-6 ${config.color}`)}
        <h3 className={`font-semibold text-lg ${config.color}`}>
          {config.title}
        </h3>
      </div>
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed text-sm md:text-base">
        {content}
      </p>
    </div>
  );
};
