import {
  Table,
  Paper,
  TableRow,
  TableBody,
  TableCell,
  TableHead,
  TableContainer,
} from "@mui/material";
import { TRANSACTIONS } from "@/constants/transactions";
import { getColumnValue } from "@/utils/getColumnValue";

const TABLE_COLUMNS = [
  "N°",
  "Date",
  "Value",
  "Type",
  "Currency",
  "Account",
  "Industry",
  "State",
];

export function GridTable() {
  return (
    <TableContainer
      component={Paper}
      sx={{
        padding: "12px",
      }}
    >
      <Table>
        <TableHead>
          <TableRow>
            {TABLE_COLUMNS.map((column) => (
              <TableCell key={`${column}-header`}>{column}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {TRANSACTIONS.map((transaction, index) => (
            <TableRow key={index}>
              {TABLE_COLUMNS.map((column) => (
                <TableCell key={`${column}-cell-${index}`}>
                  {getColumnValue({ index, column, transaction })}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
