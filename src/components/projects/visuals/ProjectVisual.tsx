import type { ComponentType } from 'react';
import type { ProjectVisual as ProjectVisualData } from '../../../types/content';
import { AppVisual } from './AppVisual';
import { CrossTaskVisual } from './CrossTaskVisual';
import { PipelineVisual } from './PipelineVisual';
import { WebsiteVisual } from './WebsiteVisual';

type VisualKind = ProjectVisualData['kind'];

/** Dados de um tipo específico de ilustração. */
export type VisualOf<K extends VisualKind> = Extract<ProjectVisualData, { kind: K }>;

/**
 * Registro de ilustrações: cada `kind` aponta para o componente que o desenha.
 *
 * O tipo exige uma entrada para cada membro da união, então criar uma nova
 * ilustração é acrescentar o tipo em `content.ts` e uma linha aqui, sem
 * mexer no carrossel (aberto para extensão, fechado para modificação).
 */
const VISUAL_REGISTRY: { [K in VisualKind]: ComponentType<{ visual: VisualOf<K> }> } = {
  app: AppVisual,
  website: WebsiteVisual,
  crossTask: CrossTaskVisual,
  pipeline: PipelineVisual,
};

interface ProjectVisualProps {
  readonly visual: ProjectVisualData;
}

/** Escolhe e desenha a ilustração certa para o projeto. */
export function ProjectVisual({ visual }: ProjectVisualProps) {
  // O TypeScript não relaciona sozinho a chave da união com o mapa; a conversão
  // é segura porque o componente vem da mesma chave `kind` do próprio objeto.
  const Renderer = VISUAL_REGISTRY[visual.kind] as ComponentType<{ visual: ProjectVisualData }>;
  return <Renderer visual={visual} />;
}
