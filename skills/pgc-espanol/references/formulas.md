# Fórmulas Financieras — PGC 2007

Fórmulas que Claude debe poder calcular a partir de datos del cuadro de cuentas del PGC.

**Instrucciones para Claude**: Cuando el usuario pida un análisis financiero, calcula las métricas relevantes y genera una visualización usando el gráfico recomendado para cada ratio. Usa siempre la terminología española.

---

## 1. Márgenes y resultados (cuenta de PyG)

### Ingresos (ventas netas)

```
Ventas netas = 700 + 701 + 702 + 703 + 704 + 705 − 706 − 708 − 709
```

**Qué mide**: La facturación neta de la empresa, descontando devoluciones, rappels y descuentos por pronto pago.

**Benchmark pyme española**: No hay valor absoluto de referencia — lo relevante es la tasa de crecimiento interanual. > 10% es crecimiento fuerte, 3-10% moderado, < 3% estancamiento.

**Gráfico recomendado**: Gráfico de barras verticales por período (mensual/trimestral/anual) para ver evolución. Si se comparan períodos, usar barras agrupadas (período actual vs anterior).

### Margen bruto (margen comercial)

```
Margen bruto = Ventas netas (70x) − Coste de ventas (60x ± 61x)
```

Donde:
- **Coste de ventas** = 600 + 601 + 602 + 607 − 606 − 608 − 609 ± Variación de existencias (610 + 611 + 612)

Las cuentas 606, 608, 609, 706, 708, 709 tienen naturaleza contraria a su grupo (son correctoras).

**Qué mide**: La rentabilidad directa de la actividad comercial, antes de gastos de estructura. Indica cuánto queda de cada euro vendido tras cubrir los costes directos del producto/servicio.

**Benchmark pyme española**:
- Comercio minorista: 25-40%
- Servicios profesionales: 60-80%
- Industria/manufactura: 30-50%
- SaaS/tecnología: 70-90%

**Gráfico recomendado**: Gráfico de cascada (waterfall) — desde Ventas netas hasta Margen bruto, mostrando el coste de ventas como caída. Ideal para entender la composición.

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
± Deterioro y resultado por enajenaciones del inmovilizado (+77x − 67x − 69x + 79x)
= Resultado de explotación
```

Cuentas incluidas: subgrupos 60-65, 68, 69, 70-75, 77, 79.
Cuentas excluidas: subgrupos 66, 67 (parcial), 76, 77 (parcial) — son financieros.

**Qué mide**: La rentabilidad del negocio operativo, sin considerar cómo se financia ni los impuestos. Es la métrica clave para comparar la eficiencia operativa entre empresas.

**Gráfico recomendado**: Gráfico de cascada completo desde Ventas netas hasta EBIT, desglosando cada tipo de gasto como caída.

### EBITDA

```
EBITDA = Resultado de explotación + Amortizaciones (68x) + Deterioros de explotación (69x − 79x)
```

Versión simplificada (la más usada en pymes):
```
EBITDA = Resultado de explotación + 680 + 681 + 682
```

El EBITDA no es un concepto del PGC sino una magnitud financiera de uso generalizado. Excluye amortizaciones, deterioros, resultados financieros e impuesto sobre beneficios.

**Qué mide**: La capacidad de generación de caja operativa de la empresa, eliminando el efecto de las políticas contables (amortización) y la estructura financiera. Es la métrica más usada en valoraciones de empresas (múltiplos EV/EBITDA).

**Benchmark pyme española**: El valor absoluto varía por tamaño. Lo relevante es el Margen EBITDA (ver más abajo).

**Gráfico recomendado**: Gráfico de barras por período para evolución temporal. Si se muestra una sola fecha, usar cascada: EBIT → +Amortizaciones → +Deterioros → EBITDA.

### Margen EBITDA

```
Margen EBITDA = EBITDA / Ventas netas × 100
```

**Qué mide**: El porcentaje de cada euro de ventas que se convierte en caja operativa. Es el ratio más universal para comparar rentabilidad operativa entre empresas de distintos tamaños y sectores.

**Benchmark pyme española**:
- Comercio: 3-8%
- Servicios profesionales: 15-25%
- Industria: 8-15%
- SaaS/tecnología: 20-40%
- < 5% en cualquier sector: alerta — margen de maniobra muy estrecho
- > 25%: excelente generación de caja

**Gráfico recomendado**: Gráfico de líneas para evolución temporal (mensual/trimestral). Añadir línea horizontal con el benchmark sectorial como referencia.

### Margen BDI (margen neto sobre ventas)

```
Margen BDI = Resultado del ejercicio / Ventas netas × 100
```

**Qué mide**: La rentabilidad final neta de la empresa. Cuánto de cada euro facturado queda como beneficio para los socios después de todos los gastos, financiación e impuestos.

**Benchmark pyme española**:
- Comercio: 1-4%
- Servicios profesionales: 8-15%
- Industria: 3-8%
- SaaS/tecnología: 10-25%
- Negativo: la empresa pierde dinero
- > 15%: muy rentable

**Gráfico recomendado**: Gráfico de líneas junto al Margen EBITDA para ver la brecha (cuánto se "pierde" en amortización, financiación e impuestos).

### Resultado financiero

```
Resultado financiero = Ingresos financieros (76x) − Gastos financieros (66x)
                       ± Resultado por operaciones con partes vinculadas (663/763)
                       ± Diferencias de cambio (668-768)
