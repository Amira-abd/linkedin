
    // LinkedIn   users ==> connections  posts   skills    companies -=> jobs =>  applicants 

          // Input 
          // Data Seeding 
          var users = [
          {
            id:1 , 
            name:"abdallah" ,
            email:"abdallah@gmail.com" ,
            password:"14589" , 
            image:"" , 
            skills:["HTML" ,"CSS" ,"JS" , "Mongo" , "ML"] , 
            connections: [ 
                {
                  userId: 1,    
                  targetId: 2,   
                  status: "pending" 
                }  
               ] , 
            posts:[1 , 3]
          } , 
            
          {
            id:2 , 
            name:"arig" ,
            email:"arig@gmail.com" ,
            password:"118969" , 
            image:"" ,  
            skills:["Redux" ,"AI" ,"JS" , "SQL"] , 
              connections: [ 
                {
                  userId: 1,    
                  targetId: 2,   
                  status: "pending" 
                }  
               ] , 
            posts:[2]
          } , 
            

          ]
          var posts = 
          [
            {
            id:1, 
            content:"welcome to linkedin account let's discover it" , 
            likedBy :[1],
            likes:1 , 
            userId:1
            } ,
            {
            id:2, 
            content:"welcome to Arig linkedin account " , 
            likedBy :[1],
            likes:1 , 
            userId:2
            } ,
          {
            id:3, 
            content:"i have an dedaya" , 
            likedBy :[1],
            likes:1 ,
            userId:1
            }

          ]
          var companies = [
            {
              id: 1 ,
              name:"ITWorks" , 
              location:"cairo" , 
              jobs: [2] 
            } ,
              {
              id: 2 ,
              name:"Spacetech" , 
              location:"Alex" , 
              jobs: [1] 
            }
          ]

          var Jobs = [
            {
              id:1 , 
              name:"Frontend Engineer" , 
              description:"mtolb gdn" , 
              companyId:2 , 
              applicants: [1,2]
            } , 
            {
              id:2 , 
              name:"Full Stack Engineer" , 
              description:"3ayzin Full stack tninin mogn7" , 
              companyId:1 , 
              applicants: [2]
            } 
          ]
          function saveData(key , value)
          {
            localStorage.setItem(key , JSON.stringify(value)) ; 
          }

          function getData(key)
          {
            return  JSON.parse(localStorage.getItem(key))
          }
          
        //   user to linkedIn => register    //


          function registerToLinkedIn(){

          var name = document.getElementById("name").value;
          var email = document.getElementById("email").value;
          var password = document.getElementById("password").value;


          
            var users = getData("LinkedIn Users") 
              
              for(var i = 0 ; i<users.length ; i++)
              {
                if(email == users[i].email)
                {
                  alert("email is already exist can't take it try with another "); 
                  return ; 
                }
              }
            var newUser = {
              id: Math.floor( Math.random() * 1000) , 
              name :name ,
              email:email , 
              password:password , 
              image: "" ,                
              skills:[] ,
              connections:[] , 
              posts:[] 
            } 
            users.push(newUser)
            saveData("LinkedIn Users" , users)
            alert("welcome to Linkedin account congrats for user " + newUser.name);
          }

          // localStorage.clear(); 
        //  saveData("LinkedIn Users" , users) ; 
      //    debugger ;
      //    registerToLinkedIn("Blal" , "Ghoneim@gmail.com" ,"4123" ,"0112010411" ,  25)

  function login()
          {
            // Data => Database/LocalStorage => Memory => operation  
            var email = document.getElementById("email").value;
            var password = document.getElementById("password").value;

            var users = getData("LinkedIn Users") ;

            for(var i = 0 ; i<users.length ; i++)
            {
              if(users[i].email == email && users[i].password == password)
              {
                  // alert("Welocme to Home Page user " + users[i].name) ; 
                  window.location.href = "./index.html";
                  sessionStorage.setItem("currentUser" , users[i].id)

                  return;
              }
            }
              alert("invalid login please try with correct username or password"); 
          }
          
          //show current user
        var userId = sessionStorage.getItem("currentUser");
        var users = getData("LinkedIn Users");

        // var currentUser = null;

        for (var i = 0; i < users.length; i++) {
            if (users[i].id == userId) {
                currentUser = users[i];
            }
        }

        if (currentUser) {
            document.getElementById("userName").innerText = currentUser.name;
            document.getElementById("userImg").src = currentUser.image;
        }



