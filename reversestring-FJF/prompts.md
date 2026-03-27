# 📌 Documentación de Prompts

## 🤖 Chatbot utilizado
- ChatGPT (OpenAI)

## 🔢 Cantidad de prompts utilizados
- 7 prompts

## Link del chat
[Chat compartido](https://chatgpt.com/share/69c6364f-4248-83e9-843d-c981e5aaa669)

---

## 📝 Lista de prompts

### Prompt 1
Objetivo: Se desea crear una página web con lógica en javascript que invierta el orden de una cadena de texto.

Formato esperado de salida:
- Archivo index.html 
- Archivo script.js 

Advertencias y Contexto:
- Tecnologías a usar: JavaScript
- Utilizar librerías recomendadas para realizar un estilo moderno de diseño web (estructura: debe ser una tabla en su primera fila deberá tener Original | Invertido (algo asi similar a google traductor) y la segunda y ultima fila deberá tener en la columna de original lo escrito y en invertido la frase invertida (solo se puede escribir dentro del original).
- Por cada palabra ingresada automáticamente sin apretar ningún botón se deberá mostrar la palabra inversa (en tiempo real) respetando mayúsculas, minúsculas, espacios, carácteres especiales y  demás posibles opciones. Ejemplo: Soy Juan -> nauJ yoS.
- Habrá un botón adicional (similar a los de copiar en portapapeles) para copiar el texto invertido.
- Utilizar buenas prácticas para realizar la página web como un experto en la realización de las mismas con JavaScript.
- Cuando se copia la invertida debería mostrarse un mensaje en pantalla "Se ha copiado la frase invertida al portapapeles"
- Debería existir un botón de eliminar (item de basurero) para eliminar todo el texto escrito en Original.
- Debería tener centrado todo lo anteriormente mencionado con fondo y diseño moderno como si el que lo hubiera hecho sería experto en creación de frontend, teniendo en cuenta la tipografía más amigable (amigable = evita fatiga visual y es legible fácilmente, legible tambien por el tamaño).

Pasos a seguir para el desarrollo de la página web: 
1. Crear la lógica (función) de invertir palabras 
2. Crear botones y probar funcionalidad 
3. Terminar el diseño moderno y amigable de botones, tabla, fondo, tipografía, etc (página web) 
4. Realizar lista de casos de prueba para verificación de que todo lo solicitado funciona de la manera adecuada a los requerimientos o consignas. 

Notas adicionales: 
- Si se precisa más información para el desarrollo adecuado de la página web solicitarla para evitar ambigüedades y clarificar. 
- Cada paso es secuencial y no se empezará a realizar el siguiente hasta terminar el anterior y revisar que este correcto en funcionalidad y cumpla con los requerimientos.
- Si vez posibilidad de adaptar de una mejor manera los pasos, eres libre de modificarlos a tus conocimientos y experiencia más avanzada para un mejor desarrollo en esta página web.

---

### Prompt 2
Funciona correctamente, sigamos al paso 2.

---

### Prompt 3
Paso 2 correctamente ejecutado, ejecutemos el siguiente paso.

---

### Prompt 4 
[Imagen Adjunta](https://drive.google.com/file/d/1zeGbRIyS7QAQZZ57yHv0sdNHrD3dJ4Bx/view?usp=sharing)

Detenemos ejecucion en paso 3. Hay ciertos problemas visuales:
1. los bloques de texto donde se escribe el original y donde se invierte estan asimetricos dando una mala primera impresión como UI.
2. los botones deberían estar simplificados...
3. mejorar mensaje de copiado...

---

### Prompt 5
Esta aprobado pero quiero hacer 2 cambios:
1. bloquear resize del textarea
2. cambiar el sistema de mensaje (sin sweet alert)

---

### Prompt 6
Perfecto, sigamos con el paso 4.

---

## ✅ Prompt final para Pull Request 
### Prompt 7 (final)

Con eso esta perfecto, el único problema que encontré es que no se puede invertir los emojis (sale como desconocido o signos de pregunta). 

Y ahora a completar la documentación: prompt utilizado y el chatbot utilizado en prompts.md. Si has usado más de un prompt hasta llegar a una solución adecuada, añade todos en orden. Añade además el prompt final en el comentario del pull request. 

Dar la corrección correspondiente minima de ese bug y documentar en un markdown para copiar y pegar lo solicitado (chatbot utilizado: ChatGPT, cantidad de prompts: X, lista de prompts, ej: prompt 1: el primero prompt escrito.)
