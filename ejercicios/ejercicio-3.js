function getByIdx(arr, idx) {
    // Validar que el índice no sea negativo
    if (idx < 0) {
        return "El índice no puede ser menor que cero";
    }

    // Validar que el índice exista en el array
    if (idx >= arr.length) {
        return "El índice no existe en el array";
    }

    // Si todo está bien, retornar el elemento
    return arr[idx];
}