// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito:  Hotel
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");


// 1.1. 
// Configuracion comun para todas las facturas.
const configuracion = Object.freeze({
    iva: 0.10,
    moneda: "€",
});

// Datos del emisor
const nombre = "Hotel Paraiso S.L.";
const cif = "N14102005";
const ciudad = "Jaén";
const emisor = {nombre, cif, ciudad};

// Exigencia propia
const estancia = { 
    fechaEntrada: "2027-01-04",
    fechaSalida: "2027-01-10",
};

// Factura principal
 const facturaDeEstancia = {
    numero: "F-2027-0001",
    fecha: "2027-01-10",
    cliente: {
        nombre: "Juan Pérez",
        nif: "12345678A",
        email: "juan@gmail.com"
    }, 
    emisor,
    estancia,
    concepto: "Habitación doble",
    noches: 6,
    precioUnitario: 100,
    pagada: false
 };

 // Consultar propiedades: con punto o con corchetes.
console.log(facturaDeEstancia.numero);
console.log(facturaDeEstancia["precioUnitario"]);
console.log(facturaDeEstancia.cliente.email);
console.log(facturaDeEstancia.estancia.fechaEntrada);

// Con corchetes
const campo = "noches";
console.log(facturaDeEstancia[campo]);  // 6
console.log(facturaDeEstancia.campo);   // undefined

// Modificar, añadir y eliminar propiedades
facturaDeEstancia.noches = 7;                        // Modificar
facturaDeEstancia["precioUnitario"] = 120;           // Modificar
facturaDeEstancia.formaPago = "tarjeta";             // Añadir
facturaDeEstancia.notaInterna = "Cliente habitual";  // Añadir  
delete facturaDeEstancia.notaInterna;                // Eliminar

// configuracion.iva = 0.10; // TypeError: el objeto está congelado.

// Calcular importe total
const importe = facturaDeEstancia.noches * facturaDeEstancia.precioUnitario;

// Pintar ficha de la factura
pintarFicha("#ficha-principal", `Factura ${facturaDeEstancia.numero}`, {
    Fecha: facturaDeEstancia.fecha,
    Cliente: facturaDeEstancia.cliente.nombre,
    NIF: facturaDeEstancia.cliente.nif,
    Emisor: facturaDeEstancia.emisor.nombre,
    "Fecha de entrada": facturaDeEstancia.estancia.fechaEntrada,
    "Fecha de salida": facturaDeEstancia.estancia.fechaSalida,
    Concepto: facturaDeEstancia.concepto,
    "Noches": facturaDeEstancia.noches,
    "Precio unitario": `${facturaDeEstancia.precioUnitario} ${configuracion.moneda}`,
    Importe: `${importe} ${configuracion.moneda}`
});


