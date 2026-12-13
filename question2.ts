function sortStringArray(items: string[]): string[] {
  let result: string[] = [];

  for (let i = 0; i < items.length; i++) {
    result.push(items[i]);
  }

  result.sort((a, b) => {
    return a.localeCompare(b, "en", { numeric: true });
  });

  return result;
}

function testSortStringArray(input: string[], expected: string[]) {
  let result = sortStringArray(input);

  if (result.toString() === expected.toString()) {
    console.log(input + " : PASS");
  } else {
    console.log(input + " : FAIL");
  }
}

testSortStringArray(
  ["TH19", "SG20", "TH2"],
  ["SG20", "TH2", "TH19"]
);

testSortStringArray(
  ["TH10", "TH3Netflix", "TH1", "TH7"],
  ["TH1", "TH3Netflix", "TH7", "TH10"]
);

testSortStringArray(
  ["TH19", "TH2", "TH1"],
  ["TH1", "TH2", "TH19"]
);