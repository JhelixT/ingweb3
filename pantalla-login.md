# 📋 Documento de Requerimientos — Sistema de Login y Registro

## 1. Resumen del sistema

Sistema **independiente** cuyo propósito es ofrecer una **pantalla de login** que permita a un usuario autenticarse y confirmar el acceso mediante un mensaje de bienvenida. Incluye además una **pantalla de registro** para que los usuarios que no existan puedan crear una cuenta. No forma parte de un sistema mayor ni incluye funcionalidades adicionales más allá de la autenticación, el registro y el cierre de sesión.

> **Nota sobre tecnología:** La elección de la tecnología (lenguaje, framework, etc.) queda **fuera del alcance de este análisis** y será definida por el **agente de desarrollo**.

## 2. Usuarios y roles

- **Un solo tipo de usuario**: no existen roles ni perfiles diferenciados.
- Los usuarios válidos provienen de una **lista simulada (mock)** definida en el código, más los usuarios que se registren durante la sesión (almacenados **en memoria**, de forma temporal).

## 3. Requerimientos funcionales (RF)

### Autenticación (login)

| ID | Requerimiento |
|----|---------------|
| **RF-01** | El sistema debe mostrar una pantalla de login con dos campos: **identificador** (email o nombre de usuario) y **contraseña**. |
| **RF-02** | El sistema debe permitir autenticar al usuario ingresando **email o nombre de usuario** junto con su contraseña. |
| **RF-03** | El sistema debe validar el **formato del email** cuando el usuario ingrese un correo electrónico. |
| **RF-04** | El sistema debe validar que los campos obligatorios **no estén vacíos** antes de intentar la autenticación. |
| **RF-05** | El sistema debe validar las credenciales contra la **lista de usuarios** (mock + registrados en memoria). |
| **RF-06** | Si el **usuario no existe**, el sistema debe mostrar el mensaje específico: *"El usuario no existe"*. |
| **RF-07** | Si la **contraseña es incorrecta**, el sistema debe mostrar el mensaje específico: *"Contraseña incorrecta"*. |
| **RF-08** | Al iniciar sesión correctamente, el sistema debe mostrar un **mensaje de bienvenida con el nombre del usuario**. |
| **RF-09** | El sistema debe permitir **cerrar sesión** (logout) desde el estado de sesión iniciada. |

### Registro

| ID | Requerimiento |
|----|---------------|
| **RF-10** | La pantalla de login debe mostrar un enlace **"¿No tienes cuenta? Regístrate"** de forma **siempre visible**, que lleve a la pantalla de registro. |
| **RF-11** | El sistema debe mostrar una pantalla de registro con los campos: **nombre completo**, **email**, **nombre de usuario** y **contraseña**. |
| **RF-12** | El sistema debe validar que los campos obligatorios del registro **no estén vacíos**. |
| **RF-13** | El sistema debe validar el **formato del email** en el formulario de registro. |
| **RF-14** | El sistema debe **impedir el registro** si el **email o el nombre de usuario ya existen**, mostrando un mensaje de error específico. |
| **RF-15** | Al registrar un usuario exitosamente, el sistema debe **iniciar sesión automáticamente** y mostrar el mensaje de bienvenida con el nombre del usuario. |
| **RF-16** | Los usuarios registrados deben almacenarse **en memoria (temporal)** y poder autenticarse en el login durante la sesión. |

## 4. Requerimientos no funcionales (RNF)

| ID | Requerimiento |
|----|---------------|
| **RNF-01** | La contraseña debe mostrarse **enmascarada** (oculta) durante el ingreso y el registro. |
| **RNF-02** | La interfaz debe ser **responsive**, adaptándose a distintos tamaños de pantalla (escritorio y móvil). |
| **RNF-03** | El sistema debe proporcionar **feedback visual claro** (mensajes de error y éxito) al usuario. |
| **RNF-04** | El código debe ser **limpio, modular y fácil de mantener**. |
| **RNF-05** | La tecnología de implementación será **definida por el agente de desarrollo**. |

## 5. Alcance

### ✅ Dentro del alcance
- Pantalla de login (identificador + contraseña).
- Autenticación contra usuarios simulados (mock) y registrados en memoria.
- Validación de formato de email y campos obligatorios.
- Mensajes de error específicos (usuario no existe / contraseña incorrecta).
- Mensaje de bienvenida con el nombre del usuario.
- Cierre de sesión.
- Pantalla de registro (nombre completo, email, nombre de usuario, contraseña).
- Enlace "¿No tienes cuenta? Regístrate" siempre visible en el login.
- Auto-login tras un registro exitoso.

### ❌ Fuera del alcance
- Recuperación / restablecimiento de contraseña.
- Backend o base de datos real.
- Persistencia de usuarios entre sesiones (los registrados se pierden al recargar).
- Múltiples roles o permisos.
- Dashboard o funcionalidades posteriores al login.
- Recordar sesión entre visitas.

## 6. Prioridades

**MVP (imprescindible):** Todos los requerimientos funcionales RF-01 a RF-16.

**Futuro (fuera de este proyecto):**
- Recuperación de contraseña.
- Autenticación contra backend/base de datos real.
- Persistencia de usuarios registrados.
- Roles y permisos.
- Dashboard con funcionalidades adicionales.

## 7. Decisiones tomadas y preguntas pendientes

### ✅ Decisiones tomadas
1. Proyecto independiente (login + registro).
2. Un solo tipo de usuario.
3. Usuarios simulados (mock) + registrados en memoria (temporal).
4. Identificación por email **o** nombre de usuario.
5. Mensajes de error específicos (no genéricos).
6. Validación de formato de email.
7. Bienvenida con nombre de usuario tras el login.
8. Enlace de registro **siempre visible** en el login.
9. Campos de registro: nombre completo, email, nombre de usuario y contraseña (sin confirmación).
10. Auto-login tras registro exitoso.
11. Tecnología definida por el agente de desarrollo.

### ❓ Preguntas pendientes (puede resolverlas el desarrollador)
- ¿Cuántos usuarios mock se deben definir y con qué datos? *(sugerencia: 2-3 usuarios de ejemplo)*
- ¿Se requiere longitud mínima de contraseña? *(no se seleccionó, queda fuera por defecto)*