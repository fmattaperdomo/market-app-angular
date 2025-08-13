import { Component, OnInit } from '@angular/core';
import { Client } from '../../model/Client';
import { LoginService } from './../../service/login-service';
import { Menu } from './../menu/menu';

@Component({
  selector: 'app-login',
  standalone: false,
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login implements OnInit{
  user:string;
  pass:string;
  client:Client;
  constructor(private loginService:LoginService,
              private menu:Menu ) {  }

  login(){
    this.loginService.login(this.user,this.pass).subscribe(c=>{
      this.client=c;
      if(this.client!=null){
        this.menu.client=this.client;
        this.menu.enabled=true;
        alert("login success");
      }else{
        alert("login failure");
      }
    });
  }

  ngOnInit(): void {
  }
}
