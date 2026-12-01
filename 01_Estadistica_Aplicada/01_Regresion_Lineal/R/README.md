# R · Ejemplo reproducible

Con R instalado, ejecutar desde una terminal:

```bash
Rscript run_models.R
```

El script usa únicamente `stats::lm` incluido en R base, y carga el mismo CSV de `../Datasets/`.

Se mantienen las 48 primeras observaciones para entrenamiento y las últimas 12 para evaluación, sin mezcla temporal. MAE, RMSE y R² se calculan sobre el conjunto de prueba.

**Datos sintéticos:** los resultados no representan rendimiento empresarial real.
