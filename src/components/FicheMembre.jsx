import InfosPersonnelles from "./InfosPersonnelles";
import Avatar from "./Avatar";

export default function FicheMembre({ membre }) {
    return (
        <div>
            <InfosPersonnelles {...membre} />
            <Avatar {...membre} />
        </div>
    )
}