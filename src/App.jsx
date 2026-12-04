import Salut from "./components/Salut";

const param = {
  prenom: "John",
  nom: "Doe",
  ville: "Paris"
};

export default function App() {
    const { prenom, nom, ville } = param;
    return (
        <div>
            <Salut prenom={prenom} nom={nom} ville={ville} />
            <Salut prenom={prenom} nom={nom} ville={ville} />
        </div>
    );
}