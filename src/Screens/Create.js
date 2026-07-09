import { useState } from "react";
import { supabase } from "../config/supabase";
import { useNavigate } from "react-router-dom";
import Navi from "../Components/Navi";
export default function Create() {

    const [name, setname] = useState("");
    const [department, setdepartment] = useState("");
    const [cgpa, setcgpa] = useState("");
    const navigate = useNavigate();
    const [inserterror, setinserterror] = useState(null);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!name || !department || cgpa === 0) {
            setinserterror("All fields are required");
            return;
        }
        const { error } = await supabase
            .from('student_detail')
            .insert([
                { Name: name, Department: department, CGPA: cgpa }
            ]).select()
        if (error) {
            setinserterror("Something went wrong while inserting data");
            console.log(error);
        } else {
            setinserterror(null);
            navigate('/');
            console.log("Data inserted successfully");
        }
        // setname("");
        // setdepartment("");
        // setcgpa("");
        console.log(name, department, cgpa);
    }

    return <>
        <Navi />
        {inserterror && (
            <p style={{ color: "red", textAlign: "center" }}>
                {inserterror}
            </p>
        )}
        <div>
            <form onSubmit={handleSubmit} className="inputfield">
                <table cellPadding={10}>
                    <tbody>
                        <tr>
                            <td>Name:</td>
                            <td>
                                <input type="text" value={name} onChange={(e) => setname(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td>Department:</td>
                            <td>
                                <input
                                    type="text" value={department} onChange={(e) => setdepartment(e.target.value)} />
                            </td>
                        </tr>
                        <tr>
                            <td>CGPA:</td>
                            <td>
                                <input type="number" value={cgpa} onChange={(e) => setcgpa(e.target.value)}
                                />
                            </td>
                        </tr>

                        <tr>
                            <td colSpan="3" style={{ textAlign: "center" }}>
                                <button type="submit" style={{ background: "linear-gradient(135deg, #1FCB8F, #2DA7E0)", color: "white", border: "none", padding: "10px 20px", cursor: "pointer", borderRadius: "5px" }}>Submit</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </div>

    </>
}