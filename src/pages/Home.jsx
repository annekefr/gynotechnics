import { Link } from "react-router-dom";
import Nav from "../components/Nav.jsx";

export default function Home() {
  return (
      <div className="home">
        <div className="home-top">
        <div className="marquee">
          <div className="marquee__item">
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
          </div>
          <div className="marquee__item">
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
          </div>
        </div>
        </div>

      {/* Image of the project */}
      <div className="home-left">
        <img src= {'${import.meta.env.BASE_URL}visuals/images/speculativeDesignCollage.png'} alt="homepage" />
      </div>

      {/* Nav Bar */}

      <div className="home-right-bottom">
        <h2>Objects</h2>
        <Nav inline />
      </div>

    {/* Artist statement and sources link */}

      <div className="home-right-top">
        <div className="statement">
        <h2> * Artist Statement *</h2>
        <p> <i>Imaginations of Gynotechnics</i> seeks to create a world in which technology becomes fertile ground for medical exploration of feminine reproductive treatments. 
          Each speculative object is rooted in current experimental research, in an attempt to situate these technologies as real world possibilities, 
          rather than abstract suppositions. Drawing upon Francesca Bray’s concept of <i>Gynotechnics</i> as a “technical system that produces ideas about women”, 
          the <i>Imaginations of Gynotechnics</i> utilizes play to imagine how reproductive technologies might reshape those ideas and introduce new possibilities of
           care. 
           <br />
           <br />
          The project sits within material feminist discourse that asks how bodies and technologies shape one another. Donna Haraway in her <i>Cyborg Manifesto</i> 
               writes that “associated medical practices are rich exemplars of the privilege of coding and recognition systems as objects of knowledge, as constructions 
           of bodily reality for us” Currently much of women's health practices are underdeveloped/under-researched, whilst predominantly focused on fertility and reproduction. 
           The objects in this collection focus on removing the female body from the context of its reproductive purposes and instead proposing a system of care rooted in the living bodily experience. 
          <br />
          <br />
           Furthermore, Imaginations of Gynotechnics indulges in Haraway’s notion of irony by ravishing in playful design. 
           Each object is designed with the intent to embrace frivolity and keeps in the spirit of “humour and serious play” 
           through shape, colour, and form. Each object seeks to ground itself in the betterment of women's healthcare whilst 
           challenging ideas on how that care should look. Medical devices for women's bodies have long been shaped by sterility, 
           discomfort, and an assumption that patients should endure, rather than enjoy or feel at ease with, their own care. 
           By introducing play into this context, the objects invite curiosity, lower the barriers of embarrassment and fear that 
           often surround these examinations, and suggest that comfort and delight are legitimate design goals rather than distractions 
           from medical efficacy.
        </p>
    

        <div className="sources-link">
          <Link to="/sources">sources</Link>
        </div>
        </div>
      </div>


      {/* Marquee at the bottom of the page */}

      <div className="home-bottom">
         <div className="marquee">
          <div className="marquee__item">
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
          </div>
          <div className="marquee__item">
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
            / Imaginations of Gynotechnics  /
          </div>
        </div>
        </div>

      </div>

  );
}
