import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProcessOrder } from './process-order';

describe('ProcessOrder', () => {
  let component: ProcessOrder;
  let fixture: ComponentFixture<ProcessOrder>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ProcessOrder]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProcessOrder);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
