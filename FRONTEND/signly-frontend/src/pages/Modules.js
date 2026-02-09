import { Link } from "react-router-dom";


const pageStyle2 = { padding: "20px" };


export default function Modules() {
const modules = ["Alphabets", "Numbers", "Common Words"];


return (
<div style={pageStyle2}>
<h2>Learning Modules</h2>
<ul>
{modules.map((m) => (
<li key={m}>
<Link to={`/modules/${m.toLowerCase()}`}>{m}</Link>
</li>
))}
</ul>
</div>
);
}