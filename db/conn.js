const mongoose = require('mongoose');

mongoose.set('sanitizeFilter', true);

async function main(){
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/getapet')
    console.log('Connect to Mongoose server')
}

main().catch((err) => console.log(err))

module.exports = mongoose

