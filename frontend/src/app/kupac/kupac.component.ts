import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Artikal } from '../model/artikal';
import { Racuni } from '../model/racuni';
import { User } from '../model/users';
import { UserService } from '../user.service';

@Component({
  selector: 'app-kupac',
  templateUrl: './kupac.component.html',
  styleUrls: ['./kupac.component.css']
})
export class KupacComponent implements OnInit {

  constructor(private userService : UserService, private router : Router) { }

  ngOnInit(): void {
    this.detracuna= false;
    this.prikazracuna=false;
    this.searchparam="";
    this.searchbool = false;
    this.tip = "preduzece";
    this.userService.dohvatiSamoPreduzeca(this.tip).subscribe((data:User[]) => {
      this.allUsers = data;
    })
    this.mojUser = this.userService.Korisnik;
    this.mojiRacuni = this.mojUser.racuni;
    //console.log(this.mojUser.racuni);
  }
  
  tip : string;
  allUsers : User[] = [];
  mojUser : User;
  mojiRacuni: Racuni[];
  searchparam : string;
  searchartikli : Artikal;
  mojnaziv: string;
  searchbool : boolean;
  search(){
    
    this.userService.dohvatiSamoPreduzeca(this.tip).subscribe((data:User[]) => {
      
      for(let i = 0; i <data.length; i++){
        if(data[i].artikli == null) continue;
        for(let j = 0; j < data[i].artikli.length; j++){
          if(data[i].artikli[j][0].nazivartikla == this.searchparam){
            this.searchartikli = data[i].artikli[j][0];
            this.mojnaziv = data[i].naziv;
            this.searchbool = true;
          }
        }
      }
    })
  }

  prikazracuna : boolean;
  prikaziracune(){
    this.prikazracuna=true;
  }

  racundetalji : Racuni;
  artiklidetalji : Artikal[];
  detracuna : boolean;
  detaljiracuna(racun){
    this.racundetalji = racun;
    this.artiklidetalji = this.racundetalji.artikli;
    this.detracuna=true;
  }







  odjava(){
    sessionStorage.clear(); //ovako ocistili sesiju 
    this.router.navigate(['']);
  } 
}
