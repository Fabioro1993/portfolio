/**
 * v1: muestra la definición Mermaid como texto, sin dependencias extra.
 * Para dibujar el diagrama, instalar `mermaid` y renderizar `chart` aquí;
 * la interfaz del componente no necesita cambiar.
 */
export function MermaidDiagram({ chart }: { chart: string }) {
  return (
    <pre className="overflow-x-auto rounded-lg border border-foreground/15 p-4 font-mono text-sm">
      <code>{chart}</code>
    </pre>
  );
}
