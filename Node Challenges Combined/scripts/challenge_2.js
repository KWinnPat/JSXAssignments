function challengeTwo() {
  const all = document.querySelectorAll("*");
  all.forEach((element, index) => {
    console.log(index + 1, ": ", element.tagName);
  });

  console.log("SPAN tags:");
  const span = [];
  all.forEach((element, index) => {
    if (element.tagName === "SPAN") {
      span.push(index + 1);
    }
  });
  console.log(span);
}

challengeTwo();
