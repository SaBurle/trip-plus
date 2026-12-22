import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { ArrowLeft, LayoutDashboard, FlaskConical, RotateCcw, Users, Wallet } from "lucide-react";
import { useEffect, useState } from "react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { reiniciarBanco } from "@/demo/banco";

type Props = {
  titulo: string;
  /** Telas secundárias: mostra a seta e habilita arrastar da borda para voltar ao Painel. */
  voltar?: boolean;
  /** Ação própria do voltar (ex.: voltar à tela de origem). Sem ela, volta ao Painel. */
  aoVoltar?: () => void;
};

export function AppHeader({ titulo, voltar = false, aoVoltar }: Props) {
  const navigate = useNavigate();
  const [menuAberto, setMenuAberto] = useState(false);
  const qc = useQueryClient();

  // Arrastar da borda esquerda para a direita volta ao Painel.
  useEffect(() => {
    if (!voltar) return;
    let x0 = 0;
    let y0 = 0;
    const ini = (e: TouchEvent) => {
      x0 = e.touches[0].clientX;
      y0 = e.touches[0].clientY;
    };
    const fim = (e: TouchEvent) => {
      const dx = e.changedTouches[0].clientX - x0;
      const dy = Math.abs(e.changedTouches[0].clientY - y0);
      if (x0 <= 32 && dx >= 70 && dy <= 50) {
        if (aoVoltar) aoVoltar();
        else navigate({ to: "/" });
      }
    };
    document.addEventListener("touchstart", ini, { passive: true });
    document.addEventListener("touchend", fim, { passive: true });
    return () => {
      document.removeEventListener("touchstart", ini);
      document.removeEventListener("touchend", fim);
    };
  }, [voltar, navigate, aoVoltar]);

  function ir(to: "/" | "/clientes" | "/financeiro") {
    setMenuAberto(false);
    navigate({ to });
  }

  function reiniciar() {
    setMenuAberto(false);
    reiniciarBanco();
    qc.invalidateQueries();
    navigate({ to: "/" });
  }

  const item =
    "flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-foreground hover:bg-muted";

  return (
    <header className="mb-6 grid grid-cols-[44px_1fr_44px] items-center">
      {voltar ? (
        <button
          type="button"
          onClick={() => (aoVoltar ? aoVoltar() : navigate({ to: "/" }))}
          aria-label="Voltar"
          className="grid h-11 w-11 place-items-center rounded-full border border-border bg-card text-foreground"
        >
          <ArrowLeft size={18} />
        </button>
      ) : (
        <div />
      )}

      <div className="text-center">
        <p className="text-xs text-muted-foreground">Olá, motorista</p>
        <h1 className="text-2xl font-bold tracking-tight">{titulo}</h1>
      </div>

      <Popover open={menuAberto} onOpenChange={setMenuAberto}>
        <PopoverTrigger asChild>
          <button
            type="button"
            aria-label="Menu"
            className="h-11 w-11 overflow-hidden rounded-full border border-border"
          >
            <img src="/icons/icon-192.png" alt="" className="h-full w-full object-cover" />
          </button>
        </PopoverTrigger>
        <PopoverContent align="end" className="w-64 rounded-2xl border-border bg-card p-2">
          <div className="flex items-center gap-3 px-3 py-2 text-xs text-muted-foreground">
            <FlaskConical size={16} className="shrink-0" />
            <span>Demo: nada é salvo</span>
          </div>
          <div className="my-1 h-px bg-border" />
          <button type="button" className={item} onClick={() => ir("/")}>
            <LayoutDashboard size={18} /> Painel
          </button>
          <button type="button" className={item} onClick={() => ir("/clientes")}>
            <Users size={18} /> Clientes
          </button>
          <button type="button" className={item} onClick={() => ir("/financeiro")}>
            <Wallet size={18} /> Financeiro
          </button>
          <div className="my-1 h-px bg-border" />
          <button type="button" className={item} onClick={reiniciar}>
            <RotateCcw size={18} /> Reiniciar demo
          </button>
        </PopoverContent>
      </Popover>
    </header>
  );
}
