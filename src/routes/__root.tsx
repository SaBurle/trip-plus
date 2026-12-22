import { createRootRoute, HeadContent, Link, Outlet } from "@tanstack/react-router";

export const Route = createRootRoute({
  head: () => ({ meta: [{ title: "Trip+ — Demo" }] }),
  component: () => (
    <>
      <HeadContent />
      <Outlet />
    </>
  ),
  notFoundComponent: NaoEncontrada,
});

function NaoEncontrada() {
  return (
    <div className="grid min-h-screen place-items-center px-5 text-center">
      <div>
        <h1 className="text-2xl font-bold">Página não encontrada</h1>
        <Link to="/" className="mt-3 inline-block text-sm text-primary">
          Voltar ao Painel
        </Link>
      </div>
    </div>
  );
}
