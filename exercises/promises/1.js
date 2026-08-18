let delay = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve('done');
    }, 2000);
})
console.log(delay);