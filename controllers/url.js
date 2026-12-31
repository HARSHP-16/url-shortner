const {nanoid} =require('nanoid');
const UrlModel = require('../models/url');

async function handleGenerateNewShortURL(req ,res) {
    const url  = req.body?.url;

    // check whether URL is provided
    if (typeof url !== "string" || !url.trim()){

    return res.status(400).json({
        error: 'url is required'
    });
    }
    // validate url 
    try {
        const parsedURL = new URL(url.trim());

        if (parsedURL.protocol !== "http:" && 
            parsedURL.protocol !== "https:"
        ){
            return rs.status(400).json({
                error: "only HTTP and HTTPS Urls are allowed"
            })
        }
    }catch (error)
    {
        return res.status(400).json({
            error:"invalid URL"
        });
    }

    


    const shortID = nanoid(8);

    await UrlModel.create({
        shortId: shortID,
        redirectURL: url.trim(),
        VisitHistory: [],
    });

    return res.status(201).json({
        id : shortID,
        shortURL: `${process.env.BASE_URL}/${shortID}`
    });
}

module.exports = {
    handleGenerateNewShortURL,
}