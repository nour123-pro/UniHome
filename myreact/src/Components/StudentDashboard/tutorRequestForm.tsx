import { useRef, type FormEventHandler } from "react";
import Swal from "sweetalert2";

import { SaveTutor } from "../../Services/AuthServices";
import type { User } from "../../data/interfaces";
import { type Tutor, Level } from "../AdvisorPage";
import type { Language } from "./TutorCreationComponent";


export default function TutorForm({
  show,
  onCancel,
  element,
  users,
  languages,
  levels,
}: {
  show: boolean;
  onCancel: () => void;
  element?: Tutor;
  users: User[];
  languages: Language;
  levels: Level;
}) {
  const formRef = useRef<HTMLFormElement>(null);

  const handleSubmit: FormEventHandler = async (e) => {
    e.preventDefault();
    if (formRef.current) {
      const formData = new FormData(formRef.current);

      const selectedLanguageIds = formData.getAll("languageIds") as string[];
      const selectedLevelIds = formData.getAll("levelIds") as string[];

      const payload = element?.tutorId
        ? {
            Id: element.tutorId,
            userId: element.userId,
            biography: formData.get("biography") as string,
            linkedinLink: formData.get("linkedinLink") as string,
            portfolioLink: formData.get("portfolioLink") as string,
            languageIds: selectedLanguageIds,
            levelIds: selectedLevelIds,
          }
        : {
            userId: formData.get("userId") as string,
            biography: formData.get("biography") as string,
            linkedinLink: formData.get("linkedinLink") as string,
            portfolioLink: formData.get("portfolioLink") as string,
            languageIds: selectedLanguageIds,
            levelIds: selectedLevelIds,
          };

      const response = await SaveTutor(payload);

      if (response?.status === 200) {
        Swal.fire({
          title: "Success",
          text: "Tutor saved successfully",
          icon: "success",
          confirmButtonText: "OK",
        }).then(() => onCancel());
      } else {
        Swal.fire({
          title: "Error",
          text: "Failed to save tutor",
          icon: "error",
          confirmButtonText: "OK",
        });
      }
    }
  };

  return show ? (
    <div className="modal-overlay">
      <div className="modal-container">
        <span className="Title">{element ? "Edit Tutor" : "Add New Tutor"}</span>
        <span onClick={onCancel} className="close-button">✕</span>

        <form ref={formRef} onSubmit={handleSubmit} className="form-layout">
          {/* userId selection (only for create) */}
          {!element && (
            <select name="userId" required className="form-input">
              <option value="" disabled>Select User</option>
              {users.map((u) => (
                <option key={u.id} value={u.id}>
                  {u.firstName} {u.lastName}
                </option>
              ))}
            </select>
          )}

          {/* Biography */}
          <textarea
            name="biography"
            required
            placeholder="Biography"
            className="form-input"
            defaultValue={element?.biography}
          />

          {/* LinkedIn */}
          <input
            type="url"
            name="linkedinLink"
            placeholder="LinkedIn Link (optional)"
            className="form-input"
            defaultValue={element?.linkedinLink}
          />

          {/* Portfolio */}
          <input
            type="url"
            name="portfolioLink"
            placeholder="Portfolio Link (optional)"
            className="form-input"
            defaultValue={element?.portfolioLink}
          />

          {/* Languages multi-select */}
          <select
            name="languageIds"
            multiple
            className="form-input"
            defaultValue={element?.languages?.map(l => l)}
          >
            {Object.values(languages).map((lang) => (
              <option key={lang} value={lang}>
                {lang}
              </option>
            ))}
          </select>

          {/* Levels of Teaching multi-select */}
          <select
            name="levelIds"
            multiple
            className="form-input"
            //defaultValue={element?.levelsOfTeaching?.map((level: { level: any; }) => level)}
          >
            {Object.values(Level).map((level) => (
              <option key={level} value={level}>
                {level}
              </option>
            ))}
          </select>

          <button type="submit" className="form-button">Save</button>
        </form>
      </div>
    </div>
  ) : null;
}
