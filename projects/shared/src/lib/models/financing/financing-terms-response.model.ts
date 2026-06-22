import { FinancingCondition } from './financing-condition.model';

export interface FinancingTermsResponse {
  condiciones: FinancingCondition[];
  senalProceso: string;
  resultado: number;
  errores: unknown;
}
