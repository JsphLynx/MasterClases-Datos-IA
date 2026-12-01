# Verificación técnica del repositorio

**Fecha:** 2026-12-01  
**Repositorio:** [JsphLynx/MasterClases-Datos-IA](https://github.com/JsphLynx/MasterClases-Datos-IA)  
**Naturaleza de las evidencias:** comprobaciones puntuales, no auditoría integral de calidad ni validación de un entorno productivo.

## 1. Activos gráficos y GitHub Pages

- Portada `assets/portada-masterclases.jpg` incorporada, verificada en GitHub y visible en la web.
- Logotipo `assets/logo-cerebro-circuitos.jpg` incorporado, verificado en GitHub y visible en la web.
- Los originales aportados son WebP; las copias disponibles en GitHub son JPEG convertidos para la transferencia, no binarios idénticos.
- Portal: [sitio público](https://jsphlynx.github.io/MasterClases-Datos-IA/) con respuesta **HTTP 200** en navegador externo.
- Navegación del programa, laboratorio y metodología: comprobada.
- Simuladores simple y múltiple: cargan con sus fórmulas y valores iniciales coherentes; los enlaces de regreso apuntan al portal.
- **Limitación:** no se movieron físicamente los controles deslizantes durante la comprobación en navegador. No se afirma una prueba funcional completa de las interacciones.

## 2. Dataset y Python

Archivo utilizado: `01_Estadistica_Aplicada/01_Regresion_Lineal/Datasets/ventas_mensuales_sinteticas.csv`, con **60 observaciones sintéticas**.

- Entrenamiento: primeras 48 observaciones (2021-01 a 2024-12).
- Prueba: últimas 12 observaciones (2025-01 a 2025-12).
- Modelos: `LinearRegression` simple y múltiple de scikit-learn.
- Entorno de comprobación: Python, pandas 2.2.3, NumPy 2.3.5 y scikit-learn 1.8.0.
- Se ejecutó `python run_models.py` y `python -m unittest -v test_run_models.py`.
- **Resultado:** 2 pruebas superadas y 0 fallos.

| Modelo | MAE (€) | RMSE (€) | R² en prueba |
|---|---:|---:|---:|
| Simple | 240,928 | 283,523 | 0,943 |
| Múltiple | 67,665 | 75,940 | 0,996 |

Coeficientes estimados con las primeras 48 filas: 
- Simple: publicidad = 2,2476400751.
- Múltiple: publicidad = 2,3423325977; precio = −176,0300852315.

**Interpretación:** el modelo múltiple obtuvo mejores métricas sobre estas 12 observaciones sintéticas, diseñadas con relación a las variables predictoras. No es evidencia sobre datos reales, generalización externa, efecto causal ni utilidad empresarial acreditada.

## 3. R: pendiente

El script `R/run_models.R` y el CSV se encuentran publicados. No se ejecutó el script R porque **Rscript no está instalado en el entorno de verificación**. Por tanto, no se afirma una comparación numérica contrastada entre ambos lenguajes.

Para comprobarlo en un entorno con R, ejecutar `Rscript run_models.R` desde el directorio `R` y comparar con las métricas de Python.

## 4. Próximas verificaciones

- Interacción real de cada control y actualización dinámica de predicciones/gráficos en distintos navegadores y dispositivos.
- Comparación numérica Python–R bajo las mismas 60 filas y divisiones temporales.
- Ejecución automatizada en GitHub Actions y evidencias de CI.
- Revisión bibliográfica, pruebas adicionales y validación de accesibilidad y rendimiento.
