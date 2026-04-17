function checkAnswer() {
  let options = document.getElementsByName("q1");
  let selectedValue = "";

  for (let i = 0; i < options.length; i++) {
    if (options[i].checked) {
      selectedValue = options[i].value;
    }
  }

  let result = document.getElementById("result");

  if (selectedValue === "4") {
    result.innerHTML = " Correct!";
  } else {
    result.innerHTML = " Wrong answer!";
  }
}