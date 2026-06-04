import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ProductService } from 'src/app/shared/service/product.service';
import { TeaType } from 'src/app/types/tea.type';

@Component({
  selector: 'app-catalog',
  templateUrl: './catalog.component.html',
  styleUrls: ['./catalog.component.scss'],
})
export class CatalogComponent implements OnInit {
  teas: TeaType[] = [];
  constructor(
    private productService: ProductService
  ) {}

  ngOnInit(): void {
   this.productService.getProducts().subscribe((data) => {
      this.teas = data;
    });
  }
}
