
if (document.getElementById("cards-id")) {
  getPosts();
}
function AuthUI() {
  const isLoggedIn = localStorage.getItem("isLoggedIn") === "true";
  const before = document.getElementById("beforeLoginId");
  const after  = document.getElementById("afterLoginId");

  if (isLoggedIn) {
    if (before) before.style.display = "none";
    if (after)  after.style.display  = "flex";

    const userStr = localStorage.getItem("user");
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        const nameEl = document.getElementById("profileNameId");
        const imgEl  = document.getElementById("profileImgId");

        if (nameEl) {
          nameEl.textContent = user.username || user.name || ""
        };
        if (imgEl && user.profile_image) {
          imgEl.src = user.profile_image;
        }
      } catch (e) { console.error("Error parsing user", e); }
    }
  } else {
    if (before) before.style.display = "flex";
    if (after)  after.style.display  = "none";

    const nameEl = document.getElementById("profileNameId");
    const imgEl  = document.getElementById("profileImgId");
    if (nameEl) nameEl.textContent = "";
    if (imgEl)  imgEl.src = "";
  }
}

document.addEventListener("DOMContentLoaded", AuthUI);


// here is the code for getting the posts --- Pagination
// and show them in the home page 

const basicURL = "https://tarmeezacademy.com/api/v1/posts";
let currentPage = 1;
let lastPage = 1;



// window.addEventListener("scroll", () => {
//   const scrolled = window.innerHeight + window.scrollY;
//   const pageH    = document.documentElement.scrollHeight;
//   const endOfPage = scrolled >= (pageH - 300); 

//   console.log("endOfPage:", endOfPage, "currentPage:", currentPage, "lastPage:", lastPage);
//   if (endOfPage && currentPage < lastPage) {
//     currentPage += 1;
//     getPosts(currentPage, false);
//   }
// });


const feedBox = document.getElementById("cards-id");
if (feedBox) {
  window.addEventListener("scroll", () => {
    const scrolled = window.innerHeight + window.scrollY;
    const pageH    = document.documentElement.scrollHeight;
    const endOfPage = scrolled >= (pageH - 300);
    if (endOfPage && currentPage < lastPage) {
      currentPage += 1;
      getPosts(currentPage, false);
    }
  });
}


// here is the code for getting the posts --- Pagination
// and show them in the home page --- end  

function getPosts(page = 1 , relode = true) {
  const listBox = document.getElementById("cards-id");
  if (!listBox) return;
   return axios
    .get(`https://tarmeezacademy.com/api/v1/posts?limit=2&page=${page}`)
    .then(function (response) {
      let posts = response.data.data;

      lastPage = response.data.meta.last_page;
      console.log("last page is " + lastPage);

      if (relode) {

      document.getElementById("cards-id").innerHTML = ""
      
      ;}

    
      for (let post of posts) {
        
          const authorImg = (post.author && typeof post.author.profile_image === "string")? post.author.profile_image: "";

          const postImg = (typeof post.image === "string")? post.image: (post.image && typeof post.image.url === "string" ? post.image.url : "");


        let content = `
          <div class="card p-2 m-3" style="width: 50%; ">
            <div class="card-header mb-2 mt-1 border rounded " style="background-color: rgb(231, 236, 247);">
              <img src="${authorImg}" alt="..." class="rounded-circle " style="width: 30px;height: 30px;">
              <span class="p-1">${post.author.username}</span>
            </div>

            <img  onclick="goToPost(${post.id})" src="${postImg}" class="card-img-top img-fluid border rounded" alt="Trending Image" style="height: 250px; object-fit: cover;">
            <h6 style="font-size: x-small; margin-top: 5px ;margin-left: 5px ;">${post.created_at}</h6>

            <div onclick="goToPost(${post.id})" class="card-body">
              <b class="card-title" style="font-size: x-large ;">${post.title}</b>
              <p>${post.body}</p>
            </div>
            <hr class="m-1">

            <div id="div-Id-${post.id}" class="container align-content-center justify-content-start flex-wrap">
                      
                      <i class="bi bi-pencil-square"></i>
                      <span class="m-3">(${post.comments_count}) comments</span>
                      <span id="tagBox-${post.id}"></span
            </div>
          </div>
        
         
        `;

        
        document.getElementById("cards-id").innerHTML += content;
       

              const tagBox = document.getElementById(`tagBox-${post.id}`);
              tagBox.innerHTML = ""; 

              if (post.tags && post.tags.length > 0) {
                for (let tag of post.tags) {
                  console.log("tag name is " + tag.name);
                  let tagContent =  `<button class="badge bg-info m-1 p-2 border-3 rounded-5 text-light">${tag.name}</button>`;
                  tagBox.innerHTML += tagContent;
                 
                }
              } else {
                
                tagBox.innerHTML = `<button class="badge bg-secondary m-1 p-2 rounded-4 text-light shadow-none">No tags </button>`;
              }

                
                  
      }
    })
    .catch(function (error) {
      console.log(error);
    });
}




