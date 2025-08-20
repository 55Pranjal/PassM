import React from "react";

const Footer = () => {
  return (
    <div className="flex bg-slate-800 text-white justify-center items-center  bottom-0 w-full p-2">
      <div className="logo font-bold text-2xl">
        <span className="text-green-700"> &lt;</span>
        Pass
        <span className="text-green-500">M/&gt;</span>
      </div>
      <div className="ml-2 font-bold mt-1">Created For Practice</div>
    </div>
  );
};

export default Footer;
