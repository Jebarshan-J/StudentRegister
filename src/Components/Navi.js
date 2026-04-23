import { Typography } from "@mui/material";
import { Link } from "react-router-dom";

export default function Navi() {




    return <div className={"nav"}>
        <div style={{ display: "flex", gap: "30px", alignItems: "center" }}>
            <img src="image.png" width="65" height="65"></img>
            <Link to="/" style={{ textDecoration: "none", color: "white" }}>
                <h2>Student Management System</h2>
            </Link>
        </div>
        <div style={{ display: "flex", gap: "30px" }}>
            <Link to="/" style={{ textDecoration: "none" , color: "white"}}><h3 >HOME</h3></Link>
            <Link to="/create" style={{ textDecoration: "none" , color: "white"}}><h3 >CREATE</h3></Link>
        </div>
    </div>
}