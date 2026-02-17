  // -------- FOR LOOP --------
  function runForLoop() {
    let outputDiv = document.getElementById("output");
    outputDiv.innerHTML = "";

    // for loop creates 5 boxes
    for (let i = 1; i <= 5; i++) {
      let newDiv = document.createElement("div");
      newDiv.className = "box";
      newDiv.textContent = "For Loop Item " + i;

      // Change CSS with JS
      newDiv.style.backgroundColor = "lightblue";

      outputDiv.appendChild(newDiv);
    }
  }

  // -------- WHILE LOOP --------
  function runWhileLoop() {
    let outputDiv = document.getElementById("output");
    outputDiv.innerHTML = "";

    let count = 1;

    // variable used to change CSS later
    let color;

    while (count <= 5) {
      let newDiv = document.createElement("div");
      newDiv.className = "box";
      newDiv.textContent = "While Loop Item " + count;

      // Change CSS based on variable value
      if (count % 2 === 0) {
        color = "lightgreen";
      } else {
        color = "lightcoral";
      }

      newDiv.style.backgroundColor = color;

      outputDiv.appendChild(newDiv);

      count++;
    }
  }