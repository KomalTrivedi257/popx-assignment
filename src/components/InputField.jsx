function InputField({
  label,
  type,
  placeholder,
  required,
  name,
  value,
  onChange,
}) {
  return (
    <div className="input-field">
      <label>
        {label}
        {required && <span>*</span>}
      </label>

      <input
        type={type}
        name={name}
        value={value}
        placeholder={placeholder}
        onChange={onChange}
      />
    </div>
  );
}

export default InputField;