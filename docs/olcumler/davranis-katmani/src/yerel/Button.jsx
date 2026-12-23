// Yerel düğme. Sözleşmedeki onPress, tarayıcının click olayıdır. Tetikleyicinin (asChild) verdiği onClick de çağrılır.
export function Button({ children, onPress, onClick, disabled, type = "button", className = "dugme", ...rest }) {
  return <button {...rest} type={type} className={className} disabled={disabled} onClick={(e) => { onClick?.(e); onPress?.(e); }}>{children}</button>;
}
