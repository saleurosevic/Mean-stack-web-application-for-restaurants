import express from 'express';
import { UserController } from '../controllers/user.controller';

const userRouter = express.Router(); //poseban ruter samo za korisnika

//ako neko posalje post zahtev za login rutu mi onda radimo sledece:
userRouter.route('/login').post(  //ako dodje ruta login zovi userControllera i njegovu metodu login sa prosledjenim ovim parametrima
    (req, res) => new UserController().login(req, res) //ovo req, res saljemo u http zahtevu
)

userRouter.route('/register').post(
    (req,res) => new UserController().register(req, res)
)
userRouter.route('/registerkupca').post(
    (req,res) => new UserController().registerkupca(req, res)
)

userRouter.route('/dohvatiSamoPreduzeca').post(
    (req,res) => new UserController().dohvatiSamoPreduzeca(req, res)
)

userRouter.route('/dodajRacunPreduzecu').post(
    (req,res) => new UserController().dodajRacunPreduzecu(req, res)
)

userRouter.route('/dodajRacunKupcu').post(
    (req,res) => new UserController().dodajRacunKupcu(req, res)
)
userRouter.route('/dodajRacunNaruciocu').post(
    (req,res) => new UserController().dodajRacunNaruciocu(req, res)
)
userRouter.route('/promenilozinku').post(
    (req,res) => new UserController().promenilozinku(req, res)
)

userRouter.route('/dodajukategoriju').post(
    (req,res) => new UserController().dodajukategoriju(req, res)
)

userRouter.route('/dodajArtikal').post(
    (req,res) => new UserController().dodajArtikal(req, res)
)

userRouter.route('/dohvatiPreduzeca').get(
    (req, res) => new UserController().dohvatiPreduzeca(req, res)
)

userRouter.route('/dodajNarucioce').post(
    (req,res) => new UserController().dodajNarucioce(req, res)
)

userRouter.route('/updateNarucilac').post(
    (req,res) => new UserController().updateNarucilac(req, res)
)

userRouter.route('/searchartikli').post(
    (req,res) => new UserController().searchartikli(req, res)
)


userRouter.route('/prijavi').post(
    (req,res) => new UserController().prijavi(req, res)
)
export default userRouter; 