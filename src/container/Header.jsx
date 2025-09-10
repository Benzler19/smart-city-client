import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import { Button } from "primereact";
import "../container/";
function Header(props) {
  const [currentTime, setCurrentTime] = useState("");
  const currentDate = new Date().toLocaleDateString("th-TH", { year: "numeric", month: "long", day: "numeric" });
  const updateDateTime = () => {
    const now = new Date();

    const currentTime = now.toLocaleTimeString("th-TH", { hour12: false, hour: "numeric", minute: "numeric" });
    setCurrentTime(`${currentTime}`);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      updateDateTime();
    }, 1000); // Update every second

    // Clean up interval on component unmount
    return () => clearInterval(interval);
  }, []);
  return (
    <div>
      <div className="h-[3.8rem] ml-[0px] xl:ml-[175px] flex flex-wrap justify-between z-[800] bg-[#0CDF08] xl:bg-[#FFFFFF]">
        <div className="xl:hidden">
          <button
            onClick={() => {
              props.handleSidebarToggle();
            }}
            className=" text-white h-full pi pi-bars bg-slate-900 px-5"
          />
        </div>
        <div className="max-xl:hidden parallelogram bg-custom-light-gray ml-[5rem] h-[3rem] mt-2"></div>
        <div className="max-xl:hidden parallelogram bg-custom-green ml-[5rem] h-full -mt-[4rem]"></div>
        <div className="max-xl:hidden flex items-center parallelogram -mt-[3.3rem] bg-custom-gray ml-[5.3rem] h-[3rem]">
          <label className="max-xl:hidden flex justify-end items-center text-xl mr-[10rem] translate-y-3">{currentDate}</label>
          <label className="max-xl:hidden flex justify-end items-center text-3xl font-bold mr-5 -translate-y-5">{currentTime}</label>
        </div>
      </div>
      {/* </div> */}
    </div>
  );
}
export default Header;
