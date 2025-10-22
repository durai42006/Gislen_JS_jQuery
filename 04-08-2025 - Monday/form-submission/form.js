// Cancel the page refresh while submitting
$("form").submit(function (e) {
  //   e.preventDefault();
});

// action for button click
$("#btn").click(function (e) {
  const name = $("input[type=text]").val();
  const email = $("input[type=email]").val();
  const password = $("input[type=password]").val();

  console.log(`Name : ${name}`);
  console.log(`Email : ${email}`);
  console.log(`Password : ${password}`);

  const data = {
    name: `${name}`,
    email: `${email}`,
    password: `${password}`,
  };

  $.post(
    "http://localhost:3000/user-credentials",
    JSON.stringify(data),
    function () {
      console.log("successfully inserted");
      const h3 = (document.createElement("h3").innerText =
        "Successfully inserted !");
      $("#display").append(h3);
    }
  );
});

// $("#get-details").click(function () {
//   // Clear previous content (optional)
//   $("#output").empty();

//   // Perform GET request
//   $.get("http://localhost:3000/user-credentials", function (details){
//     console.log("Worked !");
//   });

// });

//    $.ajax({
//     url: "http://localhost:3000/user-credentials",
//     method: "POST",
//     data: JSON.stringify(data),
//     contentType: "application/json",
//     success: function () {
//       const h3 = $("<h3>").text("Successfully inserted!");
//       $('#display').append(h3);
//     },
//     error: function (err) {
//       console.error("Error:", err);
//     }
//   });

let isDataFetched = false;
let tableCreated = null;

$("#get-details").click(function () {
  // table.appendChild(tr);

  if (isDataFetched) {
    if (tableCreated.style.display === "none") {
      tableCreated.style.display = "table";
    } else {
      tableCreated.style.display = "none";
    }
    return;
  }

  $.get("http://localhost:3000/user-credentials", function (details) {
    const table = document.createElement("table");

    tableCreated = table;

    const tr = document.createElement("tr");
    const th1 = document.createElement("th");
    th1.innerText = `NAME`;
    const th2 = document.createElement("th");
    th2.innerText = `EMAIL`;
    const th3 = document.createElement("th");
    th3.innerText = `PASSWORD`;
    tr.appendChild(th1);
    tr.appendChild(th2);
    tr.appendChild(th3);

    table.appendChild(tr);

    details.forEach((item) => {
      if (!item.name == "" && !item.email == "" && !item.password == "") {
        const tr1 = document.createElement("tr");
        const td1 = document.createElement("td");
        td1.innerText = `${item.name}`;
        const td2 = document.createElement("td");
        td2.innerText = `${item.email}`;
        const td3 = document.createElement("td");
        td3.innerText = `${item.password}`;

        tr1.appendChild(td1);
        tr1.appendChild(td2);
        tr1.appendChild(td3);

        table.classList.add("border-table");
        td1.classList.add("border-table");
        td2.classList.add("border-table");
        td3.classList.add("border-table");

        td1.style.padding = 10 + "px";
        td2.style.padding = 10 + "px";
        td3.style.padding = 10 + "px";

        table.appendChild(tr1);
      }
    });

    th1.classList.add("border-table");
    th2.classList.add("border-table");
    th3.classList.add("border-table");

    document.getElementById("output").appendChild(table);
    isDataFetched = true;
    console.log("All details fetched successfully");
  });
});
