function fibs(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    let arr = [0, 1];

    for (let i = 1; i < n - 1; i++) {
        arr.push(arr[i - 1] + arr[i]);
    }

    return arr;
}

console.log(fibs(8));

function fibsrec(n) {
    if (n <= 0) return [];
    if (n === 1) return [0];
    if (n === 2) return [0, 1];

    const previous = fibsrec(n - 1);
    const nextFib = previous[previous.length - 1] + previous[previous.length - 2];

    return [...previous, nextFib];
}

console.log(fibsrec(8));