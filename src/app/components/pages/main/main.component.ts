import { Component, ElementRef, OnDestroy, OnInit, ViewChild } from '@angular/core';
import { Subject,takeUntil, timer } from 'rxjs';
import { Modal } from 'bootstrap'; 

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
})
export class MainComponent implements OnInit, OnDestroy{

private destroy$ = new Subject<void>();
  private modalInstance!: Modal;


  slides = ['chay1.png', 'chay2.png', 'chay3.png'];
  @ViewChild('swiperRef') swiperRef!: ElementRef;
  public config: any = {
    slidesPerView: 1,
    spaceBetween: 30,

    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  };

  constructor() {}

  ngOnInit(): void {
    timer(10000).pipe(
      takeUntil(this.destroy$)
    ).subscribe(() => {
      this.modalInstance = new Modal(document.getElementById('exampleModal')!, {});
      this.modalInstance.show();
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    

    if (this.modalInstance && typeof this.modalInstance.hide === 'function') {
      this.modalInstance.hide();
    }
  }
}
