import { useEffect, useState } from "react";
import Swal from "sweetalert2";




import { Level, type Tutor } from "../AdvisorPage";
import { Language } from "./TutorCreationComponent";
import TutorForm from "./tutorRequestForm";
import { DeleteTutor, FetchTutors, HandleApproveForTutor,HandleTerminateForTutor } from "../../Services/AuthServices";
import { useNavigate } from "react-router-dom";

const TutorTableHeader = [
  "Tutor ID",
  "Tutor Name",
  "Biography",
  "Languages",
  "Levels of Teaching",
  "Created At",
  "Approval Status",
  "Actions About",
  "is Deleted"
];

export default function TutorRequestTable() {
  const [tutors, setTutors] = useState<Tutor[]>([]);
 
  const navigate=useNavigate();
  const [selectedTutor, setSelectedTutor] = useState<Tutor | null>(null);
  const [showForm, setShowForm] = useState<boolean>(false);

  const fetchData = async () => {
    try {
      const resTutors = await FetchTutors();
     
      setTutors(resTutors?.data?.data || []);
   
    } catch (error) {
      console.error("Failed fetching tutor data", error);
      Swal.fire("Error", "Failed to fetch tutor data", "error");
    }
  };

  const handleDelete = async (tutorId: string) => {
    Swal.fire({
      title: "Confirm Delete",
      text: "Are you sure you want to delete this tutor?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Confirm",
      cancelButtonText: "Cancel",
      
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const response = await DeleteTutor(tutorId);
          if (response?.status === 200) {
            Swal.fire("Deleted!", "Tutor deleted successfully.", "success");
            fetchData();
          } else {
            Swal.fire("Failed", "Failed to delete tutor.", "error");
          }
        } catch {
          Swal.fire("Error", "Error deleting tutor.", "error");
        }
      }
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const HandleApprove=async (tutorid:string)=>{
        const reponse=await HandleApproveForTutor(tutorid);
        if(reponse?.status==200){
            Swal.fire({
                title:'Successfully Approved Tutor',
                text:'Tutor will be notified with the approval permission',
                icon:'success',
                iconColor:'var(--purple-lightest)'

            }).then(()=>{
                fetchData();
            })
        }else{
            Swal.fire({
                title:'Failed Process of Approval',
                text:'Approval Process is terminated ,Try Again',
                icon:'error',
                
            }).then(()=>{
                fetchData();
            })
        }
  }

  const HandleTerminate=async (tutorid:string)=>{
    const reponse=await HandleTerminateForTutor(tutorid);
    if(reponse?.status==200){
        Swal.fire({
            title:'Successfully Terminate Tutor',
            text:'Tutor will be notified with the Termination ',
            icon:'success',
            iconColor:'var(--purple-lightest)',
            
        }).then(()=>{
            fetchData();
        })
    }else{
        Swal.fire({
            title:'Failed Process of Termination',
            text:'Termination Process failed ,Try Again',
            icon:'error',
            
        }).then(()=>{
            fetchData();
        })
    }
}

  return (
    <div className="flex-row fullwidth gap dashed-container">
      <table>
        <thead>
          <tr>
            {TutorTableHeader.map((header, idx) => (
              <th key={idx}>{header}</th>
            ))}
            <th>Actions</th>
            <th>
              <span
                onClick={() => {
                  setSelectedTutor(null);
                  setShowForm(true);
                }}
                style={{
                  cursor: "pointer",
                  color: "#007bff",
                  fontSize: 18,
                  marginLeft: 10,
                }}
                title="Add Tutor"
              >
                <i className="fa fa-plus" aria-hidden="true"></i>
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {tutors.length === 0 ? (
            <tr>
              <td colSpan={TutorTableHeader.length + 2}>No tutor data found.</td>
            </tr>
          ) : (
            tutors.map((tutor) => (
              <tr key={tutor.tutorId} className={tutor.isDeleted?'deleted':''}>
                <td onClick={()=>navigate("/TeacherPage",{state:{tutorid:tutor.tutorId}})}>{tutor.tutorId}


                </td>
                <td>{tutor.user?.firstName + " " + tutor.user?.lastName}</td>
                <td>{tutor.biography}</td>
                <td>
                  {tutor?.languages || "N/A"}
                </td>
                <td>
                  {tutor?.levelsOfTeaching|| "N/A"}
                </td>
                <td>{new Date(tutor.createdAt).toLocaleString()}</td>
                <td>
                  <div
                    className={tutor.isApproved ? "status approved" : "status pending"}
                  >
                    {tutor.isApproved ? <>Approved <i className="fi fi-rr-checkbox"></i>  </> :<>"Pending <i className="fi fi-ts-pending"></i> </>}
                  </div>
                </td>
                {tutor.isApproved?(
 <td >
 <div className="button blackcolor status  terminate" onClick={()=>HandleTerminate(tutor.tutorId)}>Terminate Permisson</div>
 
 </td>
                ):(
                    <td >
                        <div className="button blackcolor status approved" onClick={()=>HandleApprove(tutor.tutorId)}>Approve Request <i className="fi fi-rc-check"></i></div>
                       </td>
                )}

<td >
                        <div className={`${tutor.isDeleted ? 'status-deleted' : ''} button blackcolor status`}
  >{tutor.isDeleted ? 'Deleted' : 'Active'}</div>
                       </td>

               
                <td className="flex-row">
                  <i
                    className="fi fi-tr-pen-field faicon"
                    style={{ cursor: "pointer" }}
                    onClick={() => {
                      setSelectedTutor(tutor);
                      setShowForm(true);
                    }}
                    title="Edit Tutor"
                  ></i>
                  <i
                    className="fi fi-tr-minus-circle faicon"
                    style={{ cursor: "pointer", marginLeft: 10 }}
                    onClick={() => handleDelete(tutor.tutorId)}
                    title="Delete Tutor"
                  ></i>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      <TutorForm
        show={showForm}
        onCancel={() => {
          setShowForm(false);
          fetchData();
        }}
        element={selectedTutor}
        languages={Language}
        levels={Level}
      />

      <div className="card-container" style={{ marginTop: 20 }}>
        <div className="card centered">
          <div className="card-icon">
            <i className="fi fi-tr-user"></i>
            <i className="fi fi-tr-graduation-cap"></i>
          </div>
          <div className="card-info centered">
            <h3>{tutors.length}</h3>
            <p className="centered">Tutors</p>
          </div>
        </div>
      </div>
    </div>
  );
}


