import { timeStamp } from 'console';
import * as express from 'express'
import UserModel from '../models/user'

export class UserController{
    //u ovoj klasi definisemo metodu prijava
    login = (req: express.Request, res: express.Response) =>{ 
        //u req.body nam je username i password koje saljemo iz forme 
        let username = req.body.username;
        let password = req.body.password;

        //sada proveravamo da li imamo korisnika sa ovim username i password, svim korisnicima pristupamo preko modela
        //findone - pronalazi odgovarajuci element i vraca ga nazad
        UserModel.findOne({'username':username, 'password': password}, (err, user)=>{ //ako nema onaj ko ima ovaj username i password izbacujemo err ako ima onda usera
            if(err) console.log(err);
            else res.json(user);  //ovde u response delu u json formatu ugradjujemo korisnika
        })
    }

    promenilozinku = (req: express.Request, res: express.Response) =>{ 
        let username = req.body.username;
        let newpassword = req.body.newpassword;

        UserModel.updateOne({'username' : username}, {$set: {'password' : newpassword}}, (err, resp) =>{
            if(err) console.log(err)
            else{
                res.json({'message' : 'updated'})
            }
        })
    }

    registerkupca = (req: express.Request, res: express.Response) =>{ 
        let user = new UserModel({
            username : req.body.username,
            password : req.body.password,
            tip : req.body.tip,
            imeprezime : req.body.imeprezime,
            brojtelefona : req.body.brojtelefona,
            racuni : req.body.racuni,
            brojlicnekarte : req.body.brojlicnekarte
        })

        user.save((err, resp) => { 
            if(err) {
                console.log(err);
                res.status(400).json({"message":"error"}); //mozemo i ovo da stavimo da bude kao povratna vrednost
            }
            else res.json({"message":"ok"}); //mozemo i ovaki mi sami da napravimo objekat
        })
    }

    register = (req: express.Request, res: express.Response) =>{ 
        //napravimo user koji je objekat kao usermodel sa ovim datim vrednostima za sva polja
        //console.log(req.file.slika);
        let user = new UserModel({
            username : req.body.username,
            password : req.body.password,
            tip : req.body.tip,
            imeprezime : req.body.imeprezime,
            brojtelefona : req.body.brojtelefona,
            email : req.body.email,
            naziv : req.body.naziv,
            adresa : req.body.adresa,
            pib : req.body.pib,
            mbp : req.body.mbp,
            proveren : req.body.proveren,
            status : req.body.status,

            prvi : req.body.prvi,
            kategorijapreduzeca: req.body.kategorijapreduzeca,
            sifradelatnosti: req.body.sifradelatnosti,
            pdv : req.body.pdv,
            ziroracuni : req.body.ziroracuni,
            brojmagacina : req.body.brojmagacina,
            magacini : req.body.magacini,
            brojfiskalnihkasa: req.body.brojfiskalnihkasa,
            kase : req.body.kase,

            brojdanazaplacanje : req.body.brojdanazaplacanje,
            procenatrabata : req.body.procenatrabata,

            narucilac : req.body.narucilac,
            mojinarucioci : req.body.mojinarucioci,
            artikli : req.body.artikli,
            racuni : req.body.racuni,
            fdd : req.body.fdd,
            racunipreduzece : req.body.racunipreduzece
            //fd : req.body.fd
            //slika : req.body.slika
        })
        
        //save kao insert
        //i ovo je querry i da bi se izvrsio bilo koji querry mora da ima ovo err
        //kao povratnu vrednost save salje status operacije, a za ovaj status mozemo i mi sami napraviti objekat pa da saljemo error ili ok
        user.save((err, resp) => { 
            if(err) {
                console.log(err);
                res.status(400).json({"message":"error"}); //mozemo i ovo da stavimo da bude kao povratna vrednost
            }
            else res.json({"message":"ok"}); //mozemo i ovaki mi sami da napravimo objekat
        })
    }

    dodajRacunKupcu= (req: express.Request, res: express.Response) => {
        let brojlicnekarte = req.body.brojlkkupca;
        let racuni = req.body.racun;

        //                               ovaj deo ima kod update
        UserModel.updateOne({'brojlicnekarte' : brojlicnekarte}, {$push: {'racuni' : racuni}}, (err, resp) => {
            if(err) console.log(err)
            else{
                res.json({'message' : 'updated'})
            }
        })
    }
    dodajRacunPreduzecu= (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let racuni = req.body.racun;

        //                               ovaj deo ima kod update
        UserModel.updateOne({'username' : username,}, {$push: {'racunipreduzece' : racuni}}, (err, resp) => {
            if(err) console.log(err)
            else{
                res.json({'message' : 'updated'})
            }
        })
    }

