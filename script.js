const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

// Task add karne ka function
function addTask(){
    if(inputBox.value.trim() === ''){
        alert("You must write something!");
        return;
    }
    
    let li = document.createElement("li");
    li.innerHTML = inputBox.value;
    
    // Cross button create karna
    let span = document.createElement("span");
    span.innerHTML = "\u00d7";
    
    // Cross button par click hote hi direct delete karne ka function lagana
    span.onclick = function(e) {
        e.stopPropagation(); // Isse niche wala 'checked' event trigger nahi hoga
        li.remove();
        saveData();
    };
    
    li.appendChild(span);
    listContainer.appendChild(li);
    
    inputBox.value = "";
    saveData();
}

// List container par click karne par checking/unchecking handle karna
listContainer.addEventListener("click", function(e){
    if(e.target.tagName === "LI"){
        e.target.classList.toggle("checked");
        saveData();
    }
}, false);

// Data save karne ka sahi tarika
function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}

// Data load karne aur delete buttons ko dubara active karne ka function
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data") || "";
    
    // Refresh ke baad load huye saare cross buttons par click event dubara active karna
    const spans = listContainer.getElementsByTagName("span");
    for (let span of spans) {
        span.onclick = function(e) {
            e.stopPropagation();
            span.parentElement.remove();
            saveData();
        };
    }
}

// App start hote hi tasks show karna
showTask();