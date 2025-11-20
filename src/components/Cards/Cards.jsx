import React, { useState } from 'react'
import './cards.css'

import foto1 from '../../assets/foto1.jpg'
import foto2 from '../../assets/foto2.jpg'
import foto3 from '../../assets/foto3.png'
import foto4 from '../../assets/foto4.jpg'



const posts = [
  {
    img: foto1,
    date: "19 de outubro, 2023",
    title: "Xbox: consoles ganham atualização com novos recursos"
  },
  {
    img: foto2,
    date: "4 de outubro, 2023",
    title: "Cyberpunk vai ganhar novo jogo"
  },
  {
    img: foto3,
    date: "27 de setembro, 2023",
    title: "Coringa pode aparecer em MultiVersus em breve"
  },
  {
    img: foto4,
    date: "30 de agosto, 2023",
    title: "EA Games confirma novo jogo e janela de lançamento"
  },
  {
    img: foto2,
    date: "30 de agosto, 2023",
    title: "EA Games confirma novo jogo e janela de lançamento"
  },
  {
    img: foto1,
    date: "30 de agosto, 2023",
    title: "EA Games confirma novo jogo e janela de lançamento"
  },
  
];


const Cards = () => {

    // quantidade inicial de cards exibidos
  const [visible, setVisible] = useState(4);

  const loadMore = () => {
    setVisible((prev) => prev + 4);
  };

  return (
    <div className='cards-container container'>
        <div className='cards-grid'>
            {posts.slice(0, visible).map((item, index) => (
                <div key={index} className={`card ${index === 3 ? "card-large" : ""}`} >
                    <img src={item.img} alt={item.title} />

                    <div className='card-info'>
                        <span>{item.date}</span>
                        <h3>{item.title}</h3>
                    </div>
                </div>
            ))}
        </div>

        {/* botao  */}
        <button className='load-more' onClick={loadMore}> 
            CARREGAR MAIS <i className="fa-solid fa-chevron-down"></i>
        </button>
    </div>
  );
};

export default Cards