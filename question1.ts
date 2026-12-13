function question1(input: string): boolean {
  let arr: string[] = [];

  for (let i = 0; i < input.length; i++) {
    let char = input[i];

    if (char === "(" || char === "[" || char === "{") {
      arr.push(char);
    } else if (char === ")") {
      if (arr.pop() !== "(") {
        return false;
      }
    } else if (char === "]") {
      if (arr.pop() !== "[") {
        return false;
      }
    } else if (char === "}") {
      if (arr.pop() !== "{") {
        return false;
      }
    } else {
      return false;
    }
  }

  if (arr.length === 0) {
    return true;
  } else {
    return false;
  }
}

function test(input: string, expected: boolean) {
  let result = question1(input);

  if (result === expected) {
    console.log(input + " : PASS");
  } else {
    console.log(input + " : FAIL");
  }
}

test("()", true);
test("([]]", false);
test("([{}])", true);
test("([[{}]]]", false);
test(")", false);
test("(]}])", false);
test("([)]", false);
test("{", false);
test("()()", true); 