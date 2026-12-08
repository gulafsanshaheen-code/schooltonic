import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { SquircleArrow } from './icons';

type Variant = 'solid' | 'outline' | 'white';

type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  variant?: Variant;
  arrow?: boolean;
  size?: 'md' | 'sm';
  children: ReactNode;
};

const variantClass: Record<Variant, string> = {
  solid: '',
  outline: 'btn-outline',
  white: 'btn-white',
};

/** Link styled as a button. `arrow` adds the sliding squircle arrow. */
export function Button({ href, variant = 'solid', arrow = false, size = 'md', className = '', children, ...rest }: ButtonProps) {
  const classes = ['btn', variantClass[variant], arrow && 'btn-arrow', size === 'sm' && 'btn-sm', className]
    .filter(Boolean)
    .join(' ');
  return (
    <a href={href} className={classes} {...rest}>
      {children}
      {arrow && <SquircleArrow className="btn-icon" />}
    </a>
  );
}

type ArrowLinkProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href?: string;
  white?: boolean;
  /** Render as a span (for links nested inside a larger clickable card). */
  as?: 'a' | 'span';
  children: ReactNode;
};

/** Text link with a leading squircle arrow. */
export function ArrowLink({ href, white = false, as = 'a', className = '', children, ...rest }: ArrowLinkProps) {
  const classes = ['link-arrow', white && 'link-arrow-white', className].filter(Boolean).join(' ');
  const content = (
    <>
      <SquircleArrow className="btn-icon" />
      <span>{children}</span>
    </>
  );
  if (as === 'span') return <span className={classes}>{content}</span>;
  return (
    <a href={href} className={classes} {...rest}>
      {content}
    </a>
  );
}
