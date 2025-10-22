$(document).ready(function () {
  const userData = localStorage.getItem("user");

  // ✅ Get current file name from URL (e.g., "index.html" or "dashboard.html")
  const currentPage = window.location.pathname.split("/").pop();

  // ✅ Only redirect if we're on login or index page
  //   if ((currentPage === "index.html" || currentPage === "" || currentPage === "login.html") && userData) {
  //     try {
  //       const user = JSON.parse(userData);
  //       if (user && user.name && user.mail) {
  //         console.log("Navigated to dashboard");
  //         window.location.href = "dashboard.html";
  //       }
  //     } catch (e) {
  //       console.log("Invalid user data");
  //     }
  //   }

  const signup = $("#signupBtn").click(function (e) {
    e.preventDefault();
    register();
  });

  function register() {
    const name = $("#signupName").val().trim();
    const mail = $("#signupEmail").val().trim();
    const password = $("#signupPassword").val().trim();
    if (name == "" || mail == "" || password == "") {
      console.log("Input is invalid");
    } else {
      const obj = {
        name,
        mail,
        password,
      };
      localStorage.setItem("user", JSON.stringify(obj));
      console.log("Succussfully new user is created !");
      console.log(localStorage.getItem("user"));
      window.location.href = "dashboard.html";
    }
  }

  $("#logoutBtn").click(logout);

  const loginBtn = $("#loginBtn").click(function login(e) {
    e.preventDefault();
    const mail = $("#loginEmail").val();
    const password = $("#loginPassword").val();
    const localData = JSON.parse(localStorage.getItem("user"));
    console.log("Check : ", localData.mail, localData.password);
    if (localData.mail == mail && password == localData.password) {
      console.log("Login success");
      window.location.href = "dashboard.html";
    } else {
      console.log("error");
    }
  });
  function logiiun(e) {
    e.preventDefault();
    const mail = $("#loginEmail").val();
    const password = $("#loginPassword").val();
    const localData = JSON.parse(localStorage.getItem("user"));
    console.log("Check : ", localData.mail, localData.password);
    if (localData.mail == mail && password == localData.password) {
      console.log("Login success");
      window.location.href = "dashboard.html";
    } else {
      console.log("error");
    }
  }

  function logout() {
    console.log("logout clicked");
    // localStorage.removeItem('user');
    console.log("removed user");
    window.location.href = "index.html";
  }

  // img upload
  const imgupload = $("#imgUpload");
  const uploadBtn = $("#uploadBtn");
  let resultImg = "";
  $("#uploadBtn").click(function (e) {
    e.preventDefault();
    if (imgupload[0].files.length == 0) {
      console.log("No file is choosen !");
    } else {
      const reader = new FileReader();
      reader.readAsDataURL(imgupload[0].files[0]);
      reader.onload = function () {
        resultImg = reader.result;
        console.log("success");
        gotoJson({
          imageUrl: resultImg,
        });
      };
    }
  });

  function gotoJson(obj) {
    $.ajax({
      url: "http://localhost:3000/posts/d475",
      method: "PUT",
      data: JSON.stringify(obj),
      success: function () {
        console.log("Successfully uploaded !");
        const toast = $('#successToast');
        const toastSuccess = $('#msg-area').text('Successfully uploaded !');
        toast.addClass('show')
        const close = $('#toast-close');
        close.click(function()
      {
        toast.removeClass('show');
      })

      },
      error: function () {
        console.log("error occured while uploading !");
      },
    });
  }

  // View image from Json server
  $.ajax({
    url: "http://localhost:3000/posts",
    method: "GET",
  })
    .done(function (res) {
      const imageArea = $('#imgArea');
      console.log(res);
      console.log(res[0]);
      imageArea.attr('src',`${res[0].imageUrl}`);

      console.log("Done ! Data got !");
    })
    .fail(function () {
      console.log("error got ! no File got !");
    });
});
