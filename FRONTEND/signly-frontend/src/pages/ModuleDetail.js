import { useParams, Link } from "react-router-dom";


const pageStyle3 = { padding: "20px" };


export default function ModuleDetail() {
const { name } = useParams();


return (
<div style={pageStyle3}>
<h2>{name.toUpperCase()} Module</h2>
<p>Sample sign language content</p>
<video width="300" controls>
<source src="sample.mp4" type="video/mp4" />
</video>
<br />
<Link to="/quiz">Take Quiz</Link>
</div>
);
}