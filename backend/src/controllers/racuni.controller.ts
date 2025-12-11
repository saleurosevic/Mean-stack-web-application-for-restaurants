import * as express from 'express'
import RacuniModel from '../models/racuni'

export class RacuniController{
    dohvatiSveRacune =(req: express.Request, res: express.Response) => {
        
        RacuniModel.find({}, (err, news)=>{  //find dohvata sve kao niz i to joj je i povratna vrednost
            if(err) console.log(err);
            else res.json(news);
        })

    }

    dodajRacun=(req: express.Request, res: express.Response) => {
        
        let racun = new RacuniModel({
            nazivpreduzeca : req.body.nazivpreduzeca,
            iznos : req.body.iznos,
            pdv : req.body.pdv,
            artikli : req.body.artikli,
            datum : req.body.datum
        })

        racun.save((err, resp) => { 
            if(err) {
                console.log(err);
                res.status(400).json({"message":"error"}); //mozemo i ovo da stavimo da bude kao povratna vrednost
            }
            else res.json({"message":"ok"}); //mozemo i ovaki mi sami da napravimo objekat
        })

    }

    // nazivpreduzeca : nazivpreduzecaform,
    // iznos : iznosform,
    // pdv : pdvform,
    // artikli : artikliform,
    // datum : datumform
}