//Variables del Formulario por el ID
const form = document.getElementById('crud-form');
const nombreInput = document.getElementById('nombre');
const edadInput = document.getElementById('edad');
const cursoInput = document.getElementById('curso');
const seccionInput = document.getElementById('seccion');
const correoInput = document.getElementById('correo');
const promedioInput = document.getElementById('promedio');
const tablaAlumnos = document.querySelector('.table-data-alumnos');
const btnCanelar = document.getElementById('cancel');

let idEditando = null;

//evento para crear y actualizar alumnos
form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const nombre = nombreInput.value;
    const edad = edadInput.value;
    const curso = cursoInput.value;
    const seccion = seccionInput.value;
    const correo = correoInput.value;
    const promedio = promedioInput.value;

    if (idEditando){
        await db.collection('Alumnos').doc(idEditando).update({nombre, edad, curso, seccion, correo, promedio});
            idEditando = null;
            form.querySelector('button[type="submit"]').textContent = 'Guardar';
            btnCanelar.style.display = 'none';       
    } else{
        await db.collection('Alumnos').add({nombre, edad, curso, seccion, correo, promedio});
    }
    form.reset();
});

//funcion para los registros de la tabla
function mostrarDatos(){
    db.collection('Alumnos').onSnapshot((snapshot) => {
        tablaAlumnos.innerHTML = '';
        snapshot.forEach(doc => {
            const data = doc.data();
            const tr = document.createElement('tr');
            tr.innerHTML = `
                <td>${data.nombre}</td>
                <td>${data.edad}</td>
                <td>${data.curso}</td>
                <td>${data.seccion}</td>
                <td>${data.correo}</td>
                <td>${data.promedio}</td>
                <td>
                    <button onclick="editarAlumno('${doc.id}', '${data.nombre}', '${data.edad}', '${data.curso}', '${data.seccion}', '${data.correo}', '${data.promedio}')">Editar</button>
                    <button onclick="eliminarAlumno('${doc.id}')">Eliminar</button>
                </td>
            `;
            tablaAlumnos.appendChild(tr);
        })
    })
}


//llamar la funcion
mostrarDatos();

//editar Alumnos
window.editarAlumno = (id, nombre, edad, curso, seccion, correo, promedio) => {
    idEditando = id;
    nombreInput.value = nombre;
    edadInput.value = edad; 
    cursoInput.value = curso;
    seccionInput.value = seccion;
    correoInput.value = correo;
    promedioInput.value = promedio;
    form.querySelector('button[type="submit"]').textContent = 'Actualizar';
    btnCanelar.style.display = 'inline';
};

btnCanelar.addEventListener('click', () => {
    idEditando = null;
    form.reset();
    form.querySelector('button[type="submit"]').textContent = 'Guardar';
    btnCanelar.style.display = 'none';
});

//eliminar Alumnos
window.eliminarAlumno = async (id) => {
    if (confirm('¿Estás seguro de eliminar este alumno?')) {
        await db.collection('Alumnos').doc(id).delete();
    }
};