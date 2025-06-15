
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface FiscalYearSelectProps {
  years: number[];
  selectedYear: string;
  onYearChange: (year: string) => void;
}

export default function FiscalYearSelect({ years, selectedYear, onYearChange }: FiscalYearSelectProps) {
  return (
    <Select value={selectedYear} onValueChange={onYearChange}>
      <SelectTrigger className="w-32">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {years.map((year) => (
          <SelectItem key={year} value={year.toString()}>
            {year}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
