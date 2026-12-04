import { createContext, useState, useEffect } from "react";

export const ContactContext = createContext();

export function ContactProvider({ children }) {
  const [modalOpen, setModalOpen] = useState(false);

  const [search, setSearch] = useState("");

  const [contacts, setContacts] = useState(
    () =>
      JSON.parse(localStorage.getItem("information")) || [
        { ID: 1, name: "Іван Петренко", number: "+380501234567" },
        { ID: 2, name: "Марія Коваленко", number: "+380672345678" },
        { ID: 3, name: "Олег Шевченко", number: "+380933456789" },
      ],
  );
  useEffect(() => {
    window.localStorage.setItem("information", JSON.stringify(contacts));
  }, [contacts]);

  const openModal = () => {
    setModalOpen(true)
  }
  const closeModal = () =>{
    setModalOpen(false)
  }
  const toggleModal = () => {
    setModalOpen((prev) => !prev);
  };

  const filteredContact = contacts.filter((itm) =>
    itm.name.toLowerCase().includes(search.toLowerCase().trim()),
  );

  return (
    <ContactContext.Provider
      value={{
        modalOpen,
        setModalOpen,
        search,
        setSearch,
        contacts,
        setContacts,
        openModal,
        closeModal,
        filteredContact,
      }}
    >
      {children}
    </ContactContext.Provider>
  );
}
