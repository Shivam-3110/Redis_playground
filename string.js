const { client }= require("./client");

async function init(){
    const result = await client.get("user:1");
    console.log("Result ->" , result);

    await client.set('msg:5','hey from node js');
    const result2 = await client.get("msg:5");
    console.log("msg ->", result2);

    await client.expire("msg:5" , 5);
}
init();