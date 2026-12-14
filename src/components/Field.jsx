// Campo de formulario con etiqueta y mensaje de error
export default function Field({ id, label, error, children }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {error && <small className="err">{error}</small>}
    </div>
  );
}
