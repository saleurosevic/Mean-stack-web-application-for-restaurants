const multer = require('multer');

module.exports.uploadImage = () => {
    const imageStorage = multer.diskStorage({
        destination: (req, file, cb) => { cb(null, 'public/images');},

        filename: (req, file, cb) => {cb(null, file.originalname) }
    });

    const imageFileFilter = (req,file,cb) => {
        if(!file.originalname.match(/\.(jpg|png)$/)){
            return cb(new Error('Los format slike'), false);
        }
        cb(null, true)
    };

    return multer({imageFileFilter, imageStorage})
}