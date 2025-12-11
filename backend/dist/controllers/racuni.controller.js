"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RacuniController = void 0;
const racuni_1 = __importDefault(require("../models/racuni"));
class RacuniController {
    constructor() {
        this.dohvatiSveRacune = (req, res) => {
            racuni_1.default.find({}, (err, news) => {
                if (err)
                    console.log(err);
                else
                    res.json(news);
            });
        };
        this.dodajRacun = (req, res) => {
            let racun = new racuni_1.default({
                nazivpreduzeca: req.body.nazivpreduzeca,
                iznos: req.body.iznos,
                pdv: req.body.pdv,
                artikli: req.body.artikli,
                datum: req.body.datum
            });
            racun.save((err, resp) => {
                if (err) {
                    console.log(err);
                    res.status(400).json({ "message": "error" }); //mozemo i ovo da stavimo da bude kao povratna vrednost
                }
                else
                    res.json({ "message": "ok" }); //mozemo i ovaki mi sami da napravimo objekat
            });
        };
        // nazivpreduzeca : nazivpreduzecaform,
        // iznos : iznosform,
        // pdv : pdvform,
        // artikli : artikliform,
        // datum : datumform
    }
}
exports.RacuniController = RacuniController;
//# sourceMappingURL=racuni.controller.js.map