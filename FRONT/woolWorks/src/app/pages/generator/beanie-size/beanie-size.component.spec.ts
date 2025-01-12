import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BeanieSizeComponent } from './beanie-size.component';
import { AppModule } from 'src/app/app.module';
import { PagesModule } from '../../pages.module';
import { ComponentModule } from 'src/app/components/component.module';
import { BeanieSize } from 'src/app/models/pattern/BeanieSize.model';

describe('BeanieSizeComponent', () => {
  let component: BeanieSizeComponent;
  let fixture: ComponentFixture<BeanieSizeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [BeanieSizeComponent],
      imports: [AppModule, PagesModule, ComponentModule]
    })
    .compileComponents();

    fixture = TestBed.createComponent(BeanieSizeComponent);
    component = fixture.componentInstance;
    component.generatePatternParams = {length: BeanieSize.LONG};
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
