import { useState, useEffect } from 'react';
import { supabase } from '../config/supabase';
import Navi from '../Components/Navi';
import { Link } from 'react-router-dom';
export default function Home() {

    const [studentdata, setstudentdata] = useState([]);
    const [error, seterror] = useState(null);

    useEffect(() => {
        const fetchData = async () => {
            const { data, error } = await supabase
                .from('student_detail')
                .select().order('id', { ascending: true })
            if (error) {
                seterror("Something went wrong while fetching data");
                setstudentdata([]);
                console.log(error);
            }
            if (data) {
                setstudentdata(data);
                seterror(null);
                // console.log(data);
            }
        };
        fetchData();

    }, []);

    const deletedata = (id) => {
        const fetchdelete = async () => {
            const { error } = await supabase
                .from('student_detail')
                .delete()
                .eq('id', id)
            if (error) {
                seterror("Something went wrong while deleting data");
                console.log(error);
            } else {
                setstudentdata(studentdata.filter((item) => item.id !== id));
            }
        }
        fetchdelete();
    }

    return <>
        <Navi />
        {error && (
            <p style={{ color: "red", textAlign: "center" }}>
                {error}
            </p>
        )}

        <table cellPadding={10} style={{ margin: "20px auto" }}>
            <thead>
                <tr>
                    <th>ID</th>
                    <th>Name</th>
                    <th>Department</th>
                    <th>CGPA</th>
                    <th colSpan={2}>Action</th>
                </tr>
            </thead>

            <tbody  >
                {studentdata.map((item) => (
                    <tr key={item.id}>
                        <td>{item.id}</td>
                        <td>{item.Name}</td>
                        <td>{item.Department}</td>
                        <td>{item.CGPA}</td>
                        <td ><Link to={`/${item.id}`}><button className="updatebutton">EDIT</button></Link></td>
                        <td><button onClick={() => deletedata(item.id)} className="deletebutton">X</button></td>
                    </tr>
                ))}
            </tbody>
        </table>



    </>
}