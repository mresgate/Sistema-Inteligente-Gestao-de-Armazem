
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";

type User = {
  name?: string;
  email?: string;
};

interface ProfileEditSectionProps {
  user: User | null;
}

const ProfileEditSection: React.FC<ProfileEditSectionProps> = ({ user }) => {
  const [name, setName] = useState(user?.name ?? "");
  const [editing, setEditing] = useState(false);

  function handleSave() {
    setEditing(false);
    toast({
      title: "Perfil atualizado com sucesso!",
      description: `Seu nome foi alterado para "${name}".`,
    });
  }

  return (
    <section>
      <div className="flex items-center mb-2 gap-2">
        <CardTitle className="text-lg">Informações do Perfil</CardTitle>
        <CardDescription>Visualize e edite seu nome.</CardDescription>
      </div>
      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <div className="flex-1">
          <Label htmlFor="user-name">Nome</Label>
          <Input
            id="user-name"
            disabled={!editing}
            value={name}
            onChange={e => setName(e.target.value)}
            className={editing ? "" : "opacity-70"}
          />
        </div>
        <div className="flex-1">
          <Label htmlFor="user-email">E-mail</Label>
          <Input id="user-email" disabled value={user?.email ?? ""} />
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        {!editing ? (
          <Button
            variant="secondary"
            className="font-bold px-5 bg-gradient-to-r from-blue-600 to-green-500 text-white border-0 shadow hover:from-blue-700 hover:to-green-600"
            onClick={() => setEditing(true)}
          >
            Editar
          </Button>
        ) : (
          <>
            <Button
              variant="secondary"
              className="font-bold px-5 bg-gradient-to-r from-blue-600 to-green-500 text-white border-0 shadow hover:from-blue-700 hover:to-green-600"
              onClick={handleSave}
            >
              Salvar
            </Button>
            <Button
              variant="ghost"
              onClick={() => { setName(user?.name ?? ""); setEditing(false); }}
            >
              Cancelar
            </Button>
          </>
        )}
      </div>
    </section>
  );
};

export default ProfileEditSection;
