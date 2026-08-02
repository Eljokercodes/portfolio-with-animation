import "./hero.css";
import Lottie from "react-lottie-player";
import devAnimation from "../../animation/Programming Computer.json";


function Hero() {
  return (
    <section className="hero flex">
      <div className="left-section">
        <div className="parent-avatar flex">
          <img src="public/500603314850191192.jpg" alt="" className="avatar" />
          <div className="icon-verified"></div>
        </div>

        <h1 className="title">
          Software designer,founder,and amateur astronaut{" "}
        </h1>
        <p className="sub-title">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam
          officiis voluptatum eius, velit sit id, debitis nisi quae, quibusdam
          minus dolorem culpa? Ipsam, aut dolores reprehenderit consectetur id
          ab rerum quod, nihil nam explicabo nemo incidunt accusamus, suscipit
          ducimus a.
        </p>
        <div className="all-icons flex">
          <div className="icon icon-x"></div>
          <div className="icon icon-instagram"></div>
          <div className="icon icon-github"></div>
          <div className="icon icon-linkedin"></div>
        </div>
      </div>

      <div className="right-section animation">
         <Lottie
                  className="dev-animation"
                        play
                        animationData={devAnimation}
                      />
      </div>
    </section>
  );
}

export default Hero;
