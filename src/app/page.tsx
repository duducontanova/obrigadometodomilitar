import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AccessCredentials } from "@/components/access-credentials";
import { TriangleAlert } from "lucide-react";

export default function ThankYouPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "sleep-hero");
  
  const userData = {
    email: 'metodomilitar@gmail.com',
    password: 'dormirbem2026',
    accessUrl: '#',
    supportUrl: 'mailto:suporte@metodosonomilitar.com',
  };

  const showCredentials = true;

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-black p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-[520px] space-y-6">
        
        <Card className="overflow-hidden shadow-2xl shadow-black/25 animate-fade-up" style={{ animationDelay: '100ms' }}>
          <CardContent className="p-0">
            {heroImage && (
              <div className="relative w-full aspect-video">
                <Image
                  src={heroImage.imageUrl}
                  alt={heroImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={heroImage.imageHint}
                  priority
                />
              </div>
            )}
            <div className="p-6 sm:p-8 text-center">
              <h1 className="font-headline text-2xl md:text-3xl font-bold text-card-foreground">
                🎖️ Uhul — Compra Confirmada!
              </h1>
              <p className="mt-2 font-headline text-xl md:text-2xl font-bold text-card-foreground">Bem-vindo ao Método Sono Militar 🛌💤</p>
              <p className="mt-4 text-[#38bdf8] font-bold">
                Obrigado(a) por confiar no Método Sono Militar — sua jornada para noites profundas começa agora! 💪🌙
              </p>
              <p className="mt-4 text-sm text-card-foreground/80 max-w-2xl mx-auto">
                Você agora tem acesso completo ao Método: mais de 10 aulas, vídeos, ebook oficial, planilha semanal e checklist diário do sono.
              </p>
            </div>
          </CardContent>
        </Card>

        <AccessCredentials 
          email={userData.email} 
          password={showCredentials ? userData.password : undefined}
          accessUrl={userData.accessUrl}
        />
        
        <div className="bg-card/80 dark:bg-card/50 backdrop-blur-sm p-4 rounded-lg flex items-start gap-4 animate-fade-up shadow-2xl shadow-black/25 text-black" style={{ animationDelay: '300ms' }}>
          <TriangleAlert className="h-5 w-5 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-headline font-bold text-black dark:text-black">🚨 AVISO IMPORTANTE!</h3>
            <p className="text-sm text-black/80 dark:text-black/80 mt-1">
              Salve este link nos favoritos e anote sua senha num local seguro. Assim você acessa rapidamente sempre que quiser retomar o método. Se preferir, use o botão “Copiar” ao lado das credenciais.
            </p>
            <p className="text-xs text-black/60 dark:text-black/60 mt-4">
              Se precisar de ajuda, responda o e-mail de confirmação ou clique em <Link href={userData.supportUrl} className="underline hover:text-primary">Suporte</Link> — nossa equipe responde em até 24h. Desejamos noites reparadoras! 🌙
            </p>
          </div>
        </div>
        
      </div>
    </main>
  );
}
