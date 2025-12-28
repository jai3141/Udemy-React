import c21 from "../assets/images/c2-1.jpg"
import c22 from "../assets/images/c2-2.jpg"
import c23 from "../assets/images/c2-3.jpg"
import c24 from "../assets/images/c2-4.jpg"
import c25 from "../assets/images/c2-5.jpg"
import c26 from "../assets/images/c2-6.jpg"
import c27 from "../assets/images/c2-7.jpg"
import c28 from "../assets/images/c2-8.jpg"


function Popular() {

    return (
        <div className="popular">
            <h1 className="popular__title">Most Popular</h1>
            <p className="subtitle">Pick the best fit</p>
            <div className="popular__container">
                <div className="course-card">
                    <img src={c21} alt="" />
                        <h3>Web Designing 2025</h3>
                        <p>Jai Ganesh</p>
                        <p>4.9 ⭐⭐⭐⭐</p>
                        <p> ₹999 <del>₹2999</del></p>
                        <button className="buy-btn">Buy Now</button>
                </div>

                <div className="course-card">
                    <img src={c22} alt="" />
                        <h3>JavaScript Programing </h3>
                        <p>Jai Ganesh</p>
                        <p>3.9 ⭐⭐⭐</p>
                        <p>₹1099 <del>₹3999</del></p>
                        <button className="buy-btn">Buy Now</button>
                </div>

                <div className="course-card">
                    <img src={c23} alt="" />
                        <h3>Artificial Intelligence</h3>
                        <p>Jai Ganesh</p>
                        <p>4.0 ⭐⭐⭐⭐</p>
                        <p>₹1999 <del>₹4999</del></p>
                        <button className="buy-btn">Buy Now</button>
                </div>

                <div className="course-card">
                    <img src={c24} alt="" />
                        <h3>HTML & CSS </h3>
                        <p>Jai Ganesh</p>
                        <p>3.3 ⭐⭐⭐</p>
                        <p>₹599 <del>₹999</del></p>
                        <button className="buy-btn">Buy Now</button>
                </div>
                <div className="course-card">
                    <img src={c25} alt="" />
                        <h3>GitHuB Use </h3>
                        <p>Jai Ganesh</p>
                        <p>3.3 ⭐⭐⭐</p>
                        <p>₹499 <del>₹999</del></p>
                        <button className="buy-btn">Buy Now</button>
                </div>
                <div className="course-card">
                    <img src={c26} alt="" />
                        <h3>prompt engineering 2025</h3>
                        <p>Jai Ganesh</p>
                        <p>3.3 ⭐⭐⭐</p>
                        <p>₹599 <del>₹1499</del></p>
                        <button className="buy-btn">Buy Now</button>
                </div>
                <div className="course-card">
                    <img src={c27} alt="" />
                        <h3>Data Science </h3>
                        <p>Jai Ganesh</p>
                        <p>3.3 ⭐⭐⭐</p>
                        <p>₹4999<del>₹9999</del></p>
                        <button className="buy-btn">Buy Now</button>
                </div>
                <div className="course-card">
                    <img src={c28} alt="" />
                        <h3>Full Stack Devlopment </h3>
                        <p>Jai Ganesh</p>
                        <p>3.3 ⭐⭐⭐</p>
                        <p>₹1999 <del>₹4599</del></p>
                        <button className="buy-btn">Buy Now</button>
                </div>


            </div>

        </div>
    )

}
export default Popular