import c1 from "../assets/images/c1.jpg"
import c2 from "../assets/images/c2.jpg"
import c3 from "../assets/images/c3.jpg"
import c4 from "../assets/images/c4.jpg"


function Recommend() {

    return (
        <div class="recommended">
        <h1 class="recommended__title">Recommended for you</h1>
        <p>Pick the best fit</p>
        <div class="recommended__container">


            <div class="course-card">
                <img src={c1} alt="" />
                <h3>Python Masterclass 2025</h3>
                <p>Jai Ganesh</p>
                <p>4.9 ⭐⭐⭐⭐</p>
                <p> ₹999 <del>₹2999</del></p>
                <button class="buy-btn">Buy Now</button>
            </div>

            <div class="course-card">
                <img src={c2} alt="" />
                <h3>Basic to Advance Programing </h3>
                <p>Jai Ganesh</p>
                <p>3.9 ⭐⭐⭐</p>
                <p>₹1099 <del>₹3999</del></p>
                <button class="buy-btn">Buy Now</button>
            </div>

            <div class="course-card">
                <img src={c3} alt="" />
                <h3>Web Devlopment Bootcamp 2025</h3>
                <p>Jai Ganesh</p>
                <p>4.0 ⭐⭐⭐⭐</p>
                <p>₹1999 <del>₹4999</del></p>
                <button class="buy-btn">Buy Now</button>
            </div>

            <div class="course-card">
                <img src={c4} alt="" />
                <h3>Master UI&UX Designing with figma </h3>
                <p>Jai Ganesh</p>
                <p>3.3 ⭐⭐⭐</p>
                <p>₹599 <del>₹5999</del></p>
                <button class="buy-btn">Buy Now</button>
            </div>
        </div>
    </div>
         
    )

}
export default Recommend