import { useEffect, useRef, useState } from "react";
import Nav from "../components/Nav.jsx";
import pills from "../../visuals/images/object3.jpeg";

export default function Object3() {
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
                <h1>OBJECT 3 // HUSH</h1>
                <Nav inline />
              </header>
        
              <section className="image-gallery" aria-label="Object 3 images">
                <button
                  ref={triggerRef}
                  className="image-gallery__trigger"
                  type="button"
                  onClick={() => setSelectedImage({
                    src: pills,
        
                  })}
                  aria-label="Enlarge the Object 3 image"
                >
                  <img
                    src={pills}
                
                  />
                  <span className="image-gallery__hint">Click to enlarge</span>
                </button>
              </section>
        
              <aside className="object-page__description">
                <div>
                  <h2>A wearable progestin delivery system for the regression of endometriotic lesions</h2>
                  <p>
                    Endometriosis is an oestrogen-dependent inflammatory disease in which endometrial-like tissue grows
                     outside the uterus. At lesion sites, dienogest can inhibit NF-κB binding to DNA, lowering expression of 
                     aromatase, COX-2, and PGE2, and it can reduce lesion angiogenesis and promote apoptosis, inhibiting lesion 
                     growth. Hush is conceived to deliver this action continuously, rather than as a daily oral dose.

                     <br />
                     Hush is a body-worn device sited on the lower abdomen, holding a vial of therapeutic agent in a lilac, 
                     filigreed polymer frame. It is designed around the progestin dienogest (DNG), which acts on endometriotic 
                     tissue itself as well as on pain.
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
