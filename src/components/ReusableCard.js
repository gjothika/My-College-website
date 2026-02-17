import React from 'react'

const ReusableCard = ({index,name,email,phone,message}) => {
  return (
    <div>
  <table class="table w-50">
  <thead>
    <tr>
      <th scope="col">S.No</th>
      <th scope="col">Name</th>
      <th scope="col">Email</th>
      <th scope="col">Phone</th>
      <th scope="col">Message</th>
    </tr>
  </thead>
    <tbody>
      <tr>
      <td scope="col">{index}</td>
      <td scope="col">{name}</td>
      <td scope="col">{email}</td>
      <td scope="col">{phone}</td>
      <td scope="col">{message}</td>
    </tr>
  </tbody>
</table>

</div>
   
  )
}

export default ReusableCard