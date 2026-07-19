const todolist = ['bread', 'butter'];
rendertodolist();

function rendertodolist () {
let todolistHTML = '';
for (let i = 0; i < todolist.length; i++) {
  const todo = todolist[i];
  const html = `<p>${todo}</p>`;
  todolistHTML += html;
}
console.log(todolistHTML);
document.querySelector('.js-todolist')
.innerHTML = todolistHTML;
}

function addtodo() {
  const inputElement = document.querySelector('.js-inputlist');
  const name = inputElement.value;
  todolist.push(name);
  console.log(todolist);
  inputElement.value = '';

  rendertodolist();
}