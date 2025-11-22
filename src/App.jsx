import "./App.css";
import React, { useState } from "react";

const App = () => {
  const [userName, setUserName] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    console.log("Submitted:", userName);

    setUserName("");
  };

  return (
    <div className="flex justify-center items-center h-screen">
      <form
        onSubmit={submitHandler}
        className="bg-white p-5 w-[400px] rounded-md shadow-md"
      >
        <input
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          type="text"
          placeholder="enter name here"
          className="border border-gray-300 p-2 w-full rounded-md outline-none mb-4"
        />

        <button
          type="submit"
          className="bg-black text-white py-2 px-4 rounded-md w-full"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default App;
