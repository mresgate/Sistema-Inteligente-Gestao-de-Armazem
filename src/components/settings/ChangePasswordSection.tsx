
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { CardTitle, CardDescription } from "@/components/ui/card";
import { toast } from "@/components/ui/use-toast";

interface ChangePasswordSectionProps {
  email: string;
}

const ChangePasswordSection: React.FC<ChangePasswordSectionProps> = ({ email }) => {
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChangePassword() {
    setLoading(true);
    setTimeout(() => {
      toast({
        title: "Senha alterada!",
        description: "Sua senha foi atualizada com sucesso.",
      });
      setOldPassword("");
      setNewPassword("");
      setLoading(false);
    }, 1200);
  }

  return (
    <section>
      <div className="flex items-center mb-2 gap-2">
        <CardTitle className="text-lg">Segurança</CardTitle>
        <CardDescription>Troque sua senha de acesso.</CardDescription>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="flex-1">
          <Label htmlFor="old-pwd">Senha atual</Label>
          <Input
            id="old-pwd"
            type="password"
            autoComplete="current-password"
            value={oldPassword}
            onChange={e => setOldPassword(e.target.value)}
            placeholder="Digite sua senha atual"
          />
        </div>
        <div className="flex-1">
          <Label htmlFor="new-pwd">Nova senha</Label>
          <Input
            id="new-pwd"
            type="password"
            autoComplete="new-password"
            value={newPassword}
            onChange={e => setNewPassword(e.target.value)}
            placeholder="Digite a nova senha"
          />
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <Button
          variant="secondary"
          className={`font-bold px-5 bg-gradient-to-r from-blue-600 to-green-500 text-white border-0 shadow hover:from-blue-700 hover:to-green-600
            ${(!oldPassword || !newPassword || loading) ? "opacity-60 cursor-not-allowed" : ""}
          `}
          onClick={handleChangePassword}
          disabled={!oldPassword || !newPassword || loading}
        >
          {loading ? "Salvando..." : "Salvar nova senha"}
        </Button>
      </div>
    </section>
  );
};

export default ChangePasswordSection;