```

**Qué mide**: El coste neto de la estructura financiera de la empresa (intereses de deuda, rendimientos de inversiones financieras).

**Gráfico recomendado**: Gráfico de barras apiladas desglosando ingresos financieros vs gastos financieros.

### Resultado antes de impuestos (BAI)

```
BAI = Resultado de explotación + Resultado financiero
```

### Resultado del ejercicio (beneficio neto / BDI)

```
Resultado del ejercicio = BAI − Impuesto sobre beneficios (630 ± 633 ± 638)
```

Este resultado es el que se lleva a la cuenta 129 en el cierre del ejercicio.

### Cascada completa de PyG (gráfico maestro)

**Gráfico recomendado para el conjunto**: Gráfico de cascada (waterfall) completo:
```
Ventas netas
  − Coste de ventas → Margen bruto
  − Gastos de personal
  − Otros gastos de explotación
  = EBITDA
  − Amortizaciones
  = EBIT (Resultado de explotación)
  ± Resultado financiero
  = BAI
  − Impuesto sobre beneficios
  = BDI (Resultado del ejercicio)
```

Este gráfico es el más potente para que un CFO entienda de un vistazo dónde se va el margen.

---

## 2. Ratios de liquidez

### Ratio de liquidez general (ratio corriente)

```
Ratio de liquidez = Activo corriente / Pasivo corriente
```

Donde:
- **Activo corriente** = Existencias (30x-36x neto de 39x) + Deudores comerciales (43x + 44x neto de 49x) + Inversiones financieras a c/p (53x + 54x neto de 59x) + Periodificaciones a c/p activas (480) + Tesorería (57x)
- **Pasivo corriente** = Deudas a c/p (50x + 51x + 52x) + Acreedores comerciales (40x + 41x) + Otras deudas a c/p (465 + 475 + 476 + 477) + Periodificaciones a c/p pasivas (485)

**Qué mide**: La capacidad de la empresa de hacer frente a sus deudas a corto plazo con sus activos a corto plazo. Es el ratio de solvencia a corto plazo más básico.

**Benchmark**:
- \> 1,5: Holgura de liquidez (podría indicar exceso de activos ociosos)
- 1,0 − 1,5: Situación adecuada
- < 1,0: Riesgo de tensiones de liquidez
- Distribución/retail puede operar con < 1,0 si cobra antes de pagar

**Gráfico recomendado**: Gráfico de indicador tipo gauge (velocímetro) con zonas roja (<1,0), amarilla (1,0-1,5) y verde (>1,5). Si hay evolución temporal, gráfico de líneas con bandas de color de fondo.

### Ratio de liquidez inmediata (acid test / prueba ácida)

```
Acid test = (Activo corriente − Existencias) / Pasivo corriente
```

Excluye existencias porque no son inmediatamente líquidas.

**Qué mide**: La capacidad de pagar las deudas a corto plazo sin depender de vender stock. Más conservador que el ratio de liquidez.

**Benchmark**:
- \> 1,0: Puede atender pasivo corriente sin depender de ventas de stock
- 0,8 − 1,0: Aceptable para la mayoría de sectores
- < 0,8: Dependencia de rotación de existencias

**Gráfico recomendado**: Mismo gauge que liquidez general, o barras horizontales agrupando los 3 ratios de liquidez juntos para comparar.

### Ratio de tesorería (disponibilidad)

```
Ratio de tesorería = Tesorería (57x) / Pasivo corriente
```

**Qué mide**: La capacidad de atender pagos inmediatos solo con el efectivo disponible (sin cobrar clientes ni vender nada).

**Benchmark**:
- \> 0,3: Buena disponibilidad inmediata
- 0,1 − 0,3: Normal
- < 0,1: Puede haber problemas para pagos inmediatos
- \> 0,5: Posible exceso de tesorería ociosa — valorar invertir o distribuir

**Gráfico recomendado**: Barras horizontales con los 3 ratios de liquidez (liquidez, acid test, tesorería) en el mismo gráfico, cada uno con su zona de benchmark. Permite ver el perfil de liquidez de un vistazo.

---

## 3. Ratios de solvencia y endeudamiento

### Ratio de endeudamiento

```
Ratio de endeudamiento = Pasivo total / Patrimonio neto
```

Donde:
- **Pasivo total** = Pasivo no corriente (14x-18x del grupo 1 + deudas de grupo 5 a l/p) + Pasivo corriente
- **Patrimonio neto** = Capital (10x) + Reservas (11x) + Resultados pendientes (12x) + Subvenciones y ajustes (13x)

**Qué mide**: Cuántos euros de deuda tiene la empresa por cada euro de recursos propios. Indica la dependencia de financiación ajena.

**Benchmark**:
- < 1,0: Patrimonio neto superior a deudas — buena solvencia
- 1,0 − 2,0: Nivel de endeudamiento moderado
- \> 2,0: Endeudamiento elevado — dependencia de financiación ajena
- Sectores intensivos en capital (industria, inmobiliario) toleran ratios más altos

**Gráfico recomendado**: Gráfico de barras apiladas mostrando la composición PN vs Pasivo total. Línea superpuesta con el ratio.

### Ratio de autonomía financiera

```
Autonomía financiera = Patrimonio neto / Activo total
```

**Qué mide**: La proporción de los activos de la empresa financiada con recursos propios. Es el inverso conceptual del endeudamiento.

**Benchmark**:
- \> 0,5 (50%): Empresa mayoritariamente financiada con recursos propios — alta autonomía
- 0,3 − 0,5: Equilibrio razonable
- < 0,3: Alta dependencia de financiación ajena
- Startups suelen tener autonomía baja (financiación con deuda/inversores)

**Gráfico recomendado**: Gráfico de donut/anillo — PN vs Pasivo como proporción del Activo total.

### Ratio de solvencia (garantía)

```
Ratio de solvencia = Activo total / Pasivo total
```

**Qué mide**: La capacidad de la empresa de hacer frente a todas sus deudas (corto y largo plazo) con todos sus activos. Si es < 1, la empresa está en quiebra técnica (patrimonio neto negativo).

**Benchmark**:
- \> 2,0: Gran solvencia
- 1,5 − 2,0: Solvencia adecuada
- 1,0 − 1,5: Solvencia ajustada — vigilar
- < 1,0: Quiebra técnica (patrimonio neto negativo) — situación de insolvencia

**Gráfico recomendado**: Gauge con zonas roja (<1,0), naranja (1,0-1,5), amarilla (1,5-2,0) y verde (>2,0).

### Ratio de calidad de la deuda

```
Calidad de la deuda = Pasivo corriente / Pasivo total
```

**Qué mide**: Qué proporción de la deuda vence a corto plazo. Cuanto menor, mejor — indica deuda estructurada a largo plazo, con menos presión de tesorería inmediata.

**Benchmark**:
- < 0,3: Deuda bien estructurada a largo plazo
- 0,3 − 0,5: Equilibrio razonable
- \> 0,5: Excesiva concentración de deuda a corto plazo — riesgo de refinanciación

**Gráfico recomendado**: Gráfico de donut/anillo — Pasivo corriente vs Pasivo no corriente.

### Ratio de cobertura de gastos financieros

```
Cobertura de gastos financieros = EBITDA / Gastos financieros (66x)
```

**Qué mide**: Cuántas veces la empresa puede pagar sus gastos financieros (intereses de deuda) con la caja que genera su operativa. Es el ratio que miran los bancos para conceder crédito.

**Benchmark**:
- \> 5,0: Cobertura holgada — sin riesgo financiero
- 3,0 − 5,0: Cobertura adecuada
- 1,5 − 3,0: Cobertura justa — la deuda pesa significativamente
- < 1,5: Riesgo de impago — el EBITDA apenas cubre los intereses
- < 1,0: La empresa no genera caja suficiente para pagar intereses — insostenible

**Gráfico recomendado**: Gráfico de barras con EBITDA vs Gastos financieros lado a lado, con línea mostrando el ratio. O gauge con zonas de riesgo.

### Apalancamiento financiero

```
Apalancamiento financiero = (Activo total / Patrimonio neto) × (BAI / EBIT)
```

Descomposición alternativa (DuPont):
```
Factor de apalancamiento = Activo total / Patrimonio neto
Efecto de la deuda = BAI / EBIT
Apalancamiento financiero = Factor × Efecto
```

Relación con ROA y ROE:
```
ROE = ROA + (ROA − Coste de la deuda) × (Pasivo / Patrimonio neto)
```

**Qué mide**: El efecto multiplicador (o destructor) de la deuda sobre la rentabilidad de los accionistas. Si el rendimiento de los activos (ROA) es mayor que el coste de la deuda, endeudarse amplifica el ROE. Si ROA < coste de la deuda, destruye valor.

**Benchmark**:
- \> 1,0: El apalancamiento está amplificando la rentabilidad (efecto positivo)
- = 1,0: Neutro — la deuda ni ayuda ni perjudica
- < 1,0: El apalancamiento está destruyendo rentabilidad (efecto negativo)
- El valor absoluto importa menos que si es > o < 1

**Gráfico recomendado**: Gráfico de cascada descomponiendo la relación ROA → ROE, mostrando el efecto del apalancamiento como paso intermedio. Alternativamente, gráfico de barras comparando ROA y ROE con flecha indicando si el apalancamiento suma o resta.

---

## 4. Fondo de maniobra

```
Fondo de maniobra = Activo corriente − Pasivo corriente
```

Equivalente:
```
Fondo de maniobra = (Patrimonio neto + Pasivo no corriente) − Activo no corriente
```

**Qué mide**: El excedente de activo corriente sobre pasivo corriente. Representa el "colchón" financiero de la empresa para operar el día a día. Es la cantidad de activo corriente financiada con recursos a largo plazo (permanentes).

**Benchmark**:
- Positivo: Equilibrio financiero — los recursos permanentes financian parte del circulante
- Negativo: Desequilibrio — el activo no corriente se financia parcialmente con deuda a corto plazo
- El valor óptimo depende del sector: distribución puede operar con FM negativo (cobra al contado, paga a 60 días)
- En pymes: FM equivalente a 1-3 meses de gastos operativos es razonable

**Gráfico recomendado**: Gráfico de barras apiladas horizontales enfrentadas: AC (desglosado en existencias, deudores, tesorería) vs PC (desglosado en proveedores, deudas financieras c/p, otras). El gap visual es el fondo de maniobra.

### Necesidades Operativas de Fondos (NOF)

```
NOF = Activo corriente operativo − Pasivo corriente operativo
    = (Existencias 3xx + Clientes 43x + Deudores 44x) − (Proveedores 40x + Acreedores 41x + HP acreedora 475/477)
