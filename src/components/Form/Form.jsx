import { useState, useEffect } from "react";
import { nanoid } from "nanoid";
import styles from "./Form.module.css";
import { useContext } from "react";
import { ContactContext } from "../../context/ContactContext";

function Form() {
  const [name, setName] = useState("");
  const [number, setNumber] = useState("");

  const { closeModal, openModal, setContacts } = useContext(ContactContext);

  const handleAppSubmit = (data) => {
      setContacts((prev) => [...prev, data]);
    };

  const handleSubmit = (evt) => {
    evt.preventDefault();

    if (!name.trim() || !number.trim()) return;

    const data = {
      ID: nanoid(5),
      name: name.trim(),
      number: number.trim(),
    };

    

    handleAppSubmit(data);
    setName("");
    setNumber("");
    closeModal();
  };

  

  const closeBackdrop = (evt) => {
    if (evt.target === evt.currentTarget) {
      closeModal();
    }
  };

  useEffect(() => {
    const handleEscape = (evt) => {
      if (evt.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, [closeModal]);

  return (
    <div className={styles.backDrop} onClick={closeBackdrop}>
      <div className={styles.modal}>
        <form className={styles.form} onSubmit={handleSubmit}>
          <h2 className={styles.formTitle}>New contact</h2>

          <p className={styles.formDescription}>
            Add a new person to your contact list
          </p>

          <input
            type="text"
            placeholder="Full name"
            value={name}
            onChange={(evt) => setName(evt.target.value)}
            required
          />

          <input
            type="tel"
            placeholder="Phone number"
            value={number}
            onChange={(evt) => setNumber(evt.target.value)}
            required
          />

          <button className={styles.submitBtn} type="submit">
            Add contact
          </button>
        </form>
      </div>
    </div>
  );
}

export default Form;
