import { useContext } from "react";
import styles from "./FilterContact.module.css";
import { ContactContext } from "../../context/ContactContext";

function FilterContact() {
  const { search, setSearch } = useContext(ContactContext);
  return (
    <input
      className={styles.searchInput}
      type="text"
      placeholder="Search name..."
      value={search}
      onChange={(evt) => setSearch(evt.target.value)}
    />
  );
}

export default FilterContact;
