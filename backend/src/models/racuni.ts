import mongoose from 'mongoose';

const Schema = mongoose.Schema;

let Racuni = new Schema({
    nazivpreduzeca:{
        type:String
    },
    iznos:{
        type:Number
    },
    pdv:{
        type:Number
    },
    artikli:{
        type: Array
    },
    datum: {
        type: Number
    }

})

export default mongoose.model('RacuniModel', Racuni, 'racuni');