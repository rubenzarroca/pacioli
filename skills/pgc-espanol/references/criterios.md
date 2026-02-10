# Criterios Contables — PGC 2007

---

## 1. Principio del devengo

> Los efectos de las transacciones o hechos económicos se registrarán cuando ocurran, imputándose al ejercicio al que las cuentas anuales se refieran, los gastos y los ingresos que afecten al mismo, con independencia de la fecha de su pago o de su cobro. (Marco Conceptual, PGC 2007, apartado 3.1)

### Implicaciones prácticas

- Una factura de venta de diciembre se imputa a diciembre aunque se cobre en enero.
- Un alquiler pagado en enero que cubre enero-marzo se imputa 1/3 a cada mes.
- Los intereses de un préstamo se devengan día a día, no cuando se pagan.
- Los sueldos se imputan al mes en que se realiza el trabajo, no cuando se paga la nómina.

### Excepción: criterio de caja en IVA

El régimen especial de criterio de caja (RECC) permite a pymes con facturación < 2M EUR devengar el IVA en el momento del cobro/pago, no en el de la factura. Esto NO afecta al reconocimiento del ingreso/gasto en PyG, solo al IVA.

---

## 2. Criterios de imputación de ingresos y gastos

### Reconocimiento de ingresos (NRV 14a)

Los ingresos por ventas de bienes se reconocen cuando:
1. Se han transferido al comprador los riesgos y ventajas significativos inherentes a la propiedad.
2. La empresa no mantiene la gestión corriente ni el control efectivo de los bienes vendidos.
3. El importe de los ingresos puede valorarse con fiabilidad.
4. Es probable que la empresa reciba los beneficios económicos asociados.
5. Los costes incurridos o por incurrir pueden valorarse con fiabilidad.

Los ingresos por prestación de servicios se reconocen por referencia al grado de avance (porcentaje de realización) cuando el resultado puede estimarse con fiabilidad.

### Reconocimiento de gastos

- Los gastos se reconocen en PyG cuando se produce una disminución de los beneficios económicos futuros, relacionada con una disminución de activos o un incremento de pasivos, y pueda valorarse con fiabilidad.
- **Correlación ingresos-gastos**: los gastos directamente relacionados con un ingreso se reconocen simultáneamente (ej.: coste de ventas cuando se registra la venta).
- Los gastos que no están directamente correlacionados con ingresos específicos se imputan al ejercicio en que se devengan.

### Gastos que NO van a PyG

- Activación de gastos: ciertos gastos se incorporan al coste del activo (ej.: gastos financieros durante la construcción de un inmovilizado — NRV 2a).
- Gastos de los grupos 8 y 9: van directamente contra patrimonio neto, no por PyG.

---

## 3. Periodificación contable

La periodificación asegura que cada ejercicio recoge los ingresos y gastos que le corresponden, independientemente de cuándo se cobren o paguen.

### Cuentas de periodificación

| Cuenta | Nombre | Función | Ejemplo |
|--------|--------|---------|---------|
| **480** | Gastos anticipados | Gasto pagado que corresponde a ejercicios futuros | Seguro anual pagado en octubre: 3/12 son gasto del ejercicio, 9/12 van a 480 |
| **485** | Ingresos anticipados | Ingreso cobrado que corresponde a ejercicios futuros | Suscripción anual cobrada en noviembre: 1/12 es ingreso del ejercicio, 11/12 van a 485 |
| **567** | Intereses pagados por anticipado | Intereses de deudas pagados antes de su devengo | Pago de intereses semestrales que cubren meses futuros |
| **568** | Intereses cobrados por anticipado | Intereses de créditos cobrados antes de su devengo | Cobro anticipado de intereses de un préstamo concedido |

### Mecánica de la periodificación

**Gastos anticipados (480):**
```
Al pagar (ej.: seguro anual 12.000 EUR pagado 01/10):
  (625) Primas de seguros       12.000  |  Debe
  (572) Bancos                   12.000  |  Haber

Al cierre 31/12, ajuste de periodificación (9 meses del año siguiente):
  (480) Gastos anticipados       9.000  |  Debe
  (625) Primas de seguros        9.000  |  Haber

Al inicio del siguiente ejercicio (01/01), reversión:
  (625) Primas de seguros        9.000  |  Debe
  (480) Gastos anticipados       9.000  |  Haber
```

**Ingresos anticipados (485):**
```
Al cobrar (ej.: suscripción anual 6.000 EUR cobrada 01/11):
  (572) Bancos                   6.000  |  Debe
  (705) Prestaciones servicios   6.000  |  Haber

Al cierre 31/12, ajuste (10 meses del año siguiente):
  (705) Prestaciones servicios   5.000  |  Debe
  (485) Ingresos anticipados     5.000  |  Haber
```

### Gastos e ingresos devengados no cobrados/pagados

Cuando un gasto o ingreso se ha devengado pero no se ha registrado la factura:

