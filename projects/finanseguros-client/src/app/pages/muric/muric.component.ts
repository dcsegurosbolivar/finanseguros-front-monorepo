import { Component, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { FinancingTermsService } from '@shared/services';

@Component({
  selector: 'app-muric',
  standalone: true,
  imports: [],
  templateUrl: './muric.component.html',
  styleUrl: './muric.component.scss',
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MuricComponent {
  constructor(private readonly finansingTermsService: FinancingTermsService) {}

  getConditions() {
    this.finansingTermsService
      .getFinancingTerms({
        ipCompania: 2,
        ipRamo: 87,
        ipTipoDocto: 'CC',
        ipNumDocto: 1032447084,
        ipCanal: '01',
      })
      .subscribe({
        next: (response) => {
          console.log('Respuesta API:', response);
        },
        error: (error) => {
          console.error('Error API:', error);
        },
      });
  }
}
