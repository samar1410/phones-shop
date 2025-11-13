import React, { useState } from 'react'
import { useRef } from 'react'

export default function App() {
  const nameInput = useRef();
  const priceInput = useRef();
  const qtyInput = useRef();
  const [newPhoneModalIndex, setNewPhoneModalIndex] = useState(false)
  const [phones, setphones] = useState([
    { name: "iphone x", price: 900, qty: 8 },
    { name: "iphone 11", price: 700, qty: 10 },
    { name: "iphone 14", price: 600, qty: 7 },
    { name: "iphone 19", price: 800, qty: 6 },
  ])

  const removePhone = (index) => {
    let copy = [...phones]
    copy.splice(index, 1)
    setphones(copy)
  }
  const addNewPhone = () => {
    let newPhone = { name: nameInput.current.value, price: +priceInput.current.value, qty: qtyInput.current.value };
    let copy = [...phones];
    copy.push(newPhone);
    setphones(copy);
    alert("Add is done")
    setNewPhoneModalIndex(false)


  }
  return (
    <div className='w-full h-dvh ftex justify-center'>
      <div className='container'>

        <div className='w-full flex py-4'>
          <button className='btn btn-primary ' onClick={() => setNewPhoneModalIndex(true)}>Add new phone</button>
        </div>
        <table className='table'>
          <thead>
            <th>#</th>
            <th>item Name</th>
            <th>item price</th>
            <th>item qty</th>
            <th>item total</th>
          </thead>
          <tbody>
            {
              phones.map((el, index) => {
                return (
                  <tr key={index}>
                    <td>{index + 1}</td>
                    <td>{el.name}</td>
                    <td>{el.price}</td>
                    <td>{el.qty}</td>
                    <td>{el.price * el.qty}</td>
                    <td>
                      <div className='w-full justify-center flex gap-3'>
                        <button className='btn btn-warning'>Edite Phone</button>
                        <button className='btn btn-error' onClick={() => { removePhone(index) }}>Remove Phone </button>
                      </div>
                    </td>
                  </tr>
                )
              })
            }
          </tbody>
        </table>
      </div>
      {
        newPhoneModalIndex ? (

          <div className='w-full h-dvh fixed top-0 left-0  bg-black/80 flex justify-center items-center' onClick={() => setNewPhoneModalIndex(false)}>

            <div onClick={(event) => { event.stopPropagation() }} className='w-[500px] p-4 rounded animate__animated animate__fadeInDown bg-gray-900 shadow border flex flex-col gap-4 '>
              <h1>Add New Phone </h1>
              <input ref={nameInput} type="text" className='w-full input' placeholder="enter your phone name " />
              <input ref={priceInput} type="text" className='w-full input' placeholder="enter your phone price " />
              <input ref={qtyInput} type="text" className='w-full input' placeholder="enter your phone qty " />
              <button onClick={addNewPhone} className='btn btn-primary w-full'>  Add New phone </button>
            </div>
          </div>
        ) : null
      }


      <button className="btn" onClick={() => document.getElementById('my_modal_1').showModal()}>open modal</button>
      <dialog id="my_modal_1" className="modal">
        <div className="modal-box">
          <h3 className="font-bold text-lg">Hello!</h3>
          
          <div className="modal-action">
            <form method="dialog" className='flex flex-col gap-4 w-full'>
              
              <input ref={nameInput} type="text" className='w-full input' placeholder="enter your phone name " />
              <input ref={priceInput} type="text" className='w-full input' placeholder="enter your phone price " />
              <input ref={qtyInput} type="text" className='w-full input' placeholder="enter your phone qty " />
              <button className="btn btn-primary ">Save</button>
            </form>
          </div>
        </div>
      </dialog>


    </div>




  )
}
