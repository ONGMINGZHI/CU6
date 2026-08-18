async function asyncFunction() {
    let promise1 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('Promise 1 resolved');
        }, 2000);
    });

    let promise2 = new Promise((resolve, reject) => {
        setTimeout(() => {
            resolve('Promise 2 resolved');
        }, 1000);
    });

    // The "await" keyword can be used multiple times in an async function
    let result1 = await promise1;
    let result2 = await promise2;

    console.log(result1); // 'Promise 1 resolved'
    console.log(result2); // 'Promise 2 resolved'

    //This way, both promises have to be resolved
    let results = await([promise1,promise2])

    console.log(results)
}

asyncFunction();