import React from 'react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle } from "@/components/ui/alert-dialog";
import { Location } from './types';
import { useLanguage } from "@/contexts/LanguageContext";

interface LocationDeleteDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  location: Location | null;
}

const LocationDeleteDialog: React.FC<LocationDeleteDialogProps> = ({
  open,
  onClose,
  onConfirm,
  location
}) => {
  const { t } = useLanguage();
  if (!location) return null;

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t('confirm_removal')}</AlertDialogTitle>
          <AlertDialogDescription>
            {t('confirm_remove_location', { name: location.name, id: location.id })}
            <br />
            <br />
            {t('action_cannot_be_undone')}
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel onClick={onClose}>{t('cancel')}</AlertDialogCancel>
          <AlertDialogAction onClick={onConfirm} className="bg-red-600 hover:bg-red-700">
            {t('remove')}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default LocationDeleteDialog;
