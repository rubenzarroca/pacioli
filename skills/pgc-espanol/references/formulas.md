# Fórmulas Financieras — PGC 2007

Fórmulas que Claude debe poder calcular a partir de datos del cuadro de cuentas del PGC.

---

## 1. Márgenes y resultados

### Margen bruto (margen comercial)

```
Margen bruto = Ventas netas (70x) − Coste de ventas (60x ± 61x)
```

Donde:
- **Ventas netas** = 700 + 701 + 702 + 703 + 704 + 705 − 706 − 708 − 709
- **Coste de ventas** = 600 + 601 + 602 + 607 − 606 − 608 − 609 ± Variación de existencias (610 + 611 + 612)

Nota: Las cuentas 606, 608, 609, 706, 708, 709 tienen naturaleza contraria a su grupo (son correctoras).

### Resultado de explotación (EBIT)

```
Resultado de explotación = Ingresos de explotación − Gastos de explotación
```

Detalle:
```
+ Ventas netas (70x)
± Variación de existencias de productos terminados y en curso (71x)
+ Trabajos realizados para la empresa (73x)
+ Aprovisionamientos [−(60x ± 61x)]
+ Otros ingresos de explotación (74x + 75x)
− Gastos de personal (64x)
− Otros gastos de explotación (62x + 63x + 65x)
− Amortización del inmovilizado (68x)
− Deterioro y resultado por enajenaciones del inmovilizado (69x − 79x ± 67x − 77x)
= Resultado de explotación
```

Cuentas incluidas: subgrupos 60-65, 68, 69, 70-75, 77, 79
Cuentas excluidas: subgrupos 66, 67 (parcial), 76, 77 (parcial) que son financieros/extraordinarios

### EBITDA

```
EBITDA = Resultado de explotación + Amortizaciones (68x) + Deterioros de explotación (69x − 79x)
```

Versión simplificada (la más usada en pymes):
```
EBITDA = Resultado de explotación + 680 + 681 + 682
```

El EBITDA no es un concepto del PGC sino una magnitud financiera de uso generalizado. Excluye amortizaciones, deterioros, resultados financieros e impuesto sobre beneficios.

### Resultado financiero

```
Resultado financiero = Ingresos financieros (76x) − Gastos financieros (66x)
                       ± Variación valor razonable instrumentos financieros (663-763)
                       ± Diferencias de cambio (668-768)
```

### Resultado antes de impuestos (BAI)

```
BAI = Resultado de explotación + Resultado financiero
```

### Resultado del ejercicio (Beneficio neto)

```
Resultado del ejercicio = BAI − Impuesto sobre beneficios (630 ± 633 ± 638)
```

Este resultado es el que se lleva a la cuenta 129 en el cierre del ejercicio.

---

## 2. Ratios de liquidez

### Ratio de liquidez general (ratio corriente)

```
Ratio de liquidez = Activo corriente / Pasivo corriente
```

Donde:
- **Activo corriente** = Existencias (30x-36x neto de 39x) + Deudores comerciales (43x + 44x neto de 49x) + Inversiones financieras a c/p (53x + 54x neto de 59x) + Periodificaciones a c/p activas (480) + Tesorería (57x)
- **Pasivo corriente** = Deudas a c/p (50x + 51x + 52x) + Acreedores comerciales (40x + 41x) + Otras deudas a c/p (465 + 475 + 476 + 477) + Periodificaciones a c/p pasivas (485)

**Interpretación**:
- \> 1,5: Holgura de liquidez (podria indicar exceso de activos ociosos)
- 1,0 − 1,5: Situación adecuada
- < 1,0: Riesgo de tensiones de liquidez

### Ratio de liquidez inmediata (acid test / prueba ácida)

```
Acid test = (Activo corriente − Existencias) / Pasivo corriente
```

Excluye existencias porque no son inmediatamente líquidas.

**Interpretación**:
- \> 1,0: Puede atender pasivo corriente sin depender de ventas de stock
- 0,8 − 1,0: Aceptable para la mayoría de sectores
- < 0,8: Dependencia de rotación de existencias

### Ratio de tesorería (disponibilidad)

```
Ratio de tesorería = Tesorería (57x) / Pasivo corriente
```

**Interpretación**:
- \> 0,3: Buena disponibilidad inmediata
- 0,1 − 0,3: Normal
- < 0,1: Puede haber problemas para pagos inmediatos

---

## 3. Ratios de solvencia y endeudamiento

### Ratio de endeudamiento

```
Ratio de endeudamiento = Pasivo total / Patrimonio neto
```

Donde:
- **Pasivo total** = Pasivo no corriente (14x-18x del grupo 1 + deudas de grupo 5 a l/p) + Pasivo corriente
- **Patrimonio neto** = Capital (10x) + Reservas (11x) + Resultados pendientes (12x) + Subvenciones y ajustes (13x)

**Interpretación**:
- < 1,0: Patrimonio neto superior a deudas — buena solvencia
- 1,0 − 2,0: Nivel de endeudamiento moderado
- \> 2,0: Endeudamiento elevado — dependencia de financiación ajena

### Ratio de solvencia (garantía)

```
Ratio de solvencia = Activo total / Pasivo total
```

**Interpretación**:
- \> 2,0: Gran solvencia
- 1,5 − 2,0: Solvencia adecuada
- 1,0 − 1,5: Solvencia ajustada
- < 1,0: Quiebra técnica (patrimonio neto negativo)

### Ratio de autonomía financiera

```
Autonomía financiera = Patrimonio neto / Activo total
```

Complementario al de endeudamiento. Mide la proporción de activos financiados con recursos propios.

