import Carte from './Carte';
import Salut from './Salut';
import Avatar from './Avatar';

export default function ListeMembres({ members }) {
    return (
        <div className="liste-membres">
            {members.map((membre) => (
                <Carte key={membre.id}>
                    <div className="membre-header">
                        <Salut prenom={membre.prenom} nom={membre.nom} ville={membre.ville}/>
                        <Avatar prenom={membre.prenom} avatar={membre.avatar}/>
                    </div>
                    <div className="membre-info">
                        <p>{membre.age} ans</p>
                        <p>{membre.ville}</p>
                        <p>{membre.email}</p>
                    </div>
                </Carte>
            ))}
        </div>
    );
}