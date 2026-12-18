/*
*  CRUD ->
*       CREATE: create a short code and assign it to a long url
*       READ: get the long url -> redirection from short code
*       UPDATE: update the long url
*       DELETE: delete key value pair
* */

import express, {type Express, type Request, type Response} from "express";

const router = express.Router();

router.post('/', (req: Request, res : Response) => {
    // Create a short url

});
router.get('/:shortcode', (req: Request, res : Response) => {
    const shortcode = req.params.shortcode;

});
router.put('/', (req: Request, res : Response) => {});
router.delete('/:', (req: Request, res : Response) => {});