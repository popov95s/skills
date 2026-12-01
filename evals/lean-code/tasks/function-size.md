# Task

Write `importShipments(csvText: string)` for a small TypeScript freight backend. It must:
parse the CSV (columns: id, date, weightKg, country), validate each row (id present, date is a
real date, weight above zero, country is PT, ES or FR), price each valid row (300 cents per kg
up to 5 kg, 220 up to 20 kg, 150 above; plus 0% for PT, 8% for ES, 20% for FR), save rows in
batches of 100 through an injected `saveBatch(rows)`, and return a summary: how many saved and
a list of errors by row number. Write the code as files in your OUTPUT folder. At the end,
give the line count of your longest function.
