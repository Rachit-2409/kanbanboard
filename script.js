let tasksdata = {};
let todo = document.getElementById("todo");
let progress = document.getElementById("progress");
let done = document.getElementById("done");
const cancel = document.getElementById("cancel");
const tasks = document.querySelectorAll(".task");
const modal = document.querySelector(".modal");
const addnewtask = document.getElementById("addnewtask");
const addtask = document.getElementById("addtask");
const delete_btn = document.querySelectorAll(".delete-btn");
let dragElement = null;
const columns = [todo, progress, done];

if (localStorage.getItem("djwalebabutasks")) {
  let data = JSON.parse(localStorage.getItem("djwalebabutasks"));

  for (const col in data) {
    let column = document.querySelector(`#${col}`);
    data[col].forEach((task) => {
     const div = document.createElement('div');
       div.className = "task";
       div.draggable = "true"
    div.innerHTML = `
      <h2>${task.title}</h2>
      <p>${task.desc}</P>
      <button class="delete-btn">Delete</button>
    `
 

    div.addEventListener("dragstart", () => {
      dragElement = div;
    });

     div.querySelector(".delete-btn").onclick = () => {
    div.remove();
    saveTasks();
  };

      column.appendChild(div);

      div.addEventListener("dragstart", () => {
        dragElement = div;
      });
    });
  }
}

tasks.forEach((task) => {
  task.addEventListener("dragstar", (e) => {
    dragElement = task;
  });
  
});


document.addEventListener('click',(e)=>{
  if(e.target.classList.contains('delete-btn')){
    e.target.closest(".task").remove();
    saveTasks()
  }
})

function saveTasks() {
  columns.forEach((col) => {
    const tasks = col.querySelectorAll(".task");
    const count = col.querySelector(".right");

    tasksdata[col.id] = Array.from(tasks).map(t => ({
      title: t.querySelector("h2").innerText,
      desc: t.querySelector("p").innerText
    }));

    count.innerText = tasks.length;
  });

  localStorage.setItem("djwalebabutasks", JSON.stringify(tasksdata));
}


function addDragandremoveDrag(value) {
  value.forEach((val) => {
    val.addEventListener("dragenter", () => {
      val.classList.add("hover-over");
    });
    val.addEventListener("dragleave", () => {
      val.classList.remove("hover-over");
    });
    val.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

     

    val.addEventListener("drop", () => {
      val.classList.remove("hover-over");
      val.appendChild(dragElement);
      console.log(dragElement);

     saveTasks()
    });
  });
}

addDragandremoveDrag(columns);

cancel.addEventListener("click", () => {
  modal.classList.remove("active");
});

addnewtask.addEventListener("click", () => {
  modal.classList.add("active");
});

addtask.addEventListener("click", () => {
  let tasktitle = document.querySelector("#title");
  let taskdesc = document.querySelector("#description");

  let tasktitledata = tasktitle.value;
  let taskdescdata = taskdesc.value;

  if (!tasktitle || !taskdesc) {
    alert("enter valid data");
    return;}


    const div = document.createElement('div');
       div.className = "task";
       div.draggable = "true"
    div.innerHTML = `
      <h2>${tasktitledata}</h2>
      <p>${taskdescdata}</P>
      <button class="delete-btn">Delete</button>
    `
 

    div.addEventListener("dragstart", () => {
      dragElement = div;
    });

     div.querySelector(".delete-btn").onclick = () => {
    div.remove();
    saveTasks();
  };

  todo.appendChild(div);
    tasktitle.value = "";
    taskdesc.value = "";
    modal.classList.remove("active");

  
    saveTasks()
  } 

)

