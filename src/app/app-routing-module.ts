import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Login } from './controller/login/login';
import { Register } from './controller/register/register';
import { SearchOrder } from './controller/search-order/search-order';
import { ProcessOrder } from './controller/process-order/process-order';
import { Landscape } from './controller/landscape/landscape';

const routes: Routes = [
  {
    path:'login',
    component:Login
  },
  {
    path:'search',
    component:SearchOrder
  },
  {
    path:'process',
    component:ProcessOrder
  },
  {
    path:'register',
    component:Register
  },
  {
    path:'landscape',
    component:Landscape
  }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
