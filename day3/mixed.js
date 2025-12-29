function getTruthyValues(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (arr[i]) {
      result.push(arr[i]);
    }
  }

  return result;
}

let mixedArray = [0, "", null, undefined, [], {}, false, "hello", 10];
console.log(getTruthyValues(mixedArray));
