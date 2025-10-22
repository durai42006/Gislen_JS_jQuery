document.addEventListener('DOMContentLoaded', async function () {
  sessionStorage.setItem("isDepartmentEditCall",false);
});

let referredIds =[];
let departmentCodes=[];

async function fetchEmployeeDepartments() {

  const response = await fetch(EMPLOYEE_ENDPOINT, { method: "GET" });
  const data = await response.json();
  
   referredIds = [];

  data.forEach((item)=>{
    referredIds.push(item.dept);
  })

}

fetchEmployeeDepartments();

/* Validations */
// Name validation
function nameValidation(departmentName) 
{
  if (departmentName.length < 3 || departmentName.length>30) {
    $("#div-name").addClass("is-invalid");
    $("#dept-name").addClass("is-invalid");
    return false;
  }

  else {
    $("#div-name").removeClass("is-invalid");
    $("#dept-name").removeClass("is-invalid");
    $("#dept-name").addClass("is-valid");
    return true;
  }
}

// Department Code validation
function codeValidation(departmentCode) 
{
  if (departmentCode.length < 2 || departmentCode.length>6) {
    $("#div-code").addClass("is-invalid");
    $("#dept-code").addClass("is-invalid");
    return false;
  } 

  else if(departmentCodes.includes(departmentCode))
  {
    alert("Department Code must be unique !");
    return false;
  }

  else {
    $("#div-code").removeClass("is-invalid");
    $("#dept-code").removeClass("is-invalid");
    $("#dept-code").addClass("is-valid");
    return true;
  }
}



// fetch and display Departments
async function fetchDepartmentData() 
{
  try
  {
    const response =  await fetch(`${DEPARTMENT_ENDPOINT}`, { method: "GET",});
   if(!response.ok)
   {
      console.log("Department Fetch failed");
      return;
   }
    const data = await response.json();
      if (data.length == 0) {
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

      } 
      else {
        const table = $("#t-body");
        table.empty();

        departmentCodes=[]; // empty old values

        data.forEach((item) => {
          let tr = $("<tr></tr>");
          tr.append(
            $("<td></td>").text(item.name),
            $("<td></td>").text(item.code),
            $("<td></td>")
            .append(
              $("<button>Edit</button>")
              .addClass("btn btn-warning px-3")
              .click(function () {
                const obj = { id: item.id, name: item.name, code: item.code }
                insertForm(obj);
              })
            ),
            $("<td></td>")
            .append(
              $("<button>Delete</button>")
              .addClass("btn btn-danger")
              .click(function () {
                deleteHelper(item.id);
              })
            )
          )
          table.append(tr);

          departmentCodes.push(item.code); // insert all department codes
        })
      }
  }
  catch(error)
  {
    console.log(error);
  }
}

fetchDepartmentData(); 


/* Populate form */
const departmentName = $('#dept-name');
const departmentCode = $('#dept-code');

var departmentId;

function insertForm(obj) 
{
  sessionStorage.setItem("isDepartmentEditCall",true);
  $('#dept-submit').text("Update");

  departmentName.val(obj.name);
  departmentCode.val(obj.code);
  departmentId=obj.id;
}


/* RESET - Button function */
$("#dept-reset").click((e)=>
{
  e.preventDefault();

  departmentCode.val("");
  departmentName.val("");

  $("#div-name").removeClass("is-invalid");
  $("#dept-name").removeClass("is-invalid");
  $("#div-code").removeClass("is-invalid");
  $("#dept-code").removeClass("is-invalid");

  sessionStorage.setItem("isDepartmentEditCall",false);
  $('#dept-submit').text("Create");
})

/* Form Submission */

const formSubmitButton = $('#dept-submit');


formSubmitButton.click((e)=>
{
  e.preventDefault();

  const departmentName = $('#dept-name').val();
  const departmentCode = $('#dept-code').val();

  let isName = nameValidation(departmentName);
  let isCode = codeValidation(departmentCode);

  let departmentDetails ={ name:departmentName,code:departmentCode};

  let isDepartmentEditCall = sessionStorage.getItem("isDepartmentEditCall");

  if (isName && isCode) {

    if(isDepartmentEditCall=="true")
    {
        updateDepartment(departmentDetails,departmentId); // call update function

    }
    else
    {
        createDepartment(departmentDetails); // call create function
    }
  }


});


// Create new Department - api call
async function createDepartment(newDepartment) {
  try {
    const response = await fetch(DEPARTMENT_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newDepartment),
    });

    if (!response.ok) {
      throw new Error(`Failed to post. Status: ${response.status}`);
    }

    console.log("Successfully posted");
    fetchEmployeeDepartments();
  } 
  catch (error) {
    console.error("Error occurred while posting data:", error);
  }
}




// Update department api call
async function updateDepartment(obj,id) {
  try 
  {
    const response = await fetch(`${DEPARTMENT_ENDPOINT}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(obj)
  })
  if(!response.ok)
  {
    throw new Error("Error occured while updating");
  }
  sessionStorage.setItem("isDepartmentEditCall",false);
  $('#dept-submit').text("Create");
  console.log('Completed !');
  fetchDepartmentData();

  } 
  catch (error) {
    console.log(error);
  }
  
  
}


// check any employee refer this department code ?
function deleteHelper(id)
{
    const referredDepartments = [...new Set(referredIds)];

    if(referredDepartments.includes(id))
    {
      alert("Some employee refer this Department");
      return;
    }

    deleteDepartment(id);
}

// Delete department 
async function deleteDepartment(id) {
  await fetch(`${DEPARTMENT_ENDPOINT}/${id}`, {
    method: "DELETE",
  })
  console.log('deleted');
  fetchDepartmentData();
}

