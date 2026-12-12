const logInPage = document.getElementById("logInPage");
const container = document.getElementById("container");
const error =document.getElementById('error');
const userinput = document.getElementById('user');
const passinput = document.getElementById('pass');

container.classList.add('hidden');


function login(){
    const user = userinput.value.trim();
    const pass = passinput.value.trim();

    if(user.trim()==="" || pass.trim()===""){
        alert('empty password or username');
    }else if(user.trim() === "John" && pass.trim()==="12345678"){
            sessionStorage.setItem('loggedIn','true');
            logInPage.style.display="none";
            logInPage.classList.add('hidden');
            container.classList.remove('hidden');
    }else{
        alert('Wrong username or password');
    }
}

window.onload = function(){
    if(sessionStorage.getItem('loggedIn') === 'true'){
        container.classList.remove('hidden');
        logInPage.classList.add('hidden');
    }
}

function logout(){
    sessionStorage.removeItem('loggedIn');
    logInPage.classList.remove('hidden');
    container.classList.add('hidden');
}

// ---------------EXAMS------------------
const gradeList = document.getElementById('classList').childNodes;

gradeList.forEach( grade=>{
    grade.addEventListener('click', function(e){
        let clickedBtn = e.target;
        alert(`Cornfirm you Clicked ${clickedBtn.innerText} for your Amalysis!`);
    })
});



