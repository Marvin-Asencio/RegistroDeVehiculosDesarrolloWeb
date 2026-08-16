let vehiculos = JSON.parse(localStorage.getItem("vehiculos")) || [];

const form = document.getElementById("contactForm");
const tablaBody = document.getElementById("tablaVehiculosBody");
const btnSubmit = document.getElementById("btnSubmit");
const btnCancelar = document.getElementById("btnCancelar");
const editIndex = document.getElementById("editIndex");
const inputBuscar = document.getElementById("inputBuscar");


// GUARDAR VEHICULOS 
const guardarVehiculos = () => {

    localStorage.setItem("vehiculos", JSON.stringify(vehiculos));

};


// MOSTRAR VEHICULOS EN LA TABLA
const mostrarVehiculos = (filtro = "") => {

    tablaBody.innerHTML = "";

    for (let i = 0; i < vehiculos.length; i++) {

        let vehiculo = vehiculos[i];

        if (
            vehiculo.placa.toLowerCase().includes(filtro.toLowerCase()) ||
            vehiculo.marca.toLowerCase().includes(filtro.toLowerCase()) ||
            vehiculo.propietario.toLowerCase().includes(filtro.toLowerCase())
        ) {

            tablaBody.innerHTML += `
                <tr>
                    <td>${vehiculo.placa}</td>
                    <td>${vehiculo.marca}</td>
                    <td>${vehiculo.year}</td>
                    <td>${vehiculo.modelo}</td>
                    <td>${vehiculo.color}</td>
                    <td>${vehiculo.propietario}</td>

                    <td>
                        <button class="btn-edit" onclick="editarVehiculo(${i})">
                            Editar
                        </button>

                        <button class="btn-delete" onclick="eliminarVehiculo(${i})">
                            Eliminar
                        </button>
                    </td>
                </tr>
            `;

        }

    }

};


//REGISTRAR O ACTUALIZAR VEHICULO

form.addEventListener("submit", (e) => {

    e.preventDefault();

    let placa = document.getElementById("placa").value;
    let marca = document.getElementById("marca").value;
    let year = document.getElementById("year").value;
    let modelo = document.getElementById("modelo").value;
    let color = document.getElementById("color").value;
    let propietario = document.getElementById("propietario").value;


    let vehiculo = {

        placa: placa,
        marca: marca,
        year: year,
        modelo: modelo,
        color: color,
        propietario: propietario

    };


    if (editIndex.value === "") {

        vehiculos.push(vehiculo);

    }

    else {

        vehiculos[editIndex.value] = vehiculo;

        editIndex.value = "";

        btnSubmit.value = "REGISTRAR VEHICULO";

        btnCancelar.style.display = "none";

    }


    guardarVehiculos();

    mostrarVehiculos();

    form.reset();

});


//EDITAR VEHICULO

const editarVehiculo = (index) => {

    let vehiculo = vehiculos[index];

    document.getElementById("placa").value = vehiculo.placa;
    document.getElementById("marca").value = vehiculo.marca;
    document.getElementById("year").value = vehiculo.year;
    document.getElementById("modelo").value = vehiculo.modelo;
    document.getElementById("color").value = vehiculo.color;
    document.getElementById("propietario").value = vehiculo.propietario;


    editIndex.value = index;

    btnSubmit.value = "ACTUALIZAR VEHICULO";

    btnCancelar.style.display = "inline-block";

};


//CANCELAR EDICION
btnCancelar.addEventListener("click", () => {

    form.reset();

    editIndex.value = "";

    btnSubmit.value = "REGISTRAR VEHICULO";

    btnCancelar.style.display = "none";

});


//ELIMINAR VEHICULO

const eliminarVehiculo = (index) => {

    if (confirm("¿Deseas eliminar este vehículo?")) {

        vehiculos.splice(index, 1);

        guardarVehiculos();

        mostrarVehiculos();

    }

};


//BUSCAR VEHICULOS
inputBuscar.addEventListener("input", () => {

    mostrarVehiculos(inputBuscar.value);

});


//MOSTAR VEHICULOS AL ABRIR LA PAGINA

mostrarVehiculos();