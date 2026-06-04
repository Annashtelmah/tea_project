import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { requestOrderType } from '../../types/order.type';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  constructor(private http:HttpClient) { }

  sendData(data: requestOrderType): Observable<any> {
    return this.http.post('https://testologia.ru/order-tea', data);
  }
}
