import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MainRoutingModule } from './main-routing.module';
import { MainComponent } from './main/main.component';
import { MatExpansionModule } from '@angular/material/expansion';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { AccordionDirective } from 'src/app/shared/directives/accordion.directive';
import { SwiperDirective } from 'src/app/shared/directives/swiper.directive';
import { SharedModule } from 'src/app/shared/shared.module';



@NgModule({
  declarations: [ MainComponent,SwiperDirective, AccordionDirective],
  imports: [
    CommonModule,
    MainRoutingModule,
     BrowserAnimationsModule,
    MatExpansionModule,
    SharedModule,
  ],
  exports:[MainRoutingModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA],
})
export class MainModule { }
