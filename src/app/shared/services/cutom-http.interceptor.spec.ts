import { TestBed } from '@angular/core/testing';

import { CutomHttpInterceptor } from './cutom-http.interceptor';

describe('CutomHttpInterceptor', () => {
  beforeEach(() => TestBed.configureTestingModule({
    providers: [
      CutomHttpInterceptor
      ]
  }));

  it('should be created', () => {
    const interceptor: CutomHttpInterceptor = TestBed.inject(CutomHttpInterceptor);
    expect(interceptor).toBeTruthy();
  });
});
