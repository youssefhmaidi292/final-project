import { useState } from "react";
import '../styles/Ondelconf.css'
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';


function Ondelconf({ isOpen, onClose, onConfirm }) {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const navigate = useNavigate();

  if (!isOpen) return null;

const handleConfirm = () => {
    if (!name || !address|| !phone) {
    toast.error("Please fill in all fields before confirming.");
    return;
  }
  const details = { name, address, phone };
  localStorage.setItem("deliveryDetails", JSON.stringify(details));
  onConfirm({ name, address, phone });
  onClose();
    setTimeout(() => {
    navigate("/receipts");
  }, 500);
};
  return (
    <div className="modalov">
      <div className="modalco">
        <h2>Enter Your Details</h2>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="text"
          placeholder="Address"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
        />
        <input
          type="number"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />
        <button onClick={handleConfirm}>Confirm</button>
        <button onClick={onClose}>Cancel</button>
      </div>  
    </div>
  );
}

export default Ondelconf;
