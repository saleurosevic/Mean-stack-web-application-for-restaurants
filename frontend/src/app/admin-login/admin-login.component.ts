import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { User } from '../model/users';
import { UserService } from '../user.service';

@Component({
  selector: 'app-admin-login',
  templateUrl: './admin-login.component.html',
  styleUrls: ['./admin-login.component.css']
})
export class AdminLoginComponent implements OnInit {

  constructor(private userService : UserService, private router: Router) { }

  ngOnInit(): void {
    
  }
  username : string;
  password : string;
  message : string;

  login(){
    this.userService.username = this.username;
    this.userService.passwordPom = this.password;
    this.userService.login(this.username, this.password).subscribe((userFromDB : User) =>{
      if(userFromDB != null) {
        if(userFromDB.tip=="admin"){
          this.router.navigate(['administrator']);
        }
        else{
          this.message="Ako niste admin koristite drugu formu za prijavljivanje"
        }
      }
      else{
        this.message="Lose uneti podaci, pokusajte ponovo"
      }
    });
  }
}
