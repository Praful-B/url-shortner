import express from 'express';
import 'dotenv/config';

const app = express();


app.get('/', (req, res) => {
    res.send({'message' : 'Hello, World!'});
}) 

app.listen(process.env.PORT, () => {
    console.log(`Listening on port: ${process.env.PORT}`);
});