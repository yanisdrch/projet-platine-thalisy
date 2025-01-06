import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPageComponent } from './pages/login-page/login-page.component';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { authGuard } from './guard/auth.guard';
import { GeneratorPageComponent } from './pages/generator/generator-page/generator-page.component';
import { PasswordResetRequestPageComponent } from './pages/reset-password/password-reset-request-page/password-reset-request-page.component';
import { PasswordResetPageComponent } from './pages/reset-password/password-reset-page/password-reset-page.component';
import { DownloadPageComponent } from './pages/download-page/download-page.component';
import { SharedPageComponent } from './pages/shared-page/shared-page.component';
import { ProfilePageComponent } from './pages/profile-page/profile-page.component';
import { DetailSharedPatternComponent } from './pages/detail-shared-pattern/detail-shared-pattern.component';
import { AddPatternPageComponent } from './pages/add-pattern-page/add-pattern-page.component';
import { ClothingTypeGeneratorPageComponent } from './pages/generator/clothing-type-generator-page/clothing-type-generator-page.component';
import { ContactComponent } from './pages/contact/contact.component';
import { MyPatternComponent } from './pages/my-pattern/my-pattern.component';

const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full'},
  { path: 'login', component: LoginPageComponent, canActivate: [authGuard] },
  { path: 'home', component: HomePageComponent,  canActivate: [authGuard] },
  { path: 'generator-clothing-type', component: ClothingTypeGeneratorPageComponent,  canActivate: [authGuard] },
  { path: 'generator', component: GeneratorPageComponent, canActivate: [authGuard] },
  { path: 'forgot-password', component: PasswordResetRequestPageComponent },
  { path: 'reset-password', component: PasswordResetPageComponent },
  { path: 'shared', component: SharedPageComponent, canActivate: [authGuard] },
  { path: 'profile', component: ProfilePageComponent, canActivate: [authGuard] },
  { path: 'download-pattern', component: DownloadPageComponent, canActivate: [authGuard] },
  { path: 'detail/shared', component: DetailSharedPatternComponent, canActivate: [authGuard] },
  { path: 'add-pattern', component: AddPatternPageComponent, canActivate: [authGuard] }, 
  { path: 'contact', component: ContactComponent, canActivate: [authGuard] },
  { path: 'my-pattern', component: MyPatternComponent, canActivate: [authGuard] },
  { path: 'user-pattern', component: MyPatternComponent, canActivate: [authGuard] },
  { path: '**', redirectTo: '/login' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
