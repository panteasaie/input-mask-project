/* eslint-disable react/prop-types */
const Input = ({
  handleChange,
  value,
  hint,
  onKeyDown,
  onFocus,
  onBlur,
  inputRef,
}) => {
  return (
    <div className="input">
  
      <input
        type="text"
        id="input"
        onChange={handleChange}
        onKeyDown={onKeyDown}
        onFocus={onFocus}
        onBlur={onBlur}
        ref={inputRef}
        placeholder={hint}
        value={value}
       className="inputField inputBase"
        
      />
    </div>
  );
};

export default Input;
