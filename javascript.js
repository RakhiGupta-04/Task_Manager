let rootEl = document.getElementById("root");
let userInEl = document.getElementById("userIn");
let msgEl = document.getElementById("msg");

/* let todoList = [
    {
        id : 1,
        title : "HTML"
    },
    {
        id : 2,
        title : "CSS"
    },
    {
        id : 3,
        title : "BootStrap"
    }
]; */

function getTodoList(){
    let localStorageData = localStorage.getItem("newTodo");

    if(localStorageData === null){
        return [];
    }
    else{
        let parsedData = JSON.parse(localStorageData);
        return parsedData;
    }
}

let todoList = getTodoList();

function onSaveTodo(){
    let strTodo = JSON.stringify(todoList);
    localStorage.setItem("newTodo",strTodo);
}

function onClearAll(){
    const items = rootEl.getElementsByTagName("li");
    
    while (items.length > 0) {
        rootEl.removeChild(items[0]);
    }

    todoList = [];
    msgEl.textContent = "All Tasks cleared...!";
    //localStorage.removeItem("newTodo");
}

function onStatusChange(checkBoxId,titleId,todoId){
    let myCheckBox = document.getElementById(checkBoxId);
    let myTitle = document.getElementById(titleId);

    if(myCheckBox.checked){
        myTitle.classList.add("checked");
    }
    else{
        myTitle.classList.remove("checked");
    }

   let todoIndex =  todoList.findIndex(function(each){

        if(each.id === todoId){
            return true;
        }
        else{
            return false;
        }

    });

    let selectedTodo = todoList[todoIndex];

    console.log(selectedTodo.isChecked);

    if(selectedTodo.isChecked===true){
        todoList[todoIndex].isChecked = false;
    }
    else{
        todoList[todoIndex].isChecked = true;

    }
}

function onDeleteTodo(todoId){
    let myTodo = document.getElementById(todoId);
    rootEl.removeChild(myTodo);

    // Get the number part of the ID (e.g., "todo3" → 3)
    let idNumber = parseInt(todoId.replace("todo", ""));

    for (let i = 0; i < todoList.length; i++) {
    if (todoList[i].id === idNumber) {
        // Remove the item from the array
        todoList.splice(i, 1);
        break; // Stop the loop once found
    }
}
}

function createAndAppend(todo){
    let checkBoxId = "checkBox" + todo.id;
    let titleId = "title" + todo.id;
    let todoId = "todo" + todo.id;
    let selectedTodo = todo.id;

    let listEl = document.createElement("li");
    listEl.classList.add("list-cont");
    listEl.id = todoId;
    rootEl.appendChild(listEl);

    let checkboxEl = document.createElement("input");
    checkboxEl.type = "checkbox";
    checkboxEl.id = checkBoxId;
    if(todo.isChecked ){  
        checkboxEl.checked = true;
    }       
    else{
        checkboxEl.checked = false;
    } 
    checkboxEl.onclick = function(){
        onStatusChange(checkBoxId,titleId,selectedTodo);
    }
    listEl.appendChild(checkboxEl);

    let labelEl = document.createElement("label");
    labelEl.classList.add("label-cont");
    labelEl.htmlFor = checkBoxId;
    listEl.appendChild(labelEl);

    let titleEl = document.createElement("h4");
    titleEl.textContent = todo.title;
    titleEl.id = titleId;
    if(todo.isChecked === true){
        titleEl.classList.add("checked");
    }
    labelEl.appendChild(titleEl);

    let dltBtn = document.createElement("button");
    dltBtn.classList.add("dlt-btn","fa-solid","fa-trash");
    dltBtn.onclick = function(){
        onDeleteTodo(todoId);
    }
    labelEl.appendChild(dltBtn);

    

}

function onAddTodo(){
    let userVal = userInEl.value;
    let uniqueId = todoList.length + 1;

    if(userVal === ""){
        msgEl.textContent = "Please enter a Task...!";
    }
    else{
        let isDuplicate = false;
        for(each of todoList){
            if(each.title === userVal){
                isDuplicate = true;
                break;
            }
            else{
                isDuplicate = false;
            }
        }
        if(isDuplicate){
            msgEl.textContent = "Task Repeated...!";
        }
        else{
            let newTodo = {
                id : uniqueId,
                title : userVal,
                isChecked : false
            }
            createAndAppend(newTodo);
            todoList.push(newTodo);
            msgEl.textContent = "";
        }
    }
    userInEl.value = "";
}

for(each of todoList){
    createAndAppend(each);
}