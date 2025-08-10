"use client";
import { useRef, useState } from "react";
import classes from "./image-picker.module.css";
import Image from "next/image";

export default function ImagePicker({ label, name }) {
  const [pickerImage, setPickerImage] = useState(null);
  const ref = useRef();
  function handleImagePick() {
    if (ref.current) {
      ref.current.click(); // Trigger the file input click
    }
  }
  function handleImageChange(event) {
    debugger;
    const file = event.target.files[0];
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = (e) => {
      console.log("reader.result", reader.result);
      setPickerImage(reader.result); // Set the image preview
    };
    reader.readAsDataURL(file); // Read the file as a data URL
  }
  return (
    <div className={classes.picker}>
      <label htmlFor="image">{label}</label>
      <div className={classes.controls}>
        <div className={classes.preview}>
          {pickerImage ? (
            <Image src={pickerImage} alt="Meal Preview" fill />
          ) : (
            <p>No image picked yet.</p>
          )}
        </div>
        <input
          ref={ref}
          className={classes.input}
          type="file"
          id={name}
          name={name}
          accept="image/*"
          onChange={handleImageChange}
        />
        <button
          type="button"
          className={classes.button}
          onClick={() => handleImagePick()}
        >
          Pick an Image
        </button>
      </div>
    </div>
  );
}
