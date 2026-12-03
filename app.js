// =============================================================================
// app.js · UD03 · Proyecto de facturación
// Ámbito:  Hotel
// =============================================================================

// Funciones de pintado que se dan hechas (ver ui.js).
import { pintarFicha, pintarTabla, mostrarEstado } from "./ui.js";

// Prueba de carga: si ves este mensaje en la consola, el script está enlazado.
console.log("app.js cargado correctamente");
mostrarEstado("app.js cargado correctamente");


// 1.1. Objetos literales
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
    "Fecha entrada": facturaDeEstancia.estancia.fechaEntrada,
    "Fecha salida": facturaDeEstancia.estancia.fechaSalida,
    Concepto: facturaDeEstancia.concepto,
    "Noches": facturaDeEstancia.noches,
    "Precio unitario": `${facturaDeEstancia.precioUnitario} ${configuracion.moneda}`,
    Importe: `${importe} ${configuracion.moneda}`
});


// 1.2 Referencias y copia
// Alias: no copia nada, apunta al mismo objeto
const alias = facturaDeEstancia;  
console.log(alias === facturaDeEstancia);  // true

// Copia superficial: objeto nuevo, pero los objetos anidados se comparten
const copiaSuperficial = {...facturaDeEstancia};
console.log(copiaSuperficial === facturaDeEstancia);  // false
console.log(copiaSuperficial.cliente === facturaDeEstancia.cliente);  // true

// structuredClone(): copia tambien los objetos anidados
const duplicado = structuredClone(facturaDeEstancia);
console.log(duplicado.cliente === facturaDeEstancia.cliente);  // false

duplicado.numero = "F-2027-0002";
duplicado.noches = 2;
duplicado.cliente.email = "martina@gmail.com";

// Exigencia propia, misma reserva cambiando fechas
duplicado.estancia.fechaEntrada = "2027-01-14";
duplicado.estancia.fechaSalida = "2027-01-16";

duplicado.cliente.direccionEnvio = {
    ciudad: "Granada"
};

duplicado.cliente.telefono = "600123456";

duplicado.cliente.empresa = {
    nombre: "Viajes del Sur S.L."
};

console.log(facturaDeEstancia.cliente.email);  // juan@gmail.com
console.log(duplicado.cliente.email);          // martina@gmail.com


// Mostrar el duplicado en #oferta
const importeDuplicado = duplicado.noches * duplicado.precioUnitario;

pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
    Fecha: duplicado.fecha,
    Cliente: duplicado.cliente.nombre,
    Email: duplicado.cliente.email,
    NIF: duplicado.cliente.nif,
    Emisor: duplicado.emisor.nombre,
    "Fecha entrada": duplicado.estancia.fechaEntrada,
    "Fecha salida": duplicado.estancia.fechaSalida,
    Concepto: duplicado.concepto,
    "Noches": duplicado.noches,
    "Precio unitario": `${duplicado.precioUnitario} ${configuracion.moneda}`,
    Importe: `${importeDuplicado} ${configuracion.moneda}`
});

// Porque no era suficiente con ...
/*
El operador ... solo copia el primer nivel. Las propiedades cliente, emisor y estancia son objetos,
y en la copia siguen apuntando a los mismos objetos que en la original. Si cambiara copiaSuperficial.cliente.email
o copiaSuperficial.estancia.fechaEntrada, tambien cambiaria la factura original. 
*/

// 1.3 Metodos y this
// Crear el objeto operaciones con los metodos de calculo de la factura
const operaciones = {
    calcularBase() {
        return this.noches * this.precioUnitario;
    },
    calcularIva() {
        return this.calcularBase() * configuracion.iva;
    },
    calcularTasaTuristica() {
        return this.noches * 1; 
    },
    calcularTotal() {
        return this.calcularBase() + this.calcularIva() + this.calcularTasaTuristica();
    }
}; 

// Asignar los metodos al objeto facturaDeEstancia
facturaDeEstancia.calcularBase = operaciones.calcularBase;
facturaDeEstancia.calcularIva = operaciones.calcularIva;
facturaDeEstancia.calcularTasaTuristica = operaciones.calcularTasaTuristica;
facturaDeEstancia.calcularTotal = operaciones.calcularTotal;

