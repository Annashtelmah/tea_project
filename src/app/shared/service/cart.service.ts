import { Injectable } from '@angular/core';
import { TeaType } from '../../types/tea.type';

@Injectable({
  providedIn: 'root',
})
export class CartService {
  product: TeaType = {
    id:-1,
    image: '',
    title: '',
    description: '',
    price: 0,
  };
  constructor() {}
}
