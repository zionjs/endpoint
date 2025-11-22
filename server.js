const express = require("express")
const app = express()
const PORT = 3000

app.get("/fakecomment", (req, res) => {
    const text = req.query.text || "😂😂😂😂"
    const username = req.query.user || "citrautami390"
    const time = req.query.time || "19 jam"

    const html = `
    <!doctype html>
    <html lang="id">
    <head>
      <meta charset="utf-8">
      <meta name="viewport" content="width=device-width, initial-scale=1">
      <title>Fake Comment</title>
      <style>
        body { background:#111; color:white; font-family:Inter; padding:20px; }
        .comment { background:#1a1a1e; padding:14px; border-radius:12px; display:flex; gap:12px; max-width:400px; }
        .avatar img { width:44px; height:44px; border-radius:50%; }
        .user { font-weight:600; }
        .time { color:#aaa; font-size:13px; }
        .message { margin-top:6px; font-size:15px; }
      </style>
    </head>
    <body>
      <div class="comment">
        <div class="avatar">
          <img src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=400" />
        </div>
        <div>
          <div class="user">${username}</div>
          <div class="time">${time}</div>
          <div class="message">${text}</div>
        </div>
      </div>
    </body>
    </html>
    `

    res.send(html)
})

app.listen(PORT, () => console.log("Server running on port " + PORT))