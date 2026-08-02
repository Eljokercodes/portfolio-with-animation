import "./contact.css";
import { useForm, ValidationError } from "@formspree/react";
import Lottie from "react-lottie-player";
import doneAnimation from "../../animation/Done.json";
import contactAnimation from "../../animation/Email.json";

function Contact() {
  const [state, handleSubmit] = useForm("mojgodyb");
  return (
    <section className="contact-us">
      <h1 className="title">
        <span className="icon-envelope"> </span>
        Contact us
      </h1>
      <p className="sub-title">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro, nulla.
        Hic omnis mollitia ea possimus deserunt?
      </p>

      <div className="flex" style={{ justifyContent: "space-between" }}>
        <form onSubmit={handleSubmit}>
          <div className="flex">
            <label htmlFor="email">Email Address</label>
            <input
              autoComplete="off"
              required
              type="email"
              name="email"
              id="email"
            />
            <ValidationError
              prefix="Email"
              field="email"
              errors={state.errors}
            />
          </div>

          <div className="flex" style={{ marginTop: "24px" }}>
            <label htmlFor="message">Your message:</label>
            <textarea required name="message" id="message"></textarea>
            <ValidationError
              prefix="Message"
              field="message"
              errors={state.errors}
            />
          </div>

          <button type="submit" disabled={state.submitting} className="submit">
            {state.submitting ? "submiting..." : "submit"}
          </button>

          {state.succeeded && (
            <p className="flex" style={{ fontSize: "18px", marginTop: "1.7rem" }}>
              <Lottie
                play
                loop={false}
                animationData={doneAnimation}
                style={{ width: 37, height: 37 }}
              />
              Your message has been sent successfully
            </p>
          )}
        </form>
        <div className="animation">
          <Lottie
          className="contact-animation"
                play
                animationData={contactAnimation}
                style={{ height: 300 }}
              />
        </div>
      </div>
    </section>
  );
}

export default Contact;
