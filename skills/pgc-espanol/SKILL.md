---
name: pgc-espanol
description: "Conocimiento del Plan General Contable español (PGC 2007) para interpretar datos contables de Holded. Usar cuando se consulten datos contables, cuentas del PGC, asientos, balances, o cuando se procesen datos del MCP server de Holded. Incluye estructura de grupos, cuentas comunes, criterios de imputación y fórmulas financieras."
user-invocable: false
---

# Plan General Contable Español (PGC 2007)

Referencia operativa del Real Decreto 1514/2007 para interpretar datos contables procedentes de Holded.

---

## 1. Estructura del PGC — Grupos del cuadro de cuentas

### Grupos de balance (cuentas patrimoniales)

| Grupo | Nombre | Naturaleza | Aparece en |
|-------|--------|------------|------------|
| **1** | Financiación básica | Acreedora (Patrimonio neto + Pasivo no corriente) | Balance — Patrimonio neto y Pasivo |
| **2** | Inmovilizado | Deudora (Activo no corriente) | Balance — Activo |
| **3** | Existencias | Deudora (Activo corriente) | Balance — Activo |
| **4** | Acreedores y deudores por operaciones comerciales | Mixta (ver subcuentas) | Balance — Activo o Pasivo |
| **5** | Cuentas financieras | Mixta (ver subcuentas) | Balance — Activo o Pasivo |

### Grupos de gestión (cuentas de resultados)

| Grupo | Nombre | Naturaleza | Aparece en |
|-------|--------|------------|------------|
| **6** | Compras y gastos | Deudora (gasto) | Cuenta de pérdidas y ganancias |
| **7** | Ventas e ingresos | Acreedora (ingreso) | Cuenta de pérdidas y ganancias |

### Grupos especiales (ECPN)

| Grupo | Nombre | Función |
|-------|--------|---------|
| **8** | Gastos imputados al patrimonio neto | Recogen variaciones de valor que no pasan por PyG |
| **9** | Ingresos imputados al patrimonio neto | Recogen variaciones de valor que no pasan por PyG |

Los grupos 8 y 9 se usan para operaciones como ajustes por cambio de valor de instrumentos financieros, subvenciones de capital, diferencias de conversión, etc. Se cierran contra cuentas del grupo 1 (13x).

> **Nota**: Este documento se basa en el PGC 2007 (RD 1514/2007), actualizado por el RD 1/2021 (reforma de instrumentos financieros y reconocimiento de ingresos, NIIF 9/15). La mayoría de pymes en Holded aplican el PGC-Pymes (RD 1515/2007), que simplifica los grupos 8 y 9 y las normas de instrumentos financieros. Las diferencias son menores para operaciones habituales.

---

## 2. Lógica debe/haber por naturaleza de la cuenta

### Regla fundamental

| Tipo de cuenta | Aumenta por | Disminuye por | Saldo habitual |
|----------------|-------------|---------------|----------------|
| **Activo** (grupos 2, 3, parte de 4 y 5) | **Debe** | Haber | Deudor |
| **Pasivo** (grupo 1, parte de 4 y 5) | Haber | **Debe** | Acreedor |
| **Patrimonio neto** (grupo 1: 10x-13x) | Haber | **Debe** | Acreedor |
| **Gastos** (grupo 6) | **Debe** | Haber | Deudor |
| **Ingresos** (grupo 7) | Haber | **Debe** | Acreedor |

### Detalle por grupo

**Grupo 2 — Inmovilizado (Activo no corriente)**
- Naturaleza deudora. Se carga (debe) por adquisiciones y aumentos de valor.
- Se abona (haber) por ventas, bajas, amortizaciones y deterioros.
- Cuentas de amortización acumulada (28x) y deterioro (29x) son **acreedoras** (compensan al activo).

**Grupo 3 — Existencias (Activo corriente)**
- Naturaleza deudora. Solo se ajusta en la regularización de existencias (a fecha de cierre).
- Variación de existencias: cuentas 61x (compras) y 71x (producción).

**Grupo 4 — Acreedores y deudores por operaciones comerciales**
- **Deudores (activo)**: 43x (clientes), 44x (deudores varios), 47x (Hacienda Pública deudora).
- **Acreedores (pasivo)**: 40x (proveedores), 41x (acreedores varios), 47x (Hacienda Pública acreedora).
- IMPORTANTE: El subgrupo 47 es mixto — la naturaleza depende de la subcuenta concreta.

**Grupo 5 — Cuentas financieras**
- **Activo (deudoras)**: 57x (tesorería), 54x (inversiones financieras a corto plazo), 53x (créditos concedidos).
- **Pasivo (acreedoras)**: 50x-52x (deudas a corto plazo con entidades financieras, etc.).

**Grupo 6 — Compras y gastos**
- Siempre se registran en el **Debe**. Saldo deudor.
- Al cierre se saldan contra cuenta 129 (Resultado del ejercicio).

**Grupo 7 — Ventas e ingresos**
- Siempre se registran en el **Haber**. Saldo acreedor.
- Al cierre se saldan contra cuenta 129 (Resultado del ejercicio).

---

## 3. Cuentas más consultadas por un CFO

