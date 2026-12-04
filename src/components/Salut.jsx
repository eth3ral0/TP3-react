export default function Salut({ prenom, nom, ville }) {
    return (
        ville
        ? <p>Bonjour {prenom} {nom} de {ville} !</p>
        : <p>Bonjour {prenom} {nom} ! Bienvenue au ReactCamp !</p>
    );
}
