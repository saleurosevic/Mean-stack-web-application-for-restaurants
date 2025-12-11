"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const Schema = mongoose_1.default.Schema;
let Racuni = new Schema({
    nazivpreduzeca: {
        type: String
    },
    iznos: {
        type: Number
    },
    pdv: {
        type: Number
    },
    artikli: {
        type: Array
    },
    datum: {
        type: Number
    }
});
exports.default = mongoose_1.default.model('RacuniModel', Racuni, 'racuni');
//# sourceMappingURL=racuni.js.map