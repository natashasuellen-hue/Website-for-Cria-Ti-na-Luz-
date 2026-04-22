import { useState } from "react";
import { Button } from "../components/ui/button";
import { AlertTriangle, Trash2, CheckCircle } from "lucide-react";
import { projectId, publicAnonKey } from "/utils/supabase/info";

const API_BASE = `https://${projectId}.supabase.co/functions/v1/make-server-776d5af1`;

export function LimparDados() {
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const limparDados = async (type: string) => {
    if (!confirm(`Tem certeza que deseja limpar ${type}? Você precisará adicionar os dados novamente.`)) {
      return;
    }

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const response = await fetch(`${API_BASE}/clear-data`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${publicAnonKey}`,
        },
        body: JSON.stringify({ type }),
      });

      const data = await response.json();

      if (response.ok) {
        setMessage(data.message || "Dados limpos com sucesso!");
        setTimeout(() => {
          window.location.href = "/";
        }, 2000);
      } else {
        setError(data.error || "Erro ao limpar dados");
      }
    } catch (err: any) {
      setError(`Erro: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-amber-50 py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <div className="bg-white rounded-2xl shadow-2xl p-8">
          <div className="text-center mb-8">
            <Trash2 className="w-16 h-16 mx-auto text-primary mb-4" />
            <h1 className="text-3xl mb-2 text-primary">Ferramenta de Limpeza</h1>
            <p className="text-muted-foreground">
              Use esta ferramenta para resolver erros de timeout
            </p>
          </div>

          <div className="bg-amber-50 border-2 border-amber-200 rounded-lg p-6 mb-8">
            <div className="flex items-start gap-3">
              <AlertTriangle className="w-6 h-6 text-amber-600 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-bold text-amber-900 mb-2">⚠️ Atenção!</h3>
                <p className="text-sm text-amber-800">
                  Esta ferramenta vai <strong>deletar permanentemente</strong> os dados
                  selecionados. Você precisará adicionar os conteúdos novamente no painel
                  administrativo depois de limpar.
                </p>
              </div>
            </div>
          </div>

          {message && (
            <div className="bg-green-50 border-2 border-green-500 rounded-lg p-4 mb-6 flex items-center gap-3">
              <CheckCircle className="w-6 h-6 text-green-600" />
              <p className="text-green-800">{message}</p>
            </div>
          )}

          {error && (
            <div className="bg-red-50 border-2 border-red-500 rounded-lg p-4 mb-6">
              <p className="text-red-800">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            <h3 className="font-bold mb-3">Escolha o que limpar:</h3>

            <Button
              onClick={() => limparDados("ebooks")}
              disabled={loading}
              variant="outline"
              className="w-full justify-start h-auto py-4"
            >
              <div className="text-left">
                <div className="font-bold">📚 Limpar E-books</div>
                <div className="text-sm text-muted-foreground">Remove todos os e-books</div>
              </div>
            </Button>

            <Button
              onClick={() => limparDados("consultas")}
              disabled={loading}
              variant="outline"
              className="w-full justify-start h-auto py-4"
            >
              <div className="text-left">
                <div className="font-bold">💫 Limpar Consultas</div>
                <div className="text-sm text-muted-foreground">Remove todas as consultas</div>
              </div>
            </Button>

            <Button
              onClick={() => limparDados("cursos")}
              disabled={loading}
              variant="outline"
              className="w-full justify-start h-auto py-4"
            >
              <div className="text-left">
                <div className="font-bold">🎓 Limpar Cursos</div>
                <div className="text-sm text-muted-foreground">Remove todos os cursos</div>
              </div>
            </Button>

            <Button
              onClick={() => limparDados("produtos")}
              disabled={loading}
              variant="outline"
              className="w-full justify-start h-auto py-4"
            >
              <div className="text-left">
                <div className="font-bold">🛍️ Limpar Produtos</div>
                <div className="text-sm text-muted-foreground">Remove todos os produtos da loja</div>
              </div>
            </Button>

            <div className="border-t-2 border-border my-6"></div>

            <Button
              onClick={() => limparDados("all")}
              disabled={loading}
              className="w-full bg-red-600 hover:bg-red-700 h-auto py-4"
            >
              <div className="text-left">
                <div className="font-bold">🗑️ Limpar TUDO</div>
                <div className="text-sm">Remove todos os dados (produtos, consultas, cursos, eventos, artigos, e-books, banners)</div>
              </div>
            </Button>
          </div>

          <div className="mt-8 text-center">
            <Button
              onClick={() => window.location.href = "/"}
              variant="outline"
            >
              Voltar para a Página Inicial
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