```

**Qué mide**: El capital que necesita el ciclo operativo del negocio, independiente de la financiación.
**Interpretación**: Si NOF > Fondo de Maniobra → la empresa necesita financiación externa para su operativa.

| Sector | NOF típico (% sobre ventas) |
|--------|-----------------------------|
| Comercio | 15-25% |
| Industria | 20-35% |
| Servicios | 5-15% |
| SaaS | < 5% (cobro anticipado) |

**Gráfico recomendado**: Barras apiladas comparando NOF vs Fondo de Maniobra por trimestre.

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

**Qué mide**: Los días promedio que la empresa tarda en cobrar de sus clientes. A menor PMC, antes entra el dinero.

**Benchmark**:
- < 30 días: Excelente gestión de cobros
- 30-60 días: Normal en B2B español
- 60-90 días: Lento — puede generar tensiones de tesorería
- \> 90 días: Preocupante — revisar política de crédito a clientes
- Comparar siempre con plazo pactado: si PMC > plazo pactado, hay ineficiencia

### Período medio de pago (PMP)

```
PMP = (Saldo medio de proveedores (400) / Compras netas anuales) × 365
```

Donde:
- **Saldo medio de proveedores** = (Saldo inicial 400 + Saldo final 400) / 2
- **Compras netas** = 600 + 601 + 602 + 607 − 606 − 608 − 609
- Misma consideración del IVA que en PMC.

**Qué mide**: Los días promedio que la empresa tarda en pagar a sus proveedores.

**Benchmark**:
- Ley 3/2004 (modificada por Ley 15/2010): plazo máximo legal de pago a proveedores es **30 días** (60 días si hay pacto expreso)
- PMP > PMC es deseable (se cobra antes de pagar), pero siempre dentro de los límites legales
- Empresas cotizadas están obligadas a publicar el PMP (y cumplir los límites legales)

### Período medio de almacenamiento (rotación de existencias)

```
Período medio de almacenamiento = (Saldo medio existencias (30x) / Coste de ventas) × 365
```

**Qué mide**: Los días que las existencias permanecen en almacén antes de venderse.

**Benchmark**: Muy dependiente del sector. Perecederos: < 7 días. Retail: 30-60 días. Industria: 30-90 días.

### Ciclo de caja (cash conversion cycle)

```
Ciclo de caja = PMC + Período medio de almacenamiento − PMP
```

**Qué mide**: Los días que transcurren entre el pago a proveedores y el cobro de clientes. Es el tiempo durante el cual la empresa necesita financiar su operativa.

**Benchmark**:
- Positivo: La empresa necesita financiar el desfase (necesita circulante)
- Negativo: La empresa cobra antes de pagar — genera caja con su operativa (ej.: supermercados)
- A menor ciclo de caja, menores necesidades de financiación del circulante

**Gráfico recomendado para períodos medios**: Gráfico de barras horizontales apiladas tipo timeline mostrando los 3 componentes del ciclo: PMP (barra hacia izquierda, es "financiación gratuita"), Almacenamiento (barra central), PMC (barra hacia derecha). El largo total neto es el ciclo de caja. Alternativamente, gráfico de cascada: PMC + PMA − PMP = Ciclo.

---

## 6. Ratios de rentabilidad

### Rentabilidad económica (ROA — Return on Assets)

```
ROA = Resultado de explotación / Activo total medio
```

**Qué mide**: La rentabilidad que la empresa obtiene de todos sus activos, independientemente de cómo se financien. Es la eficiencia pura de los activos.

**Benchmark pyme española**:
- \> 10%: Excelente
- 5-10%: Bueno
- 2-5%: Mediocre
- < 2%: Los activos no están siendo productivos

**Gráfico recomendado**: Gráfico de barras comparando ROA y ROE lado a lado, con evolución temporal si hay datos de varios períodos.

### Rentabilidad financiera (ROE — Return on Equity)

```
ROE = Resultado del ejercicio (129) / Patrimonio neto medio
```

**Qué mide**: La rentabilidad que obtienen los socios/accionistas sobre los recursos propios invertidos. Es la métrica definitiva para el inversor.

**Benchmark pyme española**:
- \> 15%: Excelente — justifica la inversión con creces
- 8-15%: Bueno — supera alternativas de inversión conservadoras
- 3-8%: Mediocre — apenas compensa el riesgo empresarial
- < 3%: Insuficiente — el socio obtendría más en renta fija
- Negativo: La empresa destruye valor

**Gráfico recomendado**: Gráfico de barras ROA vs ROE para visualizar el efecto del apalancamiento. Si ROE > ROA, la deuda está creando valor. Si ROE < ROA, la deuda destruye.

---

## 7. Punto de equilibrio (umbral de rentabilidad)

```
Punto de equilibrio (EUR) = Costes fijos / (1 − (Costes variables / Ventas))
```

Costes fijos típicos: 621 (alquileres), 625 (seguros), 640+642 (personal fijo), 681 (amortización).
Costes variables típicos: 600 (compras), 624 (transporte), parte de 628 (suministros variables).

La clasificación fijo/variable no se deduce automáticamente del PGC — requiere análisis del negocio.

**Qué mide**: El nivel de ventas necesario para que la empresa no pierda dinero. Por debajo, pierde; por encima, gana.

**Gráfico recomendado**: Gráfico de líneas con eje X = ventas, mostrando línea de ingresos (diagonal), línea de costes totales (fijos + variables), y punto de cruce = punto de equilibrio. Zona roja a la izquierda del cruce, zona verde a la derecha.

---

## 8. Análisis vertical del balance

El análisis vertical expresa cada partida del balance como porcentaje del total de activo (o del total de pasivo + patrimonio neto). Permite entender la estructura patrimonial de la empresa.

### Composición del Activo

```
% Activo no corriente = Activo no corriente / Activo total × 100
  % Inmovilizado intangible = (20x − 280) / Activo total × 100
  % Inmovilizado material = (21x − 281) / Activo total × 100
  % Inversiones inmobiliarias = (22x − 282) / Activo total × 100
  % Inversiones financieras L/P = (24x + 25x) / Activo total × 100
  % Activos por impuesto diferido = 474 / Activo total × 100