    dodajRacunNaruciocu= (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let racuni = req.body.racun;

        //                               ovaj deo ima kod update
        UserModel.updateOne({'username' : username}, {$push: {'racuni' : racuni}}, (err, resp) => {
            if(err) console.log(err)
            else{
                res.json({'message' : 'updated'})
            }
        })
    }



    dodajNarucioce = (req: express.Request, res: express.Response) => {
        
        let username = req.body.username;
        let mojinarucioci = req.body.narucioci;

        UserModel.findOne({'username' : username}, (err, user) => {    
            if(err) console.log(err)          
            else{              
                if(user){ 
                    UserModel.updateOne({'username': user.username}, {$push: {'mojinarucioci' : mojinarucioci}}, (err, resp) =>{  //povratna vrednost status
                        if(err) console.log(err);
                        else{
                            res.json({'message':'ok'});
                        }
                    })
                }
               
                else{
                    res.json({'message':'error'})
                }
            }
        })

    }

    dodajArtikal = (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let artikli = req.body.artikal;

        //                               ovaj deo ima kod update
        UserModel.updateOne({'username' : username}, {$push: {'artikli' : artikli}}, (err, resp) => {
            if(err) console.log(err)
            else{
                res.json({'message' : 'updated'})
            }
        })
    }

    
    updateNarucilac = (req: express.Request, res: express.Response) => {
        
        let username = req.body.username;
        let narucilac = req.body.narucilac;
        let brojdanazaplacanje = req.body.brojdanazaplacanje;
        let procenatrabata = req.body.procenatrabata;
        UserModel.updateOne({'username':username},{$set: {'narucilac' : narucilac, 'brojdanazaplacanje' : brojdanazaplacanje, 'procenatrabata' : procenatrabata}}, (err, resp) => {
            if(err) console.log(err)
            else{
                res.json({'message' : 'updated'})
            }
        })

    }

    dohvatiSamoPreduzeca = (req: express.Request, res: express.Response) => {
        let tip = req.body.tip;
        UserModel.find({'tip' : tip}, (err, users)=>{  //find dohvata sve kao niz i to joj je i povratna vrednost
            if(err) console.log(err);
            else res.json(users);
        })

    }

    // searchKupac = (req: express.Request, res: express.Response) => {
    //     let searchparam = req.query.param;
    //     UserModel.find({'caption':{$regex: searchParam}}, (err, news) => {
    //         if(err) console.log(err);
    //         else res.json(news);
    //     })
    // }

    dohvatiPreduzeca = (req: express.Request, res: express.Response) => {
        
        UserModel.find({}, (err, users)=>{  //find dohvata sve kao niz i to joj je i povratna vrednost
            if(err) console.log(err);
            else res.json(users);
        })

    }

    prijavi =(req: express.Request, res: express.Response) => {
        
        let username = req.body.username;
        let prvi = req.body.prvi;
        let kategorijapreduzeca = req.body.kategorijapreduzeca;
        let sifradelatnosti = req.body.sifradelatnosti;
        let pdv = req.body.pdv;
        let ziroracuni = req.body.ziroracuni;
        let brojmagacina = req.body.brojmagacina;
        let magacini = req.body.magacini;
        let brojfiskalnihkasa = req.body.brojfiskalnihkasa;
        let kase = req.body.kase;

        UserModel.updateOne({"username": username},{$set: {'prvi':prvi,'kategorijapreduzeca' : kategorijapreduzeca, 'sifradelatnosti' : sifradelatnosti, 'pdv' : pdv, 'ziroracuni' : ziroracuni,
        'brojmagacina' : brojmagacina, 'magacini':magacini, 'brojfiskalnihkasa':brojfiskalnihkasa, 'kase' : kase}}, (err, resp) => {
            if(err) console.log(err)
            else{
                res.json({'message' : 'updated'})
            }
        })
    }


    dodajukategoriju = (req: express.Request, res: express.Response) => {
        let username = req.body.username;
        let artikli = req.body.artikli;

        //                               ovaj deo ima kod update
        UserModel.updateOne({'username' : username}, {$set: {'artikli' : artikli}}, (err, resp) => {
            if(err) console.log(err)
            else{
                res.json({'message' : 'updated'})
            }
        })
    }

    searchartikli = (req: express.Request, res: express.Response) => {
        let searchparam = req.query.param;
        UserModel.find({'nazivartikla' :{$regex: searchparam}}, (err, news) => {
            if(err) console.log(err);
            else res.json(news);
        })
    }
}