import Salut from "./components/Salut";
import Carte from "./components/Carte";
import FicheMembre from "./components/FicheMembre";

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

            <FicheMembre membre={
                {
                    prenom: "John", 
                    nom: "Doe", 
                    age: 30,
                    ville: "Paris",
                    email: "john.@doe.com"
                }
            } />

        </div>
    );
}