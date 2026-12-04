import "./App.css";
import { ContactContext, ContactProvider } from "./context/ContactContext";
import ContactList from "./components/ContactList/ContactList";
import FilterContact from "./components/FilterContact/FilterContact";
import Form from "./components/Form/Form";
import { useContext } from "react";

function App() {

  const { openModal, filteredContact, modalOpen } = useContext(ContactContext);

  return (
    <>
        <button className="add-contact-btn" onClick={openModal} type="button">
          + Add contact
        </button>

        <FilterContact />
        {filteredContact.length > 0 ? (
          <ContactList />
        ) : (
          <p className="empty-message">No contacts found</p>
        )}

        {modalOpen && (
          <Form/>
        )}
    </>
  );
}
export default App;
