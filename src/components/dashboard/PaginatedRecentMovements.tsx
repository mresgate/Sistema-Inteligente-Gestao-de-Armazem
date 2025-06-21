
import React, { useState } from 'react';
import { ArrowUp, ArrowDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from "@/components/ui/pagination";

export interface RecentMovement {
  id: number;
  product: string;
  type: "entrada" | "saida";
  quantity: number;
  date: string;
  supplier?: string;
  location?: string;
}

interface PaginatedRecentMovementsProps {
  recentMovements: RecentMovement[];
  itemsPerPage?: number;
}

const PaginatedRecentMovements: React.FC<PaginatedRecentMovementsProps> = ({ 
  recentMovements,
  itemsPerPage = 5
}) => {
  const [currentPage, setCurrentPage] = useState(1);

  const totalPages = Math.ceil(recentMovements.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const currentMovements = recentMovements.slice(startIndex, endIndex);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
  };

  const generatePageNumbers = () => {
    const pageNumbers = [];
    const maxVisiblePages = 3;
    
    let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);
    
    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }
    
    for (let i = startPage; i <= endPage; i++) {
      pageNumbers.push(i);
    }
    
    return pageNumbers;
  };

  return (
    <Card className="bg-white/80 backdrop-blur-sm border-slate-200 shadow-lg dark:bg-gray-800/80 dark:border-gray-700">
      <CardHeader>
        <CardTitle className="text-xl font-semibold text-slate-800 dark:text-slate-200">
          Movimentações Recentes ({recentMovements.length} itens)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {currentMovements.map((movement) => (
            <div
              key={movement.id}
              className="flex items-center justify-between p-4 bg-white dark:bg-gray-700 rounded-lg border border-slate-100 dark:border-gray-600 hover:shadow-md transition-all duration-200"
            >
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-full ${movement.type === 'entrada' ? 'bg-green-100 dark:bg-green-900/20' : 'bg-blue-100 dark:bg-blue-900/20'}`}>
                  {movement.type === 'entrada' ?
                    <ArrowUp className="h-4 w-4 text-green-600 dark:text-green-400" /> :
                    <ArrowDown className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  }
                </div>
                <div>
                  <p className="font-medium text-slate-800 dark:text-slate-200">{movement.product}</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400">
                    {movement.supplier ? `Fornecedor: ${movement.supplier}` : `Local: ${movement.location}`}
                  </p>
                </div>
              </div>
              <div className="text-right">
                <Badge variant={movement.type === 'entrada' ? 'default' : 'secondary'} className="mb-1">
                  {movement.type === 'entrada' ? '+' : '-'}{movement.quantity}
                </Badge>
                <p className="text-sm text-slate-500 dark:text-slate-400">{movement.date}</p>
              </div>
            </div>
          ))}
        </div>

        {totalPages > 1 && (
          <div className="mt-4">
            <Pagination>
              <PaginationContent>
                <PaginationItem>
                  <PaginationPrevious 
                    onClick={() => handlePageChange(Math.max(1, currentPage - 1))}
                    className={currentPage === 1 ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
                
                {generatePageNumbers().map((pageNumber) => (
                  <PaginationItem key={pageNumber}>
                    <PaginationLink
                      onClick={() => handlePageChange(pageNumber)}
                      isActive={currentPage === pageNumber}
                      className="cursor-pointer"
                    >
                      {pageNumber}
                    </PaginationLink>
                  </PaginationItem>
                ))}
                
                <PaginationItem>
                  <PaginationNext 
                    onClick={() => handlePageChange(Math.min(totalPages, currentPage + 1))}
                    className={currentPage === totalPages ? "pointer-events-none opacity-50" : "cursor-pointer"}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
            
            <div className="text-center mt-2 text-xs text-muted-foreground">
              Página {currentPage} de {totalPages}
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default PaginatedRecentMovements;
