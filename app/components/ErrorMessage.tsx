import React from "react";

interface ErrorMessageProps {
  text: string;
  dataCy?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ text, dataCy }) => {
  return (
    <p data-cy={dataCy} className="text-red-500 text-sm mt-2">
      {text}
    </p>
  );
};

export default ErrorMessage;
