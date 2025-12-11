import { IfStmt, ReturnStatement } from '@angular/compiler';
import { Component, OnInit } from '@angular/core';
import { NumberValueAccessor } from '@angular/forms';
import { Router } from '@angular/router';
import { Artikal } from '../model/artikal';
import { Kasa } from '../model/kasa';
import { Magacin } from '../model/magacin';
import { Racuni } from '../model/racuni';
import { User } from '../model/users';
import { ZiroRacun } from '../model/ziroracun';
import { RacuniService } from '../racuni.service';
import { UserService } from '../user.service';

@Component({
  selector: 'app-preduzece',
  templateUrl: './preduzece.component.html',
  styleUrls: ['./preduzece.component.css']
})
export class PreduzeceComponent implements OnInit {

  menuLists=['Opsti podaci', 'Ostale informacije'];
  selectedList:any;
  
  naruciociopcije=['Novo preduzece', 'Postoji vec preduzece'];
  selectednarucioci: any;

  constructor(private userService : UserService, private router:Router, private racuniService : RacuniService) { }

  ngOnInit(): void {
    this.izvestajukupno = 0;
    this.izvestajpdv = 0;
    this.izvestajbool = false;
    this.pregledizves = false;
    this.noviracunkreiran = false;
    this.usernamenarucioca="";
    this.slipracun="";
    this.brojlkkupcaobavezno = "";
    this.imeprezimecek = "";
    this.izdavanjerac = false;
    this.unosnovogobjekta = false;
    this.imabasta = false;
    this.imaterasa = false;
    this.imasala = false;
    this.bastarasp = false;
    this.terasarasp = false;
    this.salarasp = false;
    this.rasporedst = false;
    this.rasporedar = false;
    this.nabavnacena=null;
    this.prodajnacena=null;
    this.imasifra=false;
    this.korisnik = this.userService.Korisnik;
    this.tipartikla = null;
    this.robeusluge=false;
    this.unosopsti = false;
    this.unosdopunski=false;
    this.cisrobe=false;
    this.username=this.userService.username;
    this.unosartikla = false;
    this.broj = 1;
    this.prviartikal=true;
    this.placanje = false;
    //this.racun.iznos=0;
    //this.racun.pdv = 0;

    //let ap;
    this.userService.dohvatiPreduzeca().subscribe((data:User[]) => {
      this.kreirajkat = false;
      this.allUsers=data;
      for(let i = 0; i < data.length; i ++){
        if(data[i].username == this.username){
          this.mojUser=data[i];
          if(this.mojUser.kategorijapreduzeca == "ugostiteljski objekat"){
            this.ugobjekat = true;
          }
          else{
            this.ugobjekat = false;
          }
          let granica;
          if(data[i].artikli.length > 10){
            granica = 10;
          }
          else {
            granica = data[i].artikli.length;
          }

          for(let j = 0; j < granica; j ++){
            this.artiklipagiancija.push({"sifraartikla" : data[i].artikli[j][0].sifraartikla, "nazivartikla" : data[i].artikli[j][0].nazivartikla, 
            "jedinicamere" : data[i].artikli[j][0].jedinicamere,
              "stopaporeza" : data[i].artikli[j][0].stopaporeza, "proizvodjac" : data[i].artikli[j][0].proizvodjac, "tipartikla" : data[i].artikli[j][0].tipartikla,
              "nabavnacena": data[i].artikli[j][0].nabavnacena, "prodajnacena":data[i].artikli[j][0].prodajnacena, "minimalnakolicina":data[i].artikli[j][0].minimalnakolicina, 
              "maximalnakolicina": data[i].artikli[j][0].maximalnakolicina, "kategorija" : data[i].artikli[j][0].kategorija, "magacin" : data[i].artikli[j][0].magacin, "kolicina" : data[i].artikli[j][0].kolicina})
          } 

          //console.log(this.mojUser.artikli);

          this.mojiartiklibaza = [...this.mojUser.artikli];
          this.mojimagacini = this.mojUser.magacini;
          
          if(this.mojUser.status == null){
            this.mojUser.status="Nije obradjen";
          }
          break;
        }
      }
    })
  }

  
  datumizvestajadate: Date;
  racuniizvestaj : Racuni[] = [];
  izvestajbool : boolean;
  izvestajukupno : number;
  izvestajpdv : number;
  messageizvestaj: string;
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
    this.racuniService.dohvatiSveRacune().subscribe((data: Racuni[])=> {
      for(let i = 0; i < data.length; i++){
        if(data[i].nazivpreduzeca == this.mojUser.naziv){
          if(data[i].datum > datumizvestaja && data[i].datum < datumizvestaja+86400000){
            
            this.racuniizvestaj.push({"nazivpreduzeca" : data[i].nazivpreduzeca, "iznos":data[i].iznos,"pdv": data[i].pdv, "artikli":data[i].artikli, "datum":data[i].datum})
          }
        }
      }
      if(this.racuniizvestaj.length == 0) {
        this.messageizvestaj = "Za ovaj dan nema izvestaja"
      }
      for(let k = 0; k <this.racuniizvestaj.length; k++){
        this.izvestajukupno+=this.racuniizvestaj[k].iznos;
        this.izvestajpdv += this.racuniizvestaj[k].pdv;
      }
    })
  }







  idstola : number;
  nizid : number[] = [0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0];
  nizracuna : Racuni[] = [new Racuni(),new Racuni(),new Racuni(), new Racuni(),new Racuni(),new Racuni(),new Racuni(), new Racuni(),new Racuni(),new Racuni(),new Racuni(), new Racuni(), new Racuni(), new Racuni(), new Racuni(), new Racuni(), new Racuni(), new Racuni()];
  noviracunkreiran:boolean;
  zapocniracunub(){
    this.noviracunkreiran=true;
  }
  racunartikliniz : Artikal[][] = [[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[],[] ];
  dodajartikaluracunub(artikal){
    if(this.nizid[this.idstola] == 0){
      this.nizracuna[this.idstola].iznos = this.kolicinaartikla*artikal.prodajnacena;
      this.nizracuna[this.idstola].pdv=0;
      this.nizid[this.idstola] = 1;
    }
    else{
      this.nizracuna[this.idstola].iznos += this.kolicinaartikla*artikal.prodajnacena;
    }
    this.nizracuna[this.idstola].nazivpreduzeca=this.mojUser.naziv;
   
    if(this.mojUser.pdv == true){
      this.nizracuna[this.idstola].pdv += this.kolicinaartikla*artikal.prodajnacena*artikal.stopaporeza/100;
    }
    else {
      this.nizracuna[this.idstola].pdv = 0;
    }
    this.racunartikliniz[this.idstola].push({"sifraartikla" : artikal.sifraartikla, "nazivartikla" : artikal.nazivartikla, "jedinicamere" : artikal.jedinicamere,
              "stopaporeza" : artikal.stopaporeza, "proizvodjac" :artikal.proizvodjac, "tipartikla" : artikal.tipartikla,
              "nabavnacena" : artikal.nabavnacena, "prodajnacena" : artikal.prodajnacena, "minimalnakolicina" : artikal.minimalnakolicina, 
              "maximalnakolicina" : artikal.maximalnakolicina, "kategorija" : artikal.kategorija, "magacin" : artikal.magacin, "kolicina" : this.kolicinaartikla});
    this.nizracuna[this.idstola].artikli = this.racunartikliniz[this.idstola];
    this.nizracuna[this.idstola].datum = Date.now();
    console.log(this.nizracuna[this.idstola]);
  }

  zakljuciracunub(){
    if(this.nacinplacanja != 'gotovina' && this.nacinplacanja != 'cek' && this.nacinplacanja != 'kartica' && this.nacinplacanja!= 'virman'){
      this.message="Ovaj nacin placanja ne postoji";
      return;
    }
    else{
      this.message="";
    }
    this.placanje=true;
    
    this.racuniService.dodajRacun(this.nizracuna[this.idstola].nazivpreduzeca, this.nizracuna[this.idstola].iznos, this.nizracuna[this.idstola].pdv, this.nizracuna[this.idstola].artikli, this.nizracuna[this.idstola].datum).subscribe(respObj =>{  //save vraca status operacije, uspesan ili jok
      if(respObj['message'] == 'ok'){
        
      }
      else{
        this.message='Error';
      }
      //this.nizracuna[this.idstola] = new Racuni();
    });
  }

  // kolicinaartikla : number;
  // nacinplacanja : string;
  // racun : Racuni = new Racuni();
  // prviartikal : boolean;
  // racunartikli : Artikal[] = [];

  izracunajkusurub(){
    console.log(this.idstola);
    console.log(this.nizracuna[this.idstola]);
    if(this.kupacdao < this.nizracuna[this.idstola].iznos){
      this.messagekusur="Nise dali dovoljno novca";
    }
    else{
      this.messagekusur="";
      this.kusur = this.kupacdao-this.nizracuna[this.idstola].iznos;
      //DODAJ U BAZU ZA OVOG KORISNIKA OVAJ RACUN
      this.userService.dodajRacunKupcu(this.brojlkkupca, this.nizracuna[this.idstola]).subscribe(resp=>{
        alert(resp['message']);
        this.nizracuna[this.idstola] = new Racuni();
        this.nizid[this.idstola] = 0;
        this.placanje=false;
      });
      this.userService.dodajRacunPreduzecu(this.username, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
        
    }
  }


  // imeprezimecek : string;
  // messagecek: string;
  // brojlkkupcaobavezno : string;
  placanjecekomub(){
    this.messagecek="";
    if(this.imeprezimecek == ""){
      this.messagecek="Unesite ime i prezime kupca"
    }
    else if(this.brojlkkupcaobavezno == ""){
      this.messagecek="Unesite broj licne karte kupca"
    }
    else{
      this.messagecek="";
      this.userService.dodajRacunKupcu(this.brojlkkupcaobavezno, this.nizracuna[this.idstola]).subscribe(resp=>{
        alert(resp['message']);
        this.nizracuna[this.idstola] = new Racuni();
        this.nizid[this.idstola] = 0;
        this.placanje=false;
      });
      this.userService.dodajRacunPreduzecu(this.username, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
    }
  }

  // usernamenarucioca:string;
  // messagevirman: string;
  // imanarucilac : boolean;
  placanjevirmanomub(){
    this.imanarucilac = false;
    if(this.usernamenarucioca==""){
      this.messagevirman="Unesite korisnicko ime narucioca";
      return;
    }
    for(let i = 0; i < this.mojUser.mojinarucioci.length; i++){
      if(this.usernamenarucioca == this.mojUser.mojinarucioci[i]){
        this.imanarucilac= true;
        break;
      }
    }
    if(this.imanarucilac==false){
      this.messagevirman="Dato preduzece nije narucilac";
      return;
    }
    else{
      this.userService.dodajRacunNaruciocu(this.usernamenarucioca, this.nizracuna[this.idstola]).subscribe(resp=>{
        alert(resp['message']);
        this.nizracuna[this.idstola] = new Racuni();
        this.nizid[this.idstola] = 0;
        this.placanje=false;
      });
      this.userService.dodajRacunPreduzecu(this.username, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
    }

  }



  // slipracun : string;
  // messagekartica: string;
  placanjekarticomub(){
    if(this.slipracun == ""){
      this.messagekartica="Unesite slip racun"

    }
    else if(this.brojlkkupcaobavezno == ""){
      this.messagekartica="Unesite broj licne karte kupca"
    }
    else{
      this.messagekartica="";
      this.userService.dodajRacunKupcu(this.brojlkkupcaobavezno, this.nizracuna[this.idstola]).subscribe(resp=>{
        alert(resp['message']);
        this.nizracuna[this.idstola] = new Racuni();
        this.nizid[this.idstola] = 0;
        this.placanje=false;
      });
      this.userService.dodajRacunPreduzecu(this.username, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
    }
  }


  kolicinaartikla : number;
  nacinplacanja : string;
  racun : Racuni = new Racuni();
  prviartikal : boolean;
  racunartikli : Artikal[] = [];
  dodajartikaluracun(artikal) {
    if(this.prviartikal==true){
      this.racun.iznos = this.kolicinaartikla*artikal.prodajnacena;
      this.racun.pdv=0;
      this.prviartikal=false;
    }
    else{
      this.racun.iznos += this.kolicinaartikla*artikal.prodajnacena;
    }
    this.racun.nazivpreduzeca=this.mojUser.naziv;
   
    if(this.mojUser.pdv == true){
      this.racun.pdv += this.kolicinaartikla*artikal.prodajnacena*artikal.stopaporeza/100;
    }
    else {
      this.racun.pdv = 0;
    }
    this.racunartikli.push({"sifraartikla" : artikal.sifraartikla, "nazivartikla" : artikal.nazivartikla, "jedinicamere" : artikal.jedinicamere,
              "stopaporeza" : artikal.stopaporeza, "proizvodjac" :artikal.proizvodjac, "tipartikla" : artikal.tipartikla,
              "nabavnacena" : artikal.nabavnacena, "prodajnacena" : artikal.prodajnacena, "minimalnakolicina" : artikal.minimalnakolicina, 
              "maximalnakolicina" : artikal.maximalnakolicina, "kategorija" : artikal.kategorija, "magacin" : artikal.magacin, "kolicina" : this.kolicinaartikla});
    this.racun.artikli = this.racunartikli;
    this.racun.datum = Date.now();
  }

  placanje : boolean;
  kupacdao : number;
  kusur : number;
  zakljuciracun(){

    if(this.nacinplacanja != 'gotovina' && this.nacinplacanja != 'cek' && this.nacinplacanja != 'kartica' && this.nacinplacanja!= 'virman'){
      this.message="Ovaj nacin placanja ne postoji";
      return;
    }
    else{
      this.message="";
    }
    this.placanje=true;
    //console.log(this.racun);
    //OVAJ RACUN SACUVAM U BAZU I PROVERIM KOJI JE NACIN PLACANJA
    this.racuniService.dodajRacun(this.racun.nazivpreduzeca, this.racun.iznos, this.racun.pdv, this.racun.artikli, this.racun.datum).subscribe(respObj =>{  //save vraca status operacije, uspesan ili jok
      if(respObj['message'] == 'ok'){
        
      }
      else{
        this.message='Error';
      }

    });
  }
  brojlkkupca : string;
  messagekusur: string;
  
  izracunajkusur(){
    if(this.kupacdao < this.racun.iznos){
      this.messagekusur="Nise dali dovoljno novca";
    }
    else{
      this.messagekusur="";
      this.kusur = this.kupacdao-this.racun.iznos;
      //DODAJ U BAZU ZA OVOG KORISNIKA OVAJ RACUN
      this.userService.dodajRacunKupcu(this.brojlkkupca, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
      this.userService.dodajRacunPreduzecu(this.username, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
        
    }
  }


  imeprezimecek : string;
  messagecek: string;
  brojlkkupcaobavezno : string;
  placanjecekom(){
    this.messagecek="";
    if(this.imeprezimecek == ""){
      this.messagecek="Unesite ime i prezime kupca"
    }
    else if(this.brojlkkupcaobavezno == ""){
      this.messagecek="Unesite broj licne karte kupca"
    }
    else{
      this.messagecek="";
      this.userService.dodajRacunKupcu(this.brojlkkupcaobavezno, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
      this.userService.dodajRacunPreduzecu(this.username, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
    }
  }

  usernamenarucioca:string;
  messagevirman: string;
  imanarucilac : boolean;
  placanjevirmanom(){
    this.imanarucilac = false;
    if(this.usernamenarucioca==""){
      this.messagevirman="Unesite korisnicko ime narucioca";
      return;
    }
    for(let i = 0; i < this.mojUser.mojinarucioci.length; i++){
      if(this.usernamenarucioca == this.mojUser.mojinarucioci[i]){
        this.imanarucilac= true;
        break;
      }
    }
    if(this.imanarucilac==false){
      this.messagevirman="Dato preduzece nije narucilac";
      return;
    }
    else{
      this.userService.dodajRacunNaruciocu(this.usernamenarucioca, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
      this.userService.dodajRacunPreduzecu(this.username, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
    }

  }



  slipracun : string;
  messagekartica: string;
  placanjekarticom(){
    if(this.slipracun == ""){
      this.messagekartica="Unesite slip racun"

    }
    else if(this.brojlkkupcaobavezno == ""){
      this.messagekartica="Unesite broj licne karte kupca"
    }
    else{
      this.messagekartica="";
      this.userService.dodajRacunKupcu(this.brojlkkupcaobavezno, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
      this.userService.dodajRacunPreduzecu(this.username, this.racun).subscribe(resp=>{
        alert(resp['message']);
      });
    }
  }

  bastarasp : boolean;
  terasarasp : boolean;
  salarasp : boolean;
  bastaraspored() {
    this.terasarasp=false;
    this.salarasp=false;
    this.unosnovogobjekta= false;
    this.bastarasp=true;
  }
  terasaraspored(){
    this.terasarasp=true;
    this.salarasp=false;
    this.bastarasp=false;
    this.unosnovogobjekta=false;
  }
  salaraspored(){
    this.terasarasp=false;
    this.salarasp=true;
    this.bastarasp=false;
    this.unosnovogobjekta = false;
  }

  imabasta : boolean;
  imaterasa: boolean;
  imasala : boolean;
  objekat : string;
  unosnovogobjekta : boolean;
  noviobjekat(){
    this.terasarasp=false;
    this.salarasp=false;
    this.bastarasp = false;
    this.unosnovogobjekta = true;
  }
  unesinoviobjekat(){
    if(this.objekat == "basta"){
      this.imabasta=true;
      this.message="";
    }
    else if(this.objekat=="terasa"){
      this.imaterasa=true;
      this.message="";
    }
    else if(this.objekat=="sala"){
      this.imasala=true;
      this.message="";
    }
    else{
      this.message="Ovaj objekat ne postoji";
    }
  }

  ugobjekat : boolean;

  mojimagacini : Magacin[] = [];//ovo su magacini koje ima ovo moje preduzece

  artiklipagiancija : Artikal[] = [];

  prethodni(){
    for(let k = 0;k <this.granicasledeci; k++){
      this.artiklipagiancija.pop();
    }
    this.broj = this.broj-1;
    //this.artiklipomocni = this.mojiartiklibaza; //ovo samo da inicijalizujem niz
    let granica = 10;
    this.userService.dohvatiPreduzeca().subscribe((data:User[]) => {
      for(let i = 0; i < data.length; i ++){
        if(data[i].username == this.username){
          for(let j = (this.broj-1)*10; j < (this.broj-1)*10 + granica; j ++){
            this.artiklipagiancija.push({"sifraartikla" : data[i].artikli[j][0].sifraartikla, "nazivartikla" : data[i].artikli[j][0].nazivartikla, 
            "jedinicamere" : data[i].artikli[j][0].jedinicamere,
            "stopaporeza" : data[i].artikli[j][0].stopaporeza, "proizvodjac" : data[i].artikli[j][0].proizvodjac, "tipartikla" : data[i].artikli[j][0].tipartikla,
            "nabavnacena": data[i].artikli[j][0].nabavnacena, "prodajnacena":data[i].artikli[j][0].prodajnacena, "minimalnakolicina":data[i].artikli[j][0].minimalnakolicina, 
            "maximalnakolicina": data[i].artikli[j][0].maximalnakolicina, "kategorija" : data[i].artikli[j][0].kategorija, "magacin" : data[i].artikli[j][0].magacin, "kolicina" : data[i].artikli[j][0].kolicina})
          }
          break;
        }
      }
    })
  }

  granicasledeci : number;

  sledeci(){
    for(let k = 0;k <10; k++){
      this.artiklipagiancija.pop();
    }
    this.broj = this.broj+1;
    //this.artiklipomocni = this.mojiartiklibaza; //ovo samo da inicijalizujem niz
    let granica;
    if((this.mojiartiklibaza.length-((this.broj-1)*10)) > 10){
      granica = 10;
    }
    else{
      granica = (this.mojiartiklibaza.length-((this.broj-1)*10));
    }
    this.granicasledeci = granica;
    this.userService.dohvatiPreduzeca().subscribe((data:User[]) => {
      for(let i = 0; i < data.length; i ++){
        if(data[i].username == this.username){
          for(let j = (this.broj-1)*10; j < (this.broj-1)*10 + granica; j ++){
            this.artiklipagiancija.push({"sifraartikla" : data[i].artikli[j][0].sifraartikla, "nazivartikla" : data[i].artikli[j][0].nazivartikla, 
            "jedinicamere" : data[i].artikli[j][0].jedinicamere,
              "stopaporeza" : data[i].artikli[j][0].stopaporeza, "proizvodjac" : data[i].artikli[j][0].proizvodjac, "tipartikla" : data[i].artikli[j][0].tipartikla,
              "nabavnacena": data[i].artikli[j][0].nabavnacena, "prodajnacena":data[i].artikli[j][0].prodajnacena, "minimalnakolicina":data[i].artikli[j][0].minimalnakolicina, 
              "maximalnakolicina": data[i].artikli[j][0].maximalnakolicina, "kategorija" : data[i].artikli[j][0].kategorija, "magacin" :  data[i].artikli[j][0].magacin, "kolicina" : data[i].artikli[j][0].kolicina })
          }
          
          break;
        }
      }
    })
  }

  
  korisnik : User;

  unosartikla : boolean;
  unos() {
    // this.selectednarucioci="";
    // this.selectedList="";
    this.unosartikla = true;
  }

  searchbool : boolean = false;
  searchparam : string;
  pretrazeniartikli : Artikal[] = [];


  searchartikli(){

    if(this.searchparam == ""){
      this.searchbool = false;
      return;
    }

    this.searchbool = true;
    //console.log(this.searchparam);

    console.log(this.pretrazeniartikli.length);

    this.pretrazeniartikli = [];
    // if(this.pretrazeniartikli.length>0){
    //   for(let k = 0; k < this.pretrazeniartikli.length; k++){
    //     this.pretrazeniartikli.pop();
    //   }
    // }

    this.userService.dohvatiPreduzeca().subscribe((data : User[]) => {
      for(let i = 0; i < data.length; i ++){
        if(data[i].username == this.username){
          for(let j = 0; j < data[i].artikli.length; j++){
            if(data[i].artikli[j][0].nazivartikla == this.searchparam){
              this.pretrazeniartikli.push({"sifraartikla" : data[i].artikli[j][0].sifraartikla, "nazivartikla" : data[i].artikli[j][0].nazivartikla, "jedinicamere" : data[i].artikli[j][0].jedinicamere,
              "stopaporeza" : data[i].artikli[j][0].stopaporeza, "proizvodjac" : data[i].artikli[j][0].proizvodjac, "tipartikla" : data[i].artikli[j][0].tipartikla,
              "nabavnacena": data[i].artikli[j][0].nabavnacena, "prodajnacena":data[i].artikli[j][0].prodajnacena, "minimalnakolicina":data[i].artikli[j][0].minimalnakolicina, "maximalnakolicina": data[i].artikli[j][0].maximalnakolicina, "kategorija" : data[i].artikli[j][0].kategorija, "magacin" : data[i].artikli[j][0].magacin, "kolicina" : data[i].artikli[j][0].kolicina})
            }
          }
        }
      }
    })
  
    //console.log(this.pretrazeniartikli.length);
    
    // this.userService.searchartikli(this.searchparam).subscribe((artikli:Artikal[])=>{
    //   this.pretrazeniartikli = artikli;
    // })
  }

  artiklibazakat : Artikal[];

  kategorija : string;
  kreirajkat : boolean;
  kreirajkategoriju(){
    this.kreirajkat=true;
    this.userService.dohvatiPreduzeca().subscribe((data:User[]) => {
      for(let i = 0; i < data.length; i ++){
        if(data[i].username == this.username){
          this.artiklibazakat = [...data[i].artikli];        
          break;
        }
      }
    })
  }

  dodajukategoriju(sifra) {
    for(let i =0; i < this.mojiartiklibaza.length; i++){
      if(this.mojiartiklibaza[i][0].sifraartikla == sifra){
        if(this.mojiartiklibaza[i][0].kategorija != null){
          this.message="Ovaj artikal vec pripada nekoj kategoriji";
          return;
        }
        else{
          this.mojiartiklibaza[i][0].kategorija = this.kategorija;
        }
      }
    }
    //ovde mroas ceo niz da promenis i ceo niz saljes nazad na bazu i njega celog apdejtujes, ok radi samo ispravi bazu da nemas sa istom sifrom jer sam ih dodavao rucno


    this.userService.dodajukategoriju(this.username, this.mojiartiklibaza).subscribe(resp => {
      alert(resp['message'])
    })

  }

  unosopsti : boolean;
  unosdopunski:boolean;
  cisrobe : boolean;
  pregledizves:boolean;

  pregledizvestaja(){
    this.message="";
    this.rasporedar = false;
    this.selectednarucioci="";
    this.selectedList="";
    this.robeusluge = false;
    this.rasporedst = false;
    this.izdavanjerac = false;
    this.pregledizves = true;
  }

  izdavanjerac: boolean;
  izdavanjeracuna(){
    this.message="";
    this.rasporedar = false;
    this.selectednarucioci="";
    this.selectedList="";
    this.robeusluge = false;
    this.rasporedst = false;
    this.pregledizves=false;
    this.izdavanjerac = true;
  }


  rasporedst : boolean;

  rasporedstolova() {
    this.izdavanjerac = false;
    this.message="";
    this.rasporedar = false;
    this.selectednarucioci="";
    this.selectedList="";
    this.robeusluge = false;
    this.rasporedst = true;
    this.pregledizves=false;
  }

  
  openopstipodaci(){
    this.unosdopunski=false;
    this.cisrobe=false;
    this.unosopsti=true;
    console.log(this.korisnik.kategorijapreduzeca);
  }

  opendopunskipodaci(){
    this.unosdopunski=true;
    this.cisrobe=false;
    this.unosopsti=false;
  }

  openceneistanjerobe(){
    this.unosdopunski=false;
    this.cisrobe=true;
    this.unosopsti=false;
  }

  rasporedar : boolean;

  rasporedartikala(){
    this.izdavanjerac = false;
    this.message="";
    this.selectednarucioci="";
    this.selectedList="";
    this.robeusluge = false;
    this.rasporedst = false;
    this.rasporedar = true;
    this.pregledizves=false;
  }


  robeusluge : boolean;
  robeiusluge() {
    this.izdavanjerac = false;
    this.message="";
    this.rasporedar = false;
    this.rasporedst = false;
    this.selectednarucioci="";
    this.selectedList="";
    this.robeusluge = true;
    this.pregledizves=false;
  }

  openNaruciociList(nList : any){
    this.izdavanjerac = false;
    this.message="";
    this.robeusluge = false;
    this.rasporedar = false;
    this.rasporedst = false;
    this.selectedList="";
    this.selectednarucioci=nList;
    this.pregledizves=false;
  }

  openMenuList(menuList : any){
    this.izdavanjerac = false;
    this.message="";
    this.rasporedar = false;
    this.robeusluge=false;
    this.rasporedst = false;
    this.selectednarucioci="";
    this.selectedList = menuList;
    this.pregledizves=false;
  } 

  mojiartiklibaza : Artikal[];
  artiklipomocni : Artikal[];
  broj : number;
  imasifra : boolean;
  mojiartikli : Artikal[] = [];
  sifraartikla : string;
  nazivartikla : string;
  jedinicamereartikla : string;
  poreskastopaartikla : number;
  proizvodjacartikla : string;
  tipartikla : string;
  nabavnacena: number;
  prodajnacena: number;

  dodaj(){
    // this.magacini.push({"id":mag[0], "naziv":mag[1]});
    if(this.mojUser.pdv == false){
      this.poreskastopaartikla = 0;
    }
    for(let i = 0; i < this.mojiartikli.length; i++){
      this.mojiartikli.pop();
    }

    for(let i = 0; i<this.mojUser.artikli.length; i++){
      //console.log(this.mojUser.magacini[0].id);
      if(this.mojiartiklibaza[i][0].sifraartikla == this.sifraartikla){
        this.message="Ova sifra se vec koristi"
        return;
      }   
    }

    this.mojiartikli.push({"sifraartikla" : this.sifraartikla, "nazivartikla" : this.nazivartikla, "jedinicamere" : this.jedinicamereartikla,
    "stopaporeza" : this.poreskastopaartikla, "proizvodjac" : this.proizvodjacartikla, "tipartikla" : this.tipartikla,
     "nabavnacena":this.nabavnacena, "prodajnacena":this.prodajnacena, "minimalnakolicina":null, "maximalnakolicina": null, "kategorija" : null, "magacin" : null, "kolicina" : null});
      
    
    this.userService.dodajArtikal(this.mojUser.username, this.mojiartikli).subscribe(resp => {
      alert(resp['message'])
    })

  }

  dodajub(){

    if(this.mojUser.pdv == false){
      this.poreskastopaartikla=0;
    }

    for(let i = 0; i<this.mojiartiklibaza.length; i++){
      if(this.mojiartiklibaza[i][0].sifraartikla == this.sifraartikla){
        this.message="Ova sifra se vec koristi"
        return;
      } 
    }

    this.mojiartikli.push({"sifraartikla" : this.sifraartikla, "nazivartikla" : this.nazivartikla, "jedinicamere" : this.jedinicamereartikla,
    "stopaporeza" : this.poreskastopaartikla, "proizvodjac" : this.proizvodjacartikla, "tipartikla" : this.tipartikla,
    "nabavnacena":this.nabavnacena, "prodajnacena":this.prodajnacena, "minimalnakolicina":null, "maximalnakolicina": null, "kategorija" : null, "magacin":null, "kolicina": null});

    

    this.userService.dodajArtikal(this.mojUser.username, this.mojiartikli).subscribe(resp => {
      alert(resp['message'])
    })
  }


  mojUser : User;
  allUsers:User[] = [];
  username : string;



  username2 : string;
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
  mojinarucioci : string[];

  message : string;

  mojinaruciocija: string;

  novipib : number;

  usernamepomocni : string;
  narucilacpomocni : boolean;

  artikli : Artikal[] = [];
  racuni : Array<Racuni>;


  dodajnarucioca(){
    if(this.novipib < 99999999 || this.novipib > 1000000000){
      this.message = 'Lose uneti podaci';
      return;
    }


    console.log(this.username);
    console.log(this.allUsers);

    this.narucilacpomocni = true;

    this.mojinaruciocija="";
    for(let i = 0;i < this.allUsers.length; i++){
      if(this.allUsers[i].username == this.username){
        continue;
      }
      if(this.allUsers[i].pib == this.novipib){
        this.usernamepomocni=this.allUsers[i].username;
        this.mojinaruciocija = this.allUsers[i].username;
        break;
      }
    }
    if(this.mojinaruciocija==""){
      this.message = "Korisnik sa ovim pib-om ne postoji";
      return;
    }


    this.userService.dodajNarucioce(this.username, this.mojinaruciocija).subscribe(resp=>{
      //alert(resp['message']);
      
    });

    this.userService.updateNarucilac(this.usernamepomocni, this.narucilacpomocni, this.brojdanazaplacanje, this.procenatrabata).subscribe(resp => {
      alert(resp['message'])
    })
  }


  odjava(){
    sessionStorage.clear(); //ovako ocistili sesiju 
    this.router.navigate(['']);
  }

  image;
  choosen;
  submitted;

  fileChoosen(event : any){
    if(event.target.value){
      this.image=<File>event.target.files[0];
      this.choosen=true;
    }
  }

  racunipreduzecereg : Array<Racuni>

  register() {

    this.mojinaruciocija = this.username2;
    //sada i ovo treba da posaljem u bazu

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
    this.racunipreduzecereg = [];
    let fdd = new FormData();
    this.submitted=true;
    if(this.image){
      fdd.append('logo', this.image,this.image.name)
    }
    // this.brojdanazaplacanje=null;
    // this.procenatrabata=null;

    this.narucilac = true;
    this.mojinarucioci = null;

    this.artikli = null;

    for (let i = 0; i < this.allUsers.length; i++) {
      if(this.username2 == this.allUsers[i].username){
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


    if (pattern.test(this.password) == false) {
      this.message = "Los format lozinke, pokusajte ponovo";
      return;
    }

    else if(pattern2.test(this.password) == false){
      this.message="Los format lozinke, pokusajte ponovo";
      return;
    }

    else if(this.password != this.passwordcheck) {
      this.message = 'Lose uneti podaci';
      return;
    }
    else if(this.pib < 99999999 || this.pib > 1000000000){
      this.message = 'Lose uneti podaci';
      return;
    }

    else {
      this.userService.register(this.username2, this.password, this.tip, this.imeprezime, this.brojtelefona, this.email, this.naziv, this.adresa, this.pib, this.mbp, this.proveren, this.status,
         this.prvi, this.kategorijapreduzeca, this.sifradelatnosti, this.pdv, this.ziroracuni, this.brojmagacina, this.magacini, this.brojfiskalnihKasa, this.kase,
          this.brojdanazaplacanje, this.procenatrabata, this.narucilac, this.mojinarucioci, this.artikli, this.racuni, this.racunipreduzecereg,fdd/*, fd,  this.slika.name , this.slika*/).subscribe(resp =>{
      if(resp['message'] == 'ok'){
        alert('Korisnik dodat');
      }
      else{
        this.message='Greska pri unosu';
        
      } 
      })
    }
    this.userService.dodajNarucioce(this.username, this.mojinaruciocija).subscribe(resp=>{
      this.router.navigate['preduzece'];
    });
  }
}
