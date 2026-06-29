const Input = ({ label, error, className = "", required, ...props }) => {
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <label className="text-sm font-medium text-gray-700 dark:text-zinc-300">
          {label}
          {required && <span className="text-red-400 ml-1">*</span>}
        </label>
      )}
      <input
        required={required}
        className={`w-full px-3 py-2 border rounded-lg text-sm
          text-gray-900 dark:text-zinc-100
          placeholder-gray-400 dark:placeholder-zinc-600
          focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
          transition-colors duration-200
          [color-scheme:light] dark:[color-scheme:dark]
          ${
            error
              ? "border-red-500 bg-red-50 dark:bg-red-500/10"
              : "border-gray-300 dark:border-zinc-700 bg-white dark:bg-zinc-800/80 hover:border-gray-400 dark:hover:border-zinc-600"
          }
          ${className}`}
        {...props}
      />
      {error && <p className="text-xs text-red-500 dark:text-red-400">{error}</p>}
    </div>
  );
};

export default Input;
