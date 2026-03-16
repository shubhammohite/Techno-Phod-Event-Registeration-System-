import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Eventregister } from './eventregister';

describe('Eventregister', () => {
  let component: Eventregister;
  let fixture: ComponentFixture<Eventregister>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Eventregister]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Eventregister);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
