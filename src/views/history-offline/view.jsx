import React, { useState, useEffect, useRef } from "react";
import { DataTable, Column, InputText, Button, SelectButton } from "primereact";
import { Calendar } from "primereact/calendar";
import { ThaiCalendar } from "../../components/customComponent";
import { ExportExcel } from "./components";
import { HistoryOfflineModel } from "../../models";

const history_model = new HistoryOfflineModel();

const History = (props) => {
  ThaiCalendar();
  const options = ["รายวัน", "รายเดือน"];
  const [state, setState] = useState({ globalFilter: "", export_type: "รายวัน", select_date: new Date() });

  useEffect(() => {
    _fetchData();
  }, []);

  const _fetchData = async () => {
    let data = await history_model.getHistoryOfflineBy();
    setState({ ...state, data: data.data });
  };

  const handleExport = () => {
    const date = formatDate(state.select_date);
    const filter_data = state.data.filter((item) => (state.export_type == "รายวัน" ? item.offline_format == date : item.offline_month == date));
    ExportExcel(filter_data, state.select_date, state.export_type);
  };

  const header = (
    <div className="flex flex-wrap gap-2 flex-col">
      <div className="p-inputgroup w-full md:w-1/3 lg:w-1/4 h-10">
        <span className="p-inputgroup-addon">
          <i className="pi pi-search"></i>
        </span>
        <InputText onInput={(e) => setState({ ...state, globalFilter: e.target.value })} placeholder="ค้นหา..." />
      </div>
      <div className="flex items-center gap-2 h-10">
        <SelectButton
          value={state.export_type}
          onChange={(e) => setState({ ...state, export_type: e.value, select_date: new Date() })}
          options={options}
          className="text-xs"
        />
        {state.export_type == "รายวัน" && (
          <Calendar
            locale="th"
            value={state.select_date || new Date()}
            onChange={(e) => setState({ ...state, select_date: e.value })}
            dateFormat="d MM yy"
            className="h-10"
            readOnlyInput
          ></Calendar>
        )}
         {state.export_type == "รายเดือน" && (
          <Calendar
            locale="th"
            value={state.select_date || new Date()}
            onChange={(e) => setState({ ...state, select_date: e.value })}
            view="month"
            dateFormat="MM yy"
            className="h-10"
            readOnlyInput
          ></Calendar>
        )}

        <Button className="h-10" label="ดาวน์โหลด" icon="pi pi-file-excel" onClick={handleExport}></Button>
      </div>
    </div>
  );

  const formatDate = (dateString) => {
    if (!dateString) return "-";

    const date = new Date(dateString);

    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = date.getFullYear().toString();
    if (state.export_type == "รายวัน") {
      return `${year}-${month}-${day}`;
    } else {
      return `${year}-${month}`;
    }
  };

  const formatThaiDate = (dateString) => {
    if (!dateString) return "-";

    const date = new Date(dateString);

    const day = date.getDate().toString().padStart(2, "0");
    const month = (date.getMonth() + 1).toString().padStart(2, "0");
    const year = (date.getFullYear() + 543).toString();

    const time = date.toLocaleTimeString("th-TH", {
      hour: "2-digit",
      minute: "2-digit",
    });

    return `${day}/${month}/${year} ${time}`;
  };

  return (
    <div>
      {/* <div className="lg:fixed lg:h-[calc(100vh_-_90px)] lg:w-[calc(100vw_-_270px)] max-lg:pb-4">
        <div className="grid grid-cols-1 lg:grid-rows-[5%_95%] gap-2 h-full"> */}
      <div className="text-xl">ประวัติกล้องออฟไลน์</div>
      <div className="bg-zinc-400 h-full ">
        <DataTable
          value={state.data}
          dataKey="history_offline_table_uuid"
          paginator
          rows={10}
          rowsPerPageOptions={[5, 10, 25]}
          paginatorTemplate="FirstPageLink PrevPageLink PageLinks NextPageLink LastPageLink CurrentPageReport RowsPerPageDropdown"
          currentPageReportTemplate="แสดง {first} ถึง {last} ของ {totalRecords} รายการ"
          globalFilter={state.globalFilter}
          header={header}
          responsiveLayout="stack"
          // scrollable
          //   scrollHeight="80vh"
          //   virtualScrollerOptions={{ itemSize: 30 }}
          // tableStyle={{ height: '78vh' }}
          // resizableColumns
        >
          <Column header="ลำดับ" body={(row, idx) => idx.rowIndex + 1}></Column>
          <Column header="ไซต์" field="site_name"></Column>
          <Column header="กล้อง" field="device_name"></Column>
          <Column header="เวลาออฟไลน์" body={(row) => formatThaiDate(row.offline_date)}></Column>
          <Column header="เวลากลับมาออนไลน์" body={(row) => formatThaiDate(row.online_date)}></Column>
        </DataTable>
      </div>
    </div>
    //     </div>
    //    </div>
  );
};

export default History;
