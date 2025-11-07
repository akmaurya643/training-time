const promiseOne = new Promise(function (resolve, reject) {
    // Do an async task
    // DB calls, cryptography, network
    setTimeout(function () {
        console.log('Async task is complete')
        resolve()
    }, 1000)
})
promiseOne.then(function () {
    console.log('Promise consumed')
})



new Promise(function (resolve, reject) {
    setTimeout(function () {
        resolve()
        console.log("async task 2")
    }, 1000)
}).then(function () {
    console.log("Async 2 resolve")
})


const promiseThree = new Promise(function (resolve, reject) {
    setTimeout(function () {
        resolve({ userName: "Avnish Maurya", email: "akmaurya343@gmail.com" })
    }, 1000)
})
promiseThree.then(function (user) {
    console.log(user)
    console.log(user.userName)
})


const promiseFour = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = false
        if (!error) {
            resolve({ userName: "Alok Maurya", password: "12345" })
        } else {
            console.log("Error: Something went wrong")
        }
    }, 1000)
})

promiseFour.then((user) => {
    console.log(user)
    return user.userName
})
    .then((username) => {
        console.log(username)
    })
    .catch((error) => {
        console.log(error)
    }).finally(() => console.log("The promise is either resolved rejected"))



const promiseFive = new Promise(function (resolve, reject) {
    setTimeout(function () {
        let error = true
        if (!error) {
            resolve({ userName: "JavaScript", password: "12345" })
        } else {
            console.log("Error: JS went wrong")
        }
    }, 1000)
})

async function consumPromiseFive() {
    try {
        let response = await promiseFive
        console.log(response)
    } catch (error) {
        console.log(error)
    }
}
consumPromiseFive()



async function getAllUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users")
        let data = await response.json()
        console.log("Async await", data)
    } catch (error) {
        console.log("E:-", error)
    }
}
getAllUsers()



fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        console.log("then", data)
    }).catch((error) => console.log(error))
