import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GeneratorPageComponent } from './generator-page.component';
import { AppModule } from 'src/app/app.module';
import { ActivatedRoute, Router } from '@angular/router';
import { PagesModule } from '../../pages.module';
import { ComponentModule } from 'src/app/components/component.module';

describe('GeneratorPageComponent', () => {
  let component: GeneratorPageComponent;
  let fixture: ComponentFixture<GeneratorPageComponent>;
  let router: Router;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [GeneratorPageComponent],
      imports: [PagesModule, AppModule, ComponentModule],
      providers: [
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              queryParamMap: {
                get: (key: string) => (key === 'type' ? 'sweater' : null),
              },
            },
          },
        },
        Router,
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(GeneratorPageComponent);
    component = fixture.componentInstance;
    router = TestBed.inject(Router);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