async function logIn(username, password) {
  const res = await axios.post("https://tarmeezacademy.com/api/v1/login", { username, password });
  const token = res.data.token;
  const user  = res.data.user;       

  if (token) {
    localStorage.setItem("authToken", token);
    if (user) {
      localStorage.setItem("user", JSON.stringify(user)); 
    }
    return true;
  }
  return false;
}

async function loginClick() {
  const userName = document.getElementById("user-name-id").value.trim();
  const password = document.getElementById("password-id").value;
  if (!userName || !password) {
    showMessage("danger", "Please Enter the correct user name and password");
    return;
  }

  try {
    const ok = await logIn(userName, password); 
    const token = localStorage.getItem("authToken");
    if (ok && token) {
      localStorage.setItem("isLoggedIn", "true"); 
      showMessage("success", "Login successfully");
      setTimeout(() => {
        window.location.href = "HomePage.html";   
      }, 800);
    } else {
      showMessage("danger", "Invalid username or password");
    }
  } catch (err) {
    console.error(err);
    let msg = err.response?.data?.message || err.message || "Unexpected error";
    console.log(msg);
    showMessage("danger", msg);
  }
}


function LogInPage() {

  window.open("HomePage.html", "_self");
  localStorage.setItem("isLoggedIn", "true");


}










function LogoutPage() {
   setTimeout(function () {
    window.location.href = "HomePage.html";
    localStorage.setItem("isLoggedIn", "false");
    localStorage.removeItem("authToken");
    localStorage.removeItem("user");
    localStorage.removeItem("postId");
   
  }, 2000);

  showMessage("success", " Logout successfully  ");
}


function closeBtn(pageeName) {
  window.open(pageeName);
}

function insertUser() {
  let fullName = document.getElementById("fullName-id").value.trim();
  let emailInp = document.getElementById("email-id").value.trim();
  let UserName = document.getElementById("user-name-2id").value.trim();
  let Password = document.getElementById("password-2id").value.trim();
  let image_inpt = document.getElementById("imgInpt-Reg").files[0];

  // to double check abou the alert
  if (!fullName || !emailInp || !UserName || !Password || !image_inpt) {
    alert("Please fill the inputs");
    showMessage("danger", "Please fill all the requred fileds ");

    return;
  }


  const formData = new FormData();
  formData.append("username", UserName);
  formData.append("password", Password);
  formData.append("name", fullName);
  formData.append("email", emailInp);
  formData.append("image", image_inpt);

  //  here is the param to send it to the api
  //  but i will use formData to send the image
  //  so i will comment it
  //  

  axios
    .post("https://tarmeezacademy.com/api/v1/register", formData)
    .then((response) => {
      console.log(response.data);
      alert("registration confiremd");

      setTimeout(function () {
        LogInPage();
      }, 3000);

      showMessage("success", "Registration confiremd");
    })
    .catch((error) => {
      let x = error.response?.data?.message;
      console.log(x);
      showMessage("danger", x);
    });
}

