const promise1 = new Promise(((resolve, reject) => {
    try {
        setTimeout(() => {
            // console.log("Promise 1")
            resolve("Feeds resolved")
        }, 10)
    } catch (error) {
        reject("Err", error)
    }

}))
const promise2 = new Promise(((resolve, reject) => {
    try {
        setTimeout(() => {
            // console.log("Promise 2")
            resolve("Dashboard resolved")
        }, 2000)
    } catch (error) {
        reject("Err", error)
    }

}))
const promise3 = new Promise(((resolve, reject) => {
    try {
        setTimeout(() => {
            // console.log("Promise 3")
            reject("User profile rejected")
        }, 1000)
    } catch (error) {
        reject("Err", error)
    }

}))

async function promiseAll() {
    //   Promise.all rejects even when one of the promises is rejected. It will return the reason of the first promise that was rejected.
    try {
        const res = await Promise.all([promise1, promise2, promise3])
        console.log(res)
    } catch (error) {

        console.log(error)
    }

}
async function promiseAllSettled() {
    //   Promise.allSettled returns a promise that resolves after all of the given promises have either fulfilled or rejected, with an array of objects that each describe the outcome of each promise.
    try {
        const res = await Promise.allSettled([promise1, promise2, promise3])
        console.log(res)
    } catch (error) {

        console.log(error)
    }

}
promiseAll()
promiseAllSettled()
console.log("out side ")
/**

 * Here execution flow :When reject induce at Promise 3 
 * Promise 1
 * Promise 3
 * Promise 2
 * 
 * reject 
 * Here execution flow :all fullfill
 * Promise 1
 * Promise 3
 * Promise 2
 * [ 'Feeds resolved', 'Dashboard resolved', 'User profile rejected' ]
 */
const p1 = new Promise((resolve) => {
  setTimeout(() => {
    console.log("A");
    resolve("Apple");
  }, 3000);
});

const p2 = new Promise((resolve, reject) => {
  setTimeout(() => {
    console.log("B");
    reject("Banana failed");
  }, 1000);
});

const p3 = new Promise((resolve) => {
  setTimeout(() => {
    console.log("C");
    resolve("Cherry");
  }, 2000);
});

Promise.allSettled([p1, p2, p3])
  .then((results) => {
    console.log("Results:", results);
  })
  .catch((error) => {
    console.log("Error:", error);
  });

console.log("Started");