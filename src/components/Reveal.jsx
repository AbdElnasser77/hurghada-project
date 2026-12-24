import useReveal from '../hooks/useReveal';

/**
 * Reveal — subtle scroll-in wrapper driven by IntersectionObserver.
 * Keeps motion understated and respects prefers-reduced-motion.
 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  className = '',
  children,
  ...props
}) {
  const { ref, isVisible } = useReveal();

  return (
    <Tag
      ref={ref}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
      className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`.trim()}
      {...props}
    >
      {children}
    </Tag>
  );
}