### Ratio de calidad de la deuda

```
Calidad de la deuda = Pasivo corriente / Pasivo total
```

Cuanto menor, mejor — indica que la deuda está estructurada a largo plazo.

---

## 4. Fondo de maniobra

```
Fondo de maniobra = Activo corriente − Pasivo corriente
```

Equivalente:
```
Fondo de maniobra = (Patrimonio neto + Pasivo no corriente) − Activo no corriente
```

**Interpretación**:
- Positivo: Los recursos permanentes financian parte del activo corriente — situación de equilibrio financiero.
- Negativo: El activo no corriente se financia parcialmente con deuda a corto plazo — riesgo de tensiones de tesorería.
- El valor óptimo depende del sector (ej.: distribución puede operar con fondo de maniobra negativo por cobrar antes de pagar).

---

## 5. Períodos medios (ciclo de caja)

### Período medio de cobro (PMC)

```
PMC = (Saldo medio de clientes (430) / Ventas netas anuales) × 365
```

Donde:
- **Saldo medio de clientes** = (Saldo inicial 430 + Saldo final 430) / 2
  - Si solo se dispone del saldo final, usar ese directamente.
- **Ventas netas** = Suma de cuentas 700 a 705, netas de 706, 708, 709
- Incluir IVA en el saldo de clientes si las ventas usadas son sin IVA:
  ```
  PMC = (Saldo 430 / (Ventas netas × (1 + tipo IVA medio))) × 365
  ```

**Interpretación**:
- Mide los días que se tarda en cobrar de clientes.
- Comparar con plazo de pago pactado con clientes.
- Si PMC > plazo pactado, hay ineficiencia en la gestión de cobros.

### Período medio de pago (PMP)

```
PMP = (Saldo medio de proveedores (400) / Compras netas anuales) × 365
```

Donde:
- **Saldo medio de proveedores** = (Saldo inicial 400 + Saldo final 400) / 2
- **Compras netas** = 600 + 601 + 602 + 607 − 606 − 608 − 609
- Misma consideración del IVA que en PMC.

**Interpretación**:
- Mide los días que se tarda en pagar a proveedores.
- Ley 3/2004 (modificada por Ley 15/2010): plazo máximo legal de pago a proveedores es **30 días** (60 días si hay pacto expreso).
- PMP > PMC es deseable (se cobra antes de pagar), pero siempre dentro de los límites legales.

### Período medio de almacenamiento (rotación de existencias)

```
Período medio de almacenamiento = (Saldo medio existencias (30x) / Coste de ventas) × 365
```

### Ciclo de caja (cash conversion cycle)

```
Ciclo de caja = PMC + Período medio de almacenamiento − PMP
```

**Interpretación**:
- Positivo: La empresa necesita financiar el desfase entre pagos y cobros.
- Negativo: La empresa cobra antes de pagar — genera caja con su operativa.
- A menor ciclo de caja, menores necesidades de financiación del circulante.

---

## 6. Ratios de rentabilidad

### Rentabilidad económica (ROA — Return on Assets)

```
ROA = Resultado de explotación / Activo total medio
```

Mide la capacidad de los activos de generar beneficio, independientemente de cómo se financien.

### Rentabilidad financiera (ROE — Return on Equity)

```
ROE = Resultado del ejercicio (129) / Patrimonio neto medio
```

Mide la rentabilidad para los accionistas/socios.

### Relación entre ROA y ROE (apalancamiento financiero)

```
ROE = ROA + (ROA − Coste de la deuda) × (Pasivo / Patrimonio neto)
```

Si ROA > Coste de la deuda, el apalancamiento amplifica la rentabilidad (efecto positivo).
Si ROA < Coste de la deuda, el apalancamiento destruye rentabilidad (efecto negativo).

### Margen neto sobre ventas

```
Margen neto = Resultado del ejercicio / Ventas netas × 100
```

### Margen EBITDA

```
Margen EBITDA = EBITDA / Ventas netas × 100
```

---

## 7. Punto de equilibrio (umbral de rentabilidad)

```
Punto de equilibrio (EUR) = Costes fijos / (1 − (Costes variables / Ventas))
```

Costes fijos típicos: 621 (alquileres), 625 (seguros), 640+642 (personal fijo), 681 (amortización).
Costes variables típicos: 600 (compras), 624 (transporte), parte de 628 (suministros variables).

La clasificación fijo/variable no se deduce automáticamente del PGC — requiere análisis del negocio.

---

## 8. Resumen rápido de fórmulas

| Métrica | Fórmula | Cuentas PGC |
|---------|---------|-------------|
| Margen bruto | Ventas − Coste ventas | 70x − (60x ± 61x) |
| EBITDA | Rdo. explotación + Amortizaciones | Rdo. expl. + 68x |
| Rdo. explotación | Ingresos expl. − Gastos expl. | (70-75) − (60-65, 68, 69) ± 77 ± 79 |
| Rdo. ejercicio | BAI − IS | BAI − 630 |
| Ratio liquidez | AC / PC | (3+4D+5D+57) / (40+41+50-52+47A) |
| Ratio endeudamiento | Pasivo / PN | (14-18+40-41+50-52) / (10-13) |
| Fondo maniobra | AC − PC | Activo corriente − Pasivo corriente |
| PMC | (430 / Ventas) × 365 | 430 / (700-709) × 365 |
| PMP | (400 / Compras) × 365 | 400 / (600-609) × 365 |
| ROA | Rdo. explotación / Activo total | EBIT / Activo |
| ROE | Rdo. ejercicio / PN | 129 / (10-13) |
