import { Login } from './../login/login';
import { CarItem } from './../../model/CarItem';
import { Component, OnInit } from '@angular/core';
import { Category } from './../../model/Category';
import { Product } from './../../model/Product';
import { ProcessOrderService } from './../../service/process-order-service';
import { Menu } from './../menu/menu';

@Component({
  selector: 'app-process-order',
  standalone: false,
  templateUrl: './process-order.html',
  styleUrl: './process-order.css'
})
export class ProcessOrder implements OnInit{
  categories:Category[];
  products:Product[];
  carItem:CarItem[]=[];
  categoryIdSel:number;
  constructor(private processOrderService:ProcessOrderService,
              private menu:Menu  ) { }

  ngOnInit(): void {
    this.processOrderService.listCategories().subscribe(c=>this.categories=c);
  }

  uploadProducts(){
    this.processOrderService.productsByCategory(this.categoryIdSel).subscribe(p=>{
        this.products=p;
        this.updateStocks();
      });
  }
  updateStocks(){
    this.products.forEach(p=>{
      this.carItem.forEach(it=>{
        if(it.product.productId==p.productId){
          p.stock=p.stock-it.quantity;
        }
      })
    });
  }

  addCartItem(product:Product){
      if(product.quantity<=product.stock){
        let carItem=new CarItem();
        carItem.product=product;
        carItem.quantity=product.quantity;
        product.stock=product.stock-product.quantity;
        this.carItem.push(carItem);
      }else{
        alert("Not enough stock");
      }
  }

  deleteCarItem(pos:number){
    let carItem=this.carItem[pos];
    this.carItem.splice(pos,1);
    let product=this.products.find(p=>p.productId==carItem.product.productId);
    product.stock=Number(product.stock)+Number(carItem.quantity);
  }


  processOrder(){
    this.processOrderService.sendOrder(this.carItem,this.menu.client.username).subscribe({
            next:data=>alert("Order processed successfully"),
            error:err=>alert("Error processing order")
      });
  }

}

