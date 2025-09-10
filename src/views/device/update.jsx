import React, { useState, useEffect } from "react"
import { DeviceModel,SiteModel } from "../../models"
import { Button, InputText,Dropdown } from "primereact"
import { useHistory } from "react-router-dom"
import Swal from "sweetalert2"
import { Enum } from "../../components/customComponent"

const device_model = new DeviceModel()
const site_model = new SiteModel()

const Update = (props) => {
  const [state, setState] = useState({
    device_name: "",
    latitude: "",
    longtitude: "",
    is_active:"",
    mac_address:"",
    device_table_uuid:"",
    site_table_uuid:"",
    
    formData: new FormData(),
  })
  const history = useHistory()
  useEffect(() => {
    const fetchData = async () => {
      const { uuid } = props.match.params  
     
      
      const device = await device_model.getDeviceById({device_table_uuid: uuid })
      const site = await site_model.getSiteBy()
      
      const { site_table_uuid,device_table_uuid,device_name, latitude, longtitude, is_active,mac_address} = device.data[0]
      setState({
        ...state,site:site.data,
        device_name,
        latitude,
        longtitude,
        is_active,
        mac_address,
        site_table_uuid,
        device_table_uuid
        
      })

    }
    fetchData()
    return () => {} 
     
  }, [])
  const handleSubmit = async () => {
    const dataInsert = {
        device_name: state.device_name,
        latitude: state.latitude,
        longtitude:state.longtitude,
        is_active: state.is_active,
        mac_address: state.mac_address,
        device_table_uuid: state.device_table_uuid,
        site_table_uuid: state.site_table_uuid,
    }
    const res = await device_model.updateDeviceById(dataInsert)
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
      <div className="w-auto h-auto bg-slate-100 rounded-xl shadow-lg px-5 py-5">
        <div className="grid grid-cols">
          <div className="flex flex-col gap-4">
                       
          </div>
           <div className="grid grid-cols-2 gap-4">
            <div className="flex flex-col">
              <label>ชื่อกล้อง</label>
              <InputText
                className="h-10 w-64"
                value={state.device_name || ""}
                placeholder="กรุณาระบุชื่อกล้อง"
                onChange={(e) => setState({ ...state, device_name: e.target.value })}
              />
            </div>
            <div className="flex flex-col">
              <label>ละติจูด</label>
              <InputText
                className="h-10 w-64"
                value={state.latitude || ""}
                placeholder="กรุณาระบุละติจูด"
                onChange={(e) => setState({ ...state, latitude: e.target.value })}
              />
            </div>
            <div className="flex flex-col">
              <label>ลองจิจูด</label>
              <InputText
                className="h-10 w-64"
                value={state.longtitude || ""}
                placeholder="กรุณาระบุลองจิจูด"
                onChange={(e) => setState({ ...state, longtitude: e.target.value })}
              />
            </div>
            <div className="flex flex-col">
              <label>สถานะ</label>
              <Dropdown
                  value={state.is_active.toString()}
                  options={Enum.isActive}
                  onChange={(e) => {
                    setState({ ...state, is_active: e.value })}}
                    optionValue ="id"
                  optionLabel="name"
                  placeholder="เลือกสถานะ"   
                  className="h-10 w-64"
                />
              
            </div>
            <div className="flex flex-col">
              <label>mac address</label>
              <InputText
                className="h-10 w-64"
                value={state.mac_address || ""}
                placeholder=""
                onChange={(e) => setState({ ...state,mac_address: e.target.value })}
              />
            </div>
            <div className="flex flex-col">
              <label>เลือกไซต์</label>
              <Dropdown
                  value={state.site_table_uuid}
                  options={state.site}
                  onChange={(e) => {
                    setState({  ...state, site_table_uuid: e.value })}}
                  optionValue ="site_table_uuid"
                  optionLabel="site_name"
                  placeholder="เลือกไซต์"   
                  className="h-10 w-64"
                />
                </div>
          </div>
        </div>
        <div className="flex justify-center mt-14 gap-4">
          <Button label="บันทึก" className="h-8" onClick={() => handleSubmit()} />
          <Button label="ยกเลิก" severity="info" onClick={() => history.push("/device")} outlined className="h-8" />
        </div>
      </div>
    </div>
  )
}

export default Update
