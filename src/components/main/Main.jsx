import { useState } from "react";
import "./main.css";
import { AnimatePresence, motion } from "framer-motion";


const myProjects = [
  {
    projectTitle: "react project",
    category: ["react"],
    imgPath: "./images/1.jpg",
  },
  {
    projectTitle: "react & css project",
    category: ["react", "css"],
    imgPath: "./images/2.jpg",
  },
  { projectTitle: "css project", category: ["css"], imgPath: "./images/3.jpg" },
  {
    projectTitle: "react project",
    category: ["react"],
    imgPath: "./images/4.jpg",
  },
  { projectTitle: "css project", category: ["css"], imgPath: "./images/5.jpg" },

  {
    projectTitle: "javaScript project",
    category: ["js"],
    imgPath: "./images/6.jpg",
  },
  {
    projectTitle: "node project",
    category: ["node"],
    imgPath: "./images/7.jpg",
  },
  {
    projectTitle: "node project",
    category: ["node"],
    imgPath: "./images/8.jpg",
  },
  {
    projectTitle: "javaScript project",
    category: ["js"],
    imgPath: "./images/9.jpg",
  },
];



function Main() {


const handleClick = (typeOfProject) => {
  setActive(typeOfProject);

  if (typeOfProject === "all") {
    setArr(myProjects);
    return;
  }

  const newArr = myProjects.filter((item) =>
    item.category.includes(typeOfProject)
  );

  setArr(newArr);
};
  const [active, setActive] = useState("all");
  const [arr, setArr] = useState(myProjects);
  return (
    <main className="flex">
      <section className="left-section flex">
        
        <button
          onClick={() => {
            handleClick('all')
          }}
          className={active === "all" ? "active" : null}
        >
          All Projects
        </button>
        <button
          onClick={() => {
            handleClick('css')
          }}
          className={active === "css" ? "active" : null}
        >
          HTML & CSS
        </button>
        <button
          onClick={() => {
            handleClick('js')
          }}
          className={active === "js" ? "active" : null}
        >
          JavaScript Projects
        </button>
        <button
          onClick={() => {
            handleClick('node')
          }}
          className={active === "node" ? "active" : null}
        >
          Node & Express
        </button>
        <button
          onClick={() => {
            handleClick('react')
          }}
          className={active === "react" ? "active" : null}
        >
          React & MUI
        </button>



       
      </section>

      <section className="right-section flex">


          <AnimatePresence>
            {arr.map((item) => {
          return (
            <motion.article
            layout
            initial={{transform:'scale(0)'}}
            animate={{transform:'scale(1)'}}
            transition={{type:'spring',damping:8,stiffness:100}}
            
            key={item.imgPath} className="card">
              <img width={266} src={item.imgPath} alt="" />
              <div className="box" style={{ width: "266px" }}>
                <h1 className="title">{item.projectTitle}</h1>
                <p className="sub-title">
                  Lorem ipsum, dolor sit amet consectetur adipisicing elit.
                  Minus eius iusto voluptatibus fugiat magni vero tenetur.
                </p>
                <div className="flex icons">
                  <div className="flex" style={{ gap: "14px" }}>
                    <div className="icon-link"></div>
                    <div className="icon-github"></div>
                  </div>
                  <a href="" className="link flex">
                    more{" "}
                    <span
                      style={{ alignSelf: "end" }}
                      className="icon-arrow-right"
                    ></span>
                  </a>
                </div>
              </div>
            </motion.article>
          );
        })}
          </AnimatePresence>

        
      </section>
    </main>
  );
}

export default Main;
