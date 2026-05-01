const express = require('express');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/public', (req, res) => {
    try {
        const { name } = req.query;
        if (name) {
            return res.status(200).json({ "Message": `Hello ${name}` })
        }
        return res.status(200).json({ "Message": `Hello Developer` });
    } catch (error) {
        console.error("Error in public Route!!");
        res.status(500).json({ "Message": "Internal Server Error" });
    }
});

// const authMiddleware = (req, res, next) => {
//     const authHeader = req.headers('authorization');
//     if (authHeader === 'admin123') {
//         next();
//     } else {
//         return res.status(403).json({ "Message": "Access Denied" });
//     }
// }

app.use((req, res, next) => {
    if (req.headers.authorization != 'admin123') {
        return res.status(403).json({ "Message": "Access Denied" });
    }
    next();
});

app.get('/private', (req, res) => {
    try {
        const { name } = req.query;
        if (name) {
            return res.status(200).json({ "Message": `Hello ${name}` })
        }
        return res.status(200).json({ "Message": `Hello Developer` });
    } catch (error) {
        console.error("Error in public Route!!");
        res.status(500).json({ "Message": "Internal Server Error" });
    }
});

app.listen(PORT, () => {
    console.log(`App is running on http://localhost:${PORT}`)
})