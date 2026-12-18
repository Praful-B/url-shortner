import {readFile} from 'node:fs/promises';
import 'dotenv/config';

const FILE_PATH : string = process.env.PROJECT_ROOT + "/src" + "/data" + "/words.txt";

let data = await readFile(FILE_PATH, "utf-8");
let words: Array<string> = [];

data.split("\n").forEach((line) => {
    words.push(line.slice(0, line.length - 1));
})


function createShortCode(){
    /*
           word.word.word
    * */
    let shortcode : string = "";
    shortcode += words[Math.floor(Math.random() * words.length)];
    shortcode += "."
    shortcode += words[Math.floor(Math.random() * words.length)];
    shortcode += "."
    shortcode += words[Math.floor(Math.random() * words.length)];

    return JSON.stringify(shortcode);
}

export default createShortCode;