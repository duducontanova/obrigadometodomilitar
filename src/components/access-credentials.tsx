"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Copy } from "lucide-react";

type CredentialPillProps = {
  label: string;
  value: string;
};

function CredentialPill({ label, value }: CredentialPillProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    toast({
      description: `${label.replace(':', '')} copiada!`,
      className: "bg-primary text-primary-foreground border-0",
    });
  };

  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 sm:gap-4">
      <p className="font-medium text-card-foreground/80 shrink-0">{label}</p>
      <div className="flex items-center gap-2 rounded-full bg-secondary px-3 py-1.5 w-full sm:w-auto min-w-0">
        <span className="font-mono text-sm text-secondary-foreground truncate flex-1">{value}</span>
        <Button 
          variant="ghost" 
          size="icon" 
          onClick={handleCopy} 
          className="h-7 w-7 shrink-0 text-secondary-foreground/70 hover:text-secondary-foreground"
          aria-label={`Copiar ${label}`}
        >
          <Copy className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

type AccessCredentialsProps = {
  email: string;
  password?: string;
};

export function AccessCredentials({ email, password }: AccessCredentialsProps) {
  if (!password) {
    return (
        <div className="text-center text-card-foreground/90 py-4">
            <p className="mb-4">Verifique seu e-mail para receber suas credenciais de acesso.</p>
            <Button variant="outline">Reenviar credenciais</Button>
        </div>
    );
  }
  
  return (
    <div className="space-y-4">
      <CredentialPill label="Conecta-se:" value={email} />
      <CredentialPill label="Senha:" value={password} />
    </div>
  );
}
