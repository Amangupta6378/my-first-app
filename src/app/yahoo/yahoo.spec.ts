import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Yahoo } from './yahoo';

describe('Yahoo', () => {
  let component: Yahoo;
  let fixture: ComponentFixture<Yahoo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Yahoo],
    }).compileComponents();

    fixture = TestBed.createComponent(Yahoo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
