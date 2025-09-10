import React, { useEffect, useState, useRef } from "react";
import { DataTable, Column, Button, Menu } from "primereact";
import { SubcaseModel } from "../../models";
import { translateBook } from "./component/translater";
import { useParams } from "react-router-dom";
import Modal from "./component/modal";
import Swal from "sweetalert2";
import { InputText } from "primereact/inputtext";

const subcase_model = new SubcaseModel();
const Detail = () => {
  const { case_table_uuid } = useParams();
  const language = localStorage.getItem("language") || "th";
  const translate = translateBook.detail[language];
  const [state, setState] = useState({
    globalFilter: "",
    dropdown: [{ id: 5 }, { id: 10 }, { id: 15 }, { id: 50 }, { id: 100 }],
    dropdownParam: 10,
    subcase_table_uuid: null,
    params: {
      pagination: { current: 1, pageSize: 10 },
      filters: {},
      sorter: {
        field: "subcase_name",
        order: "ASC",
      },
    },
    selectedSubcases: [],
  });
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState(null);
  const [selectedRowData, setSelectedRowData] = useState(null);

  const menuRight = useRef(null);

  useEffect(() => {
    fetchData();
  }, [case_table_uuid, state.params]);

  const fetchData = async (params = state.params) => {
    try {
      const response = await subcase_model.getSubcaseByGroup({ params });
      if (Array.isArray(response.data)) {
        const filterdata = response.data.filter(
          (item) => item.case_table_uuid === case_table_uuid
        );
        setState((prevState) => ({
          ...prevState,
          subcases: filterdata,
          total: response.total,
        }));
      } else {
        console.error("Expected an array but got:", response.data);
      }
    } catch (error) {
      console.error("Error fetching data:", error);
    }
  };
  const filter = () => {
    const filters = {
      subcase_name: state.globalFilter,
      book_name: state.globalFilter,
      book_id: state.globalFilter,
      book_title: state.globalFilter,
      synopsis: state.globalFilter,
    };
    const newPagination = {
      ...state.params.pagination,
      current: 1,
    };

    setState({
      ...state,
      params: { ...state.params, filters, pagination: newPagination },
    });
  };
  const header = () => (
    <div className="p-1 flex flex-col md:flex-row justify-center md:justify-between items-center px-3 gap-2">
      <div className="relative">
        <InputText
          value={state.globalFilter}
          className="h-8 w-52"
          placeholder="search..."
          onInput={(e) => setState({ ...state, globalFilter: e.target.value })}
          onKeyPress={(e) => {
            e.code == "Enter" ? filter() : "";
          }}
        />
        <i className="absolute pi pi-search -translate-x-8 translate-y-2 text-slate-500 opacity-50"></i>
      </div>
    </div>
  );
  const menu = [
    {
      label: translate.menuEdit,
      icon: "pi pi-file-edit",
      command: async () => {
        const selectedData = state.subcases.find(
          (subcase) => subcase.subcase_table_uuid === state.subcase_table_uuid
        );
        setModalType("updateSubcase");
        setSelectedRowData(selectedData);
        setShowModal(true);
      },
    },
    {
      label: translate.menuDelete,
      icon: "pi pi-times-circle",
      command: () => {
        _onDelete(state.subcase_table_uuid);
      },
    },
  ];

  const openModal = (type) => {
    setModalType(type);
    setSelectedRowData(null);
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setSelectedRowData(null);
    fetchData(); // Refresh data after modal closes
  };

  const _onDelete = (code) => {
    Swal.fire({
      title: translate.sure,
      text: translate.appectsure,
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        const res = await subcase_model.deleteSubcaseById({
          subcase_table_uuid: code,
        });
        if (res.require) {
          Swal.fire({
            title: translate.deletefinish,
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then(() => {
            location.reload();
          });
        } else {
          Swal.fire({
            title: translate.errordelete,
            text: translate.errordeletetext,
            icon: "error",
          });
        }
      }
    });
  };
  const _onDeleteSelected = () => {
    if (state.selectedSubcases.length === 0) {
      Swal.fire({
        title: translate.noSelection,
        text: translate.pleaseSelectSubcases,
        icon: "warning",
      });
      return;
    }

    Swal.fire({
      title: translate.sure,
      text: translate.appectsureMultiple,
      icon: "warning",
      showCancelButton: true,
    }).then(async ({ value }) => {
      if (value) {
        try {
          for (const subcase of state.selectedSubcases) {
            const res = await subcase_model.deleteSubcaseById({
              subcase_table_uuid: subcase.subcase_table_uuid,
            });
            if (!res.require) {
              throw new Error(
                `Failed to delete subcase: ${subcase.subcase_table_uuid}`
              );
            }
          }
          Swal.fire({
            title: translate.deletefinish,
            text: "",
            icon: "success",
            showConfirmButton: false,
            timer: 2000,
          }).then(() => {
            fetchData();
            setState((prevState) => ({ ...prevState, selectedSubcases: [] }));
          });
        } catch (error) {
          console.error("Error deleting subcases:", error);
          Swal.fire({
            title: translate.errordelete,
            text: translate.errordeletetext,
            icon: "error",
          });
        }
      }
    });
  };
  return (
    <div>
      <div className="flex mb-2">
        <Button
          className="h-6 font-light text-xs"
          label={translate.addsubcase}
          severity="success"
          onClick={() => openModal("subcase")}
        />
        <Button
          className="h-6 font-light ml-2 text-xs"
          label={translate.deleteSelected}
          severity="danger"
          onClick={_onDeleteSelected}
          disabled={state.selectedSubcases.length === 0}
        />
      </div>
      <DataTable
        value={state.subcases}
        header={header}
        responsiveLayout="stack"
        pt={{ header: { className: "p-0 bg-white" } }}
        paginator
        rows={10}
        size="small"
        selection={state.selectedSubcases}
        onSelectionChange={(e) =>
          setState((prevState) => ({ ...prevState, selectedSubcases: e.value }))
        }
        dataKey="subcase_table_uuid"
      >
        <Column selectionMode="multiple" headerStyle={{ width: "3rem" }} />
        <Column
          header={translate.datatableNo}
          body={(row, idx) => idx.rowIndex + 1}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="subcase_name"
          header={translate.casesubname}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="book_name"
          header={translate.bookName}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="book_id"
          header={translate.bookId}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="book_title"
          header={translate.bookTitle}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          field="synopsis"
          header={translate.Synopsis}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
        />
        <Column
          header={translate.datatableManage}
          headerStyle={{ background: "#E2E8F0", color: "black" }}
          body={(rowData) => (
            <div>
              <Button
                className="w-6 h-4 rotate-90"
                severity="secondary"
                icon="pi pi-ellipsis-v"
                text
                onClick={(event) => {
                  if (menuRight.current) {
                    menuRight.current.toggle(event);
                  }
                  setState({
                    ...state,
                    subcase_table_uuid: rowData.subcase_table_uuid,
                  });
                }}
                aria-controls="popup_menu"
                aria-haspopup
              />
              <Menu
                model={menu}
                popup
                ref={menuRight}
                id="popup_menu_right"
                popupAlignment="right"
              />
            </div>
          )}
        />
      </DataTable>
      <Modal
        show={showModal}
        type={modalType}
        onClose={closeModal}
        rowData={selectedRowData}
        case_table_uuid={case_table_uuid}
      />
    </div>
  );
};

export default Detail;
