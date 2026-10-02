const mongoose = require('mongoose');
const initData = require("./data.js");
const Listing = require("../models/listing.js");

// connection with mongoose database.
main()
.then(() => {
    console.log("sucessfully connected with database");
})
.catch((err) => {
    console.log(err);
});

async function main() {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");
}


let initDB = async () => {
    await Listing.deleteMany({});
    initData.data = initData.data.map((obj) => ({
       ...obj,
       owner: "6abbee2afed8059139932b20",
       
    }));
    await Listing.insertMany(initData.data);
    console.log("data was saved");
};

initDB();  //calling the function.
