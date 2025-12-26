const express = require('express');
const app = express();

app.use(express.static('public'));

app.get('/', function(req, res) {
    res.sendFile(__dirname + '/views/index.html')
})

app.get('/about.html', function(req, res){
    res.sendFile(__dirname + '/views/about.html')
})

app.get('/test', function(req, res){
    res.send('success')
})

app.listen(3000, function(){
    console.log('app is working!')
        console.log(__dirname + '/views/index.html')

})

