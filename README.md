# Dynamic Data Table Manager (React + Redux + MUI)

A fully functional **Dynamic Data Table Manager** built with **React 18**, **Redux Toolkit**, **Material UI**, **TypeScript**, and **Vite**.  
It allows users to import, manage, edit, and export tabular data dynamically — with features like sorting, search, pagination, column management, and CSV import/export.

---

## Features

### Core Features
- **Dynamic Data Table**
  - Columns: `Name`, `Email`, `Age`, `Role`
  - Sortable columns (ASC/DESC toggle)
  - Global search across all fields
  - Client-side pagination (10 rows per page)

- **Manage Columns**
  - Add new columns dynamically
  - Show/hide columns via modal
  - Persist visibility using `localStorage`

- **CSV Import / Export**
  - Import CSV using [PapaParse](https://www.papaparse.com/)
  - Validate and append new data rows
  - Export visible table data to CSV using [FileSaver.js](https://github.com/eligrey/FileSaver.js)

### Bonus Features
- Inline row editing with validation (e.g., Age must be a number)
- Delete rows with confirmation
- Responsive design
- Type-safe implementation with TypeScript

---

## Tech Stack

| Category | Technology |
|-----------|-------------|
| Framework | [React 18](https://react.dev/) + [Vite](https://vitejs.dev/) |
| State Management | [Redux Toolkit](https://redux-toolkit.js.org/) |
| UI Library | [Material UI (v5)](https://mui.com/) |
| Forms | [React Hook Form](https://react-hook-form.com/) |
| CSV Handling | [PapaParse](https://www.papaparse.com/), [FileSaver.js](https://github.com/eligrey/FileSaver.js) |
| Language | [TypeScript](https://www.typescriptlang.org/) |

---

## Installation & Setup

### 1️ Clone the repository
```bash
git clone https://github.com/Nikhil352-art/Dynamic-Data-Table-Manager.git
cd dynamic-data-table

2️ Install dependencies
npm install

3️ Run the development server
npm run dev

Project Structure
src/
├── components/
│   ├── ColumnManagerModal.tsx   # Modal to add/show/hide columns
│   ├── DataTable.tsx            # Main table with sorting, pagination, editing
│   └── ImportExport.tsx         # CSV import/export UI
│
├── slices/
│   ├── columnsSlice.ts          # Manages column definitions
│   └── tableSlice.ts            # Manages rows, sorting, search, pagination
│
├── utils/
│   └── csv.ts                   # CSV parsing and export helpers
│
├── store.ts                     # Redux store configuration
├── hooks.ts                     # Typed Redux hooks
├── types.ts                     # Global TypeScript interfaces
├── App.tsx                      # Root component
└── main.tsx                     # Entry point

How It Works
| Feature            | Description                                                                      |
| ------------------ | -------------------------------------------------------------------------------- |
| **Sorting**        | Click the sort icon beside a column header to toggle ascending/descending order. |
| **Search**         | Use the global search input to filter results across all visible columns.        |
| **Pagination**     | Displays 10 rows per page with navigation controls at the bottom.                |
| **Column Manager** | Click "Manage Columns" to toggle visibility or add a new column.                 |
| **Inline Editing** | Click the "Edit" icon on a row to modify fields; Save or Cancel changes.         |
| **CSV Import**     | Upload a `.csv` file; rows are parsed and added to the table.                    |
| **CSV Export**     | Exports only **visible columns** to `table-export.csv`.                          |
