import React, { useState, useEffect } from "react"
import { Button, InputText, Dropdown } from "primereact"
import { DeviceModel,SiteModel } from "../../models"
import { useHistory } from "react-router-dom"
import Swal from "sweetalert2"
import { Enum } from "../../components/customComponent"

const device_model = new DeviceModel()
const site_model = new SiteModel()

const Insert = () => {
  const [state, setState] = useState({
    deviceName: "",
    latitude: "",
    longtitude: "",
    isActive: "",
    macAddress: "",
    site_table_uuid: "",

    params: {
      pagination: { current: 1, pageSize: 10 },
      filters: {},
      sorters: {},
    },
    formData: new FormData(),
    file_name: "",
  })
  const history = useHistory()
  useEffect(() => {
    const fetchData = async () => {       
      const Site = await site_model.getSiteBy()
      setState({...state, Site: Site.data})

    }
    fetchData()
  }, [])
  const handleInput = (e, name) => {
    let updateState = { ...state }
    updateState[name] = e
    setState(updateState)
  }

  const handleSubmit = async () => {
    
    const dataInsert = {
      device_name: state.deviceName,
      latitude: state.latitude,
      longtitude: state.longtitude,
      is_active: state.isActive,
      mac_address: state.macAddress,
      site_table_uuid : state.site_table_uuid
    }
   
    
    const res = await device_model.insertDevice(dataInsert)
    if (res.require) {
      Swal.fire({
        title: "เพิ่มรายการเรียบร้อย",
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      }).then((v) => history.push("/device"))
    } else {
      Swal.fire({
        title: "เกิดข้อผิดพลาด !!!",
        text: "ไม่สามารถทำรายการได้กรุณาติดต่อแอดมิน !!!",
        icon: "error",
      })
    }
  }

  return (
    <div className="flex justify-center mt-8">
      <div className=" w-auto h-auto bg-slate-100 rounded-xl shadow-lg px-5 py-5">
        <div className="grid grid-cols">
          <div className="flex flex-col ">
            <div className="grid grid-cols-2 gap-8">
              <div className="flex flex-col">
                <label>ชื่อกล้อง</label>
                <InputText className="h-10 w-64" placeholder="กรุณาระบุชื่อกล้อง" onChange={(e) => handleInput(e.target.value, "deviceName")} />
              </div>
              <div className="flex flex-col">
                <label>ละติจูด</label>
                <InputText className="h-10 w-64" placeholder="กรุณาระบุละติจูด" onChange={(e) => handleInput(e.target.value, "latitude")} />
              </div>
              <div className="flex flex-col">
                <label>ลองจิจูด</label>
                <InputText className="h-10 w-64" placeholder="กรุณาระบุลองจิจูด" onChange={(e) => handleInput(e.target.value, "longtitude")} />
              </div>
              <div className="flex flex-col">
                <label>สถานะ</label>

                <Dropdown
                  value={state.isActive}
                  options={Enum.isActive}
                  onChange={(e) => {
                    setState({ ...state, isActive: e.value })}}
                    optionValue ="id"
                  optionLabel="name"
                  placeholder="เลือกสถานะ"
                  className="h-10 w-64"
                />
              </div>
              <div className="flex flex-col">
                <label>mac address</label>
                <InputText className="h-10 w-64" placeholder="" onChange={(e) => handleInput(e.target.value, "macAddress")} />
              </div>
              <div className="flex flex-col">
                <label>ชื่อไซต์</label>

                <Dropdown
                  value={state.site_table_uuid}
                  options={state.Site}
                  onChange={(e) => {
                    setState({ ...state, site_table_uuid: e.value })}}
                  optionValue ="site_table_uuid"
                  optionLabel="site_name"
                  placeholder="เลือกไซต์"
                  className="h-10 w-64"
                />
              </div>
            </div>
          </div>
        </div>
        <div className="flex justify-center mt-14 gap-4">
          <Button label="บันทึก" className="h-9" onClick={() => handleSubmit()} />
          <Button label="ยกเลิก" severity="info" onClick={() => history.push("/device")} outlined className="h-9" />
        </div>
      </div>
    </div>
  )
}
export default Insert
