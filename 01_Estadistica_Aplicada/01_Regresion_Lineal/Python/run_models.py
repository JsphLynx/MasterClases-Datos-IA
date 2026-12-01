"""Comparación didáctica de regresión simple y múltiple con 60 meses sintéticos.

No se obtienen estimaciones para empresas reales ni evidencia causal.
Ejecutar: python run_models.py
"""
from pathlib import Path

import numpy as np
import pandas as pd
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score


DATASET = Path(__file__).resolve().parent.parent / "Datasets" / "ventas_mensuales_sinteticas.csv"
COLUMNAS = ["mes", "publicidad_eur", "precio_eur", "ventas_eur"]
FEATURE_SETS = {
    "Simple": ["publicidad_eur"],
    "Múltiple": ["publicidad_eur", "precio_eur"],
}


def cargar_datos(path: Path = DATASET) -> pd.DataFrame:
    """Validar esquema, cronología y calidad mínima del dataset."""
    df = pd.read_csv(path, parse_dates=["mes"])
    if list(df.columns) != COLUMNAS:
        raise ValueError(f"Esquema inesperado: {list(df.columns)}")
    if len(df) != 60 or df.isna().any().any():
        raise ValueError("Se esperan 60 observaciones completas")
    if df["mes"].duplicated().any():
        raise ValueError("Hay meses duplicados")
    if not df["mes"].is_monotonic_increasing:
        raise ValueError("Los meses no están en orden creciente")
    if not np.isfinite(df[["publicidad_eur", "precio_eur", "ventas_eur"]].to_numpy(dtype=float)).all():
        raise ValueError("Se han detectado valores no finitos")
    return df


def evaluar_modelos(df: pd.DataFrame) -> pd.DataFrame:
    """48 meses para entrenamiento, 12 siguientes para prueba; sin mezcla temporal."""
    train, test = df.iloc[:48], df.iloc[48:]
    y_test = test["ventas_eur"]
    resultados = []
    for nombre, variables in FEATURE_SETS.items():
        modelo = LinearRegression()
        modelo.fit(train[variables], train["ventas_eur"])
        pred = modelo.predict(test[variables])
        resultados.append(
            {
                "modelo": nombre,
                "mae_eur": float(mean_absolute_error(y_test, pred)),
                "rmse_eur": float(np.sqrt(mean_squared_error(y_test, pred))),
                "r2_prueba": float(r2_score(y_test, pred)),
                "intercepto": float(modelo.intercept_),
                "coeficientes": dict(zip(variables, map(float, modelo.coef_))),
            }
        )
    return pd.DataFrame(resultados)


def main() -> None:
    df = cargar_datos()
    evaluacion = evaluar_modelos(df)
    print("Ejercicio con datos 100 % sintéticos. No acredita rendimiento real.")
    print("Entrenamiento: 2021-01 a 2024-12 | Prueba: 2025-01 a 2025-12")
    print(evaluacion[["modelo", "mae_eur", "rmse_eur", "r2_prueba"]].round(3).to_string(index=False))
    for _, row in evaluacion.iterrows():
        print(f"{row['modelo']}: coeficientes={row['coeficientes']}")


if __name__ == "__main__":
    main()
