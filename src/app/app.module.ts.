import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import {
  NativeScriptModule,
  NativeScriptFormsModule,
} from '@nativescript/angular';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SearchComponent } from './search/search.component';
import { DetailComponent } from './detail/detail.component';
import { MinLengthCustomDirective } from './directives/min-length-custom.directive';

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    NativeScriptModule,
    NativeScriptFormsModule,
    AppRoutingModule,
  ],
  declarations: [
    AppComponent,
    SearchComponent,
    DetailComponent,
    MinLengthCustomDirective,
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
