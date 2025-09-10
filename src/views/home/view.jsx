import React, { useState, useEffect } from "react";
import { Card, Divider } from "primereact";
import { ChartImportBook, ChartCategory } from "./components";
import * as translater from "./components/translater";
import { BorrowModel, LogLoginModel, BookModel } from "../../models";
const borrow_model = new BorrowModel();
const book_model = new BookModel();
const log_login_model = new LogLoginModel();

const View = () => {
  const language = localStorage.getItem("language") || "th";
  const translate = translater.layout[0][language];
  const [state, setState] = useState({});
  const fetchData = async () => {
    const borrow = await borrow_model.getBorrowBy();
    const latest_login = await log_login_model.getLogLoginBy();
    const book = await book_model.getBookBy();
    const newbook = await book_model.getBookNewBy();
    const not_return = borrow.data.filter((item) => item.status_borrow === "1");
    const languagetype = book.data.filter((item) => item.book_language == 1).length;
    const languagetypethai = book.data.filter((item) => item.book_language == 0).length;

    setState({
      ...state,
      borrow: borrow.data,
      not_return: not_return.length,
      latest_login: latest_login.data,
      book: book.data.length,
      newbook: newbook.data.length,
      languagetype,
      languagetypethai,
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const convert_format = (date) => {
    const formattedDate = new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    return formattedDate;
  };
  return (
    <div className="lg:fixed lg:h-[calc(100vh_-_90px)] lg:w-[calc(100vw_-_180px)]">
      <div className="grid grid-cols-1 lg:grid-rows-[30%_70%] lg:grid-cols-9 gap-2 h-full">
        <div className="col-span-1 lg:col-span-7">
          <Card
            pt={{
              root: { className: "bg-[#f8f8f9] h-full" },
              body: { className: "h-full p-4" },
              content: { className: "lg:h-full p-0" },
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-full">
              <Card
                pt={{
                  root: { className: "rounded-md bg-[#9dcccd] text-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0 grid content-center" },
                }}
              >
                <p className="text-lg sm:text-xl font-bold mt-2 ml-2">{translate.titleLibrary}</p>
                <div className="flex justify-between items-center">
                  <p className="text-2xl sm:text-3xl ml-3">{state.book || "0"}</p>
                  <img className="h-[4rem] sm:h-[3rem]" src="/image/book-all-w.png" />
                </div>
                <p className="text-lg ml-3 whitespace-pre-line leading-tight">{translate.textLibrary}</p>
              </Card>
              <Card
                pt={{
                  root: { className: "rounded-md bg-[#e69e9e] text-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0 grid content-center" },
                }}
              >
                <p className="text-lg sm:text-xl font-bold mt-2 ml-2">{translate.titlenewbook}</p>
                <div className="flex justify-between items-center">
                  <p className="text-2xl sm:text-3xl ml-3">{state.newbook || "0"}</p>
                  <img className="h-[4rem] sm:h-[3rem]" src="/image/newbook-w.png" />
                </div>
                <p className="text-lg ml-3 whitespace-pre-line leading-tight">{translate.textnewbook}</p>
              </Card>
              <Card
                pt={{
                  root: { className: "rounded-md bg-[#c0d7f7] text-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0 grid content-center" },
                }}
              >
                <p className="text-lg sm:text-xl font-bold mt-2 ml-2">{translate.titlebooklanguage}</p>
                <div className="flex justify-between items-center">
                  <p className="text-2xl sm:text-xl ml-3">
                    {translate.textthai} {state.languagetypethai}
                  </p>
                  <img className="h-[4rem] sm:h-[3rem]" src="/image/home-open-w-book.png" />
                </div>
                <p className="text-xl ml-3 whitespace-pre-line leading-tight">
                  {translate.textforeign} {state.languagetype}
                </p>
              </Card>
            </div>
          </Card>
        </div>
        <div className="col-span-1 lg:col-span-7 lg:row-start-2">
          <Card
            pt={{
              root: { className: "bg-[#f8f8f9] h-full" },
              body: { className: "h-full p-6" },
              content: { className: "lg:h-full p-0" },
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 h-full">
              <Card
                pt={{
                  root: { className: "rounded-md bg-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0" },
                }}
              >
                {/* <p className="text-xl font-medium ml-4 my-2 ">{translate.totalbooktype}</p> */}
                <ChartCategory />
              </Card>
              <Card
                pt={{
                  root: { className: "rounded-md bg-white shadow-md h-full" },
                  body: { className: "max-sm:h-full lg:h-full p-2" },
                  content: { className: "lg:h-full p-0" },
                }}
              ><ChartImportBook /></Card>
            </div>
          </Card>
        </div>
        <div className="col-span-1 lg:row-span-2 lg:row-start-1 lg:col-span-2 max-lg:h-[97%] h-full">
          <Card
            pt={{
              root: { className: "rounded-md bg-[#f8f8f9] shadow-md h-full" },
              body: { className: "max-lg:h-[93%] lg:h-[90%] p-2" },
              content: { className: "max-lg:h-full lg:h-full p-0" },
            }}
          >
            <div className="flex bg-[#E4A0B7] pt-2 pb-2 2xl:pl-6 rounded-t-lg mb-3 ">
              <img src="/image/customer.png" />
              <p className="text-xl text-white ml-3 mt-1">{translate.lastLogin}</p>
            </div>
            <div className="overflow-y-auto scrollbar h-full">
              {state.latest_login?.map((item, idx) => {
                return (
                  <div key={idx}>
                    <div className="grid grid-cols-3 mb-3 text-sm pl-2">
                      <div className="col-span-2">
                        <p className="!text-left font-thin">{item.username}</p>
                        <p className="!text-left font-thin">{item.member_name}</p>
                      </div>
                      <div>
                        <p className="!text-left font-thin">{convert_format(item.date_time)}</p>
                      </div>
                    </div>
                    <Divider />
                  </div>
                );
              })}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default View;
