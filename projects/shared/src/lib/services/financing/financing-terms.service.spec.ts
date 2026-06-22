import { TestBed } from '@angular/core/testing';

import { FinancingTermsService } from './financing-terms.service';

describe('FinancingTermsService', () => {
  let service: FinancingTermsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FinancingTermsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
