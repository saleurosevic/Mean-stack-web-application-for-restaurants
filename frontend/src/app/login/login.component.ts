import { Component, OnInit } from '@angular/core';
import { RadioControlValueAccessor } from '@angular/forms';
import { Router } from '@angular/router';
import { Racuni } from '../model/racuni';
import { User } from '../model/users';
import { RacuniService } from '../racuni.service';
import { UserService } from '../user.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {

  constructor(private userService : UserService, private router: Router, private racuniService : RacuniService) { }

  ngOnInit(): void {
    this.racuniService.dohvatiSveRacune().subscribe((data: Racuni[])=> {
      this.sviRacuni = data;
      // for (let i = 0; i < cars.length; i++) {
      //   text += cars[i] + "<br>";
      // }
      for(let i =0; i<this.sviRacuni.length-1; i ++){
        for(let j = i + 1; j<this.sviRacuni.length; j++){
          if(this.sviRacuni[j].datum > this.sviRacuni[i].datum){
            let temp = this.sviRacuni[j];
            this.sviRacuni[j] = this.sviRacuni[i];
            this.sviRacuni[i] = temp;
          }
        }
      }
      for(let i =0; i< 5; i++){
        this.petRacuna[i] = this.sviRacuni[i];
      }
      
    })
  }
  
  petRacuna: Racuni[] = [new Racuni(),new Racuni(),new Racuni(),new Racuni(),new Racuni() ];
  sviRacuni: Racuni[] = [];
  username : string;
  password : string;
  message : string;

  login(){
    this.userService.username = this.username;
    this.userService.passwordPom = this.password;
    
    this.userService.login(this.username, this.password).subscribe((userFromDB:User) =>{
    
      if(userFromDB != null) {
        this.userService.Korisnik=userFromDB;
        if(userFromDB.tip=="kupac"){
          this.router.navigate(['kupac']);
        }
        //ovde za one izbacuje gresku jer nemaju ovo prvi
        else if(userFromDB.tip=="preduzece" && userFromDB.prvi == false){
          this.router.navigate(['preduzece'])
        }
        else if(userFromDB.tip=="preduzece" && userFromDB.prvi == true){
          this.router.navigate(['preduzecerpvi'])
        }
        else{
          this.message="Za administratora koristiti drugu formu za prijavljivanje"
        }
      }
      else{
        this.message="Lose uneti podaci, pokusajte ponovo"
      }
    });
  }
}
