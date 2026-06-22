import { BankChannel } from './bank-channel.model';

export interface BankEntity {
  codEntidad: number;
  idEntidad: number;
  descEntidad: string;
  canales: BankChannel[];
}
