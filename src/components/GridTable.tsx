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
            <TableCell>N°</TableCell>
            <TableCell>Date</TableCell>
            <TableCell>Value</TableCell>
            <TableCell>Type</TableCell>
            <TableCell>Currency</TableCell>
            <TableCell>Account</TableCell>
            <TableCell>Industry</TableCell>
            <TableCell>State</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {TRANSACTIONS.map((tx, idx) => (
            <TableRow key={idx}>
              <TableCell>{idx}</TableCell>
              <TableCell>{new Date(tx.date).toLocaleDateString()}</TableCell>
              <TableCell>{tx.amount}</TableCell>
              <TableCell>{tx.transaction_type}</TableCell>
              <TableCell>{tx.currency}</TableCell>
              <TableCell>{tx.account}</TableCell>
              <TableCell>{tx.industry}</TableCell>
              <TableCell>{tx.state}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
