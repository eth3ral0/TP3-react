import Salut from "./components/Salut";

export default function App() {
    return(
        <div>
            <Salut prenom={"John"} nom={"Doe"} ville={"Paris"} />
            <Salut prenom={"Jane"} nom={"Doe"}/>
        </div>
    );
}