const Navbar = () => {
return(
    <nav className="top-0 flex justify-between items-center z-1000 backdrop-blur-10px">
        <div>Abhinav</div>
        <div>
            <span></span>
            <span></span>
            <span></span>
            <span></span>
        </div>
        <ul id="navlinks">
            <li><a href="#">Home</a></li>
            <li><a href="#">Projects</a></li>
            <li><a href="#">Blog</a></li>
            <li><a href="#">Contact</a></li>
        </ul>
    </nav>
)
}
export default Navbar;