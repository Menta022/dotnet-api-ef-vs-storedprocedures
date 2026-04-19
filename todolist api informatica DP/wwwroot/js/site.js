const uri = 'api/todoitems';
/* api/todoitems lo toma de la clase todoitemscontroller en la linea
[Route("api/[controller]")] y controller es reemplazado por el nombre
del controller que es todoitemscontroller pero sin el controller
por lo que se queda api/todoitems */

let todos=[];

/* tomar datos de la api para mostrar */
function getItems() {
    fetch(uri)
        .then(response => response.json()) // toma los datos y los convierte a json.
        .then(data => {
            todos = data; // guardo los datos json que vienen de la api
            _displayItems(data) // metodo toma  los datos json y los muestra en la tabla.
        }) 
        .catch(error => console.error('Unable to get items.', error));
}
/* como sabe cual metodo del todoitemscontroller se va a llamar:
   fetch cuando no se me espesifica un metodo tomo como default el get,
   entonces para llamar a un metodo endpoint del controller se usa una exprecion
   HTTP + api/todoitems esto le dice que tome el metodo del controler 
   con el http get que seria en este caso el
   [HttpGet]
   public async Task<ActionResult<IEnumerable<TodoItems>>> GetTodoItems(){}.
   si quisiera llamar a los metodos put y post tendria que espesificarlos en el fetch.
   verbos HTTP (get, post, delete, put).*/

   /* explicacion de fetch:
   > fetch(uri) Usa la función nativa fetch() para hacer una solicitud HTTP GET a la URL 'api/todoitems'.
   Es como decir: “andá al servidor y traéme la lista de tareas”.
   > .then(response => response.json())
   Cuando el servidor responde, este bloque convierte la respuesta HTTP en JSON.
   Es decir, pasa de algo como:
   [{"id":1,"name":"Comprar pan","isComplete":false}]
   a un objeto JavaScript (o un array).
   > .then(data => _displayItems(data))
   Una vez que tenemos los datos en formato JavaScript, se llama a una función _displayItems(data) 
   para mostrar los elementos en pantalla (por ejemplo, en una tabla o lista en el HTML).
   > .catch(error => console.error('Unable to get items.', error));
   Si ocurre un error (por ejemplo, la API no responde o devuelve error 404/500), se captura y se muestra en la consola del navegador. */


/* agregar items a la BD */
function addItem(){
    const addNameText = document.getElementById('add-name');
    
    const item = {
        isComplete: false,
        name: addNameText.value.trim()
    };

    fetch(uri, {
        method: 'POST',
        headers: {
            'Accept': 'application/json', // le digo que espero una respuesta json.
            'Content-Type': 'application/json' // le digo que envio una respuesta json
        },
        body: JSON.stringify(item) // convierto el objeto items en un json y lo envio al api.
    })
    .then(response => response.json())
    .then(() => {
        getItems();
        addNameText.value = '';
    })
    .catch(error => console.error('Unable to add item.', error));
}


/* eliminar items de la BD */
function deleteItem(id){
    fetch(`${uri}/${id}`, {
        method: 'DELETE'
    })
    .then(() => getItems())
    .catch(error => console.error('Unable to delete item.', error));
}

