import { Observable } from 'rxjs';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { API_CONFIG } from '@shared/config/api.config';
import { API_ENDPOINTS } from '@shared/constants/api-endpoint.constants';
import { FinancingTermsRequest } from '@shared/models/financing/financing-terms-request.model';
import { FinancingTermsResponse } from '@shared/models/financing/financing-terms-response.model';

@Injectable({
  providedIn: 'root',
})
export class FinancingTermsService {
  constructor(private readonly http: HttpClient) {}

  getFinancingTerms(
    request: FinancingTermsRequest,
  ): Observable<FinancingTermsResponse> {
    return this.http.post<FinancingTermsResponse>(
      `${API_CONFIG.BASE_URL}${API_ENDPOINTS.FINANCING_TERMS}`,
      request,
    );
  }
}
