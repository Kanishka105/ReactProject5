export default function LabelInput({ defVal, label, name, disabled }) {
   
  return (
    <>
      <label htmlFor={label} className="value">
        {label}
        <input
          type="text"
          defaultValue={defVal}
          className="form"
          name={name}
          placeholder={name === "customer"?"": label}
          disabled={disabled}
          //  readOnly={name==="customer"?true:false}
        />
      </label>
    </>
  );
}