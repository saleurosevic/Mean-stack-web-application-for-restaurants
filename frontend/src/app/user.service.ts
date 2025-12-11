import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { User } from './model/users';


@Injectable({
  providedIn: 'root'
})
export class UserService {

  constructor(private http : HttpClient) { }

  uri = 'http://localhost:4000';

  username:string;
  passwordPom: string;
  Korisnik : User;

  login(usernameForm, passwordForm){
    const data = {
      username: usernameForm,
      password: passwordForm
    }

    return this.http.post(`${this.uri}/users/login`, data); 
  }

  dodajArtikal(usernameform, artikalform){
    const data = {
      username : usernameform,
      artikal : artikalform
    }
    return this.http.post(`${this.uri}/users/dodajArtikal`,data)

  }

  promeniLozinku(username, newpassword){
    const data = {
      username : username,
      newpassword : newpassword
    }
    return this.http.post(`${this.uri}/users/promenilozinku`,data)
  } 

  // this.username, this.password, this.tip, this.imeprezime, this.brojtelefona, this.racuni
  registerkupca(usernameform, passwordform, tipform,imeprezimeform, brojtelefonaform, brojlicnekarteform,racuniform){
    const data = {
      username : usernameform,
      password : passwordform,
      tip : tipform,
      imeprezime : imeprezimeform,
      brojtelefona : brojtelefonaform,
      racuni : racuniform,
      brojlicnekarte : brojlicnekarteform
    }
    console.log(data);
    return this.http.post(`${this.uri}/users/registerkupca`, data)
  }

  register(usernameform, passwordform, tipform, imeprezimeform, brojtelefonaform, emailform, nazivform, adresaform, pibform, mbpform, proverenform, statusform,
    prviform, kategorijapreduzecaform, sifradelatnostiform, pdvform, ziroracuniform, brojmagacinaform, magaciniform, brojfiskalnihkasaform, kaseform,
     brojdanazaplacanjeform, procenatrabataform, narucilacform, mojinaruciociform, artikliform,racuniform, racunipreduzeceform,fddform/*, fdform, slikaform*/) {
    
    //zapakujemo podatke da bi mogli da ih posaljemo serveru
    //ovo ne znam dal trebaju ista imena kao u bazi al ti stavljaj za svaki slucaj jbg, ali msm da ne mora jer ih mi u serveru kupimo i u serveru dajemo imena kao u bazi ovde moze bilo sta
    //console.log(slikaform);

    // prvi : boolean;
    // kategorijapreduzeca : string;
    // sifradelatnosti : string;
    // pdv : boolean;
    // ziroracuni : Array<ZiroRacun>;
    // brojmagacina : number;
    // magacini : Array<Magacin>;
    // brojfiskalnihKasa : number;
    // kase : Array<Kasa>;

    const data = {
      username : usernameform,
      password : passwordform,
      tip : tipform,
      imeprezime : imeprezimeform,
      brojtelefona : brojtelefonaform,
      email : emailform,
      naziv : nazivform,
      adresa : adresaform,
      pib : pibform,
      mbp : mbpform,
      proveren : proverenform,
      status : statusform,
      prvi : prviform,
      kategorijapreduzeca : kategorijapreduzecaform,
      sifradelatnosti: sifradelatnostiform,
      pdv : pdvform,
      ziroracuni : ziroracuniform,
      brojmagacina : brojmagacinaform,
      magacini : magaciniform,
      brojfiskalnihkasa : brojfiskalnihkasaform,
      kase : kaseform,
      brojdanazaplacanje : brojdanazaplacanjeform,
      procenatrabata : procenatrabataform,
      narucilac : narucilacform,
      mojinarucioci : mojinaruciociform,
      artikli : artikliform,
      racuni : racuniform,
      racunipreduzece : racunipreduzeceform,
      fdd : fddform
      //fd : fdform
      //slika: slikaform
      //slika : slikaform
      // slika : "asdadadasaads"
    }

    return this.http.post(`${this.uri}/users/register`, data)
  }

  dodajNarucioce(usernameform, naruciociform){
    const data = {
      username: usernameform,
      narucioci : naruciociform
    }

    return this.http.post(`${this.uri}/users/dodajNarucioce`, data);
  }

  dodajRacunNaruciocu(usernameform, racunform){
   
    const data = {
      username : usernameform,
      racun : racunform
    }

    return this.http.post(`${this.uri}/users/dodajRacunNaruciocu`, data);
  }

  dodajRacunPreduzecu(usernameform, racunform){
   
    const data = {
      username : usernameform,
      racun : racunform
    }

    return this.http.post(`${this.uri}/users/dodajRacunPreduzecu`, data);
  }


  dodajRacunKupcu(brojlkkupcaform, racunform){
   
    const data = {
      brojlkkupca : brojlkkupcaform,
      racun : racunform
    }

    return this.http.post(`${this.uri}/users/dodajRacunKupcu`, data);
  }

  prijavi(usernameform, prviform, kategorijapreduzecaform, sifradelatnostiform, pdvform, ziroracuniform, brojmagacinaform, magaciniform, brojfiskalnihkasaform, kaseform){
    const data = {
      username : usernameform,
      prvi : prviform,
      kategorijapreduzeca : kategorijapreduzecaform,
      sifradelatnosti : sifradelatnostiform,
      pdv : pdvform,
      ziroracuni : ziroracuniform,
      brojmagacina : brojmagacinaform,
      magacini : magaciniform,
      brojfiskalnihkasa : brojfiskalnihkasaform,
      kase : kaseform
    }
    return this.http.post(`${this.uri}/users/prijavi`,data);
  }

  // searchKupac(searchparam){
  //   return this.http.get(`${this.uri}/users/searchKupac?param=${searchparam}`);
  // }


  dohvatiPreduzeca(){
    return this.http.get(`${this.uri}/users/dohvatiPreduzeca`);
  }

  dohvatiSamoPreduzeca(tipform){
    const data = {
      tip : tipform
    }
    return this.http.post(`${this.uri}/users/dohvatiSamoPreduzeca`,data);
  }


  updateNarucilac(usernameform, narucilacform, brojdanazaplacanjeform, procenatrabataform){
    const data = {
      username:usernameform,
      narucilac:narucilacform,
      brojdanazaplacanje : brojdanazaplacanjeform,
      procenatrabata : procenatrabataform
    }
    return this.http.post(`${this.uri}/users/updateNarucilac`,data)
  }

  searchartikli(searchparam){
    return this.http.get(`${this.uri}/users/searchartikli?param=${searchparam}`);

  }

  dodajukategoriju(usernameform, artiklibazaform){
    const data = {
      username : usernameform,
      artikli : artiklibazaform
    }

    return this.http.post(`${this.uri}/users/dodajukategoriju`,data)
  }
}
