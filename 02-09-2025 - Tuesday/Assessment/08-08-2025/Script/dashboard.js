document.addEventListener('DOMContentLoaded', async function () 
{
  sessionStorage.setItem("isEditCall",false);

  const searchItems = JSON.parse(localStorage.getItem('SearchItems'));

  if (searchItems) {
      $("#name-search").val(searchItems.name);
      $("#mail-search").val(searchItems.email);
      $("#department-search").val(searchItems.department);
      $("#date-search").val(searchItems.joiningDate);
      $("#salary-search").val(searchItems.salary);
      
      searchKeywords={...searchItems};
  }
  employeesAndDepartment().then(()=>
      {
        applyFilters();
      });

})

let allEmployees = [];
let departmentArray=[];
let filteredArray=[];

async function employeesAndDepartment() {
// Fetch department data
    const deptResponse = await fetch(DEPARTMENT_ENDPOINT);
    const departments = await deptResponse.json();
    departmentArray = Object.fromEntries(departments.map(d => [d.id,d.name]));

// populate department data
    const deptSelect = $("#department-search");
    deptSelect.empty();
    deptSelect.append(`<option value="">All Departments</option>`);
    departments.forEach(d => {
      deptSelect.append(`<option value="${d.name}">${d.name}</option>`);
    });

// Fetch employee data
    const response = await fetch(EMPLOYEE_ENDPOINT, { method: "GET" });
    const data = await response.json();
    allEmployees=data;

    filteredArray=allEmployees;
}




/* Fetch and Display employees */
async function FetchEmployeeDetails(inputArray) {
  try {
    if (inputArray.length === 0) {
      const errorMessage = $(`
        <tr>
            <td colspan="7">
              <div class=" w-100" id="toast-content" >
                <div class=" justify-content-center">
                  <h1 class="text-center">No data</h1>
                </div>
                <div class=" text-danger">
                  <h2>No employee found</h2>
                </div>
              </div>
            </td>
          </tr>
        `);

       $("#t-body").empty().append(errorMessage);


      return;
    }

    // empty the table body - remove already present data
    const table = $("#t-body");
    table.empty();

    inputArray.forEach((item) => {
      const tr = $("<tr></tr>");
      tr.append(
        $("<td></td>").text(item.name),
        $("<td></td>").text(item.email),
        $("<td></td>").text(departmentArray[ item.dept]),
        $("<td></td>").text(item.joiningDate || item.joinDate || ""),
        $("<td></td>").text(item.salary),
        $("<td></td>").append(
          $("<button></button>", { type: "button" })
            .text("Edit")
            .addClass("btn btn-warning px-4 py-2")
            .click((e)=> onEditClick(item,e))
        ),
        $("<td></td>").append(
          $("<button></button>", { type: "button" })
            .text("Delete")
            .addClass("btn btn-danger text-white px-4 py-2")
            .click( (e)  => deleteEmployee(item.id,e)
            )
        )
      );
      table.append(tr);
    });
  } catch (error) {
    console.error("Fetch error:", error);
  }
}


/* Delete employee */
async function deleteEmployee(employeeId,e) {
  e.preventDefault();
  try 
  {
    const response = await fetch(`${EMPLOYEE_ENDPOINT}/${employeeId}`, {
      method: "DELETE",
    });
    if (!response.ok) {
      throw new Error(`Failed to Delete. Status: ${response.status}`);
    }
    applyFilters();
  } 
  catch (error) {
    console.error(error);
  }
}


/* Edit click function */
function onEditClick(item,event)
{
    
    event.preventDefault();
    sessionStorage.setItem("employeeUpdateData", JSON.stringify(item));
    sessionStorage.setItem("isEditCall",true);
    window.location.href = "../Pages/employee-page.html";
}


/* Add employee */
const addEmployeeButton = $("#ad-emp");

addEmployeeButton.click(function () {
  window.location.href = "../Pages/employee-page.html";
});



/* Search and Sorting codes */

var searchKeywords = { name:"", email:"", department:"", joiningDate:"", salary:""  }

/* SEARCH */
// Name - search
$("#name-search").on("input",
  function()
  {
    updateSearch("name",this.value);
  }
);


// Mail - search
$("#mail-search").on("input",
  function()
  {
    updateSearch("email", this.value);
  }
);

// Department Name - search
$("#department-search").on("change",
  function()
  {
    updateSearch("department", this.value);
  }
);


