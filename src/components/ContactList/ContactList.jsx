import { useContext } from "react";
import styles from "./ContactList.module.css";
import { ContactContext } from "../../context/ContactContext";

function ContactList() {
  const { filteredContact, setContacts } = useContext(ContactContext);

  const onHandleDelete = (contactId) => {
    setContacts((prev) => prev.filter((item) => item.ID !== contactId));
  };

  return (
    <ul className={styles.contactList}>
      {filteredContact.map((evt) => (
        <li className={styles.contactItem} key={evt.ID}>
          <div className={styles.contactInfo}>
            <h2>{evt.name}</h2>
            <p>{evt.number}</p>
          </div>

          <button
            className={styles.deleteBtn}
            type="button"
            onClick={() => onHandleDelete(evt.ID)}
          >
            Delete
          </button>
        </li>
      ))}
    </ul>
  );
}

export default ContactList;
