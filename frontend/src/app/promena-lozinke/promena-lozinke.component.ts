import { Component, OnInit } from '@angular/core';
import { PatternValidator } from '@angular/forms';
import { Router } from '@angular/router';
import { User } from '../model/users';
import { UserService } from '../user.service';

@Component({
  selector: 'app-promena-lozinke',
  templateUrl: './promena-lozinke.component.html',
  styleUrls: ['./promena-lozinke.component.css']
})
export class PromenaLozinkeComponent implements OnInit {

  constructor(private userService : UserService, private router: Router) { }

  ngOnInit(): void {
    this.dalijeadmin = false;
    this.userService.dohvatiPreduzeca().subscribe((data:User[]) => {
      this.allUsers=data;
    })
  }
  oldpassword: string;
  newpassword: string;
  newpasswordcheck: string;
  message : string;
  username: string;
  dalijeadmin : boolean;  
  allUsers : User[] = [];

  promeni(){
    let pattern = new RegExp("^(?=.*?[A-Z])(?=.*?[a-z])(?=.*?[0-9])(?=.*?[#?!@$%^&*-]).{8,12}$")
    let pattern2= new RegExp("^[A-Z]", "i");

    // console.log(this.newpassword);
    // let res = pattern.test(this.newpassword);
    // console.log(res);

    if(this.newpassword != this.newpasswordcheck) {
      this.message="Lose unete vrednosti";
    }
    else if(this.oldpassword != this.userService.passwordPom) {
      this.message="Lose uneta stara vrednost lozinke";
    }

    else if (pattern.test(this.newpassword) == false) {
      this.message = "Los format lozinke, pokusajte ponovo";
    }

    else if(pattern2.test(this.newpassword) == false){
      this.message="Los format lozinke, pokusajte ponovo";
    }

    else{
      this.username=this.userService.username;
      this.userService.promeniLozinku(this.username, this.newpassword).subscribe(resp => {
        alert(resp['message']);

        for(let i = 0; i<this.allUsers.length; i++){
          if(this.allUsers[i].username == this.userService.username){
            if(this.allUsers[i].tip == "admin"){
              this.dalijeadmin=true;
            }
          }
        }
        if(this.dalijeadmin==true){
          this.router.navigate(['adminlogin'])
        }
        else {
          this.router.navigate(['']);
        }
        })
    }
  }
}
