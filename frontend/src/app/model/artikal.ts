import { Magacin } from "./magacin";

export class Artikal {
    sifraartikla : string;
    nazivartikla : string;
    jedinicamere : string;
    stopaporeza : number;
    proizvodjac : string;
    tipartikla : string;
    nabavnacena : number;
    prodajnacena : number;
    minimalnakolicina: number;
    maximalnakolicina: number;
    kategorija : string;
    magacin : Magacin;
    kolicina : number;
}