function mergeSort(arr) {
    if (arr.length === 0) return;
    if (arr.length === 1) return arr;
    
    let half = Math.floor(arr.length / 2);
    
    const leftHalf = arr.slice(0, half);
    const rightHalf = arr.slice(half);
    
    const sortedLeft = mergeSort(leftHalf);
    const sortedRight = mergeSort(rightHalf);

    return merge(sortedLeft, sortedRight);
}

function merge(left, right) {
    let sortedArr = [];
    let i = 0, j = 0;

    // compare elements from both sides
    while (i < left.length && j < right.length) {
        if (left[i] < right[j]) {
            sortedArr.push(left[i]);
            i++;
        } else {
            sortedArr.push(right[j]);
            j++;
        }
    }

    // add leftover elements
    return sortedArr.concat(left.slice(i).concat(right.slice(j)));
}

console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));