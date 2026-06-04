import { Directive, ElementRef, Input, AfterViewInit } from '@angular/core';
import { register } from 'swiper/element/bundle';

register(); // Регистрируем веб-компоненты

@Directive({
  selector: '[swiperElement]'
})
export class SwiperDirective implements AfterViewInit {
  @Input('config') set setConfig(value: any) {
    // Передаём конфигурацию через атрибуты
    if (value) {
      Object.entries(value).forEach(([key, val]) => {
        (this.element.nativeElement as any)[key] = val;
      });
    }
  }

  constructor(private element: ElementRef<HTMLElement>) {}

  ngAfterViewInit(): void {
    // Инициализация происходит автоматически
  }
}