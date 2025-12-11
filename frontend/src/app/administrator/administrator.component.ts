import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Racuni } from '../model/racuni';
import { User } from '../model/users';
import { RacuniService } from '../racuni.service';
import { UserService } from '../user.service';

@Component({
  selector: 'app-administrator',
  templateUrl: './administrator.component.html',
  styleUrls: ['./administrator.component.css']
})
export class AdministratorComponent implements OnInit {

  constructor(private router : Router, private racuniService : RacuniService, private userService : UserService) { }

  ngOnInit(): void {
    this.izrizv=false;
  }



  datumizvestajadate: Date;
  racuniizvestaj : Racuni[] = [];
  izvestajbool : boolean;
  izvestajukupno : number;
  izvestajpdv : number;
  messageizvestaj: string;
  racunipomocni : Racuni[];
  allUsers : User[];
  tip:string = "preduzece";
  //samo ukupnu vrednost racuna i pdv
  prikazizvestaja(){
    this.messageizvestaj="";
    this.racuniizvestaj = [];
    this.izvestajpdv = 0;
    this.izvestajukupno = 0;
    let p = new Date(this.datumizvestajadate)
    this.izvestajbool = true;
    let datumizvestaja = p.getTime();
    console.log(datumizvestaja);
    
    this.userService.dohvatiSamoPreduzeca(this.tip).subscribe((data: User[])=> {
      this.allUsers=data;
      for(let i = 0; i < this.allUsers.length; i++){
        this.racunipomocni=[];
        if(this.allUsers[i].racunipreduzece==null) {continue;}
        for(let j=0; j<this.allUsers[i].racunipreduzece.length; j++) {
          if(this.allUsers[i].racunipreduzece[j].datum > datumizvestaja && this.allUsers[i].racunipreduzece[j].datum < datumizvestaja+86400000){
              
            this.racunipomocni.push({"nazivpreduzeca" : this.allUsers[i].racunipreduzece[j].nazivpreduzeca, "iznos":this.allUsers[i].racunipreduzece[j].iznos,"pdv": this.allUsers[i].racunipreduzece[j].pdv,
            "artikli":this.allUsers[i].racunipreduzece[j].artikli, "datum":this.allUsers[i].racunipreduzece[j].datum})

            console.log(this.racunipomocni);
          }
        }
        
        this.allUsers[i].racunipreduzece = this.racunipomocni;
      }
    });
    
  }
  iznosukupan;
  pdvukupan;
  izrizv : boolean;
  izracunajdnevniizvestaj(user){
    this.izrizv = true;
    this.iznosukupan = 0;
    this.pdvukupan = 0;
    for(let i = 0;i<user.racunipreduzece.length; i++){
      this.iznosukupan+=user.racunipreduzece[i].iznos;
      this.pdvukupan += user.racunipreduzece[i].pdv;
    }

  }




  odjava(){
    sessionStorage.clear(); //ovako ocistili sesiju 
    this.router.navigate(['adminlogin']);
  }
}
