# JavaScript Technical Interview Notes

Fintech Interview Lab - APP 01

## PASO 0 - Project Setup

### Separation of Concerns

Separar las responsabilidades de una aplicacion facilita
su mantenimiento, reutilizacion y pruebas.

Aplicacion:
- core: logica de negocio.
- components: interfaz de usuario.
- services: comunicacion con servicios externos.
- data: datos simulados.
- utils: funciones reutilizables.

### ES Modules

Sistema de modulos de JavaScript basado en import y export.
Permite organizar y reutilizar codigo entre archivos.

### Dependencies vs DevDependencies

Dependencies:
Dependencias requeridas por la aplicacion.

DevDependencies:
Herramientas utilizadas principalmente durante el
desarrollo, compilacion y pruebas.

### Package Lock

Registra las versiones exactas del arbol de dependencias
para facilitar instalaciones reproducibles.

### Hot Module Replacement (HMR)

Permite actualizar modulos modificados durante el
desarrollo sin recargar necesariamente toda la pagina.

### Cache Busting

Tecnica para evitar la reutilizacion de recursos
desactualizados almacenados en cache.

Vite genera archivos con identificadores asociados
a su contenido durante el build de produccion.

### Development vs Production

El servidor de desarrollo facilita la escritura de codigo.
El build genera archivos optimizados para produccion.

Una aplicacion estatica compilada puede distribuirse
sin mantener un proceso de Node.js en ejecucion.

---

Los fundamentos de JavaScript se documentaran
progresivamente conforme avance la implementacion.

## PASO 1 - Financial Dashboard UI

### Arrow Functions

Sintaxis alternativa para declarar funciones.
No tienen su propio this y permiten retorno implicito
cuando su cuerpo es una expresion.

Aplicacion:
Funciones renderSidebar, renderHeader, renderSummary
y renderTransactions.

### Parameters vs Arguments

Los parametros son las variables declaradas en una funcion.
Los argumentos son los valores proporcionados al invocarla.

### Template Literals

Cadenas delimitadas por backticks que permiten contenido
multilinea e interpolacion de expresiones mediante ${}.

Aplicacion:
Generacion de plantillas HTML reutilizables.

### Function Composition and Modularity

Construccion de soluciones complejas mediante unidades
pequenas con responsabilidades especificas.

Aplicacion:
main.js integra los componentes del dashboard.

### DOM

Representacion del documento HTML como un arbol de nodos
que JavaScript puede consultar y modificar.

Aplicacion:
document.querySelector selecciona el contenedor principal.
innerHTML permite insertar contenido HTML.

Precaucion:
No insertar datos externos sin tratamiento seguro mediante
innerHTML, debido al riesgo de vulnerabilidades XSS.

### Vanilla JavaScript vs React

Vanilla JavaScript requiere gestionar directamente
las actualizaciones del DOM.

React permite describir declarativamente la interfaz
en funcion de los datos y el estado.

### CSS Grid vs Flexbox

Grid permite organizar elementos en dos dimensiones.
Flexbox organiza elementos principalmente en una dimension.

### Design Tokens

Valores reutilizables que centralizan decisiones visuales,
como colores, dimensiones y bordes.

Aplicacion:
CSS Custom Properties declaradas en :root.

### Interview Questions

1. Que diferencia existe entre parametros y argumentos?
2. Que diferencias existen entre arrow functions y funciones tradicionales?
3. Que son los template literals?
4. Que es el DOM?
5. Que riesgos presenta innerHTML?
6. Que diferencia existe entre Vanilla JavaScript y React?
7. Que diferencia existe entre CSS Grid y Flexbox?

## STEP 2 - Variables, Scope, Hoisting and TDZ

### Variables and Scope

- var: function scope, initialized with undefined.
- let: block scope, supports reassignment.
- const: block scope, prevents variable reassignment.
- Lexical scope: accessibility based on declaration location.
- Module scope: bindings available within an ES module.
- Block scope: bindings available within a specific block.

### Hoisting

JavaScript establishes declaration bindings before executing
the instructions of their scope.

- var: initialized with undefined.
- let and const: remain uninitialized until their declaration.
- Function declarations: available before their textual declaration.
- Function expressions: availability depends on their variable binding.

### Temporal Dead Zone (TDZ)

The period between entering a lexical scope and initializing
a lexical binding. Accessing it produces a ReferenceError.

### ReferenceError vs TypeError

- ReferenceError: accessing an unavailable or uninitialized binding.
- TypeError: performing an invalid operation on an existing value.

### Interview questions

1. What is the difference between var, let and const?
2. What is lexical scope?
3. What is hoisting?
4. Do let and const have hoisting?
5. What is the Temporal Dead Zone?
6. Why can function declarations be called before declaration?
7. Can arrow functions be called before initialization?
8. What is the difference between ReferenceError and TypeError?

### Practical implementation

- src/core/transactionEngine.js
- src/components/summary.js
- scripts/hoisting-demo.js

Validation command:

    node scripts/hoisting-demo.js
