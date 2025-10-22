const body=$('body');
const search = $("#search");
const display = $("#display");
const popupBtn = $("#btn-popup");
const overlay = $("#overlay");
const popup = $("#popup");
const submit = $("#submit");
const form = $("#form");
const deleteContainer = $("#delete-container");

// boolean variable for maintain session
const isSubmitted=false;
const isUpdated=false;

localStorage.setItem("isSubmitted",isSubmitted);
sessionStorage.setItem("isUpdated",isUpdated);

//Show form with data if user is refresh page while filling
// if(!isSubmitted)
// {
//   const lostData = localStorage.getItem("isSubmitted");
//   console.log("Resubmitted");
//   reGet(lostData);
// }

// function reGet(obj)
// {
//   const title = $("#title").val(obj.title);
//   const description = $("#description").val(obj.description);
//   const priority = $("#priority").val(obj.priority);
//   const isDone = $("#isDone").val(obj.isDone);

//   console.log("Regetted title : ",title);
// }





// Table creation start
const table = $("<table></table>");
const tr = $("<tr></tr>");

const headers = [
  "No",
  "Title",
  "Description",
  "Priority",
  "CreatedDate",
  "isDone",
  "UpdatedDate",
  "Edit",
  "Delete",
];

headers.forEach((item) => {
  let th = $("<th></th>").text(item);
  tr.append(th);
});

table.append(tr);
display.html(table);
// Table creation ends

//call getData function
getData("");

// Search starts here
search.on("input", function filterData() {
  const inputValue = search.val().toLowerCase();
  $('#msg').remove();
  getData(inputValue);
});
//search end here

//search and getData - function with ajax starts here
function getData(inputValue) {
  $.ajax({
    url: "http://localhost:3000/tasks",
    method: "GET",
  }).done(function (res) {
    table.find("tr:gt(0)").remove();

    const arr = res.filter((item) => {
      return (item.title || "").toLowerCase().includes(inputValue) || (item.priority)==inputValue;
    });
    if(arr.length==0)
    {
      body.append($("<div id='msg'><h3>No task is match !</h3></div>"));
    }
    else{
      trcreation(arr);
    }
  });
}

function trcreation(arr)
{
  arr.forEach((item,index) => {
      let tr1 = $("<tr></tr>");
      tr1.append(
        $("<td></td>").text(index+1),
        $("<td></td>").text(item.title),
        $("<td></td>").text(item.description),
        $("<td></td>").text(item.priority),
        $("<td></td>").text(item.createdDate),
        $("<td></td>").text(item.isDone),
        $("<td></td>").text(item.updatedDate),
        $("<td></td>").append(
          $("<button>Edit</button>").click(function () {
            overlay.css("display", "block");
            form2.css({ display: "grid", "z-index": "1000" });
            updateData(item.id);
          })
        ),
        $("<td></td>").append(
          $("<button>Delete</button>").click(function () {
            deleteContainer.css('display','grid');
            confirmDelete(item.id);
          })
        )
      );
      table.append(tr1);
    });
}

//getData - function with ajax ends here

//deleteData - function starts here
function deleteData(id) {
  $.ajax({
    url: `http://localhost:3000/tasks/${id}`,
    method: "DELETE",
  });
  getData("");
}
//deleteData - function ends here

// User input and post
form.submit(function (e) {
  e.preventDefault();
});

submit.click(function (e) {
  e.preventDefault();

  const title = $("#title").val().trim();
  const description = $("#description").val().trim();
  const priority = $("#priority").val().trim();
  const isDone = $("#isDone").val().trim();
  const createdDate = new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric"
            });

  //input validation
  if (title.length<3  || description == "" || priority == "" || isDone == "") {
    overlay.css("display", "block");
    popup.css("display", "flex");
  } 
  else 
    {
      const data = {
      title: title,
      description: description,
      priority: priority,
      isDone: isDone,
      createdDate: createdDate,
      updatedDate: createdDate,
    };

    
    postData(data);
    isSubmitted=true;
    localStorage.setItem("isSubmitted",isSubmitted);
    localStorage.setItem("Last Creation ",data);

    getData("");
    form[0].reset(); 
  }
});

//popup close function
popupBtn.click(function () {
  overlay.css("display", "none");
  popup.css("display", "none");
});

//postData - function starts here
function postData(validData) {
  $.ajax({
    url: "http://localhost:3000/tasks",
    method: "POST",
    headers: { "Content-Type": "application/json" },
    data: JSON.stringify(validData),
  }).done(function () {
    console.log("Successfully posted");
  });
}
//postData - function ends here

//updateData - function starts here
const form2 = $("#form2");
form2.submit(function (e) {
  e.preventDefault();
});

function updateData(id) {
  $.ajax({
    url: "http://localhost:3000/tasks",
    method: "GET",
  }).done(function (res) {
    const arr = res.filter((item) => {
      return item.id == id;
    });

    const title = $("#title2");
    const description = $("#description2");
    const priority = $("#priority2");
    const isDone = $("#isDone2");
    const createdDate = $("#createdDate");
    const lastupdate = $("#last-updated");

    arr.forEach((item) => {
      title.val(item.title);
      description.val(item.description);
      priority.val(item.priority);
      isDone.val(item.isDone);
      createdDate.val(item.createdDate);
      lastupdate.text(`Last updated : ${item.updatedDate}`);
    });

    //update button function
    const update = $("#update");

    update.click(function () {
      overlay.css("display", "none");
      form2.css({ "display": "none", "z-index": "1000" });

      const dataObj = {
        id: id,
        title: title.val(),
        description: description.val(),
        priority: priority.val(),
        isDone: isDone.val(),
        createdDate: createdDate.val(),
        updatedDate: new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "2-digit",
                year: "numeric"
            })
      };
      patchData(dataObj);
       
      sessionStorage.setItem("isUpdated",isUpdated);
      sessionStorage.setItem("Last Updated",dataObj);
    
    });
  });
}
//updateData - function ends here


//Patch code
function patchData(dataobj) {
  $.ajax({
    url: `http://localhost:3000/tasks/${dataobj.id}`,
    method: "PATCH",
    data: JSON.stringify(dataobj),
  });
  console.log("Updated !");
  getData("");
}

//cancel button function
      const cancel = $("#cancel");
      cancel.click(function () {
        overlay.css("display", "none");
        form2.css({ "display": "none", "z-index": "1000" });
      });
//cancel button code end here


//delete button function
function confirmDelete(id){
  const deletebtn = $('#delete');
  const keepbtn = $('#keep');

  deleteContainer.css('display','block');
  overlay.css("display", "block");
  
  deletebtn.click(function(){
    deleteData(id);
    deleteContainer.css('display','none');
    overlay.css("display", "none");
  });

  keepbtn.click(function(){
    deleteContainer.css('display','none');
    overlay.css("display", "none");
  });
  
}


//Filter the tasks based on priority
const priorValue = $('#priority-label');
function filterPriority(val)
{
  $.ajax({
    url: "http://localhost:3000/tasks",
    method: "GET",
  }).done(function (res) {
  table.find("tr:gt(0)").remove();
  
  const arr = res.filter((item) => {
      return item.priority==val;
    });

    if(arr.length==0)
    {
      body.append($("<div id='msg'><h3>No task is match !</h3></div>"));
    }
    else{
      trcreation(arr);
    }
    

  });
}

priorValue.change(function(){
  $('#msg').remove();
  const val=$(this).val();
  if(val=="0")
  {
    getData("");
  }
  else{
    filterPriority(val);
  }
  
})

