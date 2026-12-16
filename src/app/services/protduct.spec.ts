import { TestBed } from '@angular/core/testing';
import { Protduct } from './protduct';

describe('Protduct', () => {
  let service: Protduct;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Protduct);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
