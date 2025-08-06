document.getElementById('addTaskBtn').addEventListener('click', function () {
    const taskInput = document.getElementById('taskInput');
    const taskText = taskInput.value.trim();
  
    if (taskText !== '') {
      const li = document.createElement('li');
  
      // Create a span just for the task text
      const span = document.createElement('span');
      span.textContent = taskText;
  
      // ✅ Toggle completed class when span is clicked
      span.addEventListener('click', function () {
        li.classList.toggle('completed');
      });
  
      // Delete button
      const removeBtn = document.createElement('button');
      removeBtn.textContent = 'Delete';
  
      // Prevent toggle when clicking delete
      removeBtn.addEventListener('click', function (e) {
        e.stopPropagation(); // ⛔ Don't trigger li click
        li.remove();
      });
  
      li.appendChild(span);        // ⬅️ Add span (task text)
      li.appendChild(removeBtn);   // ⬅️ Add delete button
  
      document.getElementById('taskList').appendChild(li);
      taskInput.value = '';
    } else {
      alert('Please enter a task');
    }
  });
  











  