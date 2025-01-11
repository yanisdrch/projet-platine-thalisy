import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TranslateModule } from '@ngx-translate/core';
import { MatButtonModule } from '@angular/material/button';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatInputModule } from '@angular/material/input';
import { InputComponent } from './input/input.component';
import { PasswordInputComponent } from './password-input/password-input.component';
import { MatIconModule } from '@angular/material/icon';
import { MatFormFieldModule } from '@angular/material/form-field';
import { SnackBarComponent } from './snack-bar/snack-bar.component';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { PageBackgroundComponent } from './page-background/page-background.component';
import { MatListModule } from '@angular/material/list';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatSidenavModule } from '@angular/material/sidenav';
import { NavbarComponent } from './navbar/navbar.component';
import { HeaderComponent } from "./header/header.component";
import { GeneratorCardComponent } from './generator-card/generator-card.component';
import { IconButtonComponent } from './icon-button/icon-button.component';
import { SharedCardComponent } from './shared-card/shared-card.component';
import { MatChipsModule } from '@angular/material/chips';
import { ChipComponent } from './chip/chip.component';
import { ImageButtonComponent } from './image-button/image-button.component';
import { FilterSelectComponent } from './filter-select/filter-select.component';
import { MatSelectModule } from '@angular/material/select';
import { NavigationItemComponent } from './navigation-item/navigation-item.component';
import { ArrowComponent } from './arrow/arrow.component';
import { StarsComponent } from './stars/stars.component';
import { CardCommentsComponent } from './card-comments/card-comments.component';
import { CommentComponent } from './comment/comment.component';
import { InfoDetailComponent } from './info-detail/info-detail.component';
import { FooterComponent } from './footer/footer.component';
import { RouterModule } from '@angular/router';
import { EditorComponent } from './editor/editor.component';
import { NgxEditorModule } from 'ngx-editor';
import { FileUploadComponent } from './file-upload/file-upload.component';
import { CardUploadImageComponent } from './card-upload-image/card-upload-image.component';
import { LoaderButtonComponent } from './loader-button/loader-button.component';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { SharedModule } from '../shared/shared.module';
import { OptionSelectComponent } from './option-select/option-select.component';
import { OptionSelectClusterComponent } from './option-select-cluster/option-select-cluster.component';
import { GeneratorOptionSelectInformationComponent } from './generator-option-select-information/generator-option-select-information.component';
import { RecapCardComponent } from './recap-card/recap-card.component';
import { ContactCardComponent } from './contact-card/contact-card.component';
import { RecapRowComponent } from './recap-row/recap-row.component';


@NgModule({
  declarations: [
    InputComponent,
    PasswordInputComponent,
    SnackBarComponent,
    PageBackgroundComponent,
    NavbarComponent,
    HeaderComponent,
    IconButtonComponent,
    ChipComponent,
    GeneratorCardComponent,
    SharedCardComponent,
    ImageButtonComponent,
    FilterSelectComponent,
    NavigationItemComponent,
    ArrowComponent,
    StarsComponent,
    CardCommentsComponent,
    CommentComponent,
    InfoDetailComponent,
    FooterComponent,
    EditorComponent,
    FileUploadComponent,
    CardUploadImageComponent,
    InfoDetailComponent,
    LoaderButtonComponent,
    FooterComponent,
    EditorComponent,
    FileUploadComponent,
    CardUploadImageComponent,
    InfoDetailComponent,
    OptionSelectComponent,
    OptionSelectClusterComponent,
    GeneratorOptionSelectInformationComponent,
    RecapCardComponent,
    ContactCardComponent,
    RecapRowComponent,
    FooterComponent
  ],
  exports: [
    InputComponent,
    PasswordInputComponent,
    SnackBarComponent,
    PageBackgroundComponent,
    NavbarComponent,
    HeaderComponent,
    SharedCardComponent,
    GeneratorCardComponent,
    IconButtonComponent,
    ChipComponent,
    ImageButtonComponent,
    FilterSelectComponent,
    NavigationItemComponent,
    ArrowComponent,
    StarsComponent,
    CardCommentsComponent,
    CommentComponent,
    InfoDetailComponent,
    FooterComponent,
    EditorComponent,
    FileUploadComponent,
    CardUploadImageComponent,
    InfoDetailComponent,
    LoaderButtonComponent,
    OptionSelectComponent,
    OptionSelectClusterComponent,
    GeneratorOptionSelectInformationComponent,
    RecapCardComponent,
    ContactCardComponent,
    RecapRowComponent,
    FooterComponent
  ],
  imports: [
    CommonModule,
    TranslateModule,
    MatButtonModule,
    FormsModule,
    MatInputModule,
    MatIconModule,
    MatFormFieldModule,
    MatSnackBarModule,
    ReactiveFormsModule,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatChipsModule,
    MatSelectModule,
    RouterModule,
    NgxEditorModule,
    MatProgressSpinnerModule,
    SharedModule,
    MatProgressSpinnerModule
  ]
})
export class ComponentModule { }
