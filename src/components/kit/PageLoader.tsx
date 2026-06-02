import { colors } from "@/lib/tokens";

export function PageLoader() {
  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: colors.background,
      }}
    >
      <span className="page-spinner" aria-label="Cargando" />
    </div>
  );
}
