import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeanieBorderComponent } from './beanie-border.component';
import { AppModule } from 'src/app/app.module';
import { PagesModule } from '../../pages.module';
import { ComponentModule } from 'src/app/components/component.module';

describe('BeanieBorderComponent', () => {
  let component: BeanieBorderComponent;
  let fixture: ComponentFixture<BeanieBorderComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BeanieBorderComponent],
      imports: [AppModule, PagesModule, ComponentModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeanieBorderComponent);
    component = fixture.componentInstance;
    component.generatePatternParams = {border: ''};
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
