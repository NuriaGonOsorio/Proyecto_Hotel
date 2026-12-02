// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito: (escribe aquí el tuyo: Hotel, Gimnasio, Taller, Autoescuela o Restaurante)
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");

// Configuracion comun para todas las facturas.
const configuracion = Object.freeze({
    iva: 0.10,
    moneda: "€",
});

// Datos del emisor
const fechaEntrada = new Date("2027-01-04");
const fechaSalida = new Date("2027-01-10");
const estancia = { 
    fechaEntrada: fechaEntrada,
    fechaSalida: fechaSalida,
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
    estancia: estancia,
    concepto: "Estancia en el hotel",
    unidades: 6,
    precioUnitario: 100,
    pagada: false
 };

 // Consultar propiedades: con punto o con corchetes.
console.log(facturaDeEstancia.numero);
console.log(facturaDeEstancia["precioUnitario"]);
console.log(facturaDeEstancia.cliente.email);

// Con corchetes
const campo = "dias";
console.log(facturaDeEstancia[campo]);
console.log(factura.campo); 

