<<<<<<< HEAD
# Sales AI: Retail Sales Forecasting

A retail analytics project that forecasts store sales on Databricks and presents the results in a web dashboard.

## What it does

- Shows key sales figures at a glance
- Compares forecast and actual sales by product and store
- Explains a forecast in plain language
- Answers business questions through a chat page
- Retrains the model when new data is uploaded

## How it works

1. Raw CSV files are uploaded to a Databricks volume.
2. Notebooks clean and prepare the data in bronze, silver and gold layers.
3. A LightGBM model is trained and writes its forecasts to a table.
4. A FastAPI backend reads the results.
5. A React dashboard displays them.

## Built with

- Databricks, PySpark and Delta Lake
- LightGBM
- FastAPI (Python)
- React, TypeScript and Vite
- Azure OpenAI

## Project folders

| Folder | Contents |
|---|---|
| `Databricks/` | Data pipeline and model notebooks |
| `backend/` | API service |
| `frontend/` | Web dashboard |
| `data/` | Sample CSV files |

## Running it

1. Run notebooks `01` to `07` in `Databricks/Sales_ai/src`, uploading the CSV files after `01`.
2. Copy `backend/.env.example` to `backend/.env` and fill in your own values.
3. Start the backend: `uv sync`, then `cd backend` and `uv run python main.py`.
4. Start the frontend (Node 22): `cd frontend`, `npm install`, then `npm run dev`.

## License

MIT License. See [LICENSE](LICENSE).
=======
# ai_sales_app
>>>>>>> 3ae04be990389b8942b4ba0a0a6050ef232905e6
