import { members } from './data/members.js';
import ListeMembres from './components/ListeMembres';

export default function App() {
    return (
        <div>
            <ListeMembres members={members} />
        </div>
    );
}