import { FaSearch, FaUser, FaShoppingCart } from "react-icons/fa"



function Navbar() {
    return (
        <div className="navbar">
            <div className="navbar__s1">
                <h1 className="navbar__s1__title">Udemy</h1>
            </div>
            <div class="navbar__s2">
                <FaSearch size={20} color="black" />
                <input placeholder="Search for anything here. Tech, Business, Art..." />
            </div>
            <div className="navbar__s3">
                <p>Course</p>
                <div className="mylearning">
                    <p>My Learning</p>
                    <div class="mylearning__popup">
                        <p>You did not purchase anything yet</p>
                    </div>
                </div>
                <div className="icons">
                   <FaShoppingCart size={24} color="black"/>
                   <FaUser size={22} color="black"/>
                </div>

            </div>
        </div>
     
    )
}

export default Navbar