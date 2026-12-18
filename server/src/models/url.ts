import mongoose from "mongoose";

const Url = new mongoose.Schema({
    shortCode : {type: String, required : true},
    longUrl: {type: String, required : true},
}, {timestamps : true});


export default mongoose.model("Url", Url);