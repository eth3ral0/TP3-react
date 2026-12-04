import Salut from "./components/Salut";
import Carte from "./components/Carte";

export default function App({}) {
    return(
        <div>
            <Salut prenom={"John"} nom={"Doe"} ville={"Paris"} />
            <Salut prenom={"Jane"} nom={"Doe"}/>

            <Carte className={"carte-sombre"}>
                <Salut prenom={"John"} nom={"Doe"} ville={"Paris"} />
                <Salut prenom={"Jane"} nom={"Doe"}/>
                <Salut prenom={"John"} nom={"Doe"} ville={"Paris"} />
            </Carte>

        </div>
    );
}