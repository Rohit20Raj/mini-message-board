const express = require('express')
const path = require("node:path");

const app = express()

const assetsPath = path.join(__dirname, "public");
app.use(express.static(assetsPath));

app.set("views", path.join(__dirname, "views"));
app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));

const port = 3000;

const messages = [];

app.get('/', (req, res) => {
    res.render("index", { title: "Mini Messageboard", messages: messages });
})

app.get('/new', (req, res) => {
    res.render("form");
})

app.post('/new', (req, res) => {
    const authorName = req.body.authorName;
    const message = req.body.messageText;
    const date = new Date();
    const formattedDate = date.toLocaleDateString('en-US', {
        month: 'short',
        day: '2-digit',
        year: 'numeric'
    })

    if (authorName.trim().length > 0 && message.trim().length > 0) {
        const newMessage = {
            text: message,
            user: authorName,
            dateAdded: formattedDate
        }
        messages.push(newMessage);
    }

    res.redirect('/');
})

app.listen(port, () => {
    console.log(`Example app listening on port ${port}`)
})