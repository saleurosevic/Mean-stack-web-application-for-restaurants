import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Artikal } from '../model/artikal';
import { Kasa } from '../model/kasa';
import { Magacin } from '../model/magacin';
import { Racuni } from '../model/racuni';
import { User } from '../model/users';
import { ZiroRacun } from '../model/ziroracun';
import { UserService } from '../user.service';

@Component({
  selector: 'app-register-preduzece',
  templateUrl: './register-preduzece.component.html',
  styleUrls: ['./register-preduzece.component.css']
})
export class RegisterPreduzeceComponent implements OnInit {

  constructor(private userService : UserService, private router : Router) { }

  ngOnInit(): void {
    this.dalijeadmin = false;
    this.userService.dohvatiPreduzeca().subscribe((data:User[]) => {
      this.allUsers=data;
    })
  }
  //dohvati sve korisnike radi provere one za userame i email

  allUsers : User[] = [];

  username : string;
  password : string;
  passwordcheck : string;
  tip : string;
  imeprezime : string;
  brojtelefona : string;
  email : string;
  naziv : string;
  adresa : string;
  pib : number;
  mbp : number;
  proveren : boolean;
  status : string;
  slika : File;


  prvi : boolean;
  kategorijapreduzeca : string;
  sifradelatnosti : string;
  pdv : boolean;
  ziroracuni : Array<ZiroRacun>;
  brojmagacina : number;
  magacini : Array<Magacin>;
  brojfiskalnihKasa : number;
  kase : Array<Kasa>;

  brojdanazaplacanje : number;
  procenatrabata : number;

  narucilac : boolean;
  mojinarucioci : Array<string>;

  artikli : Artikal[] = [];
  racuni : Array<Racuni>;
  racunipreduzecereg : Array<Racuni>
  message : string;

  // selectedFile : File = null;

  // onFileSelected(event){
  //   this.selectedFile = <File>event.target.files[0];
  // }
  image;
  choosen;
  submitted;
  dalijeadmin : boolean;

  fileChoosen(event : any){
    if(event.target.value){
      this.image=<File>event.target.files[0];
      this.choosen=true;
    }
  }

  register() {

    let fdd = new FormData();
    this.submitted=true;
    if(this.image){
      fdd.append('logo', this.image, this.image.name)
    }

    this.tip = 'preduzece';
    this.proveren = false;
    this.status = null;

    this.prvi = true;
    this.kategorijapreduzeca=null;
    this.sifradelatnosti=null;
    this.pdv=null;
    this.ziroracuni=null;
    this.brojmagacina=null;
    this.magacini=null;
    this.brojfiskalnihKasa = null;
    this.kase=null;

    this.brojdanazaplacanje=null;
    this.procenatrabata=null;

    this.narucilac = false;
    this.mojinarucioci = [];

    this.artikli = [];
    this.racuni = null;
    this.racunipreduzecereg = [];
    const fd = new FormData();
    // fd.append('image', this.selectedFile, this.selectedFile.name);
    // console.log(fd);
    for (let i = 0; i < this.allUsers.length; i++) {
      if(this.username == this.allUsers[i].username){
        this.message = 'Postoji nalog sa ovim username-om';
        return;
      }
      if(this.email == this.allUsers[i].email){
        this.message= 'Postoji nalog sa ovim mejlom';
        return
      }
    }

    let pattern = new RegExp("^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,12}$")
    let pattern2= new RegExp("^[A-Z]", "i");

    // console.log(this.newpassword);
    // let res = pattern.test(this.newpassword);
    // console.log(res);

    if (pattern.test(this.password) == false) {
      this.message = "Los format lozinke, pokusajte ponovo";
    }

    else if(pattern2.test(this.password) == false){
      this.message="Los format lozinke, pokusajte ponovo";
    }

    else if(this.password != this.passwordcheck) {
      this.message = 'Lose uneti podaci';
    }

    
    else if(this.pib < 99999999 || this.pib > 1000000000){
      this.message = 'Lose uneti podaci';
    }

    else {
      this.userService.register(this.username, this.password, this.tip, this.imeprezime, this.brojtelefona, this.email, this.naziv, this.adresa, this.pib, this.mbp, this.proveren, this.status,
         this.prvi, this.kategorijapreduzeca, this.sifradelatnosti, this.pdv, this.ziroracuni, this.brojmagacina, this.magacini, this.brojfiskalnihKasa, this.kase, 
         this.brojdanazaplacanje, this.procenatrabata, this.narucilac, this.mojinarucioci, this.artikli,this.racuni, this.racunipreduzecereg,fdd/*, fd,  this.slika.name , this.slika*/).subscribe(resp =>{
      if(resp['message'] == 'ok'){
        this.submitted = false;
        alert('Korisnik dodat');
      }
      else{
        this.message='Greska pri unosu';
      } 
      for(let i = 0; i<this.allUsers.length; i++){
        if(this.allUsers[i].username == this.userService.username){
          if(this.allUsers[i].tip == "admin"){
            this.dalijeadmin=true;
          }
        }
      }
      if(this.dalijeadmin==true){
        this.router.navigate(['administrator'])
      }
      else {
        this.router.navigate(['']);
      }
      })
    }
  }
}
