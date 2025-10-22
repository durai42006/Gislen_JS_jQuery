$(document).ready(function () {
  // GET data
  $("#get").click(function () {
    $.get("http://localhost:3000/quotes", function (data) {
      const display = $("#display");
      let result = "";

      data.forEach((item) => {
        result += `<p><strong>ID:</strong> ${
          item.id
        } <strong>Author:</strong> ${
          item.name || item.author
        } <strong>Quote:</strong> ${item.quote}</p>`;
      });

      display.html(result);
      $("#display").slideToggle(1000);
    });
  });


  // POST data
  $("#set").click(function () {
    const authors = [
      { id: 39, name: "Rajkumar", quote: "I can do anything" },
      { id: 41, name: "Renga", quote: "Build the body" },
    ];

    authors.forEach(function (author) {
      $.ajax({
        url: "http://localhost:3000/quotes",
        method: "POST",
        contentType: "application/json",
        data: JSON.stringify(author),
        success: function (data) {
          console.log("Added:", data);
        },
        error: function (err) {
          console.error("Error:", err);
        },
      }); // ajax end
    }); // foreach end
  });

  /* Delete data */
  $("#delete").click(function () {
    $.ajax(
      {
        url:'http://localhost:3000/quotes/41',
        method:'DELETE',
        success:function(){
          console.log("Deleted !");
        },
        error:function()
        {
          console.log("Error occured while deleting")
        }
      }
    ) // ajax end
  });

  // Filter json
  $("#getUser").click(function()
{
  const user = $("#input").val();

  $.get('http://localhost:3000/quotes',function(data){
    const allUsers = data;
    const filteredUser = allUsers.filter((item)=>item.author==user);

    filteredUser.forEach((item)=>
    {
      console.log(`User found : ${item.author}`);
      $('#display').show();
      $('#display').text(`User found : ${item.author}`);
    })

    if(filteredUser.length==0)
    {
      console.log("Not found");
      $('#display').show(); 
      $('#display').text("Not found");
    }
  })
})


});
