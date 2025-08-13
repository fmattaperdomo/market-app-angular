import { Injectable } from '@angular/core';
import { Observable } from 'rxjs/internal/Observable';
import { Category } from './../model/Category';
import{HttpClient, HttpHeaders, HttpParams} from '@angular/common/http';
import { Product } from '../model/Product';
import { CarItem } from '../model/CarItem';

@Injectable({
  providedIn: 'root'
})
export class ProcessOrderService {
  constructor(private http:HttpClient) { }

  listCategories():Observable<any>{
    let url="http://localhost:8001/categories";
    return this.http.get(url);
  }
  productsByCategory(categoryId:number):Observable<any>{
    let url="http://localhost:8001/products";
    let params=new HttpParams();
    params=params.append("categoryId",""+categoryId);
    return this.http.get(url,{params:params});
  }
  sendOrder(carItem: CarItem[], username:string):Observable<any>{
    let url="http://localhost:8002/order";
    let params=new HttpParams();
    params=params.append("username",username);
    return this.http.post(url,carItem,{"params":params});
  }
}
