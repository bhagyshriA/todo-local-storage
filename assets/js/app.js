const cl=console.log;

const todoForm=document.getElementById('todoForm');
const todoList=document.getElementById('todoList');
const todoItemControl=document.getElementById('todoItem');
const addTodoBtn=document.getElementById('addTodoBtn');
const updateTodoBtn=document.getElementById('updateTodoBtn');


function snackbar(msg){
    Swal.fire({
        title:msg,
        icon : "success",
        timer:3000
})
}
let todosArr=[]

if(!!localStorage.getItem('todosArr')){
    todosArr=JSON.parse(localStorage.getItem('todosArr'))
}

function templating(arr){
    let result='';
    arr.forEach(ele=>{
        result += ` <li class="list-group-item d-flex justify-content-between" id=${ele.todoId}>
                        <strong>${ele.todoItem}</strong>
                        <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary" onclick="onEdit(this)"></i>
                            <i class="fa-solid fa-trash-can fa-2x text-danger" onclick="onRemove(this)"></i>
                        </div>
                    </li>`
    })
    todoList.innerHTML=result;
}
templating(todosArr);

function onTodoAdd(eve){
    eve.preventDefault();
    if(todoItemControl.value.trim().length > 0){
        
        let NEW_TODO_ITEM={
            todoItem:todoItemControl.value,
            todoId:Date.now().toString()

        }

        todoForm.reset();
        todosArr.push(NEW_TODO_ITEM);
        
        localStorage.setItem('todosArr',JSON.stringify(todosArr))

        let li =document.createElement('li');
        li.className='list-group-item d-flex justify-content-between';
        li.id=NEW_TODO_ITEM.todoId
        li.innerHTML=`<strong>${NEW_TODO_ITEM.todoItem}</strong>
                        <div>
                            <i class="fa-solid fa-pen-to-square fa-2x text-primary" onclick="onEdit(this)"></i>
                            <i class="fa-solid fa-trash-can fa-2x text-danger" onclick="onRemove(this)"></i>
                        </div>`
        todoList.append(li);
        snackbar(`the todo Item ${NEW_TODO_ITEM.todoItem} added successfully!!`)
    }
}
function onEdit(eve){
    let EDIT_ID=eve.closest('li').id;
    localStorage.setItem('EDIT_ID',EDIT_ID)
    cl(EDIT_ID)
    let EditObj=todosArr.find(t=>t.todoId===EDIT_ID);
    
    todoItemControl.value=EditObj.todoItem;

    addTodoBtn.classList.add('d-none');
    updateTodoBtn.classList.remove('d-none');

}
function onUpdateTodo(eve){
    
    let UPDATED_ID =localStorage.getItem("EDIT_ID");
    
    let Updated_obj={
        todoItem:todoItemControl.value,
        todoId:UPDATED_ID
    }
    

    let GetIndex=todosArr.findIndex(t=>t.todoId===UPDATED_ID);

    todosArr[GetIndex]=Updated_obj;
    localStorage.setItem('todosArr',JSON.stringify(todosArr));

    localStorage.removeItem('EDIT_ID')
    let li =document.getElementById(UPDATED_ID).firstElementChild
    li.innerText = Updated_obj.todoItem;
    todoForm.reset();
    addTodoBtn.classList.remove('d-none');
    updateTodoBtn.classList.add('d-none');
    snackbar(`the todo Item ${Updated_obj.todoItem} is updated successfully!!`)
}

function onRemove(eve){
    Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: "Yes, delete it!"
}).then((result) => {
       if (result.isConfirmed){
        let REMOVE_ID=eve.closest('li').id

        let GetIndex=todosArr.findIndex(t=>t.todoId===REMOVE_ID);

        let Remove_obj=todosArr.splice(GetIndex,1);

        localStorage.setItem('todosArr',JSON.stringify(todosArr));

        eve.closest('li').remove();

        snackbar(`the Todo Item ${Remove_obj[0].todoItem} is removed successfully!!`)
       }


});
}



todoForm.addEventListener("submit",onTodoAdd);
updateTodoBtn.addEventListener("click",onUpdateTodo);