function tribonacci(signature: number[], n: number): number[] {
  const result: number[] = [];

  if (n <= 0) {
    return result;
  }

  for (let i = 0; i < signature.length && i < n; i++) {
    result.push(signature[i]);
  }

  while (result.length < n) {
    let sum = 0;

    for (let i = result.length - 3; i < result.length; i++) {
      if (i >= 0) {
        sum = sum + result[i];
      }
    }

    result.push(sum);
  }

  return result;
}
function test(input: number[], n: number, expected: number[]) {
  let result = tribonacci(input, n);
  let isPass = true;

  if (result.length !== expected.length) {
    isPass = false;
  } else {
    for (let i = 0; i < result.length; i++) {
      if (result[i] !== expected[i]) {
        isPass = false;
        break;
      }
    }
  }

  if (isPass === true) {
    console.log(input + " : PASS");
  } else {
    console.log(input + " : FAIL");
  }
}

test([1, 3, 5], 5, [1, 3, 5, 9, 17]);
test([2, 2, 2], 3, [2, 2, 2]);
test([10, 10, 10], 4, [10, 10, 10, 30]);
test([1, 2, 3], 2, [1, 2]);
test([1, 2], 5, [1, 2, 3, 6, 11]);
test([1], 5, [1, 1, 2, 4, 7]);
test([], 5, [0, 0, 0, 0, 0]);
test([1, 2, 3], 0, []);