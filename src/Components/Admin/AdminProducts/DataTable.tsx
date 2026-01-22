// src/Components/Admin/AdminProducts/DataTable.tsx
import React from "react";

export interface Column<T> {
  key: keyof T;
  label: string;
  render?: (item: T) => React.ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  actions?: (item: T) => React.ReactNode;
}

function DataTable<T extends { _id?: string }>({ columns, data, actions }: DataTableProps<T>) {
  return (
    <table className="data-table">
      <thead>
        <tr>
          {columns.map(col => (
            <th key={String(col.key)}>{col.label}</th>
          ))}
          {actions && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {data.map(item => (
          <tr key={item._id || Math.random()}>
            {columns.map(col => (
              <td key={String(col.key)}>
                {col.render ? col.render(item) : (item[col.key] as any)}
              </td>
            ))}
            {actions && <td>{actions(item)}</td>}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default DataTable;
