
function addtask() {
    const newtask = document.createElement('li');
    const tasklist = document.querySelector('.Task-list');
    const input = document.querySelector('.inputtask');

    // Create checkbox
    const checkbox = document.createElement('input');
    checkbox.type = "checkbox";

    // Create task text
    const taskName = document.createElement('span');
    taskName.textContent = input.value;

    // Checkbox tick garda task cross hune
    checkbox.addEventListener('change', function() {
        if (checkbox.checked) {
            taskName.classList.add('completed');
        } else {
            taskName.classList.remove('completed');
        }
    });

    // Add checkbox and task text inside li
    newtask.appendChild(checkbox);
    newtask.appendChild(taskName);

    // Add li inside ul
    tasklist.appendChild(newtask);

    // Clear input box
    input.value = "";

    // Add delete button
    deletetask(newtask);
}

function deletetask(newtask) {
    const deletebtn = document.createElement('button');

    deletebtn.textContent = "Delete";

    newtask.appendChild(deletebtn);

    deletebtn.onclick = function() {
        newtask.remove();
    }
}
