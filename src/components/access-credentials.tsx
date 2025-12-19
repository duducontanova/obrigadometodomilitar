"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Copy, User, KeyRound, Lock } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";

type CredentialPillProps = {
  label: string;
  value: string;
  icon: React.ReactNode;
};

function CredentialPill({ label, value, icon }: CredentialPillProps) {
  const { toast } = useToast();

  const handleCopy = () => {
    navigator.clipboard.writeText(value);
    toast({
      description: `${label.replace(':', '')} copiado!`,
      className: "bg-primary text-primary-foreground border-0",
    });
  };

  return (
    <div className="w-full space-y-2">
        <div className="flex items-center gap-2 text-sm text-slate-400">
            {icon}
            <span>{label}</span>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-blue-950/70 p-1.5 pl-4 border border-blue-800/50">
            <span className="font-mono text-base font-bold text-white truncate flex-1">{value}</span>
            <Button 
            variant="ghost" 
            size="icon" 
            onClick={handleCopy} 
            className="h-8 w-8 shrink-0 text-slate-400 hover:text-white hover:bg-blue-800/50 rounded-full"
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
  accessUrl: string;
};

export function AccessCredentials({ email, password, accessUrl }: AccessCredentialsProps) {

  return (
    <Card 
        className="w-full max-w-[600px] mx-auto bg-[#0F172A] border-[#1E293B] shadow-2xl shadow-black/25 animate-fade-up" 
        style={{ animationDelay: '200ms' }}
    >
      <CardHeader className="p-0">
        <div className="bg-blue-950/50 rounded-t-lg p-3">
          <h2 className="text-center font-headline font-bold tracking-wider text-[#38BDF8] flex items-center justify-center gap-2">
            <Lock className="h-4 w-4" />
            ACESSO À ÁREA DE MEMBROS
          </h2>
        </div>
        <p className="text-center text-sm text-slate-400 pt-4">Suas credenciais estão logo abaixo 👇</p>
      </CardHeader>
      <CardContent className="p-6 sm:p-8 space-y-4">
        <CredentialPill label="Conecte-se:" value={email} icon={<User className="h-4 w-4" />} />
        {password && <CredentialPill label="Senha:" value={password} icon={<KeyRound className="h-4 w-4" />} />}
      </CardContent>
      {password && (
        <CardFooter className="px-6 sm:px-8 pb-6 sm:pb-8">
          <Button asChild size="lg" className="w-full rounded-full text-base font-bold h-auto py-4 bg-[#2563EB] hover:bg-[#1D4ED8] text-white">
            <Link href={accessUrl} target="_blank" aria-label="Acessar Área do Método Sono Militar">
                <span className="mx-2">🌙</span> ACESSAR ÁREA DE MEMBROS <span className="mx-2">🌙</span>
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
