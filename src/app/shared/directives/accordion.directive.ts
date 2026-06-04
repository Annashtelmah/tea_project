import { Directive, ElementRef, EventEmitter, HostListener, Output } from '@angular/core';

@Directive({
  selector: '[appAccordionTrigger]'
})
export class AccordionDirective {


  // 1. Создаём Output-событие с именем 'appAccordionTrigger'
  @Output() appAccordionTrigger = new EventEmitter<void>();

  // 2. Слушаем клик на хост-элементе
  @HostListener('click')
  onClick() {
    // 3. При клике просто эмиттим (отправляем) событие.
    // Мы НЕ передаём никаких данных (void), 
    // так как данные (индекс) мы уже передали из шаблона.
    this.appAccordionTrigger.emit();
  }
}
