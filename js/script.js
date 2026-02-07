// 1. MEMILIH ELEMEN DARI HTML
const todoInput = document.querySelector(".todo-input");
const todoDate = document.querySelector(".todo-date");
const todoButton = document.querySelector(".todo-button");
const todoList = document.querySelector(".todo-list");
const filterOption = document.querySelector(".filter-todo");

// 2. EVENT LISTENERS
todoButton.addEventListener("click", addTodo);
todoList.addEventListener("click", deleteCheck);
filterOption.addEventListener("change", filterTodo);

// 3. FUNGSI MENAMBAH TUGAS
function addTodo(event) {
    event.preventDefault();

    if(todoInput.value === "") {
        // Alert yang lebih keren (opsional, pakai console log dulu biar simpel)
        console.warn("INPUT REQUIRED // SILAKAN ISI TUGAS");
        return;
    }

    // Membuat DIV pembungkus
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");

    // Membuat List (LI)
    const newTodo = document.createElement("li");
    
    let taskContent = todoInput.value;
    // Menambahkan tanggal dengan pemisah " // " ala kode
    if (todoDate.value !== "") {
        taskContent += " // [DATE: " + todoDate.value + "]";
    }
    
    newTodo.innerText = taskContent;
    newTodo.classList.add("todo-item");
    todoDiv.appendChild(newTodo);

    // Membuat Tombol Ceklis (Pakai Ikon FontAwesome)
    const completedButton = document.createElement("button");
    // PERUBAHAN DI SINI: Menggunakan tag <i> untuk ikon
    completedButton.innerHTML = '<i class="fa-solid fa-check"></i>'; 
    completedButton.classList.add("complete-btn");
    todoDiv.appendChild(completedButton);

    // Membuat Tombol Sampah (Pakai Ikon FontAwesome)
    const trashButton = document.createElement("button");
    // PERUBAHAN DI SINI: Menggunakan tag <i> untuk ikon
    trashButton.innerHTML = '<i class="fa-solid fa-trash-can"></i>'; 
    trashButton.classList.add("trash-btn");
    todoDiv.appendChild(trashButton);

    // MASUKKAN KE HTML
    todoList.appendChild(todoDiv);

    // Kosongkan input
    todoInput.value = "";
    todoDate.value = "";
}

// 4. FUNGSI HAPUS & CEKLIS
function deleteCheck(e) {
    // Kita perlu mencek target yang diklik. Karena sekarang ada ikon <i>,
    // targetnya bisa jadi ikonnya, bukan tombolnya.
    const item = e.target;
    
    // Jika yang diklik adalah ikon <i>, kita ambil bapaknya (tombolnya)
    const buttonClick = item.parentElement.classList.contains('complete-btn') || item.parentElement.classList.contains('trash-btn') ? item.parentElement : item;

    // HAPUS
    if (buttonClick.classList.contains("trash-btn")) {
        const todo = buttonClick.parentElement;
        todo.classList.add("fall");
        // Tunggu animasi selesai baru dihapus permanen
        todo.addEventListener('transitionend', function(){
            todo.remove();
        });
    }

    // CEKLIS
    if (buttonClick.classList.contains("complete-btn")) {
        const todo = buttonClick.parentElement;
        todo.classList.toggle("completed");
    }
}

// 5. FUNGSI FILTER (Tidak berubah banyak)
function filterTodo(e) {
    const todos = todoList.childNodes;
    todos.forEach(function(todo) {
        if (todo.nodeType === 1) { 
            switch (e.target.value) {
                case "all":
                    todo.style.display = "flex";
                    break;
                case "completed":
                    if (todo.classList.contains("completed")) {
                        todo.style.display = "flex";
                    } else {
                        todo.style.display = "none";
                    }
                    break;
                case "uncompleted":
                    if (!todo.classList.contains("completed")) {
                        todo.style.display = "flex";
                    } else {
                        todo.style.display = "none";
                    }
                    break;
            }
        }
    });
}