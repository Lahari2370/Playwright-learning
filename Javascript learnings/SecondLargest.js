let arr=[75,82,86,64,98];
let result=[...new Set(arr)]
result.sort((a,b)=>b-a);
console.log(result[1]);