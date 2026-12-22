import { Link, useNavigate } from "@tanstack/react-router";
import { Home, Users, Plus } from "lucide-react";
import { useState } from "react";
import { MenuAdicionar, type OpcaoAdicionar } from "./MenuAdicionar";
import { CreditoModal } from "@/features/clients/components/CreditoModal";
import { ClienteModal } from "@/features/clients/components/ClienteModal";
import { DespesaModal } from "@/features/expenses/components/DespesaModal";

type ModalAtivo = "credito" | "cliente" | "despesa" | null;

export function BottomNav() {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalAtivo, setModalAtivo] = useState<ModalAtivo>(null);

  function onSelecionar(op: OpcaoAdicionar) {
    setMenuOpen(false);
    if (op === "viagem") {
      navigate({ to: "/nova-viagem" });
      return;
    }
    setModalAtivo(op);
  }

  return (
    <>
      <nav className="fixed bottom-0 left-0 right-0 z-40 border-t border-border bg-card/95 backdrop-blur-lg">
        <div className="mx-auto flex max-w-md items-center justify-around px-4 pb-[calc(env(safe-area-inset-bottom)+8px)] pt-2">
          <NavItem to="/" icon={<Home size={22} />} label="Painel" />
          <div className="w-16" />
          <NavItem to="/clientes" icon={<Users size={22} />} label="Clientes" />
        </div>
        <button
          type="button"
          onClick={() => setMenuOpen(true)}
          className="absolute -top-6 left-1/2 -translate-x-1/2 grid h-14 w-14 place-items-center rounded-full text-primary-foreground shadow-[var(--shadow-glow)] transition-transform active:scale-95"
          style={{ background: "var(--gradient-primary)" }}
          aria-label="Adicionar"
        >
          <Plus size={26} strokeWidth={2.5} />
        </button>
      </nav>

      <MenuAdicionar
        open={menuOpen}
        onClose={() => setMenuOpen(false)}
        onSelecionar={onSelecionar}
      />

      <CreditoModal
        open={modalAtivo === "credito"}
        onClose={() => setModalAtivo(null)}
        semPreSelecao
      />
      <ClienteModal open={modalAtivo === "cliente"} onClose={() => setModalAtivo(null)} />
      <DespesaModal open={modalAtivo === "despesa"} onClose={() => setModalAtivo(null)} />

      <div className="h-24" />
    </>
  );
}

function NavItem({ to, icon, label }: { to: string; icon: React.ReactNode; label: string }) {
  return (
    <Link
      to={to}
      activeOptions={{ exact: to === "/" }}
      className="flex flex-1 flex-col items-center gap-1 py-1 text-muted-foreground data-[status=active]:text-primary"
    >
      {icon}
      <span className="text-[11px] font-medium">{label}</span>
    </Link>
  );
}
