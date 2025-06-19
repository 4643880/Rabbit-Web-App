import { forwardRef, useId } from 'react';

const Input = forwardRef(function Input(
  {
    label,
    labelColor = 'text-gray-700',
    labelClassName = '',
    type = 'text',
    id,
    className = '',
    backgroundColor = 'bg-white',
    textColor = 'text-black',
    placeholderColor = 'text-gray-700',
    borderColor = 'border-gray-200',
    error,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const inputId = id || generatedId;

  return (
    <div className='w-full'>
      {label && (
        <label
          htmlFor={inputId}
          className={`inline-block mb-1 font-medium text-sm ${labelColor} ${labelClassName}`}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        ref={ref}
        type={type}
        aria-invalid={!error}
        aria-describedby={error ? `${inputId}-error` : undefined}
        className={`px-3 py-2 placeholder:${placeholderColor} rounded-lg ${backgroundColor} ${textColor} black outline-none focus:bg-gray-50 duration-200 border ${
          error ? 'border-red-500' : borderColor
        } w-full ${className}`}
        {...props}
      />
      {error && (
        <p
          id={`${inputId}-error`}
          className='text-red-500 text-sm mt-1'
          role='alert'
        >
          {error}
        </p>
      )}
    </div>
  );
});

export default Input;
