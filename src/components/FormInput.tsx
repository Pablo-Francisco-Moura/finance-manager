import { TypeInput } from "@/types/login";
import { TextField } from "@mui/material";

interface Props {
  type: TypeInput;
  label: string;
  value: string;
  setValue: (value: string) => void;
  required?: boolean;
}

export function FormInput({ type, label, value, setValue, required }: Props) {
  return (
    <div
      style={{
        backgroundColor: "#f0f2f5",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <TextField
        type={type}
        value={value}
        label={label}
        variant="outlined"
        onChange={(e) => setValue(e.target.value)}
        required={required}
      />
    </div>
  );
}
