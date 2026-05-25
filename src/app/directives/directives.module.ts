import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SwiperDirective } from './swiper.directive';
import { AccordionDirective } from './accordion.directive';
@NgModule({
  declarations: [SwiperDirective, AccordionDirective],
  imports: [CommonModule],
  exports: [SwiperDirective]
})
export class DirectivesModule {}