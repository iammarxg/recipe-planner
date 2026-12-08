// Shows loading, error, success and info messages.
// role="alert" / role="status" makes screen readers read the message out loud.
export default function Message({ type = 'info', children }) {
  return (
    <p className={`message message-${type}`} role={type === 'error' ? 'alert' : 'status'}>
      {children}
    </p>
  );
}
