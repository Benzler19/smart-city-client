import React, { useState, useEffect } from "react"
import { SiteModel } from "../../models"
import { Button, InputText, } from "primereact"
import { useHistory } from "react-router-dom"
import Swal from "sweetalert2"

const site_model = new SiteModel()
const Update = (props) => {
  const [state, setState] = useState({
    site_name: "",
    description: "",
    contract: "",
    
  })
  const history = useHistory()
  useEffect(() => {
    const fetchData = async () => {
      const { uuid } = props.match.params  
        
      const site = await site_model.getSiteById({site_table_uuid: uuid })
          
      const { site_table_uuid,site_name, description, contract} = site.data[0]
      setState({
        ...state,
        site_name,
        description,
        contract,
        site_table_uuid
      })
    }
    fetchData()
    return () => {} 
     
  }, [])
  const handleSubmit = async () => {
    const dataInsert = {
        site_name: state.site_name,
        description: state.description,
        contract:state.contract,
        site_table_uuid:state.site_table_uuid
    }
    const res = await site_model.updateSiteById(dataInsert)
    if (res.require) {
      Swal.fire({
        title: "เพิ่มรายการเรียบร้อย",
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      }).then((v) => history.push("/site"))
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
              <label>ชื่อไซต์</label>
              <InputText
                className="h-10 w-64"
                value={state.site_name || ""}
                placeholder="กรุณาระบุชื่อไซด์"
                onChange={(e) => setState({ ...state, site_name: e.target.value })}
              />
            </div>
            <div className="flex flex-col">
              <label>รายละเอียด</label>
              <InputText
                className="h-10 w-64"
                value={state.description || ""}
                placeholder="กรุณาระบุรายละเอียด"
                onChange={(e) => setState({ ...state, description: e.target.value })}
              />
            </div>
            <div className="flex flex-col">
              <label>ผู้ติดต่อ</label>
              <InputText
                className="h-10 w-64"
                value={state.contract || ""}
                placeholder="กรุณาระบุผู้ติดต่อ"
                onChange={(e) => setState({ ...state, contract: e.target.value })}
              />
            </div>
           
            
          </div>
        </div>
        <div className="flex justify-center mt-14 gap-4">
          <Button label="บันทึก" className="h-8" onClick={() => handleSubmit()} />
          <Button label="ยกเลิก" severity="info" onClick={() => history.push("/site")} outlined className="h-8" />
        </div>
      </div>
    </div>
  )
}

export default Update
