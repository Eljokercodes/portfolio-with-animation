import { useEffect, useState } from "react"
import Contact from "./components/contact/Contact"
import Footer from "./components/footer/Footer"
import Header from "./components/header/Header"
import Hero from "./components/hero/Hero"
import Main from "./components/main/Main"


function App() {
  
  const [scroll, setScroll] = useState(false);
  useEffect(() => window.addEventListener('scroll',() => { 
    { if(window.scrollY >300){
    setScroll(true)
  } else{
    setScroll(false)
  }}
   }),[])
  return (
    <div className="container" id="up">
      <Header/>
      
      <Hero/>
      <div className="divider"/>
      <Main/>
      <div className="divider"/>
      <Contact/>
      <div className="divider"/>
      <Footer/>

      <a style={{opacity: scroll ? 1 :0 ,transition:'0.7s'}} href="#up">
        <button className="icon-cheveron-up srollTop"></button>
      </a>
    </div>
  )
}

export default App