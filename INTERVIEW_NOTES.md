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
