const loginScreen = document.getElementById("login-screen");
const registerScreen = document.getElementById("register-screen");
const homeScreen = document.getElementById("home-screen");
const detailScreen = document.getElementById("detail-screen");

const loginForm = document.getElementById("login-form");
const registerForm = document.getElementById("register-form");
const profilePreview = document.getElementById("profile-preview");
const profilePicInput = document.getElementById("profile-pic-input");

document.getElementById("go-register").onclick = () => switchScreen(registerScreen);
document.getElementById("go-login").onclick = () => switchScreen(loginScreen);
document.getElementById("logout-btn").onclick = () => switchScreen(loginScreen);
document.getElementById("back-home").onclick = () => switchScreen(homeScreen);

const candidatesList = document.getElementById("candidates-list");
const candidateDetail = document.getElementById("candidate-detail");

let profilePicData = "";

profilePreview.onclick = () => profilePicInput.click();
profilePicInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if(file){
    const reader = new FileReader();
    reader.onload = () => profilePicData = reader.result;
    reader.readAsDataURL(file);
    reader.onloadend = () => profilePreview.src = reader.result;
  }
});

// Inicial candidates
let candidates = [
  {name:"Carla Méndez", age:26, gender:"Femenino", city:"León", phone:"+505 8888 5566", email:"carla@example.com", experience:"3 años en diseño", academic:"Diseñadora gráfica", aspirations:"Ser directora de arte", profilePic:"https://images.unsplash.com/photo-1524504388940-b1c1722653e1", skills:["Creatividad","Comunicación"], star:true},
  {name:"Sofía Morales", age:29, gender:"Femenino", city:"Masaya", phone:"+505 8888 9900", email:"sofia@example.com", experience:"6 años en RRHH", academic:"Lic. en Psicología", aspirations:"Ser directora de RRHH", profilePic:"https://images.unsplash.com/photo-1517841905240-472988babdf9", skills:["Comunicación","Liderazgo"], star:true},
  {name:"Pedro Castillo", age:32, gender:"Masculino", city:"Matagalpa", phone:"+505 8888 4433", email:"pedro@example.com", experience:"7 años en finanzas", academic:"Lic. en Finanzas", aspirations:"Ser CFO", profilePic:"https://images.unsplash.com/photo-1599566150163-29194dcaad36", skills:["Trabajo en equipo","Creatividad"], star:true}
];

// Render candidates
function renderCandidates(){
  candidatesList.innerHTML = "";
  candidates.forEach((c,index)=>{
    const div = document.createElement("div");
    div.className="candidate-card";
    div.innerHTML=`
      <div class="candidate-header">
        <img src="${c.profilePic}" alt="${c.name}">
        <div>
          <h3>${c.name} <span class="star">⭐</span></h3>
          <p>📧 ${c.email}</p>
          <p>📞 ${c.phone}</p>
          <p>🏙️ ${c.city}</p>
          <p>Habilidades: ${c.skills.join(", ")}</p>
        </div>
      </div>
      <details>
        <summary>Ver Experiencia y Aspiraciones</summary>
        <p><strong>Experiencia:</strong> ${c.experience}</p>
        <p><strong>Nivel académico:</strong> ${c.academic}</p>
        <p><strong>Aspiraciones:</strong> ${c.aspirations}</p>
      </details>
    `;
    div.onclick = ()=> showCandidateDetail(index);
    candidatesList.appendChild(div);
  });
}

// Detalle
function showCandidateDetail(index){
  const c = candidates[index];
  candidateDetail.innerHTML=`
    <img src="${c.profilePic}" alt="${c.name}">
    <h2>${c.name} <span class="star">⭐</span></h2>
    <p>📧 ${c.email}</p>
    <p>📞 ${c.phone}</p>
    <p>🏙️ ${c.city}</p>
    <p>Edad: ${c.age}</p>
    <p>Género: ${c.gender}</p>
    <p><strong>Experiencia:</strong> ${c.experience}</p>
    <p><strong>Nivel académico:</strong> ${c.academic}</p>
    <p><strong>Aspiraciones:</strong> ${c.aspirations}</p>
    <p>Habilidades: ${c.skills.join(", ")}</p>
  `;
  switchScreen(detailScreen);
}

// Registro
registerForm.onsubmit = e => {
  e.preventDefault();
  const skillsSelected = Array.from(document.querySelectorAll(".skills-chips input:checked")).map(s=>s.value);
  const newCandidate = {
    name: document.getElementById("reg-name").value,
    age: document.getElementById("reg-age").value,
    gender: document.getElementById("reg-gender").value,
    city: document.getElementById("reg-city").value,
    phone: "+505 " + document.getElementById("reg-phone").value,
    email: document.getElementById("reg-email").value,
    password: document.getElementById("reg-password").value,
    experience: document.getElementById("reg-experience").value,
    academic: document.getElementById("reg-academic").value,
    aspirations: document.getElementById("reg-aspirations").value,
    profilePic: profilePicData || "https://via.placeholder.com/120",
    star: true,
    skills: skillsSelected
  };
  candidates.push(newCandidate); // Crea el perfil automáticamente
  renderCandidates();
  switchScreen(homeScreen);
};

// Login
loginForm.onsubmit = e => {
  e.preventDefault();
  renderCandidates();
  switchScreen(homeScreen);
};

// Cambiar pantalla
function switchScreen(screen){
  [loginScreen,registerScreen,homeScreen,detailScreen].forEach(s=>s.classList.remove("active"));
  screen.classList.add("active");
}

// Inicializar
renderCandidates();
