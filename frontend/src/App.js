import React from "react";
import JobForm from "./components/JobForm";
import ViewApplications from "./components/ViewApplications";

function App() {
  return (
    <div style={{ textAlign: "center" }}>
      <JobForm />
      <hr />
      <ViewApplications />
    </div>
  );
}

export default App;
