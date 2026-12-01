import Link from 'next/link';
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '@/lib/utils';

export const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sea-light focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary: 'bg-sea text-navy-950 hover:bg-sea-dark',
        secondary: 'border border-navy-700 bg-navy-850 text-white hover:border-sea/60 hover:bg-navy-800',
        ghost: 'text-ink-muted hover:text-white',
        light: 'bg-white text-navy hover:bg-graylight',
      },
      size: {
        sm: 'h-9 px-3 text-sm',
        md: 'h-11 px-5 text-sm',
        lg: 'h-12 px-6 text-base',
      },
    },
    defaultVariants: { variant: 'primary', size: 'md' },
  },
);

type Variants = VariantProps<typeof buttonVariants>;

export function Button({
  className,
  variant,
  size,
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & Variants) {
  return <button className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}

export function ButtonLink({
  className,
  variant,
  size,
  href,
  external,
  ...props
}: React.AnchorHTMLAttributes<HTMLAnchorElement> & Variants & { href: string; external?: boolean }) {
  const classes = cn(buttonVariants({ variant, size }), className);
  if (external) {
    return <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...props} />;
  }
  return <Link href={href} className={classes} {...props} />;
}
