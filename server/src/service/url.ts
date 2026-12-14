import {readFile} from 'node:fs/promises';
import 'dotenv/config';

const FILE_PATH = process.env.PROJECT_ROOT + "/src" + "/data" + "/words.txt";
async function createShortCode(){
 /*
        word.word.word
 * */

    const data = await readFile(FILE_PATH, "utf-8");
    let words : Array<string> = []
    data.split("\n").forEach(line => {
        words.push(line);
    })
    let shortcode : string = "";

}

createShortCode();