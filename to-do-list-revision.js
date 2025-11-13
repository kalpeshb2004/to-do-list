const todolist = [];

      allcode();

      function allcode() {
        let todolisthtml = "";

        todolist.forEach(function (todo, index) {
          const name = todo.name;
          const date = todo.date;
          const html = `<p>
                        ${name} ${date}
                        <button 
                        class="js-event1 delete-css"
                        ">Delete</button>
                        </p>`; //accumulator pattern. // generating the HTML
          todolisthtml += html;
        });
        document.querySelector(".display-text").innerHTML = todolisthtml;

        document
          .querySelectorAll(".js-event1")
          .forEach((deleteButton, index) => {
            deleteButton.addEventListener("click", () => {
              todolist.splice(index, 1);
              allcode();
            });
          });
      }

      //using addEventListener instead of onlclick event
      document.querySelector(".js-event").addEventListener("click", () => {
        addtodo();
      });

      function addtodo() {
        const inputElement = document.querySelector(".input");
        const todolistsave = inputElement.value;

        const dateInput = document.querySelector(".js-date-input");
        const date = dateInput.value;

        todolist.push({ name: todolistsave, date: date });

        inputElement.value = "";

        allcode();
      }