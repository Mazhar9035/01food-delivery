// import React, { useContext } from "react";
// import "./PlaceOrder.css";
// import { StoreContext } from "../../Context/StoreContext";
// const PlaceOrder = () => {
//   const { getTotalCartAmount } = useContext(StoreContext);
//   return (
//     <form className="place-order">
//       <div className="place-order-left">
//         <p className="title">Delivery Information</p>
//         <div className="multi-fields">
//           <input type="text" placeholder="First Name" />
//           <input type="text" placeholder="Last Name" />
//         </div>
//         <input type="email" placeholder="Email address" />
//         <input type="text" placeholder="Street" />
//         <div className="multi-fields">
//           <input type="text" placeholder="City" />
//           <input type="text" placeholder="State" />
//         </div>
//         <div className="multi-fields">
//           <input type="text" placeholder="Zip code" />
//           <input type="text" placeholder="Country" />
//         </div>
//         <input type="text" placeholder="Phone" />
//       </div>
//       <div className="place-order-right">
//         <div className="cart-total">
//           <h2>Cart Total</h2>
//           <div>
//             <div className="cart-total-details">
//               <p>Subtotal</p>
//               <p>${getTotalCartAmount()}</p>
//             </div>
//             <hr />
//             <div className="cart-total-details">
//               <p>Delivery</p>
//               <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
//             </div>
//             <hr />
//             <div className="cart-total-details">
//               <b>total</b>
//               <b>
//                 ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
//               </b>
//             </div>
//           </div>
//           <button>PROCEED TO PAYMENT</button>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default PlaceOrder;

// import { createUserWithEmailAndPassword } from "firebase/auth";
// import { auth } from "../../firebaseConfig"; // assuming path is correct

// // Call this when you want to register the user
// await createUserWithEmailAndPassword(
//   auth,
//   formData.email,
//   "defaultPassword123"
// );

// import { db } from "../../firebaseConfig";
// import { collection, addDoc } from "firebase/firestore";
// import { useState, useContext } from "react";
// import "./PlaceOrder.css";
// import { StoreContext } from "../../Context/StoreContext";

// const PlaceOrder = () => {
//   const [formData, setFormData] = useState({
//     firstName: "",
//     lastName: "",
//     email: "",
//     street: "",
//     city: "",
//     state: "",
//     zip: "",
//     country: "",
//     phone: "",
//   });

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };
//   const { getTotalCartAmount } = useContext(StoreContext);
//   return (
//     <form
//       className="place-order"
//       onSubmit={async (e) => {
//         e.preventDefault();
//         try {
//           await addDoc(collection(db, "orders"), {
//             ...formData,
//             cartTotal: getTotalCartAmount(),
//             delivery: getTotalCartAmount() === 0 ? 0 : 2,
//             total: getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2,
//             createdAt: new Date(),
//           });
//           alert("Order placed successfully!");
//           // Clear form if needed
//           setFormData({
//             firstName: "",
//             lastName: "",
//             email: "",
//             street: "",
//             city: "",
//             state: "",
//             zip: "",
//             country: "",
//             phone: "",
//           });
//         } catch (err) {
//           console.error("Firebase Error:", err);
//           alert("Something went wrong!");
//         }
//       }}
//     >
//       <div className="place-order-left">
//         <p className="title">Delivery Information</p>
//         <div className="multi-fields">
//           <input
//             type="text"
//             name="firstName"
//             placeholder="First Name"
//             value={formData.firstName}
//             onChange={handleChange}
//           />
//           <input
//             type="text"
//             name="lastName"
//             placeholder="Last Name"
//             value={formData.lastName}
//             onChange={handleChange}
//           />
//         </div>
//         <input
//           type="email"
//           name="email"
//           placeholder="Email address"
//           value={formData.email}
//           onChange={handleChange}
//         />
//         <input
//           type="text"
//           name="street"
//           placeholder="Street"
//           value={formData.street}
//           onChange={handleChange}
//         />
//         <div className="multi-fields">
//           <input
//             type="text"
//             name="city"
//             placeholder="City"
//             value={formData.city}
//             onChange={handleChange}
//           />
//           <input
//             type="text"
//             name="state"
//             placeholder="State"
//             value={formData.state}
//             onChange={handleChange}
//           />
//         </div>
//         <div className="multi-fields">
//           <input
//             type="text"
//             name="zip"
//             placeholder="Zip code"
//             value={formData.zip}
//             onChange={handleChange}
//           />
//           <input
//             type="text"
//             name="country"
//             placeholder="Country"
//             value={formData.country}
//             onChange={handleChange}
//           />
//         </div>
//         <input
//           type="text"
//           name="phone"
//           placeholder="Phone"
//           value={formData.phone}
//           onChange={handleChange}
//         />
//       </div>
//       <div className="place-order-right">
//         <div className="cart-total">
//           <h2>Cart Total</h2>
//           <div>
//             <div className="cart-total-details">
//               <p>Subtotal</p>
//               <p>${getTotalCartAmount()}</p>
//             </div>
//             <hr />
//             <div className="cart-total-details">
//               <p>Delivery</p>
//               <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
//             </div>
//             <hr />
//             <div className="cart-total-details">
//               <b>total</b>
//               <b>
//                 ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
//               </b>
//             </div>
//           </div>
//           <button>PROCEED TO PAYMENT</button>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default PlaceOrder;

import { createUserWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../../firebaseConfig";
import { collection, addDoc } from "firebase/firestore";
import { useState, useContext } from "react";
import "./PlaceOrder.css";
import { StoreContext } from "../../Context/StoreContext";

const PlaceOrder = () => {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    street: "",
    city: "",
    state: "",
    zip: "",
    country: "",
    phone: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const { getTotalCartAmount } = useContext(StoreContext);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // ✅ Create a user in Firebase Auth (you may use a default password)
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        formData.email,
        "defaultPassword123" // Replace with actual password collection if needed
      );

      const user = userCredential.user;

      // ✅ Then store the order in Firestore with user ID
      await addDoc(collection(db, "orders"), {
        uid: user.uid,
        ...formData,
        cartTotal: getTotalCartAmount(),
        delivery: getTotalCartAmount() === 0 ? 0 : 2,
        total: getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2,
        createdAt: new Date(),
      });

      alert("Order placed and user registered successfully!");

      // Clear form
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        zip: "",
        country: "",
        phone: "",
      });
    } catch (err) {
      console.error("Firebase Error:", err);
      alert("Error: " + err.message);
    }
  };

  return (
    <form className="place-order" onSubmit={handleSubmit}>
      <div className="place-order-left">
        <p className="title">Delivery Information</p>
        <div className="multi-fields">
          <input
            type="text"
            name="firstName"
            placeholder="First Name"
            value={formData.firstName}
            onChange={handleChange}
          />
          <input
            type="text"
            name="lastName"
            placeholder="Last Name"
            value={formData.lastName}
            onChange={handleChange}
          />
        </div>
        <input
          type="email"
          name="email"
          placeholder="Email address"
          value={formData.email}
          onChange={handleChange}
        />
        <input
          type="text"
          name="street"
          placeholder="Street"
          value={formData.street}
          onChange={handleChange}
        />
        <div className="multi-fields">
          <input
            type="text"
            name="city"
            placeholder="City"
            value={formData.city}
            onChange={handleChange}
          />
          <input
            type="text"
            name="state"
            placeholder="State"
            value={formData.state}
            onChange={handleChange}
          />
        </div>
        <div className="multi-fields">
          <input
            type="text"
            name="zip"
            placeholder="Zip code"
            value={formData.zip}
            onChange={handleChange}
          />
          <input
            type="text"
            name="country"
            placeholder="Country"
            value={formData.country}
            onChange={handleChange}
          />
        </div>
        <input
          type="text"
          name="phone"
          placeholder="Phone"
          value={formData.phone}
          onChange={handleChange}
        />
      </div>
      <div className="place-order-right">
        <div className="cart-total">
          <h2>Cart Total</h2>
          <div>
            <div className="cart-total-details">
              <p>Subtotal</p>
              <p>${getTotalCartAmount()}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <p>Delivery</p>
              <p>${getTotalCartAmount() === 0 ? 0 : 2}</p>
            </div>
            <hr />
            <div className="cart-total-details">
              <b>total</b>
              <b>
                ${getTotalCartAmount() === 0 ? 0 : getTotalCartAmount() + 2}
              </b>
            </div>
          </div>
          <button>PROCEED TO PAYMENT</button>
        </div>
      </div>
    </form>
  );
};

export default PlaceOrder;
