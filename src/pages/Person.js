
import React, { useEffect, useState } from 'react'
import axios from 'axios'
import ReusableCard from '../components/ReusableCard';
function Person(){
// const Person = () => {

    const [Person, setPerson] = useState([])

useEffect(() => {

    axios.get("http://localhost:8000/Person")
      .then((res) => {
        setPerson(res.data)
      })
      .catch((err) => {
        console.log(err)
      })
  }, [])    

  return (



   <div>
      {
        Person.map((Person, index) => (
          <ReusableCard
            index={index + 1}
            name={Person.name}
            email={Person.email}
            phone={Person.phone}
            message={Person.message}
          />
        ))
      }


 




      {/* {Person.length > 0 && (
              <ReusableCard
              index={1}
              name={Person[0].name}
              email={Person[0].email}
              phone={Person[0].phone}
              message={Person[0].message}
                  />)}
                  {Person.length > 1 && (
            <ReusableCard
              index={2}
              name={Person[1].name}
              email={Person[1].email}
              phone={Person[1].phone}
              message={Person[1].message}
                  />)} */}
    </div>
  )
}

export default Person













