import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { LoginPageComponent } from './login-page/login-page.component';
import { ComponentModule } from '../components/component.module';
import { MatTabsModule } from '@angular/material/tabs';
import { TranslateModule } from '@ngx-translate/core';
import { MatPaginatorModule } from '@angular/material/paginator';
import { HomePageComponent } from './home-page/home-page.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { FormsModule } from '@angular/forms';
import { PasswordResetRequestPageComponent } from './reset-password/password-reset-request-page/password-reset-request-page.component';
import { PasswordResetPageComponent } from './reset-password/password-reset-page/password-reset-page.component';
import { GeneratorPageComponent } from './generator/generator-page/generator-page.component';
import { DownloadPageComponent } from './download-page/download-page.component';
import { SharedPageComponent } from './shared-page/shared-page.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatMenuModule } from '@angular/material/menu';
import { ProfilePageComponent } from './profile-page/profile-page.component';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { DetailSharedPatternComponent } from './detail-shared-pattern/detail-shared-pattern.component';
import { AddPatternPageComponent } from './add-pattern-page/add-pattern-page.component';
import { ClothingTypeGeneratorPageComponent } from './generator/clothing-type-generator-page/clothing-type-generator-page.component';
import { SampleComponent } from './generator/sample/sample.component';
import { SizeComponent } from './generator/size/size.component';
import { ContactComponent } from './contact/contact.component';
import { MatInputModule } from '@angular/material/input';
import { MyPatternComponent } from './my-pattern/my-pattern.component';
import { AccessibleClickDirective } from '../shared/directive/accessible-click.directive';
import { SharedModule } from '../shared/shared.module';
import { CollarComponent } from './generator/collar/collar.component';
import { SleeveComponent } from './generator/sleeve/sleeve.component';
import { BeanieBorderComponent } from './generator/beanie-border/beanie-border.component';
import { BeanieSizeComponent } from './generator/beanie-size/beanie-size.component';

@NgModule({
  declarations: [
    LoginPageComponent,
    HomePageComponent,
    PasswordResetRequestPageComponent,
    PasswordResetPageComponent,
    SharedPageComponent,
    ProfilePageComponent,
    GeneratorPageComponent,
    ClothingTypeGeneratorPageComponent,
    DownloadPageComponent,
    DetailSharedPatternComponent,
    AddPatternPageComponent, 
    SampleComponent,
    SizeComponent,
    ContactComponent,
    MyPatternComponent,
    CollarComponent,
    SleeveComponent,
    BeanieBorderComponent,
    BeanieSizeComponent
  ],
  exports: [
    PasswordResetRequestPageComponent,
    DownloadPageComponent,
    SharedPageComponent,
    ProfilePageComponent,
    PasswordResetPageComponent,
    GeneratorPageComponent,
    ClothingTypeGeneratorPageComponent,
    DownloadPageComponent,
    DetailSharedPatternComponent,
    AddPatternPageComponent,
    SampleComponent,
    SizeComponent,
    MyPatternComponent,
    CollarComponent,
    SleeveComponent,
    BeanieBorderComponent,
    BeanieSizeComponent
  ],
  imports: [
    CommonModule,
    ComponentModule,
    MatTabsModule,
    TranslateModule,
    FormsModule,
    MatButtonModule,
    MatProgressSpinnerModule,
    MatButtonModule,
    MatPaginatorModule,
    MatIconModule,
    MatMenuModule,
    MatFormFieldModule,
    MatSelectModule,
    MatInputModule,
    SharedModule
  ]
})
export class PagesModule { }