// Date - search
$("#date-search").on("input",
  function()
  {
    updateSearch("joiningDate",this.value)
  }
);

// Salary - search
$("#salary-search").on("input",
  function()
  {
    updateSearch("salary", this.value);
  }
);


$("#clearSearch").click(()=>
{
  clearSearch();
}
  
);


// Clear all search field
function clearSearch()
{
    searchKeywords = { name:"", email:"", department:"", joiningDate:"", salary:""  }

    $("#name-search").val("");
  
    $("#mail-search").val("");

    $("#department-search").val("");

    $("#date-search").val("");

    $("#salary-search").val("");

    localStorage.setItem("SearchItems",JSON.stringify(searchKeywords));

    FetchEmployeeDetails(allEmployees);
}


/* SORTING */

// Sort Button
let sortBy = "default";

$("#sortButton").click( function()
{
  console.log("CLick");
  sortBy = $("#sortChoice").val();

  applyFilters();
} );


// Clear sort button
$("#clearSort").click(
  function()
  {
  $("#sortChoice").val("default");
  sortByDefault();
  }
)


/* SORT FUNCTIONS */

// Sort by Default 
function sortByDefault() {
  FetchEmployeeDetails(filteredArray);
}

// Sort by Name
function sortByName() {
  const sortedEmployees = [...filteredArray].sort((x, y) => 
    x.name.localeCompare(y.name) 
  );
  FetchEmployeeDetails(sortedEmployees);
}

// Sort by Email
function sortByEmail() {
  const sortedEmployees = [...filteredArray].sort((x, y) => 
    x.email.localeCompare(y.email)
  );
  FetchEmployeeDetails(sortedEmployees);
}

// Sort by Department name
function sortByDepartment() {
  const sortedEmployees = [...filteredArray].sort((x, y) => 
    departmentArray[x.dept].localeCompare(departmentArray[y.dept])
  );
  FetchEmployeeDetails(sortedEmployees);
}

// Sort by Joining Date
function sortByJoiningDate() {
  const sortedEmployees = [...filteredArray].sort((x, y) => 
    new Date(x.joinDate) - new Date(y.joinDate)
  );
  FetchEmployeeDetails(sortedEmployees);
}

// Sort by Salary
function sortBySalary() {
  const sortedEmployees = [...filteredArray].sort((x, y) => 
    Number(x.salary) - Number(y.salary)
  );
  FetchEmployeeDetails(sortedEmployees);
}



function applyFilters() {
  let filtered = [...allEmployees]; 

  if (searchKeywords.name.trim() !== "") {
    filtered = filtered.filter(emp => 
      emp.name.toLowerCase().includes(searchKeywords.name.toLowerCase())
    );
  }

  if (searchKeywords.email.trim() !== "") {
    filtered = filtered.filter(emp => 
      emp.email.toLowerCase().includes(searchKeywords.email.toLowerCase())
    );
  }

  if (searchKeywords.department.trim() !== "") {
    const filteredDepts = Object.entries(departmentArray).filter(([id, name]) =>
      name.toLowerCase().includes(searchKeywords.department.toLowerCase())
    );
    const deptIds = filteredDepts.map(([id]) => id);
    filtered = filtered.filter(emp => deptIds.includes(emp.dept));
  }

  if (searchKeywords.joiningDate.trim() !== "") {
    filtered = filtered.filter(emp => 
      (emp.joinDate || emp.joiningDate || "")
      .toLowerCase()
      .includes(searchKeywords.joiningDate.toLowerCase())
    );
  }

  if (searchKeywords.salary.trim() !== "") {
    const salaryVal = Number(searchKeywords.salary);
    if (!isNaN(salaryVal)) {
      filtered = filtered.filter(emp => Number(emp.salary) === salaryVal);
    }
  }
  
  filteredArray=filtered;

  switch(sortBy)
  {
    case "default":
      sortByDefault();
      break;

    case "name":
      sortByName();
      break;

    case "email":
      sortByEmail();
      break;

    case "department":
      sortByDepartment();
      break;

    case "joiningDate":
      sortByJoiningDate();
      break;

    case "salary":
      sortBySalary();
      break;

    default:
      console.log("Invalid Choice");
      break;
     
  }
  // FetchEmployeeDetails(filtered);
}


// Update search keywords and localStorage
function updateSearch(key, value) {
  searchKeywords[key] = value;
  localStorage.setItem("SearchItems", JSON.stringify(searchKeywords));
  applyFilters();
}