% Activo corriente = Activo corriente / Activo total × 100
  % Existencias = (30x-36x neto de 39x) / Activo total × 100
  % Deudores comerciales = (43x + 44x neto de 49x) / Activo total × 100
  % Inversiones financieras C/P = (53x + 54x neto de 59x) / Activo total × 100
  % Efectivo = (57x) / Activo total × 100
```

**Qué mide**: Cómo se distribuyen los recursos de la empresa. Una empresa industrial tendrá mucho inmovilizado material; una de servicios, más deudores y efectivo; una de distribución, más existencias.

**Benchmark**:
- Empresa de servicios: ANC 20-40%, AC 60-80%
- Empresa industrial: ANC 50-70%, AC 30-50%
- Empresa comercial: ANC 20-40%, AC 60-80% (con peso de existencias)

### Composición del Pasivo y Patrimonio Neto

```
% Patrimonio neto = PN / (PN + Pasivo total) × 100
  % Capital = 10x / Total × 100
  % Reservas = 11x / Total × 100
  % Resultado del ejercicio = 129 / Total × 100

% Pasivo no corriente = PNC / (PN + Pasivo total) × 100
  % Deudas L/P con entidades de crédito = (170) / Total × 100
  % Otros pasivos no corrientes = (resto 17x + 18x) / Total × 100

