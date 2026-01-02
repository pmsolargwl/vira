
export interface SolarCalculationInputs {
  monthlyBill: number;
  isResidential: boolean;
  roofType: 'RCC' | 'Tin' | 'Other';
  tariff: number;
}

export interface SolarCalculationOutputs {
  systemSize: number;
  estimatedCost: number;
  subsidy: number;
  netCost: number;
  monthlySavings: number;
  paybackYears: number;
  total25YearSavings: number;
  panelsCount: number;
  areaRequired: number;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface LeadData {
  name: string;
  phone: string;
  location: string;
  requirement?: string;
}
