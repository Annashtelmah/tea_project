import { Injectable, OnInit } from '@angular/core';
import { TeaType } from '../../types/tea.type';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductService implements OnInit{
  constructor(private http: HttpClient) {
    
  }

  teas: TeaType[] = [];

  getProducts(): Observable<TeaType[]> {
   return this.http.get<TeaType[]>('https://testologia.ru/tea')
   .pipe(tap((result)=>{ this.teas=result}));

  }

  getProduct(id: number): TeaType | undefined {
    const result = this.teas.find((item) => {
      return item.id === id;
    });
    return result;
  }

  ngOnInit(): void {
  
  }

}
