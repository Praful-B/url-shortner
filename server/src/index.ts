import express from 'express';
import 'dotenv/config';

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static("public"));

app.get('/', (req, res) => {
    res.send({'message' : 'Hello, World!'});
}) 

app.listen(process.env.PORT, () => {
    console.log(`Listening on port: ${process.env.PORT}`);
});