/* actualizar items de la BD */
function updateItem(id){
    const item = todos.find(item => item.id === id); 
    const itemRow = document.getElementById(`row-${id}`);
    const nameInput = itemRow.querySelector('.edit-name');
    const isCompleteCheckbox = itemRow.querySelector('.edit-isComplete');
    item.name = nameInput.value.trim();
    item.isComplete = isCompleteCheckbox.checked;
    
    fetch(`${uri}/${id}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
    .then(() => getItems())
    .catch(error => console.error('Unable to update item.', error));
}

/* mostrar la cantidad de items */
function _displayCount(itemCount){
    const name = (itemCount === 1) ? 'to-do' : 'to-dos';
    document.getElementById('counter').innerText = `${itemCount} ${name}`;
}

/* mostrar datos en la tabla */
function _displayItems(data){
    const tBody = document.getElementById('todos');
    tBody.innerHTML = '';

    _displayCount(data.length);

    const button = document.createElement('button');
    data.forEach(item => {
        let tr = tBody.insertRow();
        tr.setAttribute('id', `row-${item.id}`);

        let td1 = tr.insertCell(0); // el 0 es su posicion, que es 0, es decir, la primera celda.
        let isCompleteCheckbox = document.createElement('input');
        isCompleteCheckbox.type = 'checkbox';
        isCompleteCheckbox.className = 'edit-isComplete'
        isCompleteCheckbox.checked = item.isComplete;
        td1.appendChild(isCompleteCheckbox);

        let td2 = tr.insertCell(1);
        let nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.className = 'edit-name';
        nameInput.value = item.name;
        td2.appendChild(nameInput);

        let td3 = tr.insertCell(2);
        let saveButton = button.cloneNode(false);
        /* El método cloneNode() sirve para clonar (copiar) 
           un nodo del DOM, como un elemento HTML, texto, o incluso un fragmento. 
           true → clona el nodo y todo su contenido (hijos, texto, atributos, etc.)
           false → clona solo el nodo en sí, sin sus hijos (una copia “vacía”).*/
        saveButton.innerText = 'Update';
        saveButton.setAttribute('onclick', `updateItem(${item.id})`);
        td3.appendChild(saveButton);

        let td4 = tr.insertCell(3);
        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Delete';
        deleteButton.setAttribute('onclick', `deleteItem(${item.id})`);
        td4.appendChild(deleteButton);
    });


    //     data.forEach(item => {
    //     let checked = item.isComplete ? 'checked' : '';

    //     const tr = document.createElement('tr');
    //     tr.innerHTML = `<td><input type="checkbox" ${checked} disabled></td>
    //         <td>${item.name}</td>
    //         <td><button class="delete" onclick="deleteItem(${item.id})">Delete</button></td>`;
    //     tBody.appendChild(tr);
    //     });
}

/*=================================================================*/
/* Store procedures */
const urip = 'api/Personas';
let personas = [];

function getItemsp(){
    fetch(urip+'/listar')
    .then(response => response.json())
    .then(data => {personas = data;
        _displayItemsp(data)})
    .catch(error => console.error('Unable to get items.', error));
}

function additemp(){
    const name = document.getElementById('add-name-p').value;
    const lastname = document.getElementById('add-lastname-p').value;
    const age = document.getElementById('add-age-p').value;
    const dni = document.getElementById('add-dni-p').value;

    const item ={
        nombre: name,
        apellido: lastname,
        edad: age,
        dni: dni
    };

    fetch(urip+'/agregar',{
        method: 'POST',
        headers:{
            'accept': 'application/json',
            'content-type': 'application/json'
        },
        body: JSON.stringify(item)
    })
    .then(() =>{
        getItemsp();
        document.getElementById('add-name-p').value = '';
        document.getElementById('add-lastname-p').value = '';
        document.getElementById('add-age-p').value = '';
        document.getElementById('add-dni-p').value = '';
    })
    .catch(error => console.error('Error al agregar items', error));
    
}

function deleteItemp(id){
    fetch(`${urip}/borrar/${id}`, {
        method: 'DELETE'
    })
    .then(() => getItemsp())
    .catch(error => console.error('Unable to delete item.', error));
}

function updateItemp(id){
    let fila = document.getElementById(`rowp-${id}`);
    let nameInput = fila.querySelector('.edit-nombre');
    let lastnameInput = fila.querySelector('.edit-apellido');
    let ageInput = fila.querySelector('.edit-edad');
    let dniInput = fila.querySelector('.edit-dni');

    const item = {
        id: id,
        nombre: nameInput.value,
        apellido: lastnameInput.value,
        edad: ageInput.value,
        dni: dniInput.value
    };

    fetch(`${urip}/modificar/${id}`, {
        method: 'PUT',
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(item)
    })
    .then(() => getItemsp())
    .catch(error => console.error('Unable to update item.', error));
}

function _displayCountp(counter){
    document.querySelector('#counter-p').innerText = counter;
}

function _displayItemsp(data){
    const tBody = document.getElementById('personas');
    tBody.innerHTML = '';

    _displayCountp(data.length);

    const button = document.createElement('button');
    data.forEach(item => {
        let tr = tBody.insertRow();
        tr.setAttribute('id', `rowp-${item.id}`);

        let td1 = tr.insertCell(0); 
        let parrafo = document.createElement('p');
        parrafo.innerText = item.id;
        td1.appendChild(parrafo);

        let td2 = tr.insertCell(1);
        let nameInput = document.createElement('input');
        nameInput.type = 'text';
        nameInput.className = 'edit-nombre';
        nameInput.value = item.nombre;
        td2.appendChild(nameInput);

        let td3 = tr.insertCell(2);
        let lastnameInput = document.createElement('input');
        lastnameInput.type = 'text';
        lastnameInput.className = 'edit-apellido';
        lastnameInput.value = item.apellido;
        td3.appendChild(lastnameInput);

        let td4 = tr.insertCell(3);
        let ageInput = document.createElement('input');
        ageInput.type = 'number';
        ageInput.className = 'edit-edad';
        ageInput.value = item.edad;
        td4.appendChild(ageInput);

        let td5 = tr.insertCell(4);
        let dniInput = document.createElement('input');
        dniInput.type = 'text';
        dniInput.className = 'edit-dni';
        dniInput.value = item.dni;
        td5.appendChild(dniInput);

        let td6 = tr.insertCell(5);
        let saveButton = button.cloneNode(false);
        saveButton.innerText = 'Update';
        saveButton.setAttribute('onclick', `updateItemp(${item.id})`);
        td6.appendChild(saveButton);

        let td7 = tr.insertCell(6);
        let deleteButton = button.cloneNode(false);
        deleteButton.innerText = 'Delete';
        deleteButton.setAttribute('onclick', `deleteItemp(${item.id})`);
        td7.appendChild(deleteButton);
    });
}