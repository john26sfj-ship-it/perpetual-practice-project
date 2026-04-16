import { useEffect, useState } from "react";
import { useNameContext } from "../state/NameContext"

export default function GetAvatar() {
    const { name } = useNameContext();
    const apiUrl = `https://api.dicebear.com/9.x/pixel-art/svg?seed=${name}`;
    const [avatar, setAvatar] = useState();

    useEffect(() => {
        const getData = async () => {
            const response = await fetch(`${apiUrl}`);
            const avatarText = await response.text();
            setAvatar(avatarText);
        }
        getData();
    },[name]);

    return (
        <img
         src={`data:image/svg+xml;utf8,${encodeURIComponent(avatar)}`}
         alt="Personal pixel avatar."
         className="avatar"
         />
    )
}