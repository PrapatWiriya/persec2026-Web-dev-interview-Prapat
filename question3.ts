function autocomplete(
  search: string,
  items: string[],
  maxResult: number
): string[] {
  const keyword = search.toLowerCase();

  const startsWith: string[] = [];
  const includes: string[] = [];

  for (const item of items) {
    const text = item.toLowerCase();

    if (text.startsWith(keyword)) {
      startsWith.push(item);
    } else if (text.includes(keyword)) {
      includes.push(item);
    }
  }

  return [...startsWith, ...includes].slice(
    0,
    Math.max(0, maxResult)
  );
}

function testAutocomplete(
  search: string,
  items: string[],
  maxResult: number,
  expected: string[]
) {
  let result = autocomplete(search, items, maxResult);

  if (result.toString() === expected.toString()) {
    console.log(search + " : PASS");
  } else {
    console.log(search + " : FAIL");
  }
}

const items = ["Mother", "Think", "Worthy", "Apple", "Android"];

testAutocomplete("th", items, 2, ["Think", "Mother"]);
testAutocomplete("TH", items, 3, ["Think", "Mother", "Worthy"]);
testAutocomplete("app", items, 5, ["Apple"]);
testAutocomplete("xyz", items, 3, []);
testAutocomplete("th", items, 0, []);