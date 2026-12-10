import ModelViewer from "../components/Model-viewer.jsx";
import Nav from "../components/Nav.jsx";

export default function Object2() {
  return (
    <main className="object-page">
      <div className="object-page__top">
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

      <header className="object-page__header">
        <h1>OBJECT 2 // LUMEN</h1>
        <Nav inline />
      </header>

      <section className="object-page__viewer" aria-label="Explore Object 2 in 3D">
  <ModelViewer
    src={`${import.meta.env.BASE_URL}models/object2.glb`}
    height="min(68vh, 680px)"
  />
</section>

      <aside className="object-page__description">
        <div>
           <h2>A self-guided intravaginal device for cervical cancer screening</h2>
                  <p>
                    A soft, comfortable device that gently collects the cells your cervix naturally sheds and reads their 
                    metabolic glow, replacing the speculum and the stained slide. It is designed so that screening feels 
                    less like an examination you endure and more like a check-in you take part in.
                   <br />
                   <br />
                  Typically cervical cancer is detected through a Pap smear, which involves a healthcare provider inserting a speculum into the vagina to visualize the cervix. 
                  Many women find the experience uncomfortable or distressing. The design that shaped modern gynaecology is the Sims speculum, 
                  developed in 1845 in Montgomery, Alabama. Modelled on a bent spoon, it was first used in experimental surgeries 
                  Sims performed without anaesthesia on enslaved women, including Lucy, Anarcha, and Betsey. Anarcha endured 
                  thirty operations before one succeeded. None of the women could consent, since only their owners' permission 
                  was required. The tool at the centre of routine gynaecological care is a direct inheritance of that violence, 
                  and Sims's title as the "father of gynaecology" remains contested.This object provides a comfortable experience for a very neccesary test, one that is removed from a history of violence
                  and exploitation. 
                  </p>
        </div>
      </aside>

      <div className="object-page__bottom">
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
    </main>
  );
}
