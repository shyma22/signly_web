import { Link } from "react-router-dom";


export default function Navbar() {
return (
<nav style={navStyle}>
<h2>Signly</h2>
<div>
<Link to="/">Home</Link> | {" "}
<Link to="/modules">Modules</Link> | {" "}
<Link to="/profile">Profile</Link> | {" "}
<Link to="/login">Login</Link>
</div>
</nav>
);
}


const navStyle = {
padding: "10px",
backgroundColor: "#5b5fc7",
color: "white",
display: "flex",
justifyContent: "space-between"
};