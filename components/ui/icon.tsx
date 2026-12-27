export type IconName = 'diagonal' | 'left' | 'right' | 'up' | 'down' | 'refresh' | 'menu' | 'close' | 'play' | 'check';

export function Icon({ name, className = '' }: { name: IconName; className?: string }) {
  return <svg className={`ui-icon ${className}`} viewBox="0 0 24 24" aria-hidden="true" focusable="false"><use href={`icons.svg#${name}`} /></svg>;
}
