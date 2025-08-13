import { Menu } from './../menu/menu';
import { Component, OnInit } from '@angular/core';
import { Order } from './../../model/Order';
import { SearchOrderService } from './../../service/search-order-service';

@Component({
  selector: 'app-search-order',
  standalone: false,
  templateUrl: './search-order.html',
  styleUrl: './search-order.css'
})
export class SearchOrder implements OnInit{
  orders:Order[];
  username:string;
  constructor(private searchOrderService:SearchOrderService,
    private menu:Menu ) { }

  ngOnInit(): void {
    this.username=this.menu.client.username;
    this.searchOrderService.orderByUsername(this.username)
      .subscribe(p=>{this.orders=p;});
  }

}
