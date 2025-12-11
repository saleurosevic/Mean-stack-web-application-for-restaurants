import { Component, OnInit } from '@angular/core';
import { Racuni } from '../model/racuni';
import { User } from '../model/users';
import { UserService } from '../user.service';

@Component({
  selector: 'app-register-kupac',
  templateUrl: './register-kupac.component.html',
  styleUrls: ['./register-kupac.component.css']
})
export class RegisterKupacComponent implements OnInit {

  constructor(private userService : UserService) { }

  ngOnInit(): void {
    this.userService.dohvatiPreduzeca().subscribe((data:User[]) => {
      this.allUsers=data;
    })
  }

  username : string;
  password : string;
  imeprezime : string;
  brojtelefona : string;
  brojlicnekarte : string;
  allUsers : User[] = [];
  tip : string;
  racuni : Array<Racuni>;
  message : string;

  registruj(){
    this.tip = 'kupac';
    this.racuni = [];

    for (let i = 0; i < this.allUsers.length; i++) {
      if(this.username == this.allUsers[i].username){
        this.message = 'Postoji nalog sa ovim username-om';
        return;
      }
    }

    let pattern = new RegExp("^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,12}$")
    let pattern2= new RegExp("^[A-Z]", "i");

    if (pattern.test(this.password) == false) {
      this.message = "Los format lozinke, pokusajte ponovo";
    }

    else if(pattern2.test(this.password) == false){
      this.message="Los format lozinke, pokusajte ponovo";
    }

    else {
      this.userService.registerkupca(this.username, this.password, this.tip, this.imeprezime, this.brojtelefona, this.brojlicnekarte, this.racuni).subscribe(resp =>{
      if(resp['message'] == 'ok'){
        alert('Korisnik dodat');
      }
      else{
        this.message='Greska pri unosu';
      } 
      })
    }
  }

}
