import { useState } from "react";


const pageStyle4 = { padding: "20px" };


export default function Quiz() {
const [result, setResult] = useState("");


return (
<div style={pageStyle4}>
<h2>Quiz</h2>
<p>Which letter is shown?</p>
<button onClick={() => setResult("Correct answer!")}>A</button>
<button onClick={() => setResult("Wrong answer")}>B</button>
<p>{result}</p>
</div>
);
}