import { useEffect, useState } from "react";
import { FetchTutors, FetchTutorsForStudent } from "../../Services/AuthServices";
import { RollbackOutlined } from "@ant-design/icons";
import { Role } from "../../data/interfaces";

export default function YourTutorsCard() {
    const [tutors, setTutors] = useState<any[]>([]);
    const [showAll, setShowAll] = useState(false);
    const [showAll2, setShowAll2] = useState(false);
    const[tutorsforstudent,settutorsforstudent]=useState<any[]>([]);
    const ui=localStorage.getItem("ui");
    const HandleInitialization = async () => {
        const data = await FetchTutors();
        if(ui!=null){
            const role=localStorage.getItem("role");
            if(role==Role.Student.toString()){
                const data2=await FetchTutorsForStudent(ui);
                settutorsforstudent(data2?.data.data);
            }
        }
        
        setTutors(data?.data?.data || []);
    };

    useEffect(() => {
        HandleInitialization();
    }, []);

    const visibleTutors = showAll ? tutors : tutors.slice(0, 5);
    const visibleStudentTutors=showAll2?tutorsforstudent:tutorsforstudent?.slice(0,2);
    return (
        <div className="card width25vw flex-col gap"  >
            <div className="fullwidth gap flex-row" style={{ justifyContent: 'space-between' }}>
                <p className="whitetext">Your Mentor</p>
                <i className="fi fi-br-menu-dots whitetext icon"></i>
            </div>

            {tutors && tutors.length > 0 ? (
                <>
                    {visibleTutors.map((tutor) => (
                        <div key={tutor.user?.Id} className="card-black flex-row fullwidth normalfont" style={{ justifyContent: 'space-between',fontSize:'12px' }}>
                            <div className="grouped flex-row gap">
                                <div className="avatar " style={{width:'100px'}} ></div>
                                <div className="flex-col">
                                    <p className="whitetext">{tutor.user?.firstName}</p>
                                    <p className="graytext">Tutor</p>
                                </div>
                            </div>
                            <div className="grouped flex-row gap centered">
                                <i className="fi fi-ts-follow purple-text icon"></i>
                                <p className="purple-text">Follow</p>
                            </div>
                        </div>
                    ))}

                    {tutors.length > 5 && (
                        <div className="centered" style={{ marginTop: "10px" }}>
                            <button 
                                className="  button purple-text " 
                                onClick={() => setShowAll(!showAll)}
                                
                            >
                                {showAll ? "Show Less" : "View All"}
                            </button>
                        </div>
                    )}


{tutorsforstudent && tutorsforstudent.length > 0 ? (
    tutorsforstudent.map((tutor) => (
        <div key={tutor.user?.Id} className="card-black flex-row fullwidth normalfont" style={{ justifyContent: 'space-between', fontSize: '12px' }}>
            <div className="grouped flex-row gap">
                <div className="avatar" style={{ width: '100px' }}></div>
                <div className="flex-col">
                    <p className="whitetext">{tutor.user?.firstName}</p>
                    <p className="graytext">Tutor</p>
                </div>
            </div>
            <div className="grouped flex-row gap centered">
                <i className="fi fi-ts-follow purple-text icon"></i>
                <p className="purple-text">Follow</p>
            </div>
        </div>
    ))
) : (
    <></>
)}
                </>
            ) : (
                <div className="card-black flex-row fullwidth normalfont smallfont " style={{ justifyContent: 'space-between' }}>
                    <div className="grouped flex-row gap">
                        <div className="avatar"></div>
                        <div className="flex-col">
                            <p className="whitetext">Nour Hammoud</p>
                            <p className="graytext">Tutor</p>
                        </div>
                    </div>
                    <div className="grouped flex-row gap centered">
                        <i className="fi fi-ts-follow purple-text icon"></i>
                        <p className="purple-text">Follow</p>
                    </div>
                </div>
            )}
        </div>
    );
}