// ================== Google Sign In ==================
function parseJwt(token) {
  let base64Url = token.split('.')[1];
  let base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
  let jsonPayload = decodeURIComponent(
    atob(base64)
      .split('')
      .map(function (c) {
        return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
      })
      .join('')
  );

  return JSON.parse(jsonPayload);
}

function handleCredentialResponse(response) {
  var data = parseJwt(response.credential);
  var users = getData("LinkedIn Users");

  // check if exists
  var exists = users.find(user => user.email === data.email);

  if (exists) {
    // login
    sessionStorage.setItem("currentUser", exists.id);
    window.location.href = "./index.html";
    return;
  }

  // create new user
  var newUser = {
    id: Math.floor(Math.random() * 1000),
    name: data.name,
    email: data.email,
    password: "",
    image: data.picture,
    skills: [],
    connections: [],
    posts: []
  };

  users.push(newUser);
  saveData("LinkedIn Users", users);

  sessionStorage.setItem("currentUser", newUser.id);
  window.location.href = "./index.html";
}

// ==================logout ==================

  var logoutBtn = document.getElementById("logout");
  var profileBtn = document.getElementById("viewProfile");

  if (logoutBtn) {
    logoutBtn.addEventListener("click", function () {
      sessionStorage.removeItem("currentUser");
      window.location.href = "./login.html";
    });
  }

  if (profileBtn) {
    profileBtn.addEventListener("click", function () {
      window.location.href = "./profile.html";
    });
  }

// ================== Add post  ==================

var addPostBtn = document.getElementById("addPostBtn");

if (addPostBtn) {
  addPostBtn.addEventListener("click", function () {

    var content = document.getElementById("postInput").value;

    if (!content) {
      alert("Write something first");
      return;
    }

    var posts = getData("LinkedIn Posts") ;
    var users = getData("LinkedIn Users") ;
    var userId = sessionStorage.getItem("currentUser");
 
    var currentUser = users.find(u => u.id == userId);

    var newPost = {
      id: Math.floor(Math.random() * 1000),
      content: content,
      image: "" , 
      likes: 0,
      userId: userId,
      likedBy: []
      
    };

    posts.push(newPost);

    currentUser.posts.push(newPost.id);

    saveData("LinkedIn Posts", posts);
    saveData("LinkedIn Users", users);

    document.getElementById("postInput").value = "";

    displayPosts();
  });
}

// ================== Display post  ==================

function displayPosts() {
  var container = document.getElementById("postsContainer");
  var posts = getData("LinkedIn Posts") ;
  var users = getData("LinkedIn Users") ;

  container.innerHTML = "";
  posts.reverse().forEach(post => {

var user ; 

for (var i = 0; i < users.length; i++) {
    if (users[i].id == post.userId) {
        user = users[i]; 
        break; 
    }
}

    var html = `
<div class="card p-3 mb-3 shadow-sm">

  <div class="d-flex align-items-center gap-2 mb-2">
    <img src="${user.image}" class="rounded-circle" width="45" height="45">

    <div>
      <div class="fw-bold">${user.name}</div>
      <small class="text-muted">Just now</small>
    </div>
  </div>

  <p>${post.content}</p>

  <img src="${post.image}"
       class="img-fluid rounded mb-3">

  <div class="d-flex justify-content-between text-muted small">
    <span> ${post.likes} Likes</span>
  </div>

  <hr>

  <div class="d-flex justify-content-around">
  <button id="likebtn" class="btn btn-light" onclick="addLike(${post.id})">
    <i class="fa-regular fa-thumbs-up"></i> Like
  </button> 
   <button class="btn btn-light">Comment</button>
    <button class="btn btn-light">Repost</button>
    <button class="btn btn-light">Send</button>
  </div>

</div>
`;

    container.innerHTML += html;
  });
}

displayPosts();


// ================== Add like ==================

function addLike(postId) {
    var posts = getData("LinkedIn Posts");
    var currentUserId = sessionStorage.getItem("currentUser");


var post ;
for (var i = 0; i < posts.length; i++) {
    if (posts[i].id == postId) {
        post = posts[i];
        break; 
    }
}

    var userIndex = post.likedBy.indexOf(currentUserId);

    if (userIndex === -1) {
        post.likedBy.push(currentUserId);
        post.likes = post.likedBy.length;
    } else {
      
        post.likedBy.splice(userIndex, 1);
        post.likes = post.likedBy.length;
    }

    saveData("LinkedIn Posts", posts);
    displayPosts();
}










