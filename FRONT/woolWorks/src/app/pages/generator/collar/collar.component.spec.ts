import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CollarComponent } from './collar.component';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';
import { GeneratorPageComponent } from '../generator-page/generator-page.component';
import { PagesModule } from '../../pages.module';
import { AppModule } from 'src/app/app.module';
import { ComponentModule } from 'src/app/components/component.module';

describe('CollarComponent', () => {
  let component: CollarComponent;
  let fixture: ComponentFixture<CollarComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GeneratorPageComponent],
      imports: [PagesModule, AppModule, ComponentModule],
    }).compileComponents();

    fixture = TestBed.createComponent(CollarComponent);
    component = fixture.componentInstance;

    component.generatePatternParams = {collarType: ''};

    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

});
