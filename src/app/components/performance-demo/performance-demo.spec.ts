import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PerformanceDemo } from './performance-demo';

describe('PerformanceDemo', () => {
  let component: PerformanceDemo;
  let fixture: ComponentFixture<PerformanceDemo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PerformanceDemo]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PerformanceDemo);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
