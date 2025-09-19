import React, { useState } from "react";
import axios from "axios";

function ViewApplications() {
  const [applications, setApplications] = useState([]);
  const [show, setShow] = useState(false);

  const fetchApplications = async () => {
    try {
      const res = await axios.get("http://localhost:5000/applications");
      setApplications(res.data);
      setShow(true);
    } catch (err) {
      console.error("Error fetching applications", err);
    }
  };

  return (
    <div>
      <button onClick={fetchApplications} style={{ marginTop: "10px", color:"white", backgroundColor:"#556B2F", height:"30px", borderRadius:"7px", width:"auto",alignSelf:"center" }} > View Applications</button>

      {show && (
        <table style={{ marginTop: "20px", borderCollapse: "collapse",display:"flex", flexDirection:"column", alignItems:"center"  }}>
          <thead style={{margin:"20px"}}>
            <tr>
              <th style={{ padding: "40px", borderBottom: "2px solid #ccc"}}>Name</th>
              <th style={{ padding: "30px", borderBottom: "2px solid #ccc" }}>Gmail</th>
              <th style={{ padding: "30px", borderBottom: "2px solid #ccc" }}>Phone</th>
              <th style={{ padding: "30px", borderBottom: "2px solid #ccc" }}>Resume</th>
            
            </tr>
          </thead>
          <tbody style={{padding:"30px"}}>
            {applications.map((app) => (
              <tr key={app.id}>
                <td style={{ padding: "10px 10px", fontFamily:"Times New Roman" }}>{app.name}</td>
                <td style={{ padding: "10px 10px", fontFamily:"Times New Roman"  }}>{app.gmail}</td>
                <td style={{ padding: "10px 10px",fontFamily:"Times New Roman"  }}>{app.phone}</td>
                <td style={{ padding: "10px 10px",fontFamily:"Times New Roman"  }}>
                
                  {app.resume ? (
                    <a
                      href={`http://localhost:5000/uploads/${app.resume}`}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Open Resume
                    </a>
                  ) : (
                    "No File"
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}

export default ViewApplications;
