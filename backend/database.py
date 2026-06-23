import pyodbc

conn = pyodbc.connect(
    "DRIVER={SQL Server};"
    "SERVER=localhost\\SQLEXPRESS;"
    "DATABASE=AgriSaarthiDB;"
    "Trusted_Connection=yes;"
)

cursor = conn.cursor()