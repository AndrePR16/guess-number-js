console.log('¡Hola desde JavaScript!');
// --- Variables con let (pueden cambiar) ---
let nombre="Johnn André Peña Rivera";
// Declara una variable 'edad' con tu edad real (usa let)
let edad=30;
// Declara una variable 'estaAprendiendo' con valor true (usa let)
let estaAprendiendo=true;
// --- Imprime cada variable ---
console.log("el tipo de dato de nombre",typeof nombre);
console.log("El tipo de dato de edad es", typeof edad);
console.log("El tipo de dato de estaAprendiendo es",typeof estaAprendiendo);
console.log("Me llamo",nombre,"y tengo",edad,"años");
console.log(estaAprendiendo);
// --- Verifica los tipos de dato ---
console.log("Qué tipo de dato es?",typeof nombre);       // ¿Qué tipo es?
// Usa typeof para verificar el tipo de 'edad' y 'estaAprendiendo'
// ¿Qué esperas que diga? Escríbelo en un comentario antes de ejecutar
const curso="code 101"
console.log("Estoy en el curso", curso)

// --- Operadores aritméticos ---
let a = 20;
let b = 7;

console.log('Suma:', a + b);        // 27
console.log('Resta:', a - b);       // 13
// Completa las 3 operaciones que faltan:
// - Multiplicación (usa *)
console.log("Multiplicación:",a * b);  //140
// - División (usa /)
console.log("División:", a / b);
// - Módulo (usa % — devuelve el residuo de la división)
console.log("Modulo:", a % b);
// - Potencia (usa ** — devuelve la potencia elevada)
console.log("Potencia:", a ** b);

console.log("EJEMPLO CODIGO - CUIDADO CON LOS STRINGS---");
// --- ¿Qué resultado esperas? ---
console.log('5' + 3);    // ¿53 o 8? (53 une texto)
console.log(5 + 3);      // ¿53 o 8? (8 es una suma)
console.log('5' - 3);    // ¿Qué pasa aquí? (2 lo toma como resta)

console.log("EJEMPLO CODIGO PROMPT---------");
/*let miedad=prompt("Escribe tu edad");
console.log("Mi edad es "+miedad);
console.log(miedad+2); //CONCATENO PORQUE miedad es string
console.log("El tipo de dato que nos da prompt es "+typeof miedad);
console.log(Number(miedad)+2);
let miEdad2=Number(miedad);*/

console.log("EJEMPLO CODIGO CASTING O CONVERSION DE TIPOS DE DATOS---------");
let texto1=String(342323);
console.log(typeof texto1);

let numero1=Number("30");
console.log(numero1+2); //32
console.log("El tipo de dato al que convertimos es "+typeof miedad);

// --- Entrada del usuario ---
let nombreUsuario = prompt('¿Cómo te llamas?');
// Pide la edad al usuario con prompt() y guárdala en 'edadUsuario'
let edadUsuario = prompt('¿Cuál es tu edad?');

// --- Salida al usuario ---
// Muestra un alert que diga: "Hola [nombre], tienes [edad] años."
console.log("Hola "+nombreUsuario+", tienes " + edadUsuario+" años");
alert("Hola " + nombreUsuario + ", tienes " + edadUsuario + " años");
// Usa concatenación con + para unir las variables con el texto

// --- Verifica en consola ---
console.log('Nombre:', nombreUsuario);
// Imprime la edad y su tipo de dato (usa typeof)
console.log(edadUsuario,"años y su tipo de dato es", typeof edadUsuario);
// Pregúntate: ¿por qué el tipo no es "number"?

// Forma 1: Concatenación con +
let saludo1 = 'Hola ' + nombreUsuario + ', tienes ' + edadUsuario + ' años.';
console.log(saludo1);

// Forma 2: Template literals con `` (backticks)
// Escribe el mismo saludo usando backticks (`) y ${variable}
// let saludo2 = ...
// console.log(saludo2);