const {test,expect}=require("@playwright/test");
const {json} = require("node:stream/consumers");

var userid;
test("GET Request - API Testing",async ({request})=>{
const response=await request.get('https://reqres.in/api/users/2');
console.log(await response.json());
expect(response.status()).toBe(200);
})

test("POST Request",async ({request})=>{
    const response=await request.post('https://reqres.in/api/users',
        {
            data:{ "name":"lahari", "job":"QA Engineer" },
            header: { "Accept":"appication/json" }
            })
console.log(await response.json())
    expect(response.status()).toBe(201);
    var res=await response.json();
    userid=res.id;
})
test("Update Request",async ({request})=>{
    const response=await request.post('https://reqres.in/api/users'+userid,
        {
            data:{ "name":"lahari", "job":"QA Analyst" },
            header: { "Accept":"appication/json" }
        });
    console.log(await response.json())
    expect(response.status()).toBe(201);
})
test("delete Request",async ({request})=> {
    const response = await request.delete('https://reqres.in/api/users' + userid)
    expect(response.status()).toBe(204);
})