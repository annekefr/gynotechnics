import { useEffect, useRef, useState } from "react";
import Nav from "../components/Nav.jsx";

export default function Object1() {
    const [selectedImage, setSelectedImage] = useState(null);
    const triggerRef = useRef(null);
    const closeButtonRef = useRef(null);

    useEffect(() => {
        if (!selectedImage) return;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        closeButtonRef.current?.focus();

        function handleKeyDown(event) {
            if (event.key === "Escape") setSelectedImage(null);
        }

        document.addEventListener("keydown", handleKeyDown);
        return () => {
            document.body.style.overflow = previousOverflow;
            document.removeEventListener("keydown", handleKeyDown);
            triggerRef.current?.focus();
        };
    }, [selectedImage]);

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
                <h1>OBJECT 1 // Ovi-ten</h1>
                <Nav inline />
              </header>
        
              <section className="image-gallery" aria-label="Object 1 images">
                <button
                  ref={triggerRef}
                  className="image-gallery__trigger"
                  type="button"
                  onClick={() => setSelectedImage({
                    src: "/visuals/images/object1.jpeg",
                    alt: "Object 1 image"
                  })}
                  aria-label="Enlarge the Object 1 image"
                >
                  <img
                    src="/visuals/images/object1.jpeg"
                
                  />
                  <span className="image-gallery__hint">Click to enlarge</span>
                </button>
              </section>
        
              <aside className="object-page__description">
                <div>
                  <h2>Mesenchymal Stem Cell Therapy</h2>
                  <p>
                    A small, once-daily capsule that carries the soothing signals released by mesenchymal stem cells 
                    (the "secretome"), including interleukin-10 (IL-10), an anti-inflammatory messenger that is lower 
                    in women with PCOS. It is designed to work as quietly as the cells themselves do, calming the ovary's 
                    environment rather than overriding the body's hormones as typical PCOS treatment does.
                   <br />
                   <br />
                  PCOS involves a loop in which chronic low-grade inflammation, excess androgen production, and metabolic 
                  disruption feed one another. The pill is meant to interrupt that loop at its source. In the research, 
                  IL-10 and the stem cell secretome;
                  Reduced the inflammatory signals (IL-1β, TNF-α, IL-6) that push ovarian cells toward making androgens.
                  Turned down key androgen-producing genes (CYP17A1 and DENND1A) and lowered testosterone output in 
                  lab-grown cells, including theca cells from women with PCOS.
                  </p>
                
                </div>
            
              </aside>

              {selectedImage && (
                <div
                  className="image-modal"
                  role="dialog"
                  aria-modal="true"
                  aria-label="Expanded Object 1 image"
                  onClick={() => setSelectedImage(null)}
                >
                  <button
                    ref={closeButtonRef}
                    className="image-modal__close"
                    type="button"
                    aria-label="Close image"
                    onClick={() => setSelectedImage(null)}
                  >
                    ×
                  </button>
                  <img
                    className="image-modal__image"
                    src={selectedImage.src}
                    alt={selectedImage.alt}
                    onClick={(event) => event.stopPropagation()}
                  />
                  <p className="image-modal__caption">{selectedImage.alt}</p>
                </div>
              )}
        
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
