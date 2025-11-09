import React from "react";
import Icon from "../icon";

const Spinner = () => {
  return (
    <div className="w-4 h-4 animate-spin">
      <Icon name="loader-circle" size={16} />
    </div>
  );
};

export default Spinner;
