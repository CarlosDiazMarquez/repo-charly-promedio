console.log("hola mundo");
 const nombre = "Carlos";
 let apellido = "Diaz";

 console.log(nombre);
 console.log(apellido);

 // nombre = "Daniel";
 apellido = "Cruz";

 console.log(apellido);

 //objetos de JavaScript

 const persona = {
    nombre : "Carlos", 
    apellidos : "Name",
    edad : 20,
    apodos : [
        "charly",
        "daddy",
        "handsome"
    ]
 };
 persona.apellidos = "Carlos Diaz"
 console.log(persona.apellidos);
 console.log("=========Fin Objetos=========")
 //funciones de javaScript

 const toFixedTrunc = (num, decimales) => {
    //10 elevado al numero de decimales que deseaa conservar
    const factor = Math.pow(10, decimales);

    //Multiplica, corta los decimales restantes y vuelve a dividir
    const truncado = Math.trunc(num * factor) / factor;

    //Retorna el String con el formato fijo final sin redondear
    return truncado.toFixed(decimales);
 }

// function saludar (nombre) {
   // return "Hola " + nombre;
 //}

 //const saludar = (nombre) => {
   // return "hola " + nombre;
 //}
  const saludar = nombre => 
     "hola " + nombre;
 
  const saludo = saludar(persona.apellido); // == "Hola Carlos"
  console.log(saludo); 

  console.log("=========Fin funciones=========")
    console.log("=========Listas=========")

    const listaNumeros = [
        5, 10, 3, 8, 9
    ];

    console.log(listaNumeros);
    listaNumeros[3] = 7;
    console.log(listaNumeros);

    const numerosMultiplicados = listaNumeros.map(
        (numeroEnElQueVoy) => {
            return numeroEnElQueVoy *3;
        }
    );
    console.log(numerosMultiplicados);

    const numeroEnObjetos = listaNumeros.map(
    (numeroEnElQueVoy) => {
        return {
            valor: numeroEnElQueVoy
        }
    }
    );
    console.log(numeroEnObjetos);

    //funcion filter

    const numerosX = [90, 70, 30, 10, 50];
    const numerosFiltrados = numerosX.filter(
        (numX) => numX > 50
        
    );
    console.log(numerosFiltrados);

    const personas = [
        {
            nombre: "Carlos",
            edad: 19
        },
        {
            nombre: "Isaac",
            edad: 20
        },
        {
            nombre: "menny",
            edad: 16
        },
    ];

    const personaMayores = personas.filter(
        (personaX) => {
            return personaX.edad > 17;
        }
    );

    console.log(personaMayores);

    //funcion reduce

    const numerosY = [3, 6, 9, 12, 16];

    const sumaNumeros = numerosY.reduce (
        (variablePersistente, elemento) => {
           variablePersistente + elemento;
            return variablePersistente;
        },
        0
    );
    console.log(sumaNumeros);
    






