import * as React from 'react';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";
import { AdminCompany } from "@/data/mockAdminData";
import CompanyTable from "./CompanyTable";
import CompanyDetailsModal from "./CompanyDetailsModal";
import CompanyEditForm from "./CompanyEditForm";

interface CompaniesTabProps {
  companies: AdminCompany[] | undefined;
  isLoading: boolean;
}

const CompaniesTab: React.FC<CompaniesTabProps> = ({ companies, isLoading }) => {
  const [selectedCompany, setSelectedCompany] = useState<AdminCompany | null>(null);
  const [modalType, setModalType] = useState<null | 'view' | 'edit' | 'delete'>(null);
  const [companyList, setCompanyList] = useState<AdminCompany[]>(companies || []);

  useEffect(() => {
    if (companies) setCompanyList(companies);
  }, [companies]);

  const handleViewCompany = (company: AdminCompany) => {
    setSelectedCompany(company);
    setModalType('view');
  };

  const handleEditCompany = (company: AdminCompany) => {
    setSelectedCompany(company);
    setModalType('edit');
  };

  const handleDeleteCompany = (company: AdminCompany) => {
    setSelectedCompany(company);
    setModalType('delete');
  };

  const closeModal = () => {
    setSelectedCompany(null);
    setModalType(null);
  };

  const handleEditSave = async (data: { name: string; nif: string; active: boolean }) => {
    if (!selectedCompany) return;
    
    // Simula atualização
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    setCompanyList(prev => prev.map(company => 
      company.id === selectedCompany.id 
        ? { ...company, ...data }
        : company
    ));
    
    alert('Empresa atualizada (mock)!');
    closeModal();
  };

  const handleDeleteConfirm = async () => {
    if (!selectedCompany) return;
    
    // Simula exclusão
    await new Promise(resolve => setTimeout(resolve, 1200));
    
    setCompanyList(prev => prev.filter(company => company.id !== selectedCompany.id));
    alert('Empresa excluída (mock)!');
    closeModal();
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <CardTitle>Empresas Registradas</CardTitle>
          <Button variant="outline" size="sm" disabled={isLoading}>
            + Nova Empresa
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading ? (
          <div className="flex justify-center p-4">
            <Loader2 className="h-6 w-6 animate-spin" />
          </div>
        ) : (
          <CompanyTable
            companies={companyList}
            onViewCompany={handleViewCompany}
            onEditCompany={handleEditCompany}
            onDeleteCompany={handleDeleteCompany}
          />
        )}

        {/* Modais */}
        {modalType === 'view' && selectedCompany && (
          <CompanyDetailsModal
            company={selectedCompany}
            onClose={closeModal}
            onEdit={() => handleEditCompany(selectedCompany)}
          />
        )}

        {modalType === 'edit' && selectedCompany && (
          <CompanyEditForm
            company={selectedCompany}
            onSave={handleEditSave}
            onCancel={closeModal}
          />
        )}

        {modalType === 'delete' && selectedCompany && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <Card className="w-full max-w-md">
              <CardHeader>
                <CardTitle>Confirmar Exclusão</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p>
                  Tem certeza que deseja excluir a empresa <strong>{selectedCompany.name}</strong>?
                </p>
                <p className="text-sm text-muted-foreground">
                  Esta ação não pode ser desfeita.
                </p>
                <div className="flex justify-end space-x-2">
                  <Button variant="outline" onClick={closeModal}>
                    Cancelar
                  </Button>
                  <Button variant="destructive" onClick={handleDeleteConfirm}>
                    Excluir
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default CompaniesTab; 