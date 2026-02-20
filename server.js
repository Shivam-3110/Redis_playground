 const express = require('express');
 const axios = require('axios').default;
 const {client} = require('./client');
const app = express();

app.get('/',async(req, res)=>{
    const cacheValue = await client.get('todos:1');
    if(cacheValue){
        console.log('Cache hit');
        return res.json(JSON.parse(cacheValue));
    }
    const {data} = await axios.get('https://jsonplaceholder.typicode.com/todos/1');
    await client.set('todos:1', JSON.stringify(data));
    await client.expire('todos:1', 30);
    res.json(data);
})



const port = 3000;
  app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });