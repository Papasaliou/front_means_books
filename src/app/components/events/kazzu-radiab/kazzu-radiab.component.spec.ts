import { ComponentFixture, TestBed } from '@angular/core/testing';

import { KazzuRadiabComponent } from './kazzu-radiab.component';

describe('KazzuRadiabComponent', () => {
  let component: KazzuRadiabComponent;
  let fixture: ComponentFixture<KazzuRadiabComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [KazzuRadiabComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(KazzuRadiabComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
