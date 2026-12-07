function onSuccess() {
    console.log("Prime number.");
}

function onError() {
    console.log("Error, number is not prime.");
}

function onFinish() {
    console.log("Process Completed");
}

function CheckPrime(num, successCallback, errorCallback) {
    if (num <= 1) {
        errorCallback();
        return;
    }

    for (let i = 2; i <= Math.sqrt(num); i++) {
        if (num % i === 0) {
            errorCallback();
            return;
        }
    }

    successCallback();
}

function main(input, callback1, callback2, callback3) {
    let count = 0;

    const id = setInterval(() => {
        count++;

        console.log("Checking number: " + input);
        console.log("Attempt: " + count);

        CheckPrime(input, callback1, callback2);

        if (count === 15) {
            clearInterval(id);

            setTimeout(() => {
                callback3();
            }, 7000);
        }
    }, 10000);
}

main(13, onSuccess, onError, onFinish);