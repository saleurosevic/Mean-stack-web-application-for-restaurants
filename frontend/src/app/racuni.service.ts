import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class RacuniService {

  constructor(private http: HttpClient) { }

  uri = 'http://localhost:4000';

  dohvatiSveRacune() {
    return this.http.get(`${this.uri}/racuni/dohvatiSveRacune`);
  }

  // this.racun.nazivpreduzeca, this.racun.iznos, this.racun.pdv, this.racun.artikli, this.racun.datum
  dodajRacun(nazivpreduzecaform, iznosform,pdvform, artikliform, datumform){
    const data = {
      nazivpreduzeca : nazivpreduzecaform,
      iznos : iznosform,
      pdv : pdvform,
      artikli : artikliform,
      datum : datumform
    }

    return this.http.post(`${this.uri}/racuni/dodajRacun`, data)
  }
}
