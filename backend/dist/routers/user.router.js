"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const user_controller_1 = require("../controllers/user.controller");
const userRouter = express_1.default.Router(); //poseban ruter samo za korisnika
//ako neko posalje post zahtev za login rutu mi onda radimo sledece:
userRouter.route('/login').post(//ako dodje ruta login zovi userControllera i njegovu metodu login sa prosledjenim ovim parametrima
(req, res) => new user_controller_1.UserController().login(req, res) //ovo req, res saljemo u http zahtevu
);
userRouter.route('/register').post((req, res) => new user_controller_1.UserController().register(req, res));
userRouter.route('/registerkupca').post((req, res) => new user_controller_1.UserController().registerkupca(req, res));
userRouter.route('/dohvatiSamoPreduzeca').post((req, res) => new user_controller_1.UserController().dohvatiSamoPreduzeca(req, res));
userRouter.route('/dodajRacunPreduzecu').post((req, res) => new user_controller_1.UserController().dodajRacunPreduzecu(req, res));
userRouter.route('/dodajRacunKupcu').post((req, res) => new user_controller_1.UserController().dodajRacunKupcu(req, res));
userRouter.route('/dodajRacunNaruciocu').post((req, res) => new user_controller_1.UserController().dodajRacunNaruciocu(req, res));
userRouter.route('/promenilozinku').post((req, res) => new user_controller_1.UserController().promenilozinku(req, res));
userRouter.route('/dodajukategoriju').post((req, res) => new user_controller_1.UserController().dodajukategoriju(req, res));
userRouter.route('/dodajArtikal').post((req, res) => new user_controller_1.UserController().dodajArtikal(req, res));
userRouter.route('/dohvatiPreduzeca').get((req, res) => new user_controller_1.UserController().dohvatiPreduzeca(req, res));
userRouter.route('/dodajNarucioce').post((req, res) => new user_controller_1.UserController().dodajNarucioce(req, res));
userRouter.route('/updateNarucilac').post((req, res) => new user_controller_1.UserController().updateNarucilac(req, res));
userRouter.route('/searchartikli').post((req, res) => new user_controller_1.UserController().searchartikli(req, res));
userRouter.route('/prijavi').post((req, res) => new user_controller_1.UserController().prijavi(req, res));
exports.default = userRouter;
//# sourceMappingURL=user.router.js.map