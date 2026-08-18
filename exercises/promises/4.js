async function asyncFunction() {
    try {
        let promise = new Promise (( resolve,reject)=>{
    setTimeout(() => {
        resolve(1);
    }, 1000);
})
promise
    .then(value =>{
        console.log(value) 
        return value + 2; 
    })
    .then(value =>{
        console.log(value) 
        return value *3; 
    })
    .then(value =>{
        console.log(value) 
    })
let result = await promise;
        console.log(result); 
    } catch (error) {
        
        console.log(error); 
    }


}

asyncFunction();
