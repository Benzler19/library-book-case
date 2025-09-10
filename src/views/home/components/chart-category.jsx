import React, { useState, useEffect } from "react";
import { BookModel } from "../../../models";
import * as translater from "./translater";
const book_model = new BookModel();
const ChartCategory = () => {
  const language = localStorage.getItem("language") || "th";
  const translate = translater.layout[0][language];
  const [state, setState] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchData = async () => {
    try {
      const book = await book_model.getBookBy();
      const bookTypeCounts = book.data.reduce((counts, item) => {
        const bookType = item.book_type;
        counts[bookType] = (counts[bookType] || 0) + 1;
        return counts;
      }, {});

      const filterbook1 = bookTypeCounts[1] || 0;
      const filterbook2 = bookTypeCounts[2] || 0;
      const filterbook3 = bookTypeCounts[3] || 0;
      setState({ ...state, book: book.data, filterbook1, filterbook2, filterbook3 });
    } catch (err) {
      setError("Error...");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>{error}</p>;
  }

  return (
    <div className="flex flex-col px-4 py-4 h-full justify-center">
      <p className="text-xl font-medium ">{translate.totalbooktype}</p>

      <div className="divide-y-2 text-black ">
        <div className="flex justify-between py-6">
          <p className=" md:text-3xl font-medium mt-2">
            {translate.book}: {state.filterbook1}
          </p>
          <img className="h-[3rem] md:h-[4rem]" src="/image/books-stack-of-three.png" />
        </div>
        <div className="flex justify-between py-6">
          <p className=" md:text-3xl font-medium mt-2 ">
            {translate.journal}: {state.filterbook2}
          </p>
          <img className="h-[3rem] md:h-[4rem]" src="/image/newspaper.png" />
        </div>
        <div className="flex justify-between py-6">
          <p className=" md:text-3xl font-medium mt-2 ">
            {translate.items}: {state.filterbook3}
          </p>
          <img className="h-[3rem] md:h-[4rem]" src="/image/Audiovisual.png" />
        </div>
      </div>
    </div>
  );
};

export default ChartCategory;
