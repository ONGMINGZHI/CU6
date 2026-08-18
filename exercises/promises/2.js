function step1() {
    let promise = new Promise((resolve,reject)=>{
        resolve(1);
    })}
function step2(value) {
    let promise = new Promise((resolve,reject)=>{
        resolve(value + 2);
    })}
function step3(value) {
    let promise = new Promise((resolve,reject)=>{
        resolve(value *3);
    })}

    step1()
        .then(value => console.log(value))
        

