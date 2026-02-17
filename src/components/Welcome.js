import React from 'react'
import jpcollege from "../assets/jpcollege.jpg"
const Welcome = () => {
  return (
    <div>
        <div class="card mb-3">
          <h1>Welcome</h1>
          <div class="row g-0">
            <div class="col-md-4">
              <img src={jpcollege} class="img-fluid rounded-start" alt="..."></img>
            </div>
            <div class="col-md-8">
              <div class="card-body">
                <p class="card-text">DMI is a union of committed women who have dedicated their lives to serve
                   the poor and the underprivileged unconditionally. Through their services, the DMIs want to 
                   create a world where love, peace, equality, justice and brotherhood are ensured for all. 
                   The Society of Daughters of Mary Immaculate and Collaborators (DMI) was founded in the year
                    1984 by Rev.Fr. J.E. Arul Raj OMI, at Keechalam, a remote village in Thiruvallur District,
                     Tamil Nadu, India. We are a Society of faith driven volunteers trying to help persons of 
                     all status: Men, Women and Children to attain their fullness by being “Fully Human and Fully
                     "To evolve as Centre of Excellence in Teaching, Innovative Research and Consultation in 
                     Engineering and Technology and to empower the rural youth with technical knowledge and
                      professional competence thereby transposing them as globally competitive and self-disciplined technocrats.
                  today, we are witnessing a world with a human population of over 7.50 billion needing food, water,
                   shelter, education, employment and good health. It is also foreseen that future generations across the 
                   planet will face greatest challenges in having these needs fulfilled. Inventions and innovations in engineering have constantly
                    provided us with a quality of life generating new ways of solving problems and engineering is always on the run
                     to keep pace with the ever changing complex world. Aligned with this philosophy,
                     J.P. College of Engineering was started with a vision to meet the needs of a 
                     futuristic society through technology helping the students to match the urban needs with the rural .
                </p>
              </div>
            </div>
          </div>
        </div>
        
    </div>
  )
}

export default Welcome