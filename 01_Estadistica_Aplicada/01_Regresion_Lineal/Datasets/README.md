# Dataset de demostración: ventas mensuales

Archivo: [ventas_mensuales_sinteticas.csv](ventas_mensuales_sinteticas.csv).

**Origen:** generación determinista para esta MasterClase, no datos comerciales reales.

- **60 filas:** enero de 2021 a diciembre de 2025 (fechas sintéticas).
- **mes:** primer día del mes de referencia (ISO 8601).
- **publicidad_eur:** inversión publicitaria sintética.
- **precio_eur:** precio sintético de referencia.
- **ventas_eur:** ventas sintéticas utilizadas como objetivo.

**Generación:** ventas aproximadas según `7500 + 2.35 × publicidad - 175 × precio`, más una componente determinista de tendencia y variación periódica; posteriormente redondeadas al euro. No simula todos los factores de una empresa.

**Partición fija:** primeras 48 filas = entrenamiento; últimas 12 = prueba. Sin mezcla aleatoria ni utilización de datos del periodo de prueba para estimar coeficientes. Ambas implementaciones usan exactamente el mismo CSV.

Este archivo solo permite mostrar el proceso. Las métricas obtenidas en él no estiman el rendimiento sobre datos reales ni prueban causalidad.
