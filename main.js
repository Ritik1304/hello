const express = require('express')
const app = express()
const port = 3000

app.get('/about', (req, res) => {
    res.send('Hello World!')
})

const PORT = 4000; // change to desired port
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});



