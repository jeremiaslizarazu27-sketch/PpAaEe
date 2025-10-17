
const recetas = [
  {
    nombre: "Tostadas francesas",
    ingredientes: ["pan", "huevo", "leche", "azúcar", "manteca", "canela"],
    preparacion: "Batí los huevos con la leche, azúcar y canela. Pasá el pan por la mezcla y cociná en manteca hasta dorar."
  },
  {
    nombre: "Panqueques",
    ingredientes: ["harina", "leche", "huevo", "azúcar", "sal", "aceite"],
    preparacion: "Mezclá todos los ingredientes hasta obtener una masa líquida. Cociná porciones en una sartén de ambos lados."
  },
  {
    nombre: "Tortilla de papas",
    ingredientes: ["papa", "huevo", "aceite", "sal", "cebolla"],
    preparacion: "Freí las papas y cebolla en aceite. Agregá los huevos batidos y cociná hasta dorar de ambos lados."
  },
  {
    nombre: "Arroz con pollo",
    ingredientes: ["arroz", "pollo", "cebolla", "morron", "ajo", "aceite", "sal", "caldo"],
    preparacion: "Rehogá pollo, cebolla, ajo y morrón. Agregá arroz, caldo y cociná a fuego medio hasta que el arroz esté tierno."
  },
  {
    nombre: "Budín de pan",
    ingredientes: ["pan", "leche", "azúcar", "huevo", "vainilla", "pasas", "manteca"],
    preparacion: "Remojá el pan en leche, agregá azúcar, huevos y vainilla. Mezclá, añadí pasas y horneá hasta que esté firme."
  },
  {
    nombre: "Pizza casera",
    ingredientes: ["harina", "agua", "levadura", "sal", "aceite", "tomate", "queso", "orégano"],
    preparacion: "Prepará la masa con harina y levadura. Dejá levar, agregá salsa y queso, y horneá hasta dorar."
  },
  {
    nombre: "Empanadas de carne",
    ingredientes: ["carne picada", "cebolla", "pimiento", "aceitunas", "masa", "comino", "huevo", "aceite"],
    preparacion: "Rehogá la carne con cebolla, pimiento y condimentos. Rellená la masa y horneá o freí hasta dorar."
  },
  {
    nombre: "Fideos con salsa",
    ingredientes: ["fideos", "tomate", "ajo", "aceite", "queso", "sal", "albahaca"],
    preparacion: "Cociná los fideos y mezclá con una salsa hecha con tomate, ajo y albahaca. Serví con queso rallado."
  },
  {
    nombre: "Ensalada mixta",
    ingredientes: ["lechuga", "tomate", "cebolla", "zanahoria", "aceite", "vinagre", "sal"],
    preparacion: "Cortá todos los vegetales y mezclalos con aceite, vinagre y sal al gusto."
  },
  {
    nombre: "Tarta de atún",
    ingredientes: ["atún", "masa", "huevo", "cebolla", "aceite", "queso", "morron"],
    preparacion: "Rehogá la cebolla y el morrón, mezclá con atún y huevo. Rellená la masa y horneá hasta dorar."
  },
  {
    nombre: "Omelette de queso",
    ingredientes: ["huevo", "queso", "manteca", "sal", "pimienta"],
    preparacion: "Batí los huevos, cociná en manteca y agregá el queso antes de doblar. Serví caliente."
  },
  {
    nombre: "Pollo al horno con papas",
    ingredientes: ["pollo", "papa", "ajo", "aceite", "romero", "sal", "pimienta"],
    preparacion: "Colocá el pollo y las papas en una fuente, condimentá y horneá hasta que esté bien dorado."
  },
  {
    nombre: "Sopa de verduras",
    ingredientes: ["zanahoria", "papa", "zapallo", "cebolla", "caldo", "sal", "aceite"],
    preparacion: "Herví todas las verduras en caldo hasta que estén tiernas. Podés licuar para una textura cremosa."
  },
  {
    nombre: "Tarta de zapallitos",
    ingredientes: ["zapallito", "masa", "queso", "huevo", "cebolla", "aceite", "sal"],
    preparacion: "Salteá zapallitos y cebolla, mezclá con huevo y queso, y horneá en una masa hasta dorar."
  },
  {
    nombre: "Berenjenas al horno",
    ingredientes: ["berenjena", "aceite", "queso", "sal", "ajo", "perejil"],
    preparacion: "Cortá las berenjenas en rodajas, condimentá y horneá con queso rallado hasta gratinar."
  },
  {
    nombre: "Guiso de lentejas",
    ingredientes: ["lentejas", "cebolla", "papa", "zanahoria", "tomate", "aceite", "sal"],
    preparacion: "Cociná las lentejas con las verduras picadas y tomate. Dejá hervir hasta que espese el guiso."
  },
  {
    nombre: "Ensalada de frutas",
    ingredientes: ["banana", "manzana", "naranja", "pera", "azúcar", "limón"],
    preparacion: "Cortá todas las frutas en cubos, mezclalas con azúcar y un toque de jugo de limón."
  },
  {
    nombre: "Tarta de pollo",
    ingredientes: ["pollo", "masa", "cebolla", "queso", "crema", "huevo", "sal"],
    preparacion: "Rehogá la cebolla, mezclá con pollo desmenuzado, crema y huevo. Rellená la masa y horneá."
  }
];


document.getElementById("buscar").addEventListener("click", () => {
  const input = document.getElementById("ingrediente").value.toLowerCase().trim();
  const resultado = document.getElementById("resultado");
  resultado.innerHTML = "";

  if (input === "") {
    resultado.innerHTML = "<li>Por favor escribí al menos un ingrediente.</li>";
    return;
  }

  const ingredientesIngresados = input.split(",").map(i => i.trim()).filter(Boolean);

  
  const filtradas = recetas.filter(r =>
    ingredientesIngresados.every(ing =>
      r.ingredientes.some(ri => ri.toLowerCase().includes(ing))
    )
  );

  if (filtradas.length > 0) {
    filtradas.forEach(r => {
      const li = document.createElement("li");
      li.innerHTML = `
        <strong>${r.nombre}</strong><br>
        <em>Ingredientes:</em> ${r.ingredientes.join(", ")}<br>
        <em>Preparación:</em> ${r.preparacion}
      `;
      resultado.appendChild(li);
    });
  } else {
    resultado.innerHTML = "<li>No se encontraron recetas con esos ingredientes.</li>";
  }
});