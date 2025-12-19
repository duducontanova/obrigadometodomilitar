import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { AccessCredentials } from "@/components/access-credentials";
import { Lightbulb } from "lucide-react";

export default function ThankYouPage() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "sleep-hero");
  
  const userData = {
    email: 'metodomilitar@gmail.com',
    password: 'senha-gerada-auto',
    accessUrl: '#',
    supportUrl: 'mailto:suporte@metodosonomilitar.com',
  };

  const showCredentials = true; // This can be controlled by backend/props

  return (
    <main className="flex min-h-screen w-full items-center justify-center bg-black p-4 sm:p-6 md:p-8">
      <div className="w-full max-w-[720px] space-y-6">
        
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
              <p className="mt-4 text-primary italic">
                Obrigad@ por confiar no Método Sono Militar — sua jornada para noites profundas começa agora! 💪🌙
              </p>
              <p className="mt-4 text-sm text-card-foreground/80 max-w-2xl mx-auto">
                Você agora tem acesso completo ao Método: mais de 10 aulas, vídeos, ebook oficial, planilha semanal e checklist diário do sono.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card className="shadow-2xl shadow-black/25 animate-fade-up" style={{ animationDelay: '200ms' }}>
          <CardHeader className="bg-primary/10 p-3">
            <h2 className="text-center font-headline font-bold tracking-wider text-primary">
              🔐 ACESSO À ÁREA DE MEMBROS
            </h2>
          </CardHeader>
          <CardContent className="p-6 sm:p-8">
            <AccessCredentials email={userData.email} password={showCredentials ? userData.password : undefined} />
          </CardContent>
          {showCredentials && (
            <CardFooter className="px-6 sm:px-8 pb-6 sm:pb-8">
              <Button asChild size="lg" className="w-full rounded-full text-base font-bold h-auto py-4">
                <Link href={userData.accessUrl} target="_blank" aria-label="Acessar Área do Método Sono Militar">
                  💤 ACESSAR ÁREA DE MEMBROS
                </Link>
              </Button>
            </CardFooter>
          )}
        </Card>
        
        <div className="bg-card/80 dark:bg-card/50 backdrop-blur-sm p-4 rounded-lg flex items-start gap-4 animate-fade-up shadow-2xl shadow-black/25 text-black" style={{ animationDelay: '300ms' }}>
          <Lightbulb className="h-5 w-5 text-primary shrink-0 mt-1" />
          <div>
            <h3 className="font-headline font-bold text-black dark:text-black">💡 DICA RÁPIDA:</h3>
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
