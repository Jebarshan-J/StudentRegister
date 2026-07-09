import { useState } from 'react';
import { supabase } from '../config/supabase';
import { useParams } from 'react-router-dom';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navi from '../Components/Navi';
export default function Update() {
    const { id } = useParams();
    const [name, setname] = useState("");
    const [department, setdepartment] = useState("");
    const [cgpa, setcgpa] = useState("");
    const [updateerror, setupdateerror] = useState(null);
    const navigate = useNavigate();
    useEffect(() => {
        const fetchstudent = async () => {
            const { data, error } = await supabase
                .from('student_detail')
                .select().eq('id', id).single()
            if (error) {
                setupdateerror("Something went wrong while fetching data");

                console.log(error);
            }
            if (data) {
                setname(data.Name);
                setdepartment(data.Department);
                setcgpa(data.CGPA);
            }
        };
        fetchstudent();

    }, [id]);

    const handleupdate = async (e) => {
        e.preventDefault();
        const { error } = await supabase
            .from('student_detail')
            .update({ Name: name, Department: department, CGPA: cgpa })
            .eq('id', id)
        if (error) {
            setupdateerror("Something went wrong while updating data");
            console.log(error);
        } else {
            navigate("/");
        }
    }
    return <>
        <Navi />
        {updateerror && (
            <p style={{ color: "red", textAlign: "center" }}>
                {updateerror}
            </p>
        )}
        <div>
            <form onSubmit={handleupdate} className="inputfield">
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
                            <td colSpan="2" style={{ textAlign: "center" }}>
                                <button style={{ background: "linear-gradient(135deg, #1FCB8F, #2DA7E0)", color: "white", border: "none", padding: "10px 20px", cursor: "pointer", borderRadius: "5px" }} >Update</button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </form>
        </div>
    </>
}