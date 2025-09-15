import { useMemo } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import PropTypes from "prop-types";

// client based pagination
export const DataTable = ({
  columns,
  data,
  selectedRows,
  onSelectRow,
  onSelectAll,
  currentPage,
  rowsPerPage,
  onPageChange,
  onRowsPerPageChange,
  onRowClick,
  selectable = true,
  renderRowActions,
  idField = "id",
  emptyMessage = "No data available",
  footer,
}) => {
  const paginatedData = useMemo(() => {
    const startIndex = (currentPage - 1) * Number(rowsPerPage);
    return data.slice(startIndex, startIndex + Number(rowsPerPage));
  }, [data, currentPage, rowsPerPage]);

  const totalPages = Math.ceil(data.length / Number(rowsPerPage));

  const getRowId = (row, index) => {
    return row[idField] ?? row.id ?? index;
  };

  // Calculate the starting row number based on current page and rows per page
  const startRowNumber = (currentPage - 1) * Number(rowsPerPage) + 1;

  // Add row number column to columns
  const columnsWithRowNumber = [
    {
      key: "rowNumber",
      header: "No.",
      width: "w-16",
      render: (_, index) => startRowNumber + index,
    },
    ...columns,
  ];

  if (data.length === 0) {
    return (
      <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="bg-primary hover:bg-primary/90">
                {selectable && (
                  <TableHead className="w-12 text-white text-center p-4 font-semibold" />
                )}
                {columnsWithRowNumber.map((column) => (
                  <TableHead
                    key={column.key}
                    className={`text-white ${
                      column.width || ""
                    } text-center p-4`}
                  >
                    {column.header}
                  </TableHead>
                ))}
                {renderRowActions && (
                  <TableHead className="text-white w-12 text-center p-4" />
                )}
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell
                  colSpan={
                    columnsWithRowNumber.length +
                    (selectable ? 1 : 0) +
                    (renderRowActions ? 1 : 0)
                  }
                  className="text-center p-8 text-gray-500"
                >
                  {emptyMessage}
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
      <div className="overflow-x-auto">
        <Table>
          <TableHeader>
            <TableRow className="bg-primary hover:bg-primary/90">
              {selectable && (
                <TableHead className="w-12 text-white text-center p-4 font-semibold">
                  <Checkbox
                    className="border-white data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500"
                    checked={
                      selectedRows.size === paginatedData.length &&
                      paginatedData.length > 0
                    }
                    onCheckedChange={onSelectAll}
                  />
                </TableHead>
              )}
              {columnsWithRowNumber.map((column) => (
                <TableHead
                  key={column.key}
                  className={`text-white ${column.width || ""} text-center p-4`}
                >
                  {column.header}
                </TableHead>
              ))}
              {renderRowActions && (
                <TableHead className="text-white w-12 text-center p-4"></TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {paginatedData.map((row, index) => {
              const rowId = getRowId(row, index);
              return (
                <TableRow
                  key={rowId}
                  className={`hover:bg-gray-50 border-b last:border-b-0 ${
                    onRowClick ? "cursor-pointer" : ""
                  }`}
                  onClick={(e) => {
                    if (
                      e.target.closest("[data-action]") ||
                      e.target.closest("button") ||
                      e.target.closest("a")
                    ) {
                      return;
                    }
                    onRowClick?.(row);
                  }}
                >
                  {selectable && (
                    <TableCell className="text-center p-4">
                      <Checkbox
                        checked={selectedRows.has(rowId)}
                        onCheckedChange={() => onSelectRow(rowId)}
                      />
                    </TableCell>
                  )}
                  {columnsWithRowNumber.map((column) => (
                    <TableCell
                      key={`${rowId}-${column.key}`}
                      className={`${
                        column.cellClassName || "text-center"
                      } p-4 whitespace-normal break-words`}
                    >
                      {column.render
                        ? column.key === "rowNumber"
                          ? column.render(row, index)
                          : column.render(row)
                        : row[column.key]}
                    </TableCell>
                  ))}
                  {renderRowActions && (
                    <TableCell className="text-center p-4">
                      {renderRowActions(row)}
                    </TableCell>
                  )}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className="flex flex-col sm:flex-row items-center justify-between px-4 py-4 bg-primary text-white gap-4">
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <span className="text-sm whitespace-nowrap">Rows per page:</span>
          <Select value={rowsPerPage} onValueChange={onRowsPerPageChange}>
            <SelectTrigger className="w-auto bg-primary text-white focus:ring-0">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {[5, 10, 20, 30, 50].map((value) => (
                <SelectItem key={value} value={String(value)}>
                  {value}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        {footer && (
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <span className="text-sm whitespace-nowrap">{footer}</span>
          </div>
        )}
        <div className="flex items-center gap-4 sm:gap-6 w-full sm:w-auto justify-end">
          <span className="text-sm whitespace-nowrap">
            {`${Math.min(
              (currentPage - 1) * Number(rowsPerPage) + 1,
              data.length
            )}-${Math.min(currentPage * Number(rowsPerPage), data.length)} of ${
              data.length
            }`}
          </span>
          <div className="flex gap-1">
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={() => onPageChange(1)}
              disabled={currentPage === 1}
            >
              <ChevronsLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={() => onPageChange(currentPage - 1)}
              disabled={currentPage === 1}
            >
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={() => onPageChange(currentPage + 1)}
              disabled={currentPage >= totalPages}
            >
              <ChevronRight className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/20"
              onClick={() => onPageChange(totalPages)}
              disabled={currentPage >= totalPages}
            >
              <ChevronsRight className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

DataTable.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      header: PropTypes.string.isRequired,
      width: PropTypes.string,
      cellClassName: PropTypes.string,
      render: PropTypes.func,
    })
  ).isRequired,
  data: PropTypes.arrayOf(PropTypes.object).isRequired,
  selectedRows: PropTypes.instanceOf(Set),
  onSelectRow: PropTypes.func,
  onSelectAll: PropTypes.func,
  currentPage: PropTypes.number.isRequired,
  rowsPerPage: PropTypes.string.isRequired,
  onPageChange: PropTypes.func.isRequired,
  onRowsPerPageChange: PropTypes.func.isRequired,
  onRowClick: PropTypes.func,
  selectable: PropTypes.bool,
  renderRowActions: PropTypes.func,
  idField: PropTypes.string,
  emptyMessage: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  footer: PropTypes.node,
};
