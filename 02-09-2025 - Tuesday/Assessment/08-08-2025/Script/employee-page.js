// Load Session storage data
document.addEventListener('DOMContentLoaded', async function () {
  const data = JSON.parse(sessionStorage.getItem('employeeUpdateData'));
  await fetchDepartments();


  let isEditCall = sessionStorage.getItem("isEditCall");

  if(isEditCall == "true")
  {
    // #form-update
    $("#form-submit").text("Update");
    console.log("I am Update button");
  }
  else
  {
    // #form-submit
    console.log("I am Submit button");
  }


  if (data !== null) {
    $("#emp-name").val(data.name);
    $("#emp-mail").val(data.email);
    $("#dept-input").val(data.dept);
    $("#emp-date").val(data.joinDate);
    $("#emp-salary").val(data.salary);

    currentState={...data};

  }
  else {
    console.log('No local data')
  }
})

/* Select button data */
const employeeDepartment = $("#dept-input");

async function fetchDepartments() {
  
  try {
    const response = await fetch(DEPARTMENT_ENDPOINT, { method: "GET",});

    if(!response.ok)
    {
      throw new Error("Failed to fetch departments")
    }

    const departments = await response.json();

    departments.forEach( (item) => 
      {
        employeeDepartment.append($(`<option value=${item.id}></option>`).text(`${item.name}`));
      });
  } 
  catch (error) {
    console.log(error);
  }
}



/* Form submission */
const form = $("#emp-form");

form.submit(function (e) {
  e.preventDefault();
});


const formSubmitButton = $("#form-submit");
formSubmitButton.click((e)=>
{
  e.preventDefault();

  const name = $("#emp-name").val();
  const email = $("#emp-mail").val();
  const dept = $("#dept-input").val();
  const joinDate = $("#emp-date").val();
  const salary = $("#emp-salary").val();

  let isName = nameValidation(name);
  let isMail = mailValidation(email);
  let isDate = dateValidation(joinDate);
  let isSalary = salaryValidation(salary);

  const employeeDetails = { name, email, dept, joinDate, salary }

  let isEditCall = sessionStorage.getItem("isEditCall");


  if ( isName && isMail && isDate && isSalary) 
  {

      if(isEditCall=="true")
      {
        const data = JSON.parse(sessionStorage.getItem('employeeUpdateData'));

        let employeeId = data.id;

        updateEmployeeData(employeeDetails, employeeId); // Update employee
        console.log("Update function is called");
      }
      else
      {
          createNewEmployee(employeeDetails); // create employee
          console.log("Create function is called");
      }
    
  }
  else {
    console.log('Something is wrong')
  }

})



// Put data or Update data - API call
async function updateEmployeeData(obj, id) 
{
  try
  {
    const response = await fetch(`http://localhost:3000/employees/${id}`, {
    method: "PUT",
    body: JSON.stringify(obj),
    headers: { "Content-Type": "application/json" }
  })
    if(response.ok)
    {
      console.log("successfully updated");
      sessionStorage.removeItem('employeeUpdateData');
      sessionStorage.setItem("isEditCall",false);
      window.location.href = "dashboard.html";
    }
    else
    {
      throw new Error("Updation failed...")
    }
  }
  catch(error)
  {
    console.log(error)
  }
}


// Post data - API call
async function createNewEmployee(obj) {
  try
  {
    const response = await fetch("http://localhost:3000/employees", {
      method: "POST",
      body: JSON.stringify(obj),
      headers: { "Content-Type": "application/json" }
    });

    if(response.ok)
    {
      console.log("Created successfully");
      window.location.href = 'dashboard.html';
    }
    else
    {
      throw new Error("Creation failed........")
    }

  }
  catch(error)
  {
    console.log(error);
  }
    
}


/* All validation functions */

// Salary validation
function salaryValidation(val) {

  if(!val)
  {
    $("#div-salary").addClass("is-invalid");
    $("#emp-salary").addClass("is-invalid");
    return false;
  }

  if (val < 0) {
    $("#div-salary").addClass("is-invalid");
    $("#emp-salary").addClass("is-invalid");
    return false;
  } 

  else {
    $("#div-salary").removeClass("is-invalid");
    $("#emp-salary").removeClass("is-invalid");
    $("#emp-salary").addClass("is-valid");
    return true;
  }
}

// Date validation
function dateValidation(val) {

  if(!val)
  {
    $("#div-date").addClass("is-invalid");
    $("#emp-date").addClass("is-invalid").removeClass("is-valid");
    return false;
  }

  const currentDate = new Date().getTime();
  const enteredDate = new Date(val).getTime();

  if (enteredDate > currentDate) {
    $("#div-date").addClass("is-invalid");
    $("#emp-date").addClass("is-invalid");
    return false;
  } 

  else {
    $("#div-date").removeClass("is-invalid");
    $("#emp-date").removeClass("is-invalid");
    $("#emp-date").addClass("is-valid");
    return true;
  }

}

//Name validation
function nameValidation(userName) {

  if (userName.length < 3 || userName.length > 30) {
    $("#div-name").addClass("is-invalid");
    $("#emp-name").addClass("is-invalid");
    return false;
  } 
  
  else {
    $("#div-name").removeClass("is-invalid");
    $("#emp-name").removeClass("is-invalid");
    $("#emp-name").addClass("is-valid");
    return true;
  }
}


// Mail validation
function mailValidation(userMail) {
  
  const mailPattern = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

  if (!mailPattern.test(userMail)) {
    $("#div-mail").addClass("is-invalid");
    $("#emp-mail").addClass("is-invalid");
    return false;
  } 

  else {
    $("#div-mail").removeClass("is-invalid");
    $("#emp-mail").removeClass("is-invalid");
    $("#emp-mail").addClass("is-valid");
    return true;
  }
}


/* SESSION STORAGE - Edit state maintaining */
let currentState = { name:"", email:"", dept:"", joinDate:"", salary:"",   };

// session storage update function
function updatedValues(key, value)
{
  currentState[key]=value;
  sessionStorage.setItem("employeeUpdateData",JSON.stringify(currentState));
  console.log("Saved user editing state");
}


    $("#emp-name").on("input", function()
  {
      updatedValues("name",this.value);    
  })
    $("#emp-mail").on("input", function()
  {
      updatedValues("email",this.value);    
  })
    $("#dept-input").on("change", function()
  {
      updatedValues("dept",this.value);    
  })
    $("#emp-date").on("input", function()
  {
      updatedValues("joinDate",this.value);    
  })
    $("#emp-salary").on("input", function()
  {
      updatedValues("salary",this.value);    
  })