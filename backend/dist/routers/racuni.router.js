"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const racuni_controller_1 = require("../controllers/racuni.controller");
const racuniRouter = express_1.default.Router();
racuniRouter.route('/dohvatiSveRacune').get((req, res) => new racuni_controller_1.RacuniController().dohvatiSveRacune(req, res));
racuniRouter.route('/dodajRacun').post((req, res) => new racuni_controller_1.RacuniController().dodajRacun(req, res));
exports.default = racuniRouter;
//# sourceMappingURL=racuni.router.js.map