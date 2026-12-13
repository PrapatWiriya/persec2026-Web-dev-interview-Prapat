function intToRoman(num: number): string {
  let result = "";

  let numbers = [1000, 900, 500, 400, 100, 90, 50, 40, 10, 9, 5, 4, 1];
  let romans = ["M", "CM", "D", "CD", "C", "XC", "L", "XL", "X", "IX", "V", "IV", "I"];

  for (let i = 0; i < numbers.length; i++) {
    while (num >= numbers[i]) {
      result = result + romans[i];
      num = num - numbers[i];
    }
  }

  return result;
}

function romanToInt(input: string): number {
  let numbers: number[] = [];
  let result = 0;

  for (let i = 0; i < input.length; i++) {
    if (input[i] === "I") {
      numbers.push(1);
    } else if (input[i] === "V") {
      numbers.push(5);
    } else if (input[i] === "X") {
      numbers.push(10);
    } else if (input[i] === "L") {
      numbers.push(50);
    } else if (input[i] === "C") {
      numbers.push(100);
    } else if (input[i] === "D") {
      numbers.push(500);
    } else if (input[i] === "M") {
      numbers.push(1000);
    }
  }

  for (let i = 0; i < numbers.length; i++) {
    if (i + 1 < numbers.length && numbers[i] < numbers[i + 1]) {
      result = result - numbers[i];
    } else {
      result = result + numbers[i];
    }
  }

  return result;
}
function testIntToRoman(input: number, expected: string) {
  let result = intToRoman(input);

  if (result === expected) {
    console.log(input + " : PASS");
  } else {
    console.log(input + " : FAIL");
  }
}

function testRomanToInt(input: string, expected: number) {
  let result = romanToInt(input);

  if (result === expected) {
    console.log(input + " : PASS");
  } else {
    console.log(input + " : FAIL");
  }
}

testIntToRoman(1989, "MCMLXXXIX");
testIntToRoman(2000, "MM");
testIntToRoman(68, "LXVIII");
testIntToRoman(109, "CIX");

testRomanToInt("MCMLXXXIX", 1989);
testRomanToInt("MM", 2000);
testRomanToInt("LXVIII", 68);
testRomanToInt("CIX", 109);