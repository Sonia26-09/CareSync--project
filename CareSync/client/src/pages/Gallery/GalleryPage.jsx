import React, { useState } from "react";
import { photos } from "./GalleryData";
import "./Gallery.css";

import Lightbox from "yet-another-react-lightbox";
import "yet-another-react-lightbox/styles.css";

const GalleryPage = () => {
  const [open, setOpen] = useState(false);
  const [index, setIndex] = useState(0);

  return (
    <>
      <div className="container">
        <h1 className="text-center mb-3">Gallery</h1>

        <div className="row g-2">
          {photos.map((photo, i) => (
            <div className="col-lg-2 col-md-4 col-6" key={i}>
              <img
                src={photo.src}
                alt=""
                className="gallery-img"
                onClick={() => {
                  setIndex(i);
                  setOpen(true);
                }}
              />
            </div>
          ))}
        </div>
      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        slides={photos.map((photo) => ({
          src: photo.src,
          width: 1600,
    height: 1200,
        }))}
        index={index}
      />
    </>
  );
};

export default GalleryPage;