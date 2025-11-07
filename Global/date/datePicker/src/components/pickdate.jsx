import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

const Pickdate = ({ dob }) => {
  const [startDate, setStartDate] = useState(null);

  
  useEffect(() => {
    if (dob) {
      setStartDate(new Date(dob)); 
    }
  }, [dob]);

  return (
    <div className="mt-3">
      <DatePicker
        selected={startDate}
        onChange={(date) => setStartDate(date)}
        dateFormat="dd-MM-yyyy"
        maxDate={new Date()}
        className="p-2 rounded-md border border-gray-300"
      />
    </div>
  );
};

export default Pickdate;
