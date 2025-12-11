import express from 'express';
import { RacuniController } from '../controllers/racuni.controller';
const racuniRouter = express.Router();

racuniRouter.route('/dohvatiSveRacune').get(
    (req, res) => new RacuniController().dohvatiSveRacune(req, res)
)

racuniRouter.route('/dodajRacun').post(
    (req, res) => new RacuniController().dodajRacun(req, res)
)
export default racuniRouter;