import React, { useEffect, useRef, useState } from 'react'
import './footer.css'


const Footer = () => {

    const [selectedLang, setSelectedLang] = useState("PT-BR");
    const [open, setOpen] = useState(false);

    const menuRef = useRef(null);

    // fecha quando clicar fora
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

//   arrays idiomas

  const languages = ["PT-BR", "EN-US", "ES", "FR"];

  
  return (
    <footer className='footer'>
        <hr />

        <div className='idioma-wrapper container' ref={menuRef}>
        <button className='idioma' onClick={()=>setOpen(!open)} > 
            {selectedLang} <i className="fa-solid fa-chevron-down"></i>
        </button>

        {open && (
            <div className="idioma-menu">
              {languages.map((lang) => (
                <div
                  key={lang}
                  className="idioma-item"
                  onClick={() => {
                    setSelectedLang(lang);
                    setOpen(false);
                  }}
                >
                  {lang}
                </div>
              ))}
            </div>
          )}
        

        <div className='links'>
            <a href="#">Sobre</a>
            <a href="#">Termos de Serviço</a>
            <a href="#">Política de privacidade</a>
        </div>

        </div>
    </footer>
  )
}

export default Footer