| Situación | Asiento al cierre |
|-----------|-------------------|
| Gasto devengado sin factura recibida | Debe: cuenta grupo 6 / Haber: 410 (Acreedores por prestaciones de servicios) |
| Ingreso devengado sin factura emitida | Debe: 440 (Deudores) / Haber: cuenta grupo 7 |
| Intereses devengados de préstamo no pagados | Debe: 662 (Intereses de deudas) / Haber: 527 (Intereses a c/p) |
| Intereses devengados de crédito no cobrados | Debe: 547 (Intereses a c/p de créditos) / Haber: 762 (Ingresos de créditos) |

---

## 4. Métodos de amortización

La amortización refleja la depreciación sistemática de los activos inmovilizados a lo largo de su vida útil estimada.

### 4.1. Método lineal (cuota constante)

El más habitual. La cuota anual es constante durante toda la vida útil.

```
Cuota anual = (Valor de adquisición − Valor residual) / Vida útil en años
```

**Ejemplo**: Maquinaria adquirida por 50.000 EUR, valor residual 5.000 EUR, vida útil 10 años.
```
Cuota anual = (50.000 − 5.000) / 10 = 4.500 EUR/año
```

Asiento anual:
```
  (681) Amort. inmov. material    4.500  |  Debe
  (281) Amort. acum. inmov. mat.  4.500  |  Haber
```

### 4.2. Método de dígitos decrecientes (suma de dígitos)

Amortización acelerada: cuotas mayores al inicio y menores al final.

```
Suma de dígitos = n × (n + 1) / 2
  donde n = vida útil en años

Cuota año k = (Base amortizable × (n − k + 1)) / Suma de dígitos
```

**Ejemplo**: Mismo activo anterior, vida útil 10 años.
```
Suma de dígitos = 10 × 11 / 2 = 55
Base amortizable = 50.000 − 5.000 = 45.000 EUR

Año 1: 45.000 × 10/55 = 8.181,82 EUR
Año 2: 45.000 × 9/55  = 7.363,64 EUR
Año 3: 45.000 × 8/55  = 6.545,45 EUR
...
Año 10: 45.000 × 1/55 = 818,18 EUR
```

### 4.3. Tablas fiscales de amortización

Las tablas del Impuesto sobre Sociedades (RD 634/2015, anteriormente RD 1777/2004) establecen coeficientes máximos y períodos máximos de amortización. Son orientativas para la contabilidad, pero obligatorias fiscalmente como límite.

#### Tablas más comunes (coeficiente lineal máximo / período máximo)

| Elemento | Coef. máx. | Período máx. |
|----------|------------|--------------|
| Edificios comerciales, oficinas | 2% | 100 años |
| Edificios industriales | 3% | 68 años |
| Instalaciones técnicas | 10% | 20 años |
| Maquinaria | 12% | 18 años |
| Utillaje | 25% | 8 años |
| Mobiliario | 10% | 20 años |
| Equipos informáticos (hardware) | 25% | 8 años |
| Aplicaciones informáticas (software) | 33% | 6 años |
| Elementos de transporte | 16% | 14 años |
| Elementos de transporte interno | 10% | 20 años |
| Moldes, matrices y modelos | 33% | 6 años |
| Otros enseres | 10% | 20 años |

**Nota fiscal**: Las pymes (ERD) pueden aplicar libertad de amortización para activos nuevos de valor unitario < 300 EUR (hasta 25.000 EUR/año en total) y amortización acelerada al doble del coeficiente máximo para los demás activos nuevos.

### 4.4. Amortización contable vs. fiscal

- La **amortización contable** sigue el criterio de imagen fiel y vida útil real estimada.
- La **amortización fiscal** se ajusta a las tablas del IS.
- Si difieren, se generan **diferencias temporarias** que se contabilizan como:
  - 474 (Activos por impuesto diferido) cuando la amortización contable > fiscal.
  - 479 (Pasivos por diferencias temporarias imponibles) cuando la amortización fiscal > contable.

### 4.5. Inicio de la amortización

- La amortización comienza cuando el activo está en condiciones de funcionamiento (no necesariamente cuando se usa).
- Si la puesta en marcha es a mitad de año, la cuota del primer año se prorratea por los meses en que el activo está disponible.
- La amortización cesa cuando el activo se da de baja o se clasifica como mantenido para la venta.

---

## 5. Deterioro de valor

A diferencia de la amortización (pérdida sistemática e irreversible), el deterioro es una pérdida de valor que puede ser reversible.

### Cuándo registrar deterioro

- Cuando el valor recuperable de un activo es inferior a su valor en libros.
- Valor recuperable = mayor entre valor razonable menos costes de venta y valor en uso.

### Cuentas de deterioro

| Activo deteriorado | Cuenta de gasto (grupo 69x) | Cuenta de deterioro acumulado (29x/39x/49x/59x) |
|---|---|---|
| Inmovilizado intangible | 690 | 290 |
| Inmovilizado material | 691 | 291 |
| Existencias | 693 | 390-395 |
| Créditos comerciales | 694 | 490 |
| Inversiones financieras a l/p | 696 | 293-294 |
| Inversiones financieras a c/p | 698 | 593-594 |

### Reversión del deterioro

Si las circunstancias que causaron el deterioro desaparecen, se revierte:
- Se abona la cuenta de deterioro acumulado y se carga la cuenta de reversión del grupo 79x.
- La reversión no puede superar el importe del deterioro previamente registrado.
