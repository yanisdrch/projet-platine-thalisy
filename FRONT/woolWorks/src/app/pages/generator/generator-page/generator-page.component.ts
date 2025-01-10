import { Component, ComponentRef, Type, ViewChild, ViewContainerRef, ViewEncapsulation } from '@angular/core';
import { SizeComponent } from '../size/size.component';
import { SampleComponent } from '../sample/sample.component';
import { GeneratePatternParams } from 'src/app/models/GeneratePatternParam.model';
import { CollarComponent } from '../collar/collar.component';
import { SleeveComponent } from '../sleeve/sleeve.component';
import { Router } from '@angular/router';

type ComponentCallback = { [key: string]: () => void };

@Component({
  selector: 'app-generator-page',
  templateUrl: './generator-page.component.html',
  styleUrls: ['./generator-page.component.scss'],
  encapsulation: ViewEncapsulation.None,
})
export class GeneratorPageComponent {
  @ViewChild('dynamicContainer', { read: ViewContainerRef, static: true }) dynamicContainer!: ViewContainerRef;
  currentComponentRef: ComponentRef<any> | null = null;

  listComponent: Array<{
    name: string;
    component: Type<any>;
    selected: boolean;
    isClickable: boolean;
    callbacks: ComponentCallback;
  }> = [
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

      }
    }
  ]; 

  generatePatternParam: GeneratePatternParams = {
    yarnWidth: 10,
    yarnHeight: 10,
  };

  ngOnInit() {
    this.loadComponent(CollarComponent, { generatePatternParams: this.generatePatternParam });
  }

  loadComponent(component: Type<any>, inputs: { [key: string]: any } = {}) {
    if (this.currentComponentRef) {
      this.currentComponentRef.destroy();
    }
    this.dynamicContainer.clear();
    this.currentComponentRef = this.dynamicContainer.createComponent(component);
    const config = this.listComponent.find((item) => item.component === component);
    if (!config || !config.callbacks) {
      return;
    }

    const instance = this.currentComponentRef.instance;
    Object.keys(config.callbacks).forEach((eventName) => {
      if (instance[eventName] && instance[eventName].subscribe) {
        instance[eventName].subscribe(config.callbacks[eventName]);
      }
    });
    Object.keys(inputs).forEach(key => {
      this.currentComponentRef!.instance[key] = inputs[key];
    });
  }

  switchComponent(component: Type<any>, inputs: { [key: string]: any } = {}) {    
    if (this.changeClickable(component)) {
      this.loadComponent(component, inputs);
      this.listComponent.forEach((c) => {
        c.selected = c.component === component;
        c.isClickable = c.component !== component;
      });
      return;
    }
    const targetComponent = this.listComponent.find((item) => item.component === component);    
    if (targetComponent && targetComponent.isClickable) {
      this.loadComponent(component, inputs);
      this.listComponent.forEach((c) => {
        c.selected = c.component === component;
     });      
    }
  }

  switchToCollarComponent() {
    this.switchComponent(CollarComponent, { generatePatternParams: this.generatePatternParam });
  }

  switchToSleeveComponent() {
    this.switchComponent(SleeveComponent, { generatePatternParams: this.generatePatternParam });
  }

  switchToSampleComponent() {
    this.switchComponent(SampleComponent, { generatePatternParams: this.generatePatternParam });
  }

  switchToSizeComponent() {
    this.switchComponent(SizeComponent, { generatePatternParams: this.generatePatternParam });
  }

  changeClickable(component: Type<any>) {
    return !this.currentComponentRef!.instance.isDisabled();
  }

  
}
