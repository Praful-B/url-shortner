import express, {type Request, type Response} from 'express';
import User from "../models/user.js";
import {hashPassword, verifyPassword} from "../utils/authUtils.js";
import jwt from 'jsonwebtoken'

const router = express.Router();

router.post('/register', async (req: Request, res: Response) => {

    const {name, email, password} = req.body;
    if(!name || !email || !password || !password.length) {
        res.status(400).send({error: "missing details"});
    }

    const isUserExist = await User.findOne({email : email});
    if (isUserExist) {
        return res.status(409).json({error: "email already exists"});
    }
    const hashedPassword = await hashPassword(password);
    const newUser = {
        username: name,
        email: email,
        password: hashedPassword,
    }
    await User.create(newUser);
    res.status(201).json({success: "account created successfully"});
})

router.post('/login', async (req: Request, res: Response) => {
    const {username, email, password} = req.body;
    // the user can log in either using email or username
    let isEmailIdentifier: boolean = false;
    let isUsernameIdentifier: boolean = false;

    if (!username && email){
        isEmailIdentifier = true;
    } else if (username && !email) {
        isUsernameIdentifier = true;
    } else if (!username && !email){
        res.status(400).json({error: "missing email or username"});
    } else if (!username && !email && !password ) {
        res.status(400).json({error: "missing details"});
    }
    let currUser = null;
    if(isEmailIdentifier){
        currUser = await User.findOne({email : email});
    } else if(isUsernameIdentifier){
        currUser = await User.findOne({username : username});
    }

    if (!currUser) {
        return res.status(401).json({ error: "invalid credentials" });
    }

    const isPasswordMatching: boolean =  await verifyPassword(password, currUser.password);
    if (!isPasswordMatching) {
        return res.status(401).json({ error: "invalid credentials" });
    }
    const token = jwt.sign(
        {email: currUser.email},
        <string>process.env.JWT_SECRET,
        {expiresIn : '1h'}
    );
    res.json({token});

})