function showMessage(type, text) {
  let box = document.getElementById("msgBox");
  let txtBox = box.querySelector("h4");
  let boxBody = box.querySelector("p");
  console.log(txtBox);
  box.className = "alert alert-dismissible fade show mt-3 border-6 shadow-lg";
  box.classList.add("alert-" + type);
  box.querySelector("button").setAttribute("data-bs-dismiss", "alert");
  boxBody.textContent = text;

  box.classList.remove("d-none");

  setTimeout(() => box.classList.add("d-none"), 2000);
}

//here is fun for adding post Todo ---

function AddPost() {
  let title_inpt = document.getElementById("titleInpt").value;
  let text_inpt = document.getElementById("textId").value;
  let image_inpt = document.getElementById("imgInpt").files[0];

  if (!title_inpt || !text_inpt || !image_inpt) {
    showMessage("danger", "The body fields is required.");
    return;
  }
  // formData
  let formData = new FormData();
  formData.append("title", title_inpt);
  formData.append("body", text_inpt);
  formData.append("image", image_inpt);

  let token = localStorage.getItem("authToken");
  if (token) {
    axios
      .post("https://tarmeezacademy.com/api/v1/posts",formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      .then((response) => {
        console.log("post created", response.data);

        setTimeout(() => {
         refrish();
        }, 2000);

        showMessage("success", "Post added successfully!");
      })
      .catch((error) => {
        const msg =
          error.response?.data?.message || error.message || "Unexpected error";
        console.log(error.response?.data || error);
        showMessage("danger", msg);
      });
  }
}

function refrish() {
  document.getElementById("titleInpt").value = "";
  document.getElementById("textId").value = "";
  document.getElementById("imgInpt").value = "";
}

function closeBtn(pageeName) {
  window.open(pageeName);
  if (pageeName === "HomePage.html") {
    localStorage.setItem("isLoggedIn", "false");
    localStorage.removeItem("authToken");
  }
}



function getCurrentUser() {

  let user= null;
  let userStr = localStorage.getItem("user");

  if (userStr) {
    user = JSON.parse(userStr);
    console.log("user name from local storage is " + user.username);
  }
  return user;
  


}


function goToPost(postId) {
  localStorage.setItem("postId", String(postId));
  window.location.href = `PostPage.html?postId=${postId}`;
}

      const urlParams = new URLSearchParams(window.location.search);
      const postIdFromUrl = urlParams.get('postId');
      if (postIdFromUrl) {
        postId = parseInt(postIdFromUrl);
        console.log("post id from url is " + postId);
      }
               
          


function renderPostPage() {
  const params = new URLSearchParams(window.location.search);
  let postId = params.get("postId") || localStorage.getItem("postId");
  if (!postId) return; 

  document.getElementById("post-cards-id").innerHTML = "";

  axios.get(`https://tarmeezacademy.com/api/v1/posts/${postId}`)
    .then(({data}) => {
      const post = data.data;

      const authorImg = (post.author && typeof post.author.profile_image === "string") ? post.author.profile_image : "";
      const postImg = (typeof post.image === "string") ? post.image : (post.image && typeof post.image.url === "string" ? post.image.url : "");

      const contant =`
          <div  class="card p-2 m-3" style="width: 50%; ">
            <div class="card-header mb-2 mt-1 border rounded " style="background-color: rgb(231, 236, 247);">
              <img src="${authorImg}" alt="..." class="rounded-circle " style="width: 30px;height: 30px;">
              <span class="p-1">${post.author.username}</span>
            </div>

            <img onclick="goToPost(${post.id})" src="${postImg}" class="card-img-top img-fluid border rounded" alt="Trending Image" style="height: 250px; object-fit: cover;">
            <h6 style="font-size: x-small; margin-top: 5px ;margin-left: 5px ;">${post.created_at}</h6>

            <div class="card-body">
              <b class="card-title" style="font-size: x-large ;">${post.title}</b>
              <p>${post.body}</p>
            </div>
            <hr class="m-1">

               <div id="div-Id-${post.id}" class="container align-content-center justify-content-start flex-wrap">
                                
                    <i class="bi bi-pencil-square"></i>
                    <span class="m-3">(${post.comments_count}) Comments </span> 
                    <button  id="btnShowCommentsID" onclick="showComments()" type="button" class="btn btn-primary" data-bs-toggle="modal" data-bs-target="#exampleModalLong" >
                      View Comments
                    </button>
                    <span id="tagBox-${post.id}"></span>
                </div>
          

         
        `;

      const box = document.getElementById("post-cards-id");
      box.innerHTML = contant;

      const tagBox = document.getElementById(`tagBox-${post.id}`);
      if (post.tags && post.tags.length) {
        tagBox.innerHTML = post.tags.map(t => `<button class="badge bg-info m-1 p-2 rounded-5 text-light">${t.name}</button>`).join("");
      } else {
        tagBox.innerHTML = `<button class="badge bg-secondary m-1 p-2 rounded-4 text-light">No tags</button>`;
      }
    })
    .catch(err => console.log(err));
}

document.addEventListener("DOMContentLoaded", renderPostPage);


function showComments() {

 
  const modalEl = document.getElementById('exampleModalLong');
  const modal   = bootstrap.Modal.getOrCreateInstance(modalEl); 
  // const modal   = new bootstrap.Modal(modalEl);
 
  modal.show();


  const params = new URLSearchParams(window.location.search);
  let postId = params.get("postId") || localStorage.getItem("postId");
  if (!postId) return; 
   document.getElementById("divModelcommentsId").innerHTML = "";

  axios.get(`https://tarmeezacademy.com/api/v1/posts/${postId}`)
    .then(({ data }) => {
    const post = data.data;



    let postComments = post.comments

    for (let comment of postComments) {
    let content = 
    
    
    `
         <div class="card p-2 m-3" style="width: 90%;">
            <div class="card-header mb-2 mt-1 border rounded" style="background-color: rgb(231, 236, 247);">
              <img src="${comment.author.profile_image}" alt="..." class="rounded-circle" style="width: 30px; height: 30px;">
              <span class="p-1 fw-bold">${comment.author.username}</span>
            </div>
            <div class="card-body">
              <p class="m-0">${comment.body}</p>
            </div>
          </div>
            
            ` 




    console.log(content);
    document.getElementById("divModelcommentsId").innerHTML += content;
    }
    

    })
    .catch(err => console.log(err));
}


function AddComments() {


  let inptCooments = document.getElementById("inpCommentId").value;
  
  if (!inptCooments ) {
    showMessage("danger", "The body fields is required.");
    return;
  }

  const params = new URLSearchParams(window.location.search);
  let postId = params.get("postId") || localStorage.getItem("postId");
  if (!postId) return; 

  document.getElementById("post-cards-id").innerHTML = "";  

  let params1 = {
    "body": inptCooments
    }

  let token = localStorage.getItem("authToken");

  if (token) {
    axios
      .post(`https://tarmeezacademy.com/api/v1/posts/${postId}/comments`,params1, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      .then((response) => {
        console.log("comments created", response.data);
          
          document.getElementById("inpCommentId").value = "";
           
          showMessage("success", "comments added successfully!");
          
          setTimeout(() => {
            showComments();
          }, 2000);
          
          
         
          
         
      })
      .catch((error) => {
        const msg = error.response?.data?.message || error.message || "Unexpected error";
          
          console.log(error.response?.data || error);
          
        showMessage("danger", msg);
      });
  }else {
    showMessage("danger", "You must be logged in to add comments.");
}
}
  
