function question5(num: number): number {
  const text = num.toString();
  const numbers = text.split("");

  numbers.sort((a, b) => {
    return Number(b) - Number(a);
  });

  const result = numbers.join("");

  return Number(result);
}

function test(input: number, expected: number) {
  let result = question5(input);

  if (result === expected) {
    console.log(input + " : PASS");
  } else {
    console.log(input + " : FAIL");
  }
}

test(3008, 8300);
test(1989, 9981);
test(2679, 9762);
test(9163, 9631);
test(1234, 4321);
test(0, 0);