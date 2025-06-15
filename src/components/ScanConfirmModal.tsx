
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

interface ScanConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  product: {
    barcode: string;
    name: string;
    stock: number;
    location: string;
    category: string;
  } | null;
  action: "entrada" | "saida" | "consulta";
  quantity: number;
  location: string;
}

const actionText = {
  entrada: "Entrada no estoque",
  saida: "Saída do estoque",
  consulta: "Consulta de produto"
};

export default function ScanConfirmModal({
  open,
  onClose,
  onConfirm,
  product,
  action,
  quantity,
  location
}: ScanConfirmModalProps) {
  if (!product) return null;

  return (
    <Dialog open={open} onOpenChange={v => !v && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex flex-col">
            Confirmação de {actionText[action]}
            <Badge className="mt-2 font-mono text-base bg-blue-700">{product.barcode}</Badge>
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-2 text-sm">
          <div>
            <span className="font-semibold">Produto: </span>{product.name}
          </div>
          <div>
            <span className="font-semibold">Categoria: </span>
            <Badge className="ml-1">{product.category}</Badge>
          </div>
          <div>
            <span className="font-semibold">Localização: </span>
            <span className="font-mono">{location || product.location}</span>
          </div>
          {action !== "consulta" && (
            <>
              <div>
                <span className="font-semibold">Quantidade: </span>
                <span>{quantity}</span>
              </div>
              <div>
                <span className="font-semibold">Estoque atual: </span>
                <span>{product.stock}</span>
              </div>
            </>
          )}
        </div>
        <DialogFooter>
          <Button variant="ghost" onClick={onClose}>Cancelar</Button>
          <Button onClick={onConfirm} className="bg-green-700 text-white">{action === "consulta" ? "Confirmar" : "Registrar"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
