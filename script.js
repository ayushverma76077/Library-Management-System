const ADMIN_USER="admin", ADMIN_PASS="admin123";

let users  = JSON.parse(localStorage.getItem("users"))  || [];
let books  = JSON.parse(localStorage.getItem("books"))  || [];
let issued = JSON.parse(localStorage.getItem("issued")) || [];

/* Toggle */
function showRegister(){loginBox.classList.add("hide");registerBox.classList.remove("hide")}
function showLogin(){registerBox.classList.add("hide");loginBox.classList.remove("hide")}

/* Register */
function register(){
  if(!regName.value||!regRoll.value||!regUser.value||!regPass.value)
    return alert("Fill all fields");

  users.push({
    username:regUser.value,
    password:regPass.value,
    name:regName.value,
    roll:regRoll.value
  });
  localStorage.setItem("users",JSON.stringify(users));
  alert("Registered successfully");
  showLogin();
}

/* Login */
function login(){
  if(loginUser.value===ADMIN_USER && loginPass.value===ADMIN_PASS){
    localStorage.setItem("role","admin");
    location="dashboard.html";
    return;
  }
  let u=users.find(x=>x.username===loginUser.value && x.password===loginPass.value);
  if(!u) return alert("Invalid login");

  localStorage.setItem("role","user");
  localStorage.setItem("user",JSON.stringify(u));
  location="dashboard.html";
}

/* Logout */
function logout(){
  localStorage.removeItem("role");
  localStorage.removeItem("user");
  location="index.html";
}

/* Role */
let role=localStorage.getItem("role");
if(role==="admin"){
  document.querySelectorAll(".admin-only").forEach(e=>e.style.display="block");
}

/* Navigation */
function show(id){
  document.querySelectorAll(".section").forEach(s=>s.classList.add("hide"));
  document.getElementById(id).classList.remove("hide");
}

/* Add book (Admin) */
function addBook(){
  books.push({name:bookName.value,author:author.value});
  localStorage.setItem("books",JSON.stringify(books));
  bookName.value=author.value="";
  showBooks();
}

/* Available books */
function showBooks(){
  if(!booksContainer) return;

  booksContainer.innerHTML=`
    <div class="table-header">
      <div>Book Name</div>
      <div>Author Name</div>
      <div>Action</div>
    </div>
  `;

  books.forEach((b,i)=>{
    let action="";
    if(role==="user"){
      action=`<button class="issue-btn" onclick="issueBook(${i})">Issue</button>`;
    }
    if(role==="admin"){
      action=`<button class="action-btn" onclick="deleteBook(${i})">Delete</button>`;
    }

    booksContainer.innerHTML+=`
      <div class="table-row">
        <div>${b.name}</div>
        <div>${b.author}</div>
        <div>${action}</div>
      </div>
    `;
  });
}

/* Issue book (User) */
function issueBook(i){
  let u=JSON.parse(localStorage.getItem("user"));

  issued.push({
    book:books[i].name,
    author:books[i].author,
    roll:u.roll,
    name:u.name
  });

  books.splice(i,1);
  localStorage.setItem("books",JSON.stringify(books));
  localStorage.setItem("issued",JSON.stringify(issued));

  showBooks();
  showIssued();
  showMyIssued();
}

/* My Issued Books (User) */
function showMyIssued(){
  if(!myIssuedContainer) return;

  let u=JSON.parse(localStorage.getItem("user"));

  myIssuedContainer.innerHTML=`
    <div class="table-header">
      <div>Book Name</div>
      <div>Author Name</div>
      <div>Return</div>
    </div>
  `;

  let myBooks=issued.filter(x=>x.roll===u.roll);

  if(myBooks.length===0){
    myIssuedContainer.innerHTML+=`<p>No books issued</p>`;
    return;
  }

  myBooks.forEach(b=>{
    myIssuedContainer.innerHTML+=`
      <div class="table-row">
        <div>${b.book}</div>
        <div>${b.author}</div>
        <div>
          <button class="action-btn" onclick="userReturn('${b.book}')">
            Return
          </button>
        </div>
      </div>
    `;
  });
}

/* User return */
function userReturn(bookName){
  let u=JSON.parse(localStorage.getItem("user"));
  let i=issued.findIndex(x=>x.book===bookName && x.roll===u.roll);
  if(i===-1) return alert("Invalid return");

  books.push({name:issued[i].book,author:issued[i].author});
  issued.splice(i,1);

  localStorage.setItem("books",JSON.stringify(books));
  localStorage.setItem("issued",JSON.stringify(issued));

  showBooks();
  showIssued();
  showMyIssued();
}

/* Admin issued records */
function showIssued(){
  if(!issuedContainer) return;

  issuedContainer.innerHTML=`
    <div class="table-header">
      <div>Book Name</div>
      <div>Roll Number</div>
      <div>Student Name</div>
    </div>
  `;

  issued.forEach(b=>{
    issuedContainer.innerHTML+=`
      <div class="table-row">
        <div>${b.book}</div>
        <div>${b.roll}</div>
        <div>${b.name}</div>
      </div>
    `;
  });
}

/* Delete book (Admin) */
function deleteBook(i){
  books.splice(i,1);
  localStorage.setItem("books",JSON.stringify(books));
  showBooks();
}

/* Init */
showBooks();
showIssued();
showMyIssued();
