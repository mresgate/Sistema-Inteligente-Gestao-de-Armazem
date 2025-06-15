
import React from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { History, LogIn, LogOut } from "lucide-react"; // Corrigido o import
import { useAuth } from "@/contexts/AuthContext";

// Mock de histórico de logins
const mockLoginHistory = [
  {
    id: "1",
    date: "2025-06-10 08:15",
    status: "success",
    ip: "177.23.89.123",
    userAgent: "Chrome, Windows",
  },
  {
    id: "2",
    date: "2025-06-12 11:38",
    status: "failed",
    ip: "177.23.89.123",
    userAgent: "Chrome, Windows",
  },
  {
    id: "3",
    date: "2025-06-13 21:13",
    status: "success",
    ip: "187.44.204.15",
    userAgent: "Safari, iOS",
  },
];

const statusIcons = {
  success: <LogIn className="text-green-600 h-5 w-5" />,
  failed: <LogOut className="text-red-500 h-5 w-5" />,
};

const statusLabels = {
  success: "Sucesso",
  failed: "Falha",
};

export default function LoginHistorySection() {
  const { user } = useAuth();

  // Por enquanto filtrando apenas pelo email do usuário, se necessário ajustar
  const userHistory = mockLoginHistory.filter(
    (item) => !user || item.id === user.id || true // exibe tudo sem backend
  );

  return (
    <Card>
      <CardHeader className="flex flex-row items-center gap-3 pb-3 border-b">
        <span className="w-10 h-10 flex items-center justify-center rounded-lg bg-gradient-to-r from-slate-400 to-slate-600">
          <History className="text-white w-6 h-6" />
        </span>
        <div>
          <CardTitle className="text-lg">Histórico de Logins</CardTitle>
          <CardDescription>
            Veja os registros recentes de login na sua conta.
          </CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Data/Hora</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>IP</TableHead>
                <TableHead>Dispositivo</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {userHistory.map((log) => (
                <TableRow key={log.id}>
                  <TableCell>{log.date}</TableCell>
                  <TableCell className="flex items-center gap-2">
                    {statusIcons[log.status]}
                    <span>{statusLabels[log.status]}</span>
                  </TableCell>
                  <TableCell>{log.ip}</TableCell>
                  <TableCell>{log.userAgent}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
