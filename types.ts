export interface PredictionResponse {
  positiveOutcome: string;
  negativeOutcome: string;
  unexpectedTwist: string;
  mostLikelyResult: string;
  strategicAdvice: string;
}

export interface ScenarioRecord {
  id: string;
  scenarioText: string;
  timestamp: number;
  prediction: PredictionResponse;
  isSaved: boolean;
}

export type OutcomeType = 'positive' | 'negative' | 'twist' | 'likely' | 'advice';

export interface OutcomeConfig {
  title: string;
  color: string;
  bgColor: string;
  darkBgColor: string;
  borderColor: string;
  iconName: string;
}
