import { Component, OnInit } from '@angular/core';
import { RegisterService } from './../../service/register-service';
import { Client } from '../../model/Client';
import { Router } from '@angular/router';

@Component({
  selector: 'app-register',
  standalone: false,
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register implements OnInit{
  client:Client = new Client();
  constructor(private registerService:RegisterService,
    private router:Router) { }

  ngOnInit(): void {
  }

  register(form:any){
    if(form.valid){
      this.registerService.register(this.client).subscribe({
          next:data=>this.router.navigate(["/login"]),
          error:err=>alert("The user already exists")
        }
      );
    }
  }
}
