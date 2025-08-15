import { forwardRef, useId } from 'react';

const TextArea = forwardRef(function TextArea(
  {
    label,
    labelColor = 'text-gray-700',
    labelClassName = '',
    id,
    className = '',
    backgroundColor = 'bg-white',
    textColor = 'text-black',
    placeholderColor = 'text-gray-700',
    borderColor = 'border-gray-200',
    error,
    rows = 4,
    ...props
  },
  ref
) {
  const generatedId = useId();
  const textAreaId = id || generatedId;

  return (
    <div className='w-full'>
      {label && (
        <label
          htmlFor={textAreaId}
          className={`inline-block mb-1 font-medium text-sm ${labelColor} ${labelClassName}`}
        >
          {label}
        </label>
      )}
      <textarea
        id={textAreaId}
        ref={ref}
        aria-invalid={!!error}
        aria-describedby={error ? `${textAreaId}-error` : undefined}
        rows={rows}
        className={`px-3 py-2 placeholder:${placeholderColor} rounded-lg ${backgroundColor} ${textColor} outline-none focus:outline-none focus:ring-0 focus:border-gray-300 duration-200 border ${
          error ? 'border-red-500' : borderColor
        } w-full resize-y ${className}`}
        {...props}
      />
      {error && (
        <p
          id={`${textAreaId}-error`}
          className='text-red-500 text-sm mt-1'
          role='alert'
        >
          {error}
        </p>
      )}
    </div>
  );
});

export default TextArea;