% Pasivo corriente = PC / (PN + Pasivo total) × 100
  % Proveedores = 40x / Total × 100
  % Deudas C/P = (50x + 52x) / Total × 100
  % Administraciones públicas = (475 + 476 + 477) / Total × 100
```

**Qué mide**: Cómo se financia la empresa. Una empresa sana tiene base sólida de PN, deuda equilibrada entre L/P y C/P, y proveedores como financiación operativa natural.

**Benchmark**:
- PN > 40%: empresa bien capitalizada
- PN 25-40%: capitalización razonable
- PN < 25%: dependencia excesiva de deuda
- PNC > PC: deuda bien estructurada

**Gráfico recomendado para análisis vertical**: Gráfico de barras apiladas 100% — dos barras lado a lado:
- Barra 1 (Activo): ANC (inmovilizado intangible + material + inversiones L/P) + AC (existencias + deudores + inversiones C/P + efectivo)
- Barra 2 (Pasivo + PN): PN + PNC + PC

Si hay datos de varios períodos, usar barras apiladas 100% por período para ver cómo evoluciona la estructura. Alternativamente, **treemap** para mostrar la composición jerárquica de una sola fecha.

---

## 9. Resumen rápido de fórmulas

| Métrica | Fórmula | Cuentas PGC | Gráfico |
|---------|---------|-------------|---------|
| Ingresos | Ventas netas | 700-705 − 706,708,709 | Barras por período |
| Margen bruto | Ventas − Coste ventas | 70x − (60x ± 61x) | Cascada |
| EBITDA | Rdo. explotación + Amort. | EBIT + 68x | Barras / Cascada |
| Margen EBITDA | EBITDA / Ventas × 100 | — | Líneas temporal |
| Margen BDI | BDI / Ventas × 100 | 129 / (70x) | Líneas temporal |
| Rdo. explotación | Ingresos − Gastos expl. | (70-75) − (60-65,68,69) | Cascada |
| Rdo. ejercicio | BAI − IS | BAI − 630 | Cascada |
| Ratio liquidez | AC / PC | (3+4D+5D+57) / (40+41+50-52+47A) | Gauge / Barras horiz. |
| Acid test | (AC − Exist.) / PC | — | Barras horiz. |
| Ratio tesorería | Tesorería / PC | 57x / PC | Barras horiz. |
| Ratio endeudamiento | Pasivo / PN | P / (10-13) | Barras apiladas |
| Autonomía financiera | PN / Activo total | (10-13) / Activo | Donut |
| Ratio solvencia | Activo / Pasivo | Activo / Pasivo | Gauge |
| Calidad deuda | PC / Pasivo total | PC / P | Donut |
| Cobertura gtos. fin. | EBITDA / Gtos. fin. | EBITDA / 66x | Barras + línea |
| Apalancamiento fin. | (A/PN) × (BAI/EBIT) | — | Cascada ROA→ROE |
| Fondo maniobra | AC − PC | AC − PC | Barras enfrentadas |
| PMC | (430 / Ventas) × 365 | 430 / (700-709) × 365 | Barras horiz. timeline |
| PMP | (400 / Compras) × 365 | 400 / (600-609) × 365 | Barras horiz. timeline |
| Ciclo de caja | PMC + PMA − PMP | — | Cascada |
| ROA | EBIT / Activo total | EBIT / Activo | Barras comparativas |
| ROE | BDI / PN | 129 / (10-13) | Barras comparativas |
| Punto equilibrio | CF / (1 − CV/V) | — | Líneas cruce |
| Análisis vertical | Partida / Total × 100 | — | Barras apiladas 100% |
