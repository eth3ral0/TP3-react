export default function Avatar(
    {prenom, 
    avatar = prenom?.charAt(0).toUpperCase() || '⛔'
    }) {
    return (
        <div className={"avatar"}>
            {avatar}
        </div>
    )
}