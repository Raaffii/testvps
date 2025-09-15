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
  Loader2,
} from "lucide-react";
import PropTypes from "prop-types";

// server based pagination
export const TableData = ({
  columns,
  data = [],
  pagination = {},
  loading = false,
  selectedRows = new Set(),
  onSelectRow,
  onSelectAll,
  onPageChange,
  onRowsPerPageChange,
  onRowClick,
  selectable = true,
  renderRowActions,
  idField = "id",
  emptyMessage = "No data available",
  footer,
  minWidth = "600px",
  maxWidth = "100%",
  tableClassName = "",
}) => {
  const totalPages = pagination.totalPage || 1;
  const currentPage = pagination.page || 1;
  const rowsPerPage = pagination.pageSize || 10;

  const getRowId = (row, index) => {
    return row[idField] ?? row.id ?? index;
  };

  const startRowNumber = (currentPage - 1) * Number(rowsPerPage) + 1;

  const columnsWithRowNumber = useMemo(
    () => [
      {
        key: "rowNumber",
        header: "No.",
        width: "w-16",
        render: (_, index) => startRowNumber + index,
      },
      ...columns,
    ],
    [columns, startRowNumber]
  );

  if (!loading && data.length === 0) {
    return (
      <div className='bg-white rounded-lg shadow-sm border overflow-hidden'>
        <div className='overflow-x-auto'>
          <Table
            className={tableClassName}
            style={{
              minWidth: minWidth,
              maxWidth: maxWidth,
            }}>
            <TableHeader>
              <TableRow className='bg-primary hover:bg-primary/90'>
                {selectable && (
                  <TableHead className='w-12 text-white text-center p-4 font-semibold' />
                )}
                {columnsWithRowNumber.map((column) => (
                  <TableHead
                    key={column.key}
                    className={`text-white ${
                      column.width || ""
                    } text-center p-4`}>
                    {column.header}
                  </TableHead>
                ))}
                {renderRowActions && (
                  <TableHead className='text-white w-12 text-center p-4' />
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
                  className='text-center p-8 text-gray-500'>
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
    <div className='bg-white rounded-lg shadow-sm border overflow-hidden'>
      <div className='overflow-x-auto'>
        <Table
          className={tableClassName}
          style={{
            minWidth: minWidth,
            maxWidth: maxWidth,
          }}>
          <TableHeader>
            <TableRow className='bg-primary hover:bg-primary/90'>
              {selectable && (
                <TableHead className='w-12 text-white text-center p-4 font-semibold'>
                  <Checkbox
                    className='border-white data-[state=checked]:bg-green-500 data-[state=checked]:border-green-500'
                    checked={
                      selectedRows.size === data.length && data.length > 0
                    }
                    onCheckedChange={onSelectAll}
                    disabled={loading}
                  />
                </TableHead>
              )}
              {columnsWithRowNumber.map((column) => (
                <TableHead
                  key={column.key}
                  className={`text-white ${
                    column.width || ""
                  } text-center p-4`}>
                  {column.header}
                </TableHead>
              ))}
              {renderRowActions && (
                <TableHead className='text-white w-12 text-center p-4'></TableHead>
              )}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell
                  colSpan={
                    columnsWithRowNumber.length +
                    (selectable ? 1 : 0) +
                    (renderRowActions ? 1 : 0)
                  }
                  className='text-center p-12'>
                  <div className='flex flex-col items-center justify-center gap-3'>
                    <Loader2 className='h-8 w-8 animate-spin text-primary' />
                    <p className='mt-4 text-sm text-muted-foreground'>
                      Loading...
                    </p>
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              data.map((row, index) => {
                const rowId = getRowId(row, index);
                return (
                  <TableRow
                    key={rowId}
                    className={`hover:bg-gray-50 border-b last:border-b-0 transition-colors duration-150 ${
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
                    }}>
                    {selectable && (
                      <TableCell className='text-center p-4'>
                        <Checkbox
                          checked={selectedRows.has(rowId)}
                          onCheckedChange={() => onSelectRow(rowId)}
                          disabled={loading}
                        />
                      </TableCell>
                    )}
                    {columnsWithRowNumber.map((column) => (
                      <TableCell
                        key={`${rowId}-${column.key}`}
                        className={`${
                          column.cellClassName || "text-center"
                        } p-4 whitespace-normal break-words`}>
                        {column.render
                          ? column.key === "rowNumber"
                            ? column.render(row, index)
                            : column.render(row)
                          : row[column.key]}
                      </TableCell>
                    ))}
                    {renderRowActions && (
                      <TableCell className='text-center p-4'>
                        {renderRowActions(row)}
                      </TableCell>
                    )}
                  </TableRow>
                );
              })
            )}
          </TableBody>
        </Table>
      </div>

      {/* Pagination */}
      <div className='flex flex-col sm:flex-row items-center justify-between px-4 py-4 bg-primary text-white gap-4'>
        <div className='flex items-center gap-2 w-full sm:w-auto'>
          <span className='text-sm whitespace-nowrap'>Rows per page:</span>
          <Select
            value={String(rowsPerPage)}
            onValueChange={onRowsPerPageChange}
            disabled={loading}>
            <SelectTrigger className='w-auto bg-primary text-white focus:ring-0'>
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
          <div className='flex items-center gap-2 w-full sm:w-auto'>
            <span className='text-sm whitespace-nowrap'>{footer}</span>
          </div>
        )}

        <div className='flex items-center gap-4 sm:gap-6 w-full sm:w-auto justify-end'>
          <span className='text-sm whitespace-nowrap'>
            {Math.min(
              (currentPage - 1) * Number(rowsPerPage) + 1,
              pagination.totalItem || 0
            ) || 0}
            -
            {Math.min(
              currentPage * Number(rowsPerPage),
              pagination.totalItem || 0
            ) || 0}{" "}
            of {pagination.totalItem || 0}
          </span>
          <div className='flex gap-1'>
            <Button
              variant='ghost'
              size='sm'
              className='text-white hover:bg-white/20 disabled:opacity-50'
              onClick={() => onPageChange(1)}
              disabled={loading || currentPage === 1}>
              <ChevronsLeft className='h-4 w-4' />
            </Button>
            <Button
              variant='ghost'
              size='sm'
              className='text-white hover:bg-white/20 disabled:opacity-50'
              onClick={() => onPageChange(currentPage - 1)}
              disabled={loading || currentPage === 1}>
              <ChevronLeft className='h-4 w-4' />
            </Button>
            <Button
              variant='ghost'
              size='sm'
              className='text-white hover:bg-white/20 disabled:opacity-50'
              onClick={() => onPageChange(currentPage + 1)}
              disabled={loading || currentPage >= totalPages}>
              <ChevronRight className='h-4 w-4' />
            </Button>
            <Button
              variant='ghost'
              size='sm'
              className='text-white hover:bg-white/20 disabled:opacity-50'
              onClick={() => onPageChange(totalPages)}
              disabled={loading || currentPage >= totalPages}>
              <ChevronsRight className='h-4 w-4' />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

TableData.propTypes = {
  columns: PropTypes.arrayOf(
    PropTypes.shape({
      key: PropTypes.string.isRequired,
      header: PropTypes.string.isRequired,
      width: PropTypes.string,
      cellClassName: PropTypes.string,
      render: PropTypes.func,
    })
  ).isRequired,
  data: PropTypes.arrayOf(PropTypes.object),
  pagination: PropTypes.shape({
    page: PropTypes.number,
    pageSize: PropTypes.number,
    totalPage: PropTypes.number,
    totalItem: PropTypes.number,
  }),
  loading: PropTypes.bool,
  selectedRows: PropTypes.instanceOf(Set),
  onSelectRow: PropTypes.func,
  onSelectAll: PropTypes.func,
  onPageChange: PropTypes.func.isRequired,
  onRowsPerPageChange: PropTypes.func.isRequired,
  onSearch: PropTypes.func,
  onRefresh: PropTypes.func,
  onRowClick: PropTypes.func,
  selectable: PropTypes.bool,
  renderRowActions: PropTypes.func,
  idField: PropTypes.string,
  emptyMessage: PropTypes.oneOfType([PropTypes.string, PropTypes.element]),
  footer: PropTypes.node,
  minWidth: PropTypes.string,
  maxWidth: PropTypes.string,
  tableClassName: PropTypes.string,
};
