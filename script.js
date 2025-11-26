let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
let editingId = null;

const contactForm = document.getElementById("contactForm");
const contactList = document.getElementById("contactList");
const searchInput = document.getElementById("searchInput");
const messageBox = document.getElementById("messageBox");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");
const contactCount = document.getElementById("contactCount");
const searchBtn = document.getElementById("searchBtn");
const searchModal = document.getElementById("searchModal");
const modalTitle = document.getElementById("modalTitle");
const modalMessage = document.getElementById("modalMessage");

function renderContacts(list = contacts) {
  contactCount.textContent = list.length;
  if (list.length === 0) {
    contactList.innerHTML =
      '<div style="text-align:center;color:#999;">No contacts found. Add your first contact above.</div>';
    return;
  }
  contactList.innerHTML = list
    .map(
      (c) => `
      <div class="contact-card">
        <div class="contact-name">${c.name}</div>
        <div class="contact-phone">📱 ${c.phone}</div>
        <div class="contact-actions">
          <button class="btn btn-edit" onclick="editContact(${c.id})">Edit</button>
          <button class="btn btn-delete" onclick="deleteContact(${c.id})">Delete</button>
        </div>
      </div>`
    )
    .join("");
}

function saveToLocalStorage() {
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

function showMessage(msg, type) {
  messageBox.innerHTML = <div class="${type}">${msg}</div>;
  setTimeout(() => (messageBox.innerHTML = ""), 2500);
}

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !phone) {
    showMessage("Please fill in all fields.", "error");
    return;
  }

  if (editingId) {
    const index = contacts.findIndex((c) => c.id === editingId);
    contacts[index] = { id: editingId, name, phone };
    showMessage("Contact updated!", "success");
  } else {
    const newContact = { id: Date.now(), name, phone };
    contacts.unshift(newContact);
    showMessage("Contact added!", "success");
  }
  saveToLocalStorage();
  renderContacts();
  resetForm();
});

function editContact(id) {
  const contact = contacts.find((c) => c.id === id);
  if (!contact) return;
  document.getElementById("name").value = contact.name;
  document.getElementById("phone").value = contact.phone;
  formTitle.textContent = "Edit Contact";
  submitBtn.textContent = "Update Contact";
  cancelBtn.style.display = "inline-block";
  editingId = id;
}

function deleteContact(id) {
  if (!confirm("Are you sure you want to delete this contact?")) return;
  contacts = contacts.filter((c) => c.id !== id);
  saveToLocalStorage();
  renderContacts();
  showMessage("Contact deleted!", "success");
}

function resetForm() {
  editingId = null;
  contactForm.reset();
  formTitle.textContent = "Add New Contact";
  submitBtn.textContent = "Add Contact";
  cancelBtn.style.display = "none";
}

cancelBtn.addEventListener("click", resetForm);

searchBtn.addEventListener("click", () => {
  const query = searchInput.value.trim().toLowerCase();
  if (!query) {
    showModal("Empty Search", "Please type a name or phone number to search.");
    return;
  }
  const results = contacts.filter(
    (c) => c.name.toLowerCase().includes(query) || c.phone.includes(query)
  );
  if (results.length === 0) {
    showModal("No Results", "No contacts found for your search.");
  } else {
    const found = results.map((c) => $).join("\n");
    showModal("Search Results", found);
  }
});

function showModal(title, message) {
  modalTitle.textContent = title;
  modalMessage.textContent = message;
  searchModal.classList.add("active");
}

function closeModal() {
  searchModal.classList.remove("active");
}

window.closeModal = closeModal;
window.editContact = editContact;
window.deleteContact = deleteContact;

document.addEventListener("DOMContentLoaded", () => renderContacts());