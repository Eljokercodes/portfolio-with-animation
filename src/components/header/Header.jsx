import { useEffect, useState } from 'react'
import './header.css'

function Header() {
    const [mode, setmode] = useState(localStorage.getItem('currentMode')===null ? 'light' :localStorage.getItem('currentMode'));
    useEffect(() => {
        if(mode ==='light'){
            document.body.classList.remove('dark');
            document.body.classList.add('light')
        }else{
            document.body.classList.remove('light');
            document.body.classList.add('dark')
        }
    }, [mode]);
    const [showModel,setshowModel] =useState(false)
  return (
    <header className='flex'>
        <button onClick={() => { setshowModel(true) }} className='menu icon-menu flex'></button>
        <div/>
        <nav>
            <ul className='flex'>
                <li><a href="">About</a></li>
                <li><a href="">Articles</a></li>
                <li><a href="">Projects</a></li>
                <li><a href="">Speaking</a></li>
                <li><a href="">Contact</a></li>
            </ul>
        </nav>

        <button onClick={() => { 
            localStorage.setItem('currentMode' , mode ==='dark' ? 'light':'dark');
            setmode(localStorage.getItem('currentMode'))
         }} className='mode flex'>
            {mode==='dark' ? <span className="icon-moon-o"></span>:<span className="icon-sun"></span>}
        </button>




   {showModel && (
     <div className="fixed">
        
            <ul className="model">
                <li>
                    <button className='icon-cancel' onClick={() => { setshowModel(false) }}/>
                </li>
                <li><a href="">About</a></li>
                <li><a href="">Articles</a></li>
                <li><a href="">Projects</a></li>
                <li><a href="">Speaking</a></li>
                <li><a href="">Uses</a></li>
            </ul>
        
    </div>
   )}







    </header>
  )
}

export default Header