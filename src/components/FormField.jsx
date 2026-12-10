/** Campo de formulário reutilizável para os formulários futuros do projeto. */
export default function FormField({
  id,
  label,
  type = 'text',
  name,
  placeholder,
  min,
  max,
  step,
  required = false,
}) {
  const fieldId = id || name;

  return (
    <div className="form-field">
      <label htmlFor={fieldId}>{label}</label>
      <input
        id={fieldId}
        name={name || fieldId}
        type={type}
        placeholder={placeholder}
        min={min}
        max={max}
        step={step}
        required={required}
      />
    </div>
  );
}
