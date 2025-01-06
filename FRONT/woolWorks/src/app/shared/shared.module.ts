import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccessibleClickDirective } from './directive/accessible-click.directive';

@NgModule({
  declarations: [AccessibleClickDirective],
  imports: [CommonModule],
  exports: [AccessibleClickDirective] 
})
export class SharedModule { }
