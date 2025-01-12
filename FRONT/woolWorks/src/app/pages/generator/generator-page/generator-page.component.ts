import {
  Component,
  ComponentRef,
  Type,
  ViewChild,
  ViewContainerRef,
  ViewEncapsulation,
} from '@angular/core';
import { SizeComponent } from '../size/size.component';
import { SampleComponent } from '../sample/sample.component';
import { CollarComponent } from '../collar/collar.component';
import { SleeveComponent } from '../sleeve/sleeve.component';
import { ActivatedRoute, Router } from '@angular/router';
import { BeanieBorderComponent } from '../beanie-border/beanie-border.component';
import { BeanieSizeComponent } from '../beanie-size/beanie-size.component';
import { SweaterParams } from 'src/app/models/pattern/SweaterParams.model';
import { BeanieParams } from 'src/app/models/pattern/BeanieParams.model';

type ComponentCallback = { [key: string]: () => void };

@Component({
  selector: 'app-generator-page',
  templateUrl: './generator-page.component.html',
  styleUrls: ['./generator-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class GeneratorPageComponent {
  @ViewChild('dynamicContainer', { read: ViewContainerRef, static: true })
  dynamicContainer!: ViewContainerRef;
  currentComponentRef: ComponentRef<any> | null = null;

  listComponent = new Map<
    string,
    Array<{
      name: string;
      component: Type<any>;
      selected: boolean;
      isClickable: boolean;
      callbacks: ComponentCallback;
    }>
  >();
  clothingType: string = '';

  constructor(private router: Router, private route: ActivatedRoute) {
    this.listComponent.set('sweater', [
      {
        name: 'generator.collar.name',
        component: CollarComponent,
        selected: true,
        isClickable: true,
        callbacks: {
          switchComponent: () => this.switchToSleeveComponent(),
        },
      },
      {
        name: 'generator.sleeve.name',
        component: SleeveComponent,
        selected: false,
        isClickable: true,
        callbacks: {
          switchComponentLeft: () => this.switchToCollarComponent(),
          switchComponentRight: () => this.switchToSizeComponent(),
        },
      },
      {
        name: 'generator.size.name',
        component: SizeComponent,
        selected: false,
        isClickable: true,
        callbacks: {
          switchComponentLeft: () => this.switchToSleeveComponent(),
          switchComponentRight: () => this.switchToSampleComponent(),
        },
      },
      {
        name: 'generator.yarn.name',
        component: SampleComponent,
        selected: false,
        isClickable: true,
        callbacks: {
          switchComponent: () => this.switchToSizeComponent(),
        },
      },
    ]);
    this.listComponent.set('beanie', [
      {
        name: 'generator.beanieBorder.name',
        component: BeanieBorderComponent,
        selected: true,
        isClickable: true,
        callbacks: {
          switchComponent: () => this.switchToBeanieSizeComponent(),
        },
      },
      {
        name: 'generator.beanieSize.name',
        component: BeanieSizeComponent,
        selected: false,
        isClickable: true,
        callbacks: {
          switchComponentLeft: () => this.switchToBeanieBorderComponent(),
          switchComponentRight: () => this.switchToSampleComponent(),
        },
      },
      {
        name: 'generator.yarn.name',
        component: SampleComponent,
        selected: false,
        isClickable: true,
        callbacks: {
          switchComponent: () => this.switchToBeanieSizeComponent(),
        },
      },
    ]);
  }

  generatePatternParam: SweaterParams | BeanieParams = {
    yarnWidth: 10,
    yarnHeight: 10,
  };

  ngOnInit() {
    this.clothingType = this.route.snapshot.queryParamMap.get('type') ?? '';
    this.loadComponent(this.listComponent.get(this.clothingType)![0].component, {
      generatePatternParams: this.generatePatternParam,
    });
  }

  loadComponent(component: Type<any>, inputs: { [key: string]: any } = {}) {
    if (this.currentComponentRef) {
      this.currentComponentRef.destroy();
    }
    this.dynamicContainer.clear();
    this.currentComponentRef = this.dynamicContainer.createComponent(component);
    if (this.listComponent.get(this.clothingType)) {
      const config = this.listComponent
        .get(this.clothingType)!
        .find((item) => item.component === component);
      if (!config || !config.callbacks) {
        return;
      }

      const instance = this.currentComponentRef.instance;
      Object.keys(config.callbacks).forEach((eventName) => {
        if (instance[eventName] && instance[eventName].subscribe) {
          instance[eventName].subscribe(config.callbacks[eventName]);
        }
      });
      Object.keys(inputs).forEach((key) => {
        this.currentComponentRef!.instance[key] = inputs[key];
      });
    } else {
      // redirect to home page if generator-clothing-type is neither sweater nor beanie
      this.router.navigate(['/generator-clothing-type']);
    }
  }

  switchComponent(component: Type<any>, inputs: { [key: string]: any } = {}) {
    if (this.changeClickable(component)) {
      this.loadComponent(component, inputs);
      this.listComponent.get(this.clothingType)!.forEach((c) => {
        c.selected = c.component === component;
        c.isClickable = c.component !== component;
      });
      return;
    }
    const targetComponent = this.listComponent.get(this.clothingType)!.find(
      (item) => item.component === component
    );
    if (targetComponent && targetComponent.isClickable) {
      this.loadComponent(component, inputs);
      this.listComponent.get(this.clothingType)!.forEach((c) => {
        c.selected = c.component === component;
      });
    }
  }

  switchToCollarComponent() {
    this.switchComponent(CollarComponent, {
      generatePatternParams: this.generatePatternParam,
    });
  }

  switchToSleeveComponent() {
    this.switchComponent(SleeveComponent, {
      generatePatternParams: this.generatePatternParam,
    });
  }

  switchToSampleComponent() {
    this.switchComponent(SampleComponent, {
      generatePatternParams: this.generatePatternParam,
    });
  }

  switchToSizeComponent() {
    this.switchComponent(SizeComponent, {
      generatePatternParams: this.generatePatternParam,
    });
  }

  switchToBeanieBorderComponent() {
    this.switchComponent(BeanieBorderComponent, {
      generatePatternParams: this.generatePatternParam,
    });
  }

  switchToBeanieSizeComponent() {
    this.switchComponent(BeanieSizeComponent, {
      generatePatternParams: this.generatePatternParam,
    });
  }

  changeClickable(component: Type<any>) {
    return !this.currentComponentRef!.instance.isDisabled();
  }
}
