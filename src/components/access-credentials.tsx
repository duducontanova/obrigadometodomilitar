"use client";

import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Card, CardFooter } from "./ui/card";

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
      {password && (
        <CardFooter className="p-6 sm:p-8">
          <Button asChild size="lg" className="w-full rounded-full text-base font-bold h-auto py-4 bg-[#FFD166] hover:bg-[#FFC744] text-background shadow-lg shadow-yellow-500/20 transition-all duration-300 transform hover:scale-105">
            <Link href="https://areademembrosmetodomilitar.netlify.app/dashboard" target="_blank" aria-label="Acessar Área do Método Sono Militar">
                ABRIR MÉTODO SONO MILITAR
            </Link>
          </Button>
        </CardFooter>
      )}
    </Card>
  );
}
