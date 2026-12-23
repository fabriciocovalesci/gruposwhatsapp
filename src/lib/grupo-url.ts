export function slugifyGrupo(nome: string): string {
  const slug = String(nome ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60)
    .replace(/-+$/g, "");
  return slug || "grupo";
}

export function grupoPath(grupo: { id?: string; nome?: string }): string {
  const id = grupo.id ?? "";
  return `/grupo/${slugifyGrupo(grupo.nome ?? "grupo")}-${id}`;
}

/** Aceita ID puro (URLs antigas) e slug-id (URLs novas). IDs do Firestore não têm hífen. */
export function extrairIdGrupo(param: string): string {
  const valor = decodeURIComponent(String(param ?? "")).trim();
  if (!valor.includes("-")) return valor;
  const id = valor.slice(valor.lastIndexOf("-") + 1);
  return /^[A-Za-z0-9]{10,}$/.test(id) ? id : valor;
}
