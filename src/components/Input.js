import React from 'react';
import PropTypes from 'prop-types';

const Input = ({ label, type = 'text', value, onChange, name, error }) => {
  const className = `input ${error ? 'border-red' : 'border-gray'}`;
  return (
    <div className="input-group">
      {label && <label htmlFor={name}>{label}</label>}
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        className={className}
      />
      {error && <span className="error">{error}</span>}
    </div>
  );
};


Input.propTypes = {
  label: PropTypes.string,
  type: PropTypes.string,
  value: PropTypes.string.isRequired,
  onChange: PropTypes.func.isRequired,
  name: PropTypes.string.isRequired,
  error: PropTypes.string,
};

export default Input;
