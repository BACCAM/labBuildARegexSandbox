const regexPattern = document.getElementById("pattern");
const stringToTest = document.getElementById("test-string");
const testButton = document.getElementById("test-btn");
const testResult = document.getElementById("result");
const caseInsensitiveFlag = document.getElementById("i");
const globalFlag = document.getElementById("g");

function getFlags() {
  if(caseInsensitiveFlag.checked && globalFlag.checked) {
    return "ig";
  }
  if(caseInsensitiveFlag.checked) {
    return "i";
  }
  if(globalFlag.checked) {
    return "g";
  }else {
    return "";
  }
}

testButton.addEventListener("click", () => {
  const regexPatFinal = new RegExp(regexPattern.value, getFlags());
  let match = stringToTest.textContent.match(regexPatFinal);
  console.log(match)
  let replacedText = "";

  testResult.textContent = "";

  
  if (!match) {
    testResult.textContent = "no match";
    return;
  }

  if(getFlags() === "g" || getFlags() === "ig") {
    match = stringToTest.textContent.matchAll(regexPatFinal);
    const matchArr = Array.from(match);
    stringToTest.innerHTML = stringToTest.textContent.replace(regexPatFinal, '<span class="highlight">$&</span>');
    for(let i of matchArr) {
        testResult.textContent+= i[0] + ", ";
        console.log(i[0])
    }
    testResult.textContent = testResult.textContent.slice(0,-2)
    
  }else {
    testResult.textContent = stringToTest.innerHTML;
    replacedText = stringToTest.innerHTML.replace(regexPatFinal, `<span class="highlight">${match[0]}</span>`);
  stringToTest.innerHTML = replacedText;
  testResult.textContent = match[0];
  }

  if(match === null) {
    testResult.textContent = "no match";
  }
  
});
