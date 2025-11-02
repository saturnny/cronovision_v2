import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/hooks/use-toast";
import { Upload, CheckCircle2, Loader2 } from "lucide-react";
import cronovisionLogo from "@/assets/cronovision-logo.png";

const UploadForm = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { toast } = useToast();

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFile(e.target.files[0]);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!name || !email || !file) {
      toast({
        title: "Campos obrigatórios",
        description: "Por favor, preencha todos os campos.",
        variant: "destructive",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const formData = new FormData();

      // Envia o arquivo (qualquer tipo)
      formData.append("file", file, file.name);

      // Envia campos separados
      formData.append("nome", name);
      formData.append("email", email);

      const response = await fetch(
        "https://euamobruna-n8n.xp5iss.easypanel.host/webhook/102200d3-cd2b-48bc-b7f3-e5335edf60fe",
        {
          method: "POST",
          body: formData,
        }
      );

      const text = await response.text();
      console.log("Resposta N8N:", text);

      if (!response.ok) throw new Error(`Erro: ${response.status} - ${text}`);

      setIsSuccess(true);
      toast({
        title: "Sucesso!",
        description: "Arquivo e dados enviados com sucesso!",
      });

      setTimeout(() => {
        setName("");
        setEmail("");
        setFile(null);
        setIsSuccess(false);
        const fileInput = document.querySelector('input[type="file"]') as HTMLInputElement;
        if (fileInput) fileInput.value = "";
      }, 2000);

    } catch (error: any) {
      console.error("Erro ao enviar:", error);
      toast({
        title: "Erro",
        description: error.message || "Ocorreu um erro ao enviar os dados.",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="relative w-full max-w-md mx-auto animate-scale-in">
      <div className="relative backdrop-blur-xl bg-gradient-to-br from-card/60 to-card/40 border border-primary/20 rounded-3xl p-8 shadow-2xl shadow-primary/10">

        <div className="flex justify-center mb-6 animate-fade-in">
          <img src={cronovisionLogo} alt="CronoVision Logo" className="h-32 w-auto" />
        </div>

        <h1 className="text-4xl font-bold text-center mb-8 text-foreground animate-fade-in" style={{ animationDelay: "0.1s" }}>
          CronoVision
        </h1>

        {isSuccess && (
          <div className="absolute inset-0 flex items-center justify-center bg-card/95 backdrop-blur-xl rounded-3xl z-10 animate-scale-in">
            <div className="text-center">
              <CheckCircle2 className="w-24 h-24 text-primary mx-auto mb-4 animate-scale-in" />
              <p className="text-2xl font-semibold text-foreground">Enviado com sucesso!</p>
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">
          <Input
            type="text"
            placeholder="Seu nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="h-12 bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary transition-all animate-fade-in"
            disabled={isSubmitting}
            style={{ animationDelay: "0.2s" }}
          />

          <Input
            type="email"
            placeholder="Seu e-mail"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="h-12 bg-input border-border text-foreground placeholder:text-muted-foreground focus:ring-2 focus:ring-primary transition-all animate-fade-in"
            disabled={isSubmitting}
            style={{ animationDelay: "0.3s" }}
          />

          <label
            className="flex items-center justify-center h-12 px-4 bg-input border border-border rounded-lg cursor-pointer hover:bg-input/80 transition-all group animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            <Upload className="w-5 h-5 mr-2 text-muted-foreground group-hover:text-primary transition-colors" />
            <span className="text-sm text-muted-foreground group-hover:text-foreground transition-colors">
              {file ? file.name : "Escolher Arquivo"}
            </span>
            <input 
              type="file" 
              onChange={handleFileChange} 
              className="hidden" 
              disabled={isSubmitting} 
            />
          </label>

          <Button
            type="submit"
            className="w-full h-12 bg-primary hover:bg-primary/90 text-primary-foreground font-semibold transition-all animate-pulse-glow animate-fade-in"
            disabled={isSubmitting}
            style={{ animationDelay: "0.5s" }}
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                Enviando...
              </>
            ) : (
              "Enviar"
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default UploadForm;
