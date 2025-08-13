import { Component, OnInit  } from '@angular/core';
import { Router } from '@angular/router';
import { Client } from '../../model/Client';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrl: './menu.css'
})
export class Menu implements OnInit {
  enabled:boolean=false;
  client:Client;

  constructor(private router:Router) { }

  ngOnInit(): void {
    this.router.navigate(["/landscape"])
  }

}
