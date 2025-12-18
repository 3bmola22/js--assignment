var inputName = document.getElementById("fullName");
var inputPhone = document.getElementById("phoneNumber");
var inputEmail = document.getElementById("emailAdress");
var inputAdress = document.getElementById("Adress");
var inputSelect = document.getElementById("select");
var inputDisc = document.getElementById("Disc");
var inputCheckbox1 = document.getElementById("Checkbox1");
var inputCheckbox2 = document.getElementById("Checkbox2");
var inputSearch = document.getElementById("search");
function valid(element) {
  var regex = {
    fullName: /^[A-Z][a-z]{2,10}$/,
    phoneNumber: /^(\+20\s?|0)?1[0125][0-9]{8}$/,
    emailAdress: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
    Adress: /^\d+\s+[a-zA-Z0-9\s\.\,\#\-\']+$/,
    Disc: /^[A-Z][a-z]{2,10}$/,
    select: /^Family|Friends|Work|School$/,
  };
  if (regex[element.id].test(element.value) == true) {
    element.classList.add("is-valid");
    element.classList.remove("is-invalid");
    element.nextElementSibling.classList.add("d-none");
  } else {
    element.classList.add("is-invalid");
    element.classList.remove("is-valid");
    element.nextElementSibling.classList.remove("d-none");
  }
}
var ownContact;

var contacts;
if (localStorage.getItem("contacts") == null) {
  contacts = [];
} else {
  contacts = JSON.parse(localStorage.getItem("contacts"));
  display();
}

function addContact() {
  if (
    inputName.classList.contains("is-valid") &&
    phoneNumber.classList.contains("is-valid") &&
    emailAdress.classList.contains("is-valid") &&
    Disc.classList.contains("is-valid") &&
    Adress.classList.contains("is-valid")
  ) {
    var contact = {
      nam: inputName.value,
      select: inputSelect.value,
      discr: inputDisc.value,
      favorite: inputCheckbox1.checked,
      emergency: inputCheckbox2.checked,
      adress: inputAdress.value,
      email: inputEmail.value,
      phone: inputPhone.value,
    };
    var ownContact = contact;
    contacts.push(contact);

    localStorage.setItem("contacts", JSON.stringify(contacts));
    Swal.fire({
      title: "Drag me!",
      icon: "success",
      draggable: true,
    });
    display();
  } else {
    Swal.fire({
      icon: "error",
      title: "Missing data...",
    });
  }
}

function deleteContact(i) {
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      contacts.splice(i, 1);

      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
  localStorage.setItem("contacts", JSON.stringify(contacts));
  display();
}
function clear() {
  inputName.value = null;
  inputSelect.value = null;
  inputDisc.value = null;
  inputCheckbox1.value = null;
  inputCheckbox2.value = null;
  inputAdress.value = null;
  inputEmail.value = null;
  inputPhone.value = null;
}

function display() {
  cartona = "";
  for (var i = 0; i < contacts.length; i++) {
    cartona += `<div class="col-md-6">
                    <div class="inner bg-white my-3 rounded-3 boxShadow">
                      <div class="d-flex gap-2 align-items-center px-3 pt-3">
                        <span
                          class="w-h55 justify-content-center d-flex align-items-center rounded-3 position-relative"
                          >${contacts[i].nam.charAt(0)}<i id="starAct"
                            class="fa-solid fa-star  fs-10 fa-width-auto bg-warning rounded-circle text-white position-absolute postionTop border border-2 border-white p-1 "
                          ></i>
                          <i
                            class="fa-solid fa-heart-pulse fs-10 fa-width-auto bg-danger rounded-circle text-white position-absolute postionBottom border border-2 border-white p-1"
                          ></i>
                        </span>
                        <div>
                          <p class="m-0">${contacts[i].nam}</p>
                          <div class="d-flex gap-1 align-items-center">
                            <i
                              class="fa fa-phone text-primary bg-primary-subtle fa-width-auto p-2 fs-10 rounded-2"
                              
                            ></i>
                            <p class="m-0">${contacts[i].phone}</p>
                          </div>
                        </div>
                      </div>
                      <div class="d-flex gap-2 align-items-center my-2 px-3">
                        <i
                          class="fa fa-envelope text-primary bg-primary-subtle fa-width-auto p-2 fs-10 rounded-2"
                          
                        ></i>
                        <p class="m-0">${contacts[i].email}</p>
                      </div>
                      <div class="d-flex gap-2 align-items-center my-2 px-3">
                        <i
                          class="fa fa-location-dot text-success bg-success-subtle fa-width-auto p-2 fs-10 rounded-2"
                          
                        ></i>
                        <p class="m-0">${contacts[i].adress}</p>
                      </div>
                      <div class="d-flex gap-2 px-3">
                        <p
                          class="m-0 px-2 rounded-2 bg-success-subtle text-success"
                        >
                          ${contacts[i].select}
                        </p>
                        <p
                          class="m-0 px-2 rounded-2 bg-danger-subtle text-danger"
                        >
                          Emergancy
                        </p>
                      </div>
                      <div
                        class="d-flex justify-content-between bg-body-secondary mt-3 p-2 px-3 align-items-center"
                      >
                        <div class="d-flex gap-2">
                          <i
                            class="fa fa-phone text-primary bg-primary-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i
                          ><i
                            class="fa fa-envelope text-primary bg-primary-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i>
                        </div>
                        <div class="d-flex gap-2">
                         <button onclick="addFavorites(${i})" class="border-0  p-2 rounded-2 m-0"><i
                            class="fa fa-star text-warning  fa-width-auto "
                            
                          ></i></button> <button onclick="addEmergancy(${i})" class="border-0 bg-warning-subtle p-2 rounded-2 m-0 bg-danger-subtle"><i
                            class="fa fa-heart-pulse text-danger  fa-width-auto"
                            
                          ></i></button>
                          <button  class="border-0 bg-transparent  m-1" >
                            <i onclick="edit(${i})"
                              class="fa fa-pen text-secondary fa-width-auto  rounded-2"
                            ></i>
                          </button>
                          <button onclick="deleteContact(${i})" class="border-0 bg-transparent p-0 m-0"><i
                            class="fa fa-trash text-secondary fa-width-auto rounded-2"
                            
                          ></i></button>
                          
                        </div>
                      </div>
                    </div>
                  </div>`;
  }
  document.getElementById("myRow").innerHTML = cartona;
  document.getElementById("total").innerHTML = contacts.length;
}
function search() {
  var searchWord = inputSearch.value;
  var cartona = "";
  for (var i = 0; i < contacts.length; i++) {
    if (contacts[i].nam.toLowerCase().includes(searchWord.toLowerCase())) {
      cartona += `<div class="col-6">
                    <div class="inner bg-white my-3 rounded-3 boxShadow">
                      <div class="d-flex gap-2 align-items-center px-3 pt-3">
                        <span
                          class="w-h55 justify-content-center d-flex align-items-center rounded-3 position-relative"
                          >g<i
                            class="fa-solid fa-star fs-10 fa-width-auto bg-warning rounded-circle text-white position-absolute postionTop border border-2 border-white p-1"
                          ></i>
                          <i
                            class="fa-solid fa-heart-pulse fs-10 fa-width-auto bg-danger rounded-circle text-white position-absolute postionBottom border border-2 border-white p-1"
                          ></i>
                        </span>
                        <div>
                          <p class="m-0">${contacts[i].nam}</p>
                          <div class="d-flex gap-1 align-items-center">
                            <i
                              class="fa fa-phone text-primary bg-primary-subtle fa-width-auto p-2 fs-10 rounded-2"
                              
                            ></i>
                            <p class="m-0">${contacts[i].phone}</p>
                          </div>
                        </div>
                      </div>
                      <div class="d-flex gap-2 align-items-center my-2 px-3">
                        <i
                          class="fa fa-envelope text-primary bg-primary-subtle fa-width-auto p-2 fs-10 rounded-2"
                          
                        ></i>
                        <p class="m-0">${contacts[i].email}</p>
                      </div>
                      <div class="d-flex gap-2 align-items-center my-2 px-3">
                        <i
                          class="fa fa-location-dot text-success bg-success-subtle fa-width-auto p-2 fs-10 rounded-2"
                          
                        ></i>
                        <p class="m-0">${contacts[i].adress}</p>
                      </div>
                      <div class="d-flex gap-2 px-3">
                        <p
                          class="m-0 px-2 rounded-2 bg-success-subtle text-success"
                        >
                          ${contacts[i].select}
                        </p>
                        <p
                          class="m-0 px-2 rounded-2 bg-danger-subtle text-danger"
                        >
                          Emergancy
                        </p>
                      </div>
                      <div
                        class="d-flex justify-content-between bg-body-secondary mt-3 p-2 px-3"
                      >
                        <div class="d-flex gap-2">
                          <i
                            class="fa fa-phone text-primary bg-primary-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i
                          ><i
                            class="fa fa-envelope text-primary bg-primary-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i>
                        </div>
                        <div class="d-flex gap-2">
                          <i
                            class="fa fa-star text-warning bg-warning-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i
                          ><i
                            class="fa fa-heart-pulse text-danger bg-danger-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i>
                          <button  class="border-0 bg-transparent  m-1">
                            <i
                              class="fa fa-pen text-secondary fa-width-auto  rounded-2"
                            ></i>
                          </button>
                          <button onclick="deleteContact(${i})" class="border-0 bg-transparent p-0 m-0"><i
                            class="fa fa-trash text-secondary fa-width-auto rounded-2"
                            
                          ></i></button>
                        </div>
                      </div>
                    </div>
                  </div>`;
    } else if (
      contacts[i].email.toLowerCase().includes(searchWord.toLowerCase())
    ) {
      cartona += `<div class="col-6">
                    <div class="inner bg-white my-3 rounded-3 boxShadow">
                      <div class="d-flex gap-2 align-items-center px-3 pt-3">
                        <span
                          class="w-h55 justify-content-center d-flex align-items-center rounded-3 position-relative"
                          >g<i
                            class="fa-solid fa-star fs-10 fa-width-auto bg-warning rounded-circle text-white position-absolute postionTop border border-2 border-white p-1"
                          ></i>
                          <i
                            class="fa-solid fa-heart-pulse fs-10 fa-width-auto bg-danger rounded-circle text-white position-absolute postionBottom border border-2 border-white p-1"
                          ></i>
                        </span>
                        <div>
                          <p class="m-0">${contacts[i].nam}</p>
                          <div class="d-flex gap-1 align-items-center">
                            <i
                              class="fa fa-phone text-primary bg-primary-subtle fa-width-auto p-2 fs-10 rounded-2"
                              
                            ></i>
                            <p class="m-0">${contacts[i].phone}</p>
                          </div>
                        </div>
                      </div>
                      <div class="d-flex gap-2 align-items-center my-2 px-3">
                        <i
                          class="fa fa-envelope text-primary bg-primary-subtle fa-width-auto p-2 fs-10 rounded-2"
                          
                        ></i>
                        <p class="m-0">${contacts[i].email}</p>
                      </div>
                      <div class="d-flex gap-2 align-items-center my-2 px-3">
                        <i
                          class="fa fa-location-dot text-success bg-success-subtle fa-width-auto p-2 fs-10 rounded-2"
                          
                        ></i>
                        <p class="m-0">${contacts[i].adress}</p>
                      </div>
                      <div class="d-flex gap-2 px-3">
                        <p
                          class="m-0 px-2 rounded-2 bg-success-subtle text-success"
                        >
                          ${contacts[i].select}
                        </p>
                        <p
                          class="m-0 px-2 rounded-2 bg-danger-subtle text-danger"
                        >
                          Emergancy
                        </p>
                      </div>
                      <div
                        class="d-flex justify-content-between bg-body-secondary mt-3 p-2 px-3"
                      >
                        <div class="d-flex gap-2">
                          <i
                            class="fa fa-phone text-primary bg-primary-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i
                          ><i
                            class="fa fa-envelope text-primary bg-primary-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i>
                        </div>
                        <div class="d-flex gap-2">
                          <i
                            class="fa fa-star text-warning bg-warning-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i
                          ><i
                            class="fa fa-heart-pulse text-danger bg-danger-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i>
                          <button  class="border-0 bg-transparent  m-1">
                            <i
                              class="fa fa-pen text-secondary fa-width-auto  rounded-2"
                            ></i>
                          </button>
                          <button onclick="deleteContact(${i})" class="border-0 bg-transparent p-0 m-0"><i
                            class="fa fa-trash text-secondary fa-width-auto rounded-2"
                            
                          ></i></button>
                        </div>
                      </div>
                    </div>
                  </div>`;
    } else if (
      contacts[i].phone.toLowerCase().includes(searchWord.toLowerCase())
    ) {
      cartona += `<div class="col-6">
                    <div class="inner bg-white my-3 rounded-3 boxShadow">
                      <div class="d-flex gap-2 align-items-center px-3 pt-3">
                        <span
                          class="w-h55 justify-content-center d-flex align-items-center rounded-3 position-relative"
                          >g<i
                            class="fa-solid fa-star fs-10 fa-width-auto bg-warning rounded-circle text-white position-absolute postionTop border border-2 border-white p-1"
                          ></i>
                          <i
                            class="fa-solid fa-heart-pulse fs-10 fa-width-auto bg-danger rounded-circle text-white position-absolute postionBottom border border-2 border-white p-1"
                          ></i>
                        </span>
                        <div>
                          <p class="m-0">${contacts[i].nam}</p>
                          <div class="d-flex gap-1 align-items-center">
                            <i
                              class="fa fa-phone text-primary bg-primary-subtle fa-width-auto p-2 fs-10 rounded-2"
                              
                            ></i>
                            <p class="m-0">${contacts[i].phone}</p>
                          </div>
                        </div>
                      </div>
                      <div class="d-flex gap-2 align-items-center my-2 px-3">
                        <i
                          class="fa fa-envelope text-primary bg-primary-subtle fa-width-auto p-2 fs-10 rounded-2"
                          
                        ></i>
                        <p class="m-0">${contacts[i].email}</p>
                      </div>
                      <div class="d-flex gap-2 align-items-center my-2 px-3">
                        <i
                          class="fa fa-location-dot text-success bg-success-subtle fa-width-auto p-2 fs-10 rounded-2"
                          
                        ></i>
                        <p class="m-0">${contacts[i].adress}</p>
                      </div>
                      <div class="d-flex gap-2 px-3">
                        <p
                          class="m-0 px-2 rounded-2 bg-success-subtle text-success"
                        >
                          ${contacts[i].select}
                        </p>
                        <p
                          class="m-0 px-2 rounded-2 bg-danger-subtle text-danger"
                        >
                          Emergancy
                        </p>
                      </div>
                      <div
                        class="d-flex justify-content-between bg-body-secondary mt-3 p-2 px-3"
                      >
                        <div class="d-flex gap-2">
                          <i
                            class="fa fa-phone text-primary bg-primary-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i
                          ><i
                            class="fa fa-envelope text-primary bg-primary-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i>
                        </div>
                        <div class="d-flex gap-2">
                          <i
                            class="fa fa-star text-warning bg-warning-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i
                          ><i
                            class="fa fa-heart-pulse text-danger bg-danger-subtle fa-width-auto p-2 rounded-2"
                            
                          ></i>
                          <button  class="border-0 bg-transparent  m-1">
                            <i
                              class="fa fa-pen text-secondary fa-width-auto  rounded-2"
                            ></i>
                          </button>
                          <button onclick="deleteContact(${i})" class="border-0 bg-transparent p-0 m-0"><i
                            class="fa fa-trash text-secondary fa-width-auto rounded-2"
                            
                          ></i></button>
                        </div>
                      </div>
                    </div>
                  </div>`;
    }
    document.getElementById("myRow").innerHTML = cartona;
  }
}
function edit(i) {
  inputName.value = contacts[i].nam;
  //   inputSelect.value = contacts[i].nam;
  inputDisc.value = contacts[i].discr;
  //   inputCheckbox1.checked = contacts[i].nam;
  //   inputCheckbox2.checked = contacts[i].nam;
  inputAdress.value = contacts[i].adress;
  inputEmail.value = contacts[i].email;
  inputPhone.value = contacts[i].phone;
  document.getElementById("edit").classList.add("d-none");
  document.getElementById("update").classList.remove("d-none");
  myI = i;
}
function update(myI) {
  contacts[myI].nam = inputName.value;
  contacts[myI].discr = inputDisc.value;
  contacts[myI].adress = inputAdress.value;
  contacts[myI].email = inputEmail.value;
  contacts[myI].phone = inputPhone.value;
  display(contacts);
  localStorage.setItem("contacts", JSON.stringify(contacts));
}

var favorites;
if (localStorage.getItem("fav") == null) {
  favorites = [];
} else {
  favorites = JSON.parse(localStorage.getItem("fav"));
}
function addFavorites(i) {
  if (i !== undefined && contacts[i]) {
    var contactToAdd = contacts[i];

    var isAlreadyInFavorites = false;

    for (var i = 0; i < favorites.length; i++) {
      if (
        favorites[i].nam === contactToAdd.nam &&
        favorites[i].phone === contactToAdd.phone
      ) {
        isAlreadyInFavorites = true;
        break;
      }
    }

    if (isAlreadyInFavorites) {
      for (var i = 0; i < favorites.length; i++) {
        if (
          favorites[i].nam === contactToAdd.nam &&
          favorites[i].phone === contactToAdd.phone
        ) {
          favorites.splice(i, 1);

          break;
        }
      }
    } else {
      favorites.push(contactToAdd);
      document.getElementById("btnStar");
    }

    localStorage.setItem("fav", JSON.stringify(favorites));

    displayFav();

    display();
  }
}
displayFav();
function displayFav() {
  cartona = "";

  for (var i = 0; i < favorites.length; i++) {
    cartona += `<div
                  class="d-flex align-items-center justify-content-between p-2 rounded-2 bg-body-tertiary"
                >
                  <div class="d-flex gap-2">
                    <span
                      class="w-h45 justify-content-center d-flex align-items-center rounded-3"
                      >${favorites[i].nam.charAt(0)}</span
                    >
                    <div>
                      <p class="m-0">${favorites[i].nam}</p>
                      <p class="m-0">${favorites[i].phone}</p>
                    </div>
                  </div>
                  <i
                    class="fa fa-phone text-success bg-success-subtle fa-width-auto p-2 rounded-2"
                  ></i>
                </div>`;
  }

  document.getElementById("fav").innerHTML = cartona;
  document.getElementById("favNumber").innerHTML = favorites.length;
}
var emer;
if (localStorage.getItem("emer") == null) {
  emer = [];
} else {
  emer = JSON.parse(localStorage.getItem("emer"));
}

function addEmergancy(i) {
  if (i !== undefined && contacts[i]) {
    var contactToAdd = contacts[i];

    var isAlreadyInEmergancy = false;

    for (var i = 0; i < emer.length; i++) {
      if (
        emer[i].nam === contactToAdd.nam &&
        emer[i].phone === contactToAdd.phone
      ) {
        isAlreadyInEmergancy = true;
        break; // أوقف البحث
      }
    }

    // 3. إذا كان موجود: احذفه
    if (isAlreadyInEmergancy) {
      // loop تاني لحذف العنصر
      for (var i = 0; i < emer.length; i++) {
        if (
          emer[i].nam === contactToAdd.nam &&
          emer[i].phone === contactToAdd.phone
        ) {
          emer.splice(i, 1);

          break;
        }
      }
    } else {
      emer.push(contactToAdd);
    }

    localStorage.setItem("emer", JSON.stringify(emer));

    displayEmer();

    display();
  }
}
displayEmer();
function displayEmer() {
  cartona = "";

  for (var i = 0; i < emer.length; i++) {
    cartona += `<div
                  class="d-flex align-items-center justify-content-between p-2 rounded-2 bg-body-tertiary"
                >
                  <div class="d-flex gap-2">
                    <span
                      class="w-h45 justify-content-center d-flex align-items-center rounded-3"
                      >${emer[i].nam.charAt(0)}</span
                    >
                    <div>
                      <p class="m-0">${emer[i].nam}</p>
                      <p class="m-0">${emer[i].phone}</p>
                    </div>
                  </div>
                  <i
                    class="fa fa-phone text-success bg-success-subtle fa-width-auto p-2 rounded-2"
                  ></i>
                </div>`;
  }
  document.getElementById("emer").innerHTML = cartona;
  document.getElementById("emerNumber").innerHTML = emer.length;
}
