function fibs(num) {
    let arr = [0, 1];
    let a = 0, b = 1;

    if (num === 1) {
        arr.pop();
        return arr;
    } else if (num == 2) return arr;

    for (let i = 2; i < num; i++) {
        let total = a + b;
        a = b;
        b = total;
        arr.push(b);
    }

    return arr;
}

function fibsRec(num) {
    console.log("This was printed recursively");
    
    if (num == 1) return [0]; 
    if (num == 2) return [0, 1];
    
    let arr = fibsRec(num - 1);
    arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
    return arr
}

console.log(fibsRec(8));