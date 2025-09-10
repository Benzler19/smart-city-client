import React, { useState, useEffect } from "react"
import { Link } from "react-router-dom"
import accessMenu from "./menu"
import { Button } from "primereact/button"
import { useHistory } from "react-router-dom"

function Sidebar(props) {
  const [menu, setMenu] = useState([])
  const { menuItems, menuprojectItems } = accessMenu({ PERMISSIONS: props.PERMISSIONS });
  const [openDashboard, setOpenDashboard] = useState(false)
  const history = useHistory()

  useEffect(() => {
    const fetchData = () => {
      setMenu(accessMenu({ PERMISSIONS: props.PERMISSIONS }))
    }
    fetchData()
  }, [])

  const logout = async () => {
    localStorage.clear()
    window.location.reload()
  }
  useEffect(() => {}, [props.mobileOpen])
  const Sidebar = `
      z-[10] fixed  h-screen bg-[#071A32] w-[200px]  ease-in-out duration-300 xl:duration-50 xl:-translate-x-0  overflow-auto top-0 bottom-0${
        props.mobileOpen ? "-translate-x-0" : " -translate-x-full"
      }`

  const drawer = (
    <div className="flex flex-col justify-center">
      {menuItems?.map((item, idx) => (
        <div
          key={idx}
          className="flex flex-col justify-center m-auto py-2 w-full hover:bg-green-400 cursor-pointer hover:font-bold"
          onClick={() => {
            history.push(item.to)
          }}
        >
          <div className="flex justify-start items-center font-bold px-2 gap-4">
            <img src="img/right-arrow.png" className="w-4" alt="" />
            <i className={`text-white ${item.icon}`}></i>
            <label className=" text-center cursor-pointer text-white text-lg">{item.name}</label>
          </div>
        </div>
      ))}
    </div>
  )

  return (
    <div className={Sidebar}>
      <div className="relative h-full">
        {props.mobileOpen ? (
          <div
            className="fixed inset-0  ml-[200px] w-screen flex items-center bg-black justify-center  bg-opacity-50 "
            onClick={props.handleSidebarToggle}
          ></div>
        ) : (
          ""
        )}
        <Link to="/">
          <div className="flex w-full lg:h-12 sm:h-12 rounded-none justify-center items-center text-white box-border border-b-2">
            <img src="/img/menu.png" alt="Menu" className="h-8 xl:h-10" />
            <p className="text-xl xl:text-2xl ml-3">Menu</p>
          </div>
        </Link>

        <div>
          <div>{drawer}</div>
          <div className="absolute bottom-10 px-10 text-white  ">
            <button className="w-full h-14 flex items-center justify-center " onClick={logout}>
              <label className="text-xl font-bold cursor-pointer">Logout</label>
              <i className="pi pi-sign-out ml-4"></i>
            </button>
          </div>
        </div>
        {/* <div>
          <button
            onClick={() => setOpenDashboard(!openDashboard)}
            className="w-full flex justify-between items-center py-3 px-6 cursor-pointer hover:bg-[#071A32] hover:text-white focus:outline-none text-white text-xl"
          >
            <span className="flex items-center">
              <label className="font-medium">Project</label>
            </span>
            <span>
              <i className={`pi ${openDashboard ? "pi-chevron-up" : "pi-chevron-down"} `}></i>
            </span>
          </button>
          {openDashboard && (
            <div className="bg-[#071A32]">
              {menuprojectItems?.map((item, idx) => (
                <div
                  key={idx}
                  className="flex flex-col justify-center m-auto py-1 w-full hover:bg-green-400 cursor-pointer hover:font-bold"
                  onClick={() => {
                    history.push(item.to)
                  }}
                >
                  <div className="flex justify-start items-center font-bold">
                    <Button severity="secondary" text className={` text-white h-2`} />
                    <label className="cursor-pointer text-white text-sm flex justify-end">{item.name}</label>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div> */}
      </div>
    </div>
  )
}

export default Sidebar
