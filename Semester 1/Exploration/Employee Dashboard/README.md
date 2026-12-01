# Employee Dashboard

Interactive employee data filtering, metrics, visualization, and CSV export dashboard built with Jupyter Notebook, `pandas`, `matplotlib`, and `ipywidgets`.

## Files

| File | Description |
| --- | --- |
| `employee_dashboard.ipynb` | Primary 6-cell interactive Jupyter Notebook application |
| `test_complete.py` | Full standalone Python script mirror of the notebook logic (backup/reference) |
| `test.py` | Earlier incomplete script snippet (missing imports, `df`, and widget definitions) |
| `walkthrough.md.resolved` | Original Indonesian walkthrough notes detailing features, setup, and troubleshooting |
| `Tes.rar` | RAR archive backup of the original `Tes/` dashboard files |

## Key Concepts & Features

- **Sample Dataset**: 10 employee records defined in a `pandas.DataFrame` with columns `Name`, `Department`, `Status`, `Location`, `Gender`, `Session`, `Salary`, `Performance_Score`, and `Experience`.
- **Interactive Filters (`ipywidgets`)**:
  - Dropdowns (`w_dept`, `w_status`, `w_loc`, `w_gender`, `w_session`)
  - Case-insensitive name search (`w_name`)
  - Salary range sliders (`w_min_salary`, `w_max_salary`)
  - Automatic re-rendering via `.observe(render_dashboard, names="value")`
- **Metrics & Table**: Displays filtered employee count, average salary, median salary, average performance score, average experience, and the filtered DataFrame.
- **Visualizations (`matplotlib`)**: Generates a 3-panel chart row: bar chart of headcount per department, sorted salary line chart, and status composition pie chart.
- **CSV Export**: `Export to CSV` button (`btn_export`) writes `filtered_employee_YYYYMMDD_HHMMSS.csv`.

## How to Run

Requires Python with `jupyter` / `notebook`, `pandas`, `matplotlib`, and `ipywidgets` installed:

```bash
python -m notebook employee_dashboard.ipynb
```

Then run all cells in Jupyter (`Run` -> `Restart Kernel and Run All Cells`). Note that `ipywidgets` interactive UI elements require a Jupyter Notebook/Lab frontend and are not intended to be executed directly via `python test.py` or `python test_complete.py`.
