import { Icon } from '@jagel/ui-react';
import { CheckCircleIcon, XCircleIcon } from '@phosphor-icons/react';
import type { ReactNode } from 'react';

interface ExampleProps {
  /** The live example. */
  example: ReactNode;
  /** One sentence under it. */
  text: string;
}

export interface DoDontProps {
  do: ExampleProps;
  dont: ExampleProps;
}

/** A right and a wrong example of a design rule, side by side. */
export function DoDont({ do: right, dont: wrong }: DoDontProps) {
  return (
    <div className="docs-dodont sb-unstyled">
      <figure data-kind="do">
        <div className="docs-dodont-example">{right.example}</div>
        <figcaption>
          <strong className="jgl-title">
            <Icon icon={CheckCircleIcon} size="sm" /> Do
          </strong>
          <span className="jgl-small jgl-muted">{right.text}</span>
        </figcaption>
      </figure>
      <figure data-kind="dont">
        <div className="docs-dodont-example">{wrong.example}</div>
        <figcaption>
          <strong className="jgl-title">
            <Icon icon={XCircleIcon} size="sm" /> Don’t
          </strong>
          <span className="jgl-small jgl-muted">{wrong.text}</span>
        </figcaption>
      </figure>
    </div>
  );
}
