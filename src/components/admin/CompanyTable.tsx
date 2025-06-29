import * as React from 'react';
import { Table, TableHeader, TableRow, TableHead, TableBody, TableCell } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, Eye, Trash2 } from "lucide-react";
import { AdminCompany } from "@/data/mockAdminData";

interface CompanyTableProps {
  companies: AdminCompany[];
  onViewCompany: (company: AdminCompany) => void;
  onEditCompany: (company: AdminCompany) => void;
  onDeleteCompany: (company: AdminCompany) => void;
}

const CompanyTable: React.FC<CompanyTableProps> = ({
  companies,
  onViewCompany,
  onEditCompany,
  onDeleteCompany
}) => {
  const getStatusBadge = (active: boolean) => (
    <Badge variant={active ? "default" : "destructive"}>
      {active ? "Ativa" : "Inativa"}
    </Badge>
  );

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between text-sm text-muted-foreground">
        <span>Total de empresas: {companies.length}</span>
        <span>
          Ativas: {companies.filter(c => c.active).length} | 
          Inativas: {companies.filter(c => !c.active).length}
        </span>
      </div>
      
      <div className="text-xs text-muted-foreground mb-2">
        💡 Dica: Clique duas vezes em uma empresa para ver os detalhes completos
      </div>
      
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Nome</TableHead>
            <TableHead>NIF</TableHead>
            <TableHead>Data de Cadastro</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Ações</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {companies.map((company) => (
            <TableRow 
              key={company.id}
              className="cursor-pointer hover:bg-muted/50 transition-colors"
              onDoubleClick={() => onViewCompany(company)}
            >
              <TableCell className="font-medium">{company.name}</TableCell>
              <TableCell className="font-mono text-sm">{company.nif}</TableCell>
              <TableCell>
                {new Date(company.createdAt).toLocaleDateString('pt-BR', {
                  day: '2-digit',
                  month: '2-digit',
                  year: 'numeric'
                })}
              </TableCell>
              <TableCell>{getStatusBadge(company.active)}</TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewCompany(company)}
                    className="cursor-pointer"
                  >
                    <Eye className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onEditCompany(company)}
                    className="cursor-pointer"
                  >
                    <Edit className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onDeleteCompany(company)}
                    className="text-destructive hover:text-destructive cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
};

export default CompanyTable; 