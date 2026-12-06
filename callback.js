function onSuccess() {
    console.log("Prime number .");
}

function onError() {
    console.log("error , number is not prime.");
}

function onFinish() {
    console.log("ProcessCompleted");
}

function CheckPrime(num) {
    if (num <= 1) {
        return false;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            return false;
        }
    }

    return true;
}

function main(input, cb1, cb2, cb3) {

    let count = 0;
    

}