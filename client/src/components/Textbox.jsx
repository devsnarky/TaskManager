import React from "react";
import clsx from "clsx";

const Textbox = React.forwardRef(
  ({ placeholder, type, name, label, className, register, error }, ref) => {
    return (
      <div
        className="w-full flex flex-col"
        style={{
          gap: "0.25rem",
        }}
      >
        {label && (
          <label
            htmlFor={name}
            className="text-sm font-medium text-slate-800"
            style={{ paddingLeft: "0.675rem" }}
          >
            {label}
          </label>
        )}
        <div>
          <input
            type={type}
            name={name}
            placeholder={placeholder}
            ref={ref}
            {...register}
            aria-invalid={error ? "true" : "false"}
            className={clsx(
              "bg-transparent placeholder-gray-400 text-gray-900 outline-none text-base",
              "focus:ring-2 ring-blue-300",
              className
            )}
            style={{
              paddingLeft: "0.75rem",
              paddingRight: "0.75rem",
              paddingTop: "0.625rem",
              paddingBottom: "0.625rem",
              borderRadius: "9999px",
              border: "1px solid #d1d5db",
            }}
          />
        </div>
        {error && (
          <p
            className="text-xs text-red-600"
            role="alert"
            style={{
              marginTop: "0.125rem",
            }}
          >
            {error}
          </p>
        )}
      </div>
    );
  }
);

export default Textbox;
