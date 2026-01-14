export type DysplasiaType = 'none' | 'lgd' | 'hgd';

export interface CalculatorResult {
  classification: string;
  risk: string;
  recommendation: string;
  rationale: string;
  colorClass: string;
  borderColor: string;
}

export interface NavItem {
  id: string;
  label: string;
}