duplicado.calcularBase = operaciones.calcularBase;
duplicado.calcularIva = operaciones.calcularIva;
duplicado.calcularTasaTuristica = operaciones.calcularTasaTuristica;
duplicado.calcularTotal = operaciones.calcularTotal;

console.log(facturaDeEstancia.calcularBase());  // 840 (7 noches * 120 €/noche)
console.log(duplicado.calcularBase());          // 240 (2 noches * 120 €/noche)


console.log(facturaDeEstancia.calcularIva());    // 84 (10% de 840)
console.log(duplicado.calcularIva());            // 24 (10% de 240)

console.log(facturaDeEstancia.calcularTasaTuristica());  // 7 (7 noches * 1 €/noche)
console.log(duplicado.calcularTasaTuristica());          // 2 (2 noches * 1 €/noche)

console.log(facturaDeEstancia.calcularTotal());  // 931 (840 + 84 + 7)
console.log(duplicado.calcularTotal());          // 266 (240 + 24 + 2)


function pintarFacturas() {
    pintarFicha("#ficha-principal", `Factura ${facturaDeEstancia.numero}`, {
    Fecha: facturaDeEstancia.fecha,
    Cliente: facturaDeEstancia.cliente.nombre,
    NIF: facturaDeEstancia.cliente.nif,
    Emisor: facturaDeEstancia.emisor.nombre,
    "Fecha entrada": facturaDeEstancia.estancia.fechaEntrada,
    "Fecha salida": facturaDeEstancia.estancia.fechaSalida,
    Concepto: facturaDeEstancia.concepto,
    "Noches": facturaDeEstancia.noches,
    "Precio unitario": `${facturaDeEstancia.precioUnitario} ${configuracion.moneda}`,
    "Envio a": facturaDeEstancia.cliente.direccionEnvio?.ciudad ?? "Sin indicar",
    "Telefono": facturaDeEstancia.cliente.telefono ?? "Sin indicar",
    "Empresa": facturaDeEstancia.cliente.empresa?.nombre ?? "Particular",
    Base: `${facturaDeEstancia.calcularBase()} ${configuracion.moneda}`,
    IVA: `${facturaDeEstancia.calcularIva()} ${configuracion.moneda}`,
    "Tasa turística": `${facturaDeEstancia.calcularTasaTuristica()} ${configuracion.moneda}`,
    Total: `${facturaDeEstancia.calcularTotal()} ${configuracion.moneda}`
    });
    
    pintarFicha("#oferta", `Factura ${duplicado.numero}`, {
    Cliente: duplicado.cliente.nombre,
    Email: duplicado.cliente.email,
    "Fecha entrada": duplicado.estancia.fechaEntrada,
    "Fecha salida": duplicado.estancia.fechaSalida,
    Concepto: duplicado.concepto,
    "Noches": duplicado.noches,
    "Envio a": duplicado.cliente.direccionEnvio?.ciudad ?? "Sin indicar",
    "Teléfono": duplicado.cliente.telefono ?? "Sin indicar",
    "Empresa": duplicado.cliente.empresa?.nombre ?? "Particular",
    "Precio unitario": `${duplicado.precioUnitario} ${configuracion.moneda}`,
    "Tasa turística": `${duplicado.calcularTasaTuristica()} ${configuracion.moneda}`,
    Total: `${duplicado.calcularTotal()} ${configuracion.moneda}`    
    });
}

pintarFacturas();


const botonRecalcular = document.querySelector("#recalcular");

// Esto falla ya que pasamos el metodo directamente como referencia, por lo tanto se desvincula del objeto facturaDeEstancia.
// Cuando se ejecuta la funcion el this apunta al elemento HTML del boton, por lo que this.subtotal y this.iva serian undefined.
// botonRecalcular.addEventListener("click", facturaDeEstancia.calcularTotal); 

botonRecalcular.addEventListener("click", () => {
    facturaDeEstancia.noches += 1;
    pintarFacturas();
    mostrarEstado(`Total recalculado: ${facturaDeEstancia.calcularTotal()} ${configuracion.moneda}`);
}); 


// 1.4 Encadenamiento opcional ?
// console.log(facturaDeEstancia.cliente.direccion.ciudad);    // TypeError: direccion es undifined
console.log(facturaDeEstancia.cliente.direccionEnvio?.ciudad ?? "Sin indicar");

// Llamada a un método que no existe.
// al poner?.() no se produce ningún error.
facturaDeEstancia.aplicarDescuento?.();
