# Python · Ejemplo reproducible

1. Crear un entorno virtual con Python compatible.
2. Instalar: `python -m pip install -r requirements.txt`.
3. Ejecutar: `python run_models.py`.
4. Probar: `python -m unittest -v test_run_models.py`.

Ruta independiente del directorio de ejecución; el script lee el CSV situado en `../Datasets/`.

Se comparan dos regresiones lineales sobre **el mismo periodo de prueba temporal**: 48 meses de entrenamiento y 12 de prueba. Se muestran MAE, RMSE, R² y coeficientes. El dataset es sintético; no hay inferencia causal ni validación empresarial.

Para comparar con R, ejecutar `../R/run_models.R` sobre el mismo archivo y las mismas particiones. La precisión numérica puede variar ligeramente entre implementaciones.

## Ejecución verificada

El 2026-12-01 se ejecutó el script con el CSV publicado, y se superaron **2 pruebas unittest**. Métricas de prueba: Simple MAE 240,928 €, RMSE 283,523 €, R² 0,943; Múltiple MAE 67,665 €, RMSE 75,940 €, R² 0,996. Estas cifras solo describen el ejemplo sintético. Se conserva el detalle en [VERIFICACION_TECNICA.md](../../../VERIFICACION_TECNICA.md).
