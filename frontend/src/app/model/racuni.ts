import { Artikal } from "./artikal";
import { Stavka } from "./stavka";

export class Racuni {
    nazivpreduzeca : string;
    iznos : number;
    pdv : number;
    artikli : Array<Artikal>;
    datum : number; //ili date vidi posle
}