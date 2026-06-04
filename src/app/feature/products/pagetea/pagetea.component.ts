import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { CartService } from 'src/app/shared/service/cart.service';
import { ProductService } from 'src/app/shared/service/product.service';
import { TeaType } from 'src/app/types/tea.type';

@Component({
  selector: 'app-pagetea',
  templateUrl: './pagetea.component.html',
  styleUrls: ['./pagetea.component.scss'],
})
export class PageteaComponent implements OnInit {
  tea: TeaType = {
    id: 0,
    image: '',
    title: '',
    description: '',
    price: 0,
  };

  constructor(
    private cartService: CartService,
    private router: Router,
    private activateRout:ActivatedRoute,
    private productService:ProductService
  ) {}

  ngOnInit(): void {
    this.activateRout.params.subscribe(params=>{
      if(params['id']){
        const tea=this.productService.getProduct(+params['id']);
        if(tea){
          this.tea=tea;
        }else{
          this.router.navigate(['/']);
        }
      }
    });
  }

  addToCart(product: TeaType): void {
    this.cartService.product.image = product.image;
    this.cartService.product.title = product.title;
    this.cartService.product.description = product.description;
    this.cartService.product.price = product.price;
    this.router.navigate(['/order']);
  }
}
