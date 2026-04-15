import { useNameContext } from "../state/NameContext";

import "../App.css"

export default function GetAvatar() {
    const {name} = useNameContext();
    const apiUrl = "https://api.dicebear.com/9.x/pixel-art/svg";

    return (
        <img src={`${apiUrl}?seed=${name}`} alt="avatar" className="avatar" />
    );
}