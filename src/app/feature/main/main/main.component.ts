import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  TemplateRef,
  ViewChild,
  ViewEncapsulation,
} from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { Subject, takeUntil, timer } from 'rxjs';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-main',
  templateUrl: './main.component.html',
  styleUrls: ['./main.component.scss'],
  encapsulation: ViewEncapsulation.None
  
})
export class MainComponent implements OnInit, OnDestroy, AfterViewInit {
  private destroy$ = new Subject<void>();
  //private modalInstance!: Modal;
 imagePath:string=environment.imagePath;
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

  constructor(
    private modalService: NgbModal,
    private router: Router,
  ) {}
  @ViewChild('popup')
  popup!: TemplateRef<ElementRef>;
  private routeSub!: any;

  private modalRef!: NgbModalRef;
  ngOnInit(): void {}

  ngAfterViewInit(): void {
    timer(10000)
      .pipe(takeUntil(this.destroy$))
      .subscribe(() => {
        this.modalRef = this.modalService.open(this.popup, {});

        // this.modalRef.result
        //   .then((result) => {
        //     // Этот блок выполнится, если окно было закрыто через .close()
        //     console.log('Modal closed with result:', result);
        //     // Здесь можно добавить логику, если нужно
        //   })
        //   .catch((reason) => {
        //     // Этот блок выполнится, если окно было отклонено через .dismiss()
        //     console.log('Modal dismissed with reason:', reason);
        //     // Здесь можно добавить логику, если нужно
        //   });
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();

    if (this.modalRef) {
      this.modalRef.dismiss('component destroyed');
    }
  }
}
