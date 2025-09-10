import React, { useState, useEffect,useRef } from "react"
import { SiteModel } from "../../models"
import { useHistory } from "react-router-dom"
import { Card,DataTable, InputText, Column, Button } from "primereact"
import { Menu } from 'primereact/menu';
import Swal from "sweetalert2"

const site_model = new SiteModel()
const View = () => {
  const [state, setState] = useState({
    loading: "",
    Site: [],
    params: {
      pagination: { current: 1, pageSize: 10 },
      filters: {},
      sorters: {},
    },   
    globalFilter: "",
    total: 0,
    history: useHistory(),   
  })
   const history=useHistory()
  useEffect(() => {
    const fetchData = async (params = state.params) => {
      const Site = await site_model.getSiteBy({ params })
      setState({ ...state, Site: Site.data, total: Site.total })
     
      
    } 
    fetchData()
    return () => {}
  },[state.params, state.site_table_uuid])
  const header = () => (   
    <div className="flex justify-between">
     <div><InputText
        value={state.globalFilter}
        className="h-8 w-52 rounded-2xl  "
        placeholder="Search..."
        onInput={(e) =>setState({...state,globalFilter: e.target.value,})}
        onKeyPress={(e) => {         
          e.code == "Enter" ? filter() : ""
          e.code == "NumpadEnter" ? filter() : ""

        }}
      />   
      <i className="absolute pi pi-search -translate-x-8 translate-y-2 text-slate-500 opacity-50 "></i></div> 
      <Button className="h-8 " label="เพิ่มไซด์" onClick={() => state.history.push(`/Site/insert`)} />
      
    </div>  
)

const filter = () => {
  let filters = {
    site_name: state.globalFilter,
  }
  const newPagination = {
    ...state.params.pagination,
    current: 1,
  }
  setState({ ...state, params: { ...state.params, filters, pagination: newPagination } })
}


const menuRight = useRef(null);
    let items= []
        items.push({
            label: "แก้ไขข้อมูล",
            icon: "pi pi-file-edit",
            command: () => {
                history.push(`/Site/update/${state.uuid}`);

            },
        })    
        items.push({
            label: "ลบข้อมูล",
            icon: "pi pi-times-circle",
            showCancelButton: true,                      
            command: () => {
                _onDelete(state.uuid);
            },
        })
        const _onDelete = (code) => {
          Swal.fire({
            title: `ลบข้อมูล !!`,
            text: `ยืนยันการลบข้อมูล !!`,
            icon: "warning",
            showCancelButton: true,
          }).then(async ({ value }) => {
            if (value) {
              const res = await site_model.deleteSiteById({ site_table_uuid: code })
              if (res.require) {
                Swal.fire({
                  title: `ยืนยันการลบข้อมูล `,
                  text: "",
                  icon: "success",
                  showConfirmButton: false,
                  timer: 2000,
                }).then((v) => {
                  setState({ ...state, site_table_uuid: "หีหมา" })
                })
              } else {
                Swal.fire({
                  title: `ข้อมูลผิดพลาด`,
                  text: `โปรดแจ้งผู้ดูแลระบบ กรุณารอสักครู่และลองใหม่อีกครั้ง`,
                  icon: "error",
                })
              }
            }onabort
          })
        }  


const footer = () => (
  <div className="p-1 flex justify-end items-center px-3 ">
    <div className="*:mr-4">
      <label className="text-sm">{`${state.params.pagination.current} of  ${Math.ceil(state.total / state.params.pagination.pageSize)} `}</label>
      <Button
        text
        icon="pi pi-angle-left"
        className="w-4 h-4"
        disabled={state.params.pagination.current <= 1}
        onClick={() => {
          const newPagination = {
            ...state.params.pagination,
            current: state.params.pagination.current - 1,
          }
          setState({ ...state, params: { ...state.params, pagination: newPagination } })  
        }}
      />
      <Button
        text
        icon="pi pi-angle-right"
        className="w-4 h-4"
        disabled={Math.ceil(state.total / state.params.pagination.pageSize) <= state.params.pagination.current}
        onClick={() => {
          const newPagination = {
            ...state.params.pagination,
            current: state.params.pagination.current + 1,
          }
          setState({ ...state, params: { ...state.params, pagination: newPagination } })
        }}
      />
    </div>
  </div>
)

  return ( 
    <div>   
      <Card className="min-h-[75vh] bg-slate-200/25 ">
    <div className="flex justify-end gap-4 py-2">
      
    </div> 
    

    <DataTable value={state.Site}  
    header={header} 
    size="small"
    footer={footer} tableStyle={{ minWidth: '50rem' }}>
    <Column header="ลำดับ" body={(row, idx) => idx.rowIndex + 1} /> 
    <Column field="site_name" header="ชื่อไซต์"sortable style={{ width: '25%' }}></Column>
    <Column field="description" header="รายละเอียด"></Column>
    <Column field="contract" header="ผู้ติดต่อ"></Column> 
    <Column field=" " header="การจัดการ"body={(row) => (
      <div className="flex gap-2">
        <Button
              className="text-black h-4 border-none"
              outlined
              icon="pi pi-ellipsis-v "
              onClick={(event) => {menuRight.current.toggle(event)
                setState({...state,uuid:row.site_table_uuid})
              }}
               aria-controls="popup_menu_right" aria-haspopup />              
               <Menu
                    model={items}
                    popup
                    ref={menuRight}
                    id="popup_menu_right"
                    popupAlignment="right"
              />
        
        </div>
    
       )}></Column>
</DataTable>
</Card>
      
   </div>
   
  )
}

  
export default View
