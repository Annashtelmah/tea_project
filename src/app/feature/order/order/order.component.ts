import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { CartService } from 'src/app/shared/service/cart.service';
import { OrderService } from 'src/app/shared/service/order.service';
import { requestOrderType } from 'src/app/types/order.type';

@Component({
  selector: 'app-order',
  templateUrl: './order.component.html',
  styleUrls: ['./order.component.scss'],
})
export class OrderComponent implements OnInit {
  productTitle: string = '';
  orderCreateSuccess: boolean = true;
  errorSendData: boolean = false;

  orderForm = new FormGroup({
    // productTitle: new FormControl(this.cartService.product.title),
    comment: new FormControl(''),
    firstName: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Zа-яА-Я]+$'),
    ]),
    lastName: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Zа-яА-Я]+$'),
    ]),
    phone: new FormControl('', [
      Validators.required,
      Validators.pattern('^(?:\\+?\\d{11}|\\d{11})$'),
    ]),
    country: new FormControl('', [Validators.required]),
    index: new FormControl('', [Validators.required]),
    address: new FormControl('', [
      Validators.required,
      Validators.pattern('^[a-zA-Zа-яА-ЯёЁ0-9\\s\\-\\/]+$'),
    ]),
  });

  get comment() {
    return this.orderForm.get('comment');
  }

  get firstName() {
    return this.orderForm.get('firstName');
  }
  get lastName() {
    return this.orderForm.get('lastName');
  }
  get phone() {
    return this.orderForm.get('phone');
  }
  get country() {
    return this.orderForm.get('country');
  }
  get index() {
    return this.orderForm.get('index');
  }
  get address() {
    return this.orderForm.get('address');
  }

  constructor(
    private cartService: CartService,
    private orderService: OrderService,
  ) {}

  isInvalid(controlName: string): boolean {
    const control = this.orderForm.get(controlName);
    return control
      ? control.invalid && (control.dirty || control.touched)
      : false;
  }

  ngOnInit(): void {
    if (this.cartService.product.title) {
      this.productTitle = this.cartService.product.title;
    }
  }

  createOrder() {
    const body: requestOrderType = {
      name: this.firstName?.value ? this.firstName?.value : '',
      last_name: this.lastName?.value ? this.lastName?.value : '',
      phone: this.phone?.value ? this.phone?.value : '',
      country: this.country?.value ? this.country?.value : '',
      zip: this.index?.value ? this.index?.value : '',
      product: this.productTitle,
      address: this.address?.value ? this.address?.value : '',
      comment: this.comment?.value ? this.comment.value : '',
    };


    if (this.orderForm.valid) {
      this.orderService.sendData(body).subscribe({
        next: (data) => {
          if (data.success === 1) {
            this.orderCreateSuccess = false;
            this.orderForm.reset();
          } else {
            this.errorSendData = true;
          }
        },
        error: (error) => {
          this.errorSendData = true;
          console.log(error);
        },
      });
    } else {
      console.log('Форма содержит ошибки, отправка невозможна.');
      this.markAllFieldsAsTouched();
    }
  }

  markAllFieldsAsTouched() {
    Object.keys(this.orderForm.controls).forEach((field) => {
      const control = this.orderForm.get(field);
      if (control instanceof FormControl) {
        control.markAsTouched();
      }
    });
  }
}
