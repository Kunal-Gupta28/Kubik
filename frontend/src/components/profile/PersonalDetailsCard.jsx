import { User } from "lucide-react";
import EditableCard from "./EditableCard";
import FieldCaption from "./FieldCaption";
import { EDIT_INPUT } from "./editInput";

// Name + phone card, identical for riders and captains apart from two labels
const PersonalDetailsCard = ({ title, phoneLabel, fullname, formData, onChange, ...cardProps }) => (
  <EditableCard icon={User} title={title} {...cardProps}>
    <div>
      <FieldCaption>Full Name</FieldCaption>
      {cardProps.editing ? (
        <div className="flex gap-2 mt-1">
          <input
            type="text"
            name="firstname"
            value={formData.firstname}
            onChange={onChange}
            className={`w-full px-3 py-2 ${EDIT_INPUT}`}
            placeholder="First Name"
          />
          <input
            type="text"
            name="lastname"
            value={formData.lastname}
            onChange={onChange}
            className={`w-full px-3 py-2 ${EDIT_INPUT}`}
            placeholder="Last Name"
          />
        </div>
      ) : (
        <p className="font-semibold mt-0.5">{fullname?.firstname} {fullname?.lastname}</p>
      )}
    </div>

    <div>
      <FieldCaption>{phoneLabel}</FieldCaption>
      {cardProps.editing ? (
        <input
          type="text"
          name="phone"
          value={formData.phone}
          onChange={onChange}
          className={`w-full mt-1 px-3 py-2 ${EDIT_INPUT}`}
        />
      ) : (
        <p className="font-semibold mt-0.5">{formData.phone}</p>
      )}
    </div>
  </EditableCard>
);

export default PersonalDetailsCard;
