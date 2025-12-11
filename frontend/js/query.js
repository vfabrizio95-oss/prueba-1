const { createClient } = require('@supabase/supabase-js');

// Inicializa el cliente de Supabase con las claves de entorno
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Función para insertar un cliente
async function insertarCliente(cliente) {
    const { data, error } = await supabase
        .from('clientes')
        .insert([cliente])
        .select('*'); // Obtener el cliente insertado

    if (error) {
        console.error('Error al insertar cliente:', error);
        return null;
    }

    console.log('Cliente insertado correctamente:', data);
    return data[0];
}

// Función para insertar un préstamo
async function insertarPrestamo(prestamo) {
    const { data, error } = await supabase
        .from('prestamos')
        .insert([prestamo])
        .select('*'); // Obtener el préstamo insertado

    if (error) {
        console.error('Error al insertar préstamo:', error);
        return null;
    }

    console.log('Préstamo insertado correctamente:', data);
    return data[0];
}

// Función para insertar un pago
async function insertarPago(pago) {
    const { data, error } = await supabase
        .from('pagos')
        .insert([pago])
        .select('*'); // Obtener el pago insertado

    if (error) {
        console.error('Error al insertar pago:', error);
        return null;
    }

    console.log('Pago insertado correctamente:', data);
    return data[0];
}

// Función para obtener todos los préstamos
async function obtenerPrestamos() {
    const { data, error } = await supabase
        .from('prestamos')
        .select('*');

    if (error) {
        console.error('Error al obtener préstamos:', error);
        return [];
    }

    return data;
}

// Función para obtener todos los pagos
async function obtenerPagos() {
    const { data, error } = await supabase
        .from('pagos')
        .select('*');

    if (error) {
        console.error('Error al obtener pagos:', error);
        return [];
    }

    return data;
}

// Función para obtener todos los cierres de caja
async function obtenerCierresCaja() {
    const { data, error } = await supabase
        .from('cierresCaja')
        .select('*');

    if (error) {
        console.error('Error al obtener cierres de caja:', error);
        return [];
    }

    return data;
}

module.exports = {
    insertarCliente,
    insertarPrestamo,
    insertarPago,
    obtenerPrestamos,
    obtenerPagos,
    obtenerCierresCaja
};
