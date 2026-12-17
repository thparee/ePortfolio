const demoButton = document.querySelector("#demoButton");
const demoMessage = document.querySelector("#demoMessage");

if (demoButton && demoMessage) {
  demoButton.addEventListener("click", function () {
    demoMessage.textContent =
      "The button was clicked! JavaScript changed this text without reloading the page.";
  });
}

const greetButton = document.querySelector("#greetButton");
const nameInput = document.querySelector("#nameInput");
const greeting = document.querySelector("#greeting");

if (greetButton && nameInput && greeting) {
  greetButton.addEventListener("click", function () {
    const enteredName = nameInput.value.trim();

    if (enteredName === "") {
      greeting.textContent = "Please enter your name first.";
    } else {
      greeting.textContent = `Hello, ${enteredName}! Welcome to my portfolio.`;
    }
  });
}

// ---- Full stack page: simulated request through front end, back end and database
const bookingButton = document.querySelector("#bookingButton");
const bookingName = document.querySelector("#bookingName");
const flowStatus = document.querySelector("#flowStatus");
const dbRows = document.querySelector("#dbRows");
const flowSteps = document.querySelectorAll("#flowSteps .workflow-step");

if (bookingButton && bookingName && flowStatus && dbRows) {
  const database = [];

  function fakeServer(name) {
    if (name.length < 2) {
      return { status: 400, message: "Back end: name is too short, request rejected." };
    }
    database.push({ id: database.length + 1, name: name });
    return { status: 201, message: "Database: booking saved. Back end sent a 201 response." };
  }

  function highlight(index) {
    flowSteps.forEach(function (step, i) {
      step.classList.toggle("is-active", i === index);
    });
  }

  function wait(ms) {
    return new Promise(function (resolve) { setTimeout(resolve, ms); });
  }

  function showDatabase() {
    dbRows.textContent = "";
    database.forEach(function (record) {
      const row = document.createElement("tr");
      const idCell = document.createElement("td");
      const nameCell = document.createElement("td");
      idCell.textContent = record.id;
      nameCell.textContent = record.name;
      row.append(idCell, nameCell);
      dbRows.append(row);
    });
  }

  bookingButton.addEventListener("click", async function () {
    const name = bookingName.value.trim();

    if (name === "") {
      flowStatus.textContent = "Front end: please enter a name before sending.";
      return;
    }

    bookingButton.disabled = true;

    highlight(0);
    flowStatus.textContent = "Front end: request sent...";
    await wait(700);

    highlight(1);
    flowStatus.textContent = "Back end: checking the request...";
    await wait(700);

    const response = fakeServer(name);

    if (response.status === 201) {
      highlight(2);
      showDatabase();
    }
    flowStatus.textContent = response.message;

    await wait(700);
    highlight(-1);
    bookingButton.disabled = false;
  });
}
