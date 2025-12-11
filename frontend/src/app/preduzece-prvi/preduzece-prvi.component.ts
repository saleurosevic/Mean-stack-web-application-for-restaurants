import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Kasa } from '../model/kasa';
import { Magacin } from '../model/magacin';
import { User } from '../model/users';
import { ZiroRacun } from '../model/ziroracun';
import { UserService } from '../user.service';

@Component({
  selector: 'app-preduzece-prvi',
  templateUrl: './preduzece-prvi.component.html',
  styleUrls: ['./preduzece-prvi.component.css']
})
export class PreduzecePrviComponent implements OnInit {

  constructor(private userService : UserService, private router: Router) { }


  //moras da dovuces sve id za magacine i proveris da li ovaj vec postoji!!!
  ngOnInit(): void {
    this.brojmagacina=1;
    this.brojfiskalnihkasa=1;
    this.username=this.userService.username;
    this.userService.dohvatiPreduzeca().subscribe((data:User[]) => {
      this.allUsers=data;
    })
  }

  allUsers : User[] = [];
  prvi : boolean;
  username : string;
  brojfiskalnihkasa : number;
  brojmagacina : number;
  kategorijapreduzeca : string;
  sifradelatnosti : string[];
  tipovikase:string[];
  sveSifre :  Array<string> = ["555", "333", "222", "444", "123"];
  svitipovikase : Array<string> = ["kasa1", "kasa2", "kasa3", "kasa4", "kasa5", "kasa6", "kasa7"];
  pdv : boolean;
  magacini : Magacin[] = [];
  magacinisvi : string;
  ziroracunisvi : string;
  ziroracuni : ZiroRacun[] = [];
  kasesve : string;
  kase : Kasa[] = [];
  lokacijesve: string;
  
  svimagaciniid: string[];

  message:string;
  

  prijavi(){
    this.prvi = false;

    if(this.kategorijapreduzeca != "prodavnica" && this.kategorijapreduzeca!="ugostiteljski objekat"){
      this.message="Lose uneti podaci";
      return;
    }
    

    let redmagacini = this.magacinisvi.split("\n");
    if(redmagacini.length!=this.brojmagacina){
      this.message="Lose uneti podaci";
      return;
    }
    else{
      let mag;
      for(let i = 0; i < redmagacini.length; i++){
        mag = redmagacini[i].split(",");
        if(mag[0] == "" || mag[1]== null || mag[1] ==""){
          this.message="Lose uneti podaci";
          return;
        }
        //PROVERA ID
        this.magacini.push({"id":mag[0], "naziv":mag[1], "artiklimagacin":null, "trenutnostanje":null});
      }
    }
    console.log(this.magacini.length);
    console.log(this.allUsers.length);
    for (let i = 0; i < this.allUsers.length; i++) {
      if(this.allUsers[i].brojmagacina == null){
         continue;
      }
      for(let j=0; j<this.allUsers[i].magacini.length; j++){
        console.log(this.allUsers[i].magacini.length);
        for(let k = 0; k<this.magacini.length;k++){
          if(this.magacini[k].id == this.allUsers[i].magacini[j].id){
            this.magacini.pop();
            this.message="Ovaj magacin se vec koristi";
            return;
          }
        }
      }
    }

    let red = this.ziroracunisvi.split("\n");
    let provera;
    let podatak;
    for(let i = 0; i < red.length; i++){
      podatak = red[i].split(",");
      provera = podatak[0].split("-");
      if(provera[0].length!=3){
        this.message="Lose uneti podaci";
        return;
      }
      else if(provera[1] == null || provera[2]==null || provera[3] != null){
        this.message="Lose uneti podaci";
        return;
      }
      else if(provera[1].length!=12){
        this.message="Lose uneti podaci";
        return;
      }
      else if(provera[2].length!=2){
        this.message="Lose uneti podaci";
        return;
      }
      else if(podatak[1] == null || podatak[1] == ""){
        this.message="Lose uneti podaci";
        return;
      }
      else {
        this.ziroracuni.push({"brojracuna":podatak[0], "banka":podatak[1]});
      }
    }
    
    let redkase = this.lokacijesve.split("\n");
    if(redkase.length != this.brojfiskalnihkasa) {
      this.message="Lose uneti podaci";
      return;
    }
    if(this.brojfiskalnihkasa!=this.tipovikase.length){
      this.message="Lose uneti podaci";
      return;
    }
    for(let i = 0; i < redkase.length; i++){
      this.kase.push({"lokacija":redkase[i], "tip":this.tipovikase[i]});
    }


    this.userService.prijavi(this.username,this.prvi,this.kategorijapreduzeca,this.sifradelatnosti,this.pdv,this.ziroracuni,this.brojmagacina,this.magacini,this.brojfiskalnihkasa,this.kase).subscribe(resp => {
      alert(resp['message']);
    })

    this.userService.username=this.username;

    this.router.navigate(['preduzece']);
  }
}
