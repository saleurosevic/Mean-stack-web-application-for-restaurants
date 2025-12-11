import { FILE } from "dns";
import mongoose from "mongoose";
import { fileURLToPath } from "url";

const Schema = mongoose.Schema;

let User = new Schema({
    username: {
        type : String
    },
    password: {
        type : String
    },
    tip: {
        type: String
    },
    imeprezime: {
        type : String
    },
    brojtelefona: {
        type: String
    },
    email: {
        type: String
    },
    naziv: {
        type: String
    },
    adresa: {
        type: String
    },
    pib: {
        type: Number
    },
    mbp: {
        type: Number
    },
    proveren: {
        type: Boolean
    },
    status: {
        type: String
    },
    prvi: {
        type: Boolean
    },
    kategorijapreduzeca : {
        type:String
    },
    sifradelatnosti: {
        type:Array
    },
    pdv : {
        type:Boolean
    },
    ziroracuni:{
        type:Array
    },
    brojmagacina :{
        type: Number
    },
    magacini :{
        type: Array
    },
    brojfiskalnihkasa : {
        type: Number
    },
    kase :{
        type: Array
    },
    brojdanazaplacanje: {
        type: Number
    },
    procenatrabata : {
        type: Number
    },
    narucilac : {
        type: Boolean
    },
    mojinarucioci : {
        type: Array
    },
    artikli : {
        type : Array
    },
    racuni : {
        type : Array
    },
    brojlicnekarte : {
        type : String
    },
    fdd : {
        
    },
    racunipreduzece :{
        type :Array
    }
    // prvi : boolean;
    // kategorijapreduzeca : string;
    // sifradelatnosti : string;
    // pdv : boolean;
    // ziroracuni : Array<ZiroRacun>;
    // brojmagacina : number;
    // magacini : Array<Magacin>;
    // brojfiskalnihKasa : number;
    // kase : Array<Kasa>;
    // fd: {
    //     type: FILE
    // }

    // slika:{
    //     type: String
    // }


})

export default mongoose.model('UserModel', User, 'users');