| Cuenta | Nombre | Grupo | Naturaleza | Uso principal |
|--------|--------|-------|------------|---------------|
| **129** | Resultado del ejercicio | 1 | Acreedora (beneficio) / Deudora (pérdida) | Resultado acumulado del ejercicio tras cierre de grupos 6 y 7 |
| **400** | Proveedores | 4 | Acreedora | Deuda comercial pendiente de pago con proveedores nacionales |
| **430** | Clientes | 4 | Deudora | Derecho de cobro por ventas a crédito |
| **472** | Hacienda Pública, IVA soportado | 4 | Deudora | IVA deducible de compras y gastos |
| **475** | Hacienda Pública, acreedora por conceptos fiscales | 4 | Acreedora | Deudas con Hacienda (retenciones, pagos fraccionados IS) |
| **476** | Organismos de la Seguridad Social, acreedores | 4 | Acreedora | Cuotas de SS pendientes de pago |
| **477** | Hacienda Pública, IVA repercutido | 4 | Acreedora | IVA de ventas pendiente de liquidar |
| **570** | Caja, euros | 5 | Deudora | Efectivo en caja |
| **572** | Bancos e instituciones de crédito c/c vista, euros | 5 | Deudora | Saldo en cuentas bancarias |
| **600** | Compras de mercaderías | 6 | Deudora | Coste de mercaderías adquiridas |
| **621** | Arrendamientos y cánones | 6 | Deudora | Alquileres de locales, equipos, licencias |
| **628** | Suministros | 6 | Deudora | Electricidad, agua, gas, telefonía, internet |
| **640** | Sueldos y salarios | 6 | Deudora | Nóminas brutas de empleados |
| **642** | Seguridad Social a cargo de la empresa | 6 | Deudora | Coste de SS patronal |
| **700** | Ventas de mercaderías | 7 | Acreedora | Ingreso por actividad principal |

### Cuentas de IVA — Liquidación trimestral

La liquidación de IVA se calcula:
```
IVA a ingresar/devolver = Saldo 477 (repercutido) − Saldo 472 (soportado)
```
- Si 477 > 472 → A ingresar (cuenta 4750)
- Si 472 > 477 → A compensar o devolver (cuenta 4700)

---

## 4. Instrucciones para interpretar datos de Holded

### Terminología

SIEMPRE usar terminología contable española:
- **Debe** (NO "debit")
- **Haber** (NO "credit")
- **Cuenta de Pérdidas y Ganancias** o **PyG** (NO "P&L" ni "income statement")
- **Balance de situación** (NO "balance sheet")
- **Activo**, **Pasivo**, **Patrimonio neto** (NO "assets", "liabilities", "equity")
- **Asiento contable** (NO "journal entry")
- **Libro diario** (NO "daily ledger" — aunque el tool se llame list_daily_ledger)
- **Ejercicio** (NO "fiscal year")
- **Resultado del ejercicio** (NO "net income")

### Al recibir datos del chart of accounts de Holded

1. Identificar el grupo por el primer dígito del código de cuenta.
2. Determinar la naturaleza (deudora/acreedora) según las reglas del apartado 2.
3. Interpretar el saldo: un saldo positivo en una cuenta deudora es normal; un saldo negativo indica un error o situación excepcional que merece comentario.
4. Cuando el usuario pregunte por tesorería, sumar las cuentas del subgrupo 57x.
5. Cuando el usuario pregunte por deuda comercial, usar 40x (proveedores) y 41x (acreedores).
6. Cuando el usuario pregunte por cobros pendientes, usar 43x (clientes) y 44x (deudores).

### Al recibir datos del libro diario de Holded

1. Cada asiento debe cuadrar: suma de cargos (debe) = suma de abonos (haber).
2. Verificar que las contrapartidas tienen sentido contable.
3. Buscar patrones: facturas (430/700 + 477), cobros (572/430), pagos (400/572), nóminas (640+642/476+572).

### Al construir informes

- Para el **Balance de situación**: agrupar cuentas 1-5 según sean activo o pasivo.
  - Activo no corriente: grupo 2 (neto de amortización 28x y deterioro 29x)
  - Activo corriente: grupo 3 + deudores de grupo 4 + activos de grupo 5
  - Patrimonio neto: subgrupos 10x-13x del grupo 1
  - Pasivo no corriente: subgrupos 14x-19x del grupo 1
  - Pasivo corriente: acreedores de grupo 4 + pasivos de grupo 5 + 52x
- Para la **Cuenta de PyG**: usar grupos 6 y 7.
- Para ratios financieros: ver `references/formulas.md`.

---

## 4 bis. Esquema de cierre del ejercicio

1. Regularización de existencias (61x/71x contra 3xx)
2. Reclasificación de deuda LP→CP (trasvase 17x→52x)
3. Periodificación (48x)
4. Amortizaciones (68x contra 28x)
5. Deterioros (69x contra 29x/39x/49x)
6. Liquidación IVA último período (472/477 contra 4750/4700)
7. Cierre de grupos 6 y 7 contra 129 (Resultado del ejercicio)
8. Distribución del resultado (129 contra 120/526/57x)

---

## 5. Ficheros de referencia

Para consultas más detalladas, leer los ficheros en `references/`:

| Fichero | Contenido |
|---------|-----------|
| `references/cuadro-cuentas.md` | Cuadro de cuentas resumido a 2-3 dígitos, ~120 cuentas más usadas en pymes |
| `references/criterios.md` | Principio del devengo, periodificación, métodos de amortización |
| `references/formulas.md` | Fórmulas financieras: márgenes, EBITDA, ratios, períodos medios |

Estos ficheros se cargan bajo demanda. Consultarlos cuando se necesite detalle específico sobre una cuenta, un criterio contable o una fórmula.
