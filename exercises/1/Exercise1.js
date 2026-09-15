//EXERCISE 1
// let delay = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve("done")
//     }, 2000)
// })

// delay
//  .then(value => console.log(value))
//  .catch(error => console.log(error))

//EXERCISE 2
// let promise = new Promise((resolve, reject) => {
//     setTimeout(() => {
//         resolve(1)
//     }, 1000)
// })

// promise
//     .then(value => {
//         console.log(value)
//         return value +2;
//     })
//     .then(value => {
//         console.log(value)
//         return value *3;
//     })
//     .then(value => {
//         console.log(value)
//     })

//EXERCISE 3
// function maybeFail(shouldFail){
//     let promise = new Promise((resolve, reject) => {
//         if (shouldFail){
//             reject("Failed")
//         }else{
//             resolve("OK")
//         }
//     })

//     promise
//         .then(value =>  console.log(value))
//         .catch(error => console.log(error))
// }

// maybeFail(true)
// maybeFail(false)

//EXERCISE 4
let promise = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve(1)
    }, 1000)

})
async function run() {
    try {
        let value = await promise;
        console.log(value);

        value = value + 2;
        console.log(value);

        value = value * 3;
        console.log(value);

        return value;
    } catch (error) {
        console.log(error);
    }
}

run();