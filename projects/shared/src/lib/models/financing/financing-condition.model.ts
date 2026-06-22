import { BankEntity } from './bank-entity.model';
import { PaymentFactor } from './payment-factor.model';
import { ValidTerm } from './valid-term.model';
import { ValidityRange } from './validity-range.model';

export interface FinancingCondition {
  codCia: number;
  ramoTronador: number;
  lineaCredito: string;
  descLinea: string;
  plazoMaximo: number;
  porcentajeCuotaIni: number;
  valorTasa: number;
  tasaGmf: number;
  montoMaximo: number;
  montoMinimo: number;
  cuotaMinima: number;
  montoDeuda: number;
  superaLimite: string;
  topeMonto: number;
  numPagfactor: PaymentFactor[];
  vigCorrida: ValidityRange[];
  entBanca: BankEntity[];
  plazosValidos: ValidTerm[];
}
