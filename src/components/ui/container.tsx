import { clsx } from 'clsx';
import { type ComponentProps } from 'react';

type ContainerSize = 'default' | 'wide' | 'narrow';

const sizeClasses: Record<ContainerSize, string> = {
  default: 'max-w-container 3xl:max-w-container-wide',
  // Uses the wide column from laptops (xl) up, e.g. the four-column footer.
  wide: 'max-w-container xl:max-w-container-wide',
  narrow: 'max-w-container-narrow',
};

export type ContainerProps = ComponentProps<'div'> & {
  size?: ContainerSize;
};

/** Horizontally centred, width-constrained wrapper with responsive gutters. */
export function Container({ size = 'default', className, ...props }: ContainerProps) {
  return (
    <div
      className={clsx('mx-auto w-full px-gutter md:px-gutter-md', sizeClasses[size], className)}
      {...props}
    />
  );
}
