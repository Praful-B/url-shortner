import mongoose from "mongoose";
import url from "./url.js";

const UserSchema = new mongoose.Schema({
    username: {type : String, required: true},
    email: {type : String, required: true},
    password: {type : String, required: true},
    ownedUrls: [{type : mongoose.Schema.Types.ObjectId, ref : "url"}],
});

export default mongoose.model("User", UserSchema);