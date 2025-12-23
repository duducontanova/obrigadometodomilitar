
"use client";

import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Copy, User, KeyRound, Lock } from "lucide-react";
import Link from "next/link";
import { Card, CardContent, CardFooter, CardHeader } from "./ui/card";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "./ui/tooltip";
import { cn } from "@/lib/utils";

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

  const isEmail = label.toLowerCase().includes('e-mail');
  const isPassword = label.toLowerCase().includes('senha');

  return (
    <div className="w-full space-y-2">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
            {icon}
            <span>{label}</span>
        </div>
        <div className="flex items-center gap-2 rounded-full bg-accent p-1.5 pl-4 border border-border">
            <span className={cn(
              "font-mono text-base font-bold flex-1",
              isEmail && "text-yellow-400",
              isPassword && "text-red-500",
              !isEmail && !isPassword && "text-accent-foreground"
            )}>{value}</span>
            <TooltipProvider>
                <Tooltip>
                    <TooltipTrigger asChild>
                        <Button 
                            variant="ghost" 
                            size="icon" 
                            onClick={handleCopy} 
                            className="h-auto shrink-0 text-muted-foreground hover:text-accent-foreground hover:bg-white/10 rounded-full px-2 md:px-3 py-1.5"
                            aria-label={`Copiar ${label}`}
                        >
                            <Copy className="h-4 w-4" />
                            <span className="ml-1 md:hidden">Copiar</span>
                        </Button>
                    </TooltipTrigger>
                    <TooltipContent className="hidden md:block">
                        <p>Copiar</p>
                    </TooltipContent>
                </Tooltip>
            </TooltipProvider>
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
        className="w-full max-w-[600px] mx-auto bg-card border-border shadow-2xl shadow-black/25 animate-fade-up" 
        style={{ animationDelay: '200ms' }}
    >
      <CardHeader className="p-0">
        <div className="bg-secondary rounded-t-lg p-3">
          <h2 className="text-center font-headline font-bold tracking-wider text-primary flex items-center justify-center gap-2">
            <Lock className="h-4 w-4" />
            ACESSO À ÁREA DE MEMBROS
          </h2>
        </div>
        <div className="pt-6 px-6">
          <p className="text-center text-sm text-muted-foreground">Copie esse <strong className="text-accent-foreground">email</strong> e <strong className="text-accent-foreground">senha</strong> abaixo para entrar na Área de Membros.</p>
          <p className="text-center text-2xl mt-2">👇</p>
        </div>
      </CardHeader>
      <CardContent className="p-6 sm:p-8 space-y-4">
        <CredentialPill label="E-mail:" value={email} icon={<User className="h-4 w-4" />} />
        {password && <CredentialPill label="Senha:" value={password} icon={<KeyRound className="h-4 w-4" />} />}
      </CardContent>
      {password && (
        <CardFooter className="px-6 sm:px-8 pb-6 sm:pb-8">
          <Button asChild size="lg" className="w-full rounded-full text-base font-bold h-auto py-4 bg-[#FFD166] hover:bg-[#FFC744] text-background shadow-lg shadow-yellow-500/20 transition-all duration-300 transform hover:scale-105">
            <Link href="https://metodosonomilitar0.netlify.app/" target="_blank" aria-label="Acessar Área do Método Sono Militar">
                ENTRE AGORA
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
