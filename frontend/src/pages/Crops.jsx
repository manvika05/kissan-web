import React, { useState } from 'react';
import Navbar from '../components/Navbar';
import CropCard from '../components/CropCard';
import GlassCard from '../components/GlassCard';
import { 
    Wheat, 
    Leaf, 
    Carrot, 
    Apple, 
    Banana, 
    Citrus, 
    Sprout, 
    Bean, 
    Tractor, 
    Package 
} from 'lucide-react';

const initialCrops = [
    { name: 'Wheat / गेहूं', category: 'grains', icon: <Wheat size={48} />, price: 2200, status: 'available' },
    { name: 'Rice / चावल', category: 'grains', icon: <Wheat size={48} />, price: 3000, status: 'available' },
    { name: 'Maize / मक्का', category: 'grains', icon: <Wheat size={48} />, price: 1800, status: 'available' },
    { name: 'Barley / जौ', category: 'grains', icon: <Wheat size={48} />, price: 2000, status: 'available' },

    { name: 'Chickpeas / चना', category: 'pulses', icon: <Bean size={48} />, price: 5000, status: 'available' },
    { name: 'Lentils / दाल', category: 'pulses', icon: <Bean size={48} />, price: 6200, status: 'available' },
    { name: 'Kidney Beans / राजमा', category: 'pulses', icon: <Bean size={48} />, price: 7500, status: 'available' },

    { name: 'Potato / आलू', category: 'vegetables', icon: <Carrot size={48} />, price: 1500, status: 'available' },
    { name: 'Onion / प्याज', category: 'vegetables', icon: <Carrot size={48} />, price: 2500, status: 'available' },
    { name: 'Tomato / टमाटर', category: 'vegetables', icon: <Carrot size={48} />, price: 3500, status: 'pending' },
    { name: 'Cabbage / पत्ता गोभी', category: 'vegetables', icon: <Leaf size={48} />, price: 1200, status: 'available' },
    { name: 'Cauliflower / फूलगोभी', category: 'vegetables', icon: <Leaf size={48} />, price: 1600, status: 'available' },

    { name: 'Apple / सेब', category: 'fruits', icon: <Apple size={48} />, price: 8000, status: 'available' },
    { name: 'Mango / आम', category: 'fruits', icon: <Leaf size={48} />, price: 5500, status: 'sold' },
    { name: 'Banana / केला', category: 'fruits', icon: <Banana size={48} />, price: 3000, status: 'available' },
    { name: 'Orange / संतरा', category: 'fruits', icon: <Citrus size={48} />, price: 4500, status: 'available' },

    { name: 'Sugarcane / गन्ना', category: 'cash', icon: <Sprout size={48} />, price: 350, status: 'available' },
    { name: 'Cotton / कपास', category: 'cash', icon: <Sprout size={48} />, price: 7000, status: 'available' },
    { name: 'Mustard / सरसों', category: 'cash', icon: <Sprout size={48} />, price: 5200, status: 'available' }
];

export default function Crops() {
  const [searchQuery, setSearchQuery] = useState('');
  const [category, setCategory] = useState('all');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedCrop, setSelectedCrop] = useState('');

  const filteredCrops = initialCrops.filter(crop => {
      const matchesSearch = crop.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = category === 'all' || crop.category === category;
      return matchesSearch && matchesCategory;
  });

  const openSellModal = (cropName) => {
      setSelectedCrop(cropName);
      setIsModalOpen(true);
  };

  const closeSellModal = () => {
      setIsModalOpen(false);
      setSelectedCrop('');
  };

  const submitSell = (e) => {
      e.preventDefault();
      alert("Success! Your crop listing has been created.");
      closeSellModal();
  };

  return (
    <>
      <Navbar />

      <div className="crops-container">
          <GlassCard className="crops-header" style={{padding: "30px", marginBottom: "40px"}}>
              <h1 className="page-title-with-icon">
                Available Crops & Sell Your Produce <Wheat size={40} />
              </h1>
              <p>Explore a wide variety of crops and easily list your produce for sale. Farmers can select their crops, enter the quantity they want to sell, and connect with buyers directly without middlemen.</p>
              <div className="crops-header-actions" style={{marginTop: "20px"}}>
                  <button className="btn-action btn-my-listings" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', margin: '0 auto'}}>
                    <Package size={20} /> My Listings / मेरी लिस्टिंग
                  </button>
              </div>
          </GlassCard>

          <div className="crops-toolbar">
              <div style={{display: "flex", flex: 1, position: "relative"}}>
                <input 
                    type="text" 
                    placeholder="Search crop by name..." 
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)} 
                    style={{width: "100%"}}
                />
              </div>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  <option value="all">All Categories</option>
                  <option value="grains">Grains</option>
                  <option value="pulses">Pulses</option>
                  <option value="vegetables">Vegetables</option>
                  <option value="fruits">Fruits</option>
                  <option value="cash">Cash Crops</option>
              </select>
              <input type="text" placeholder="Location (e.g., Punjab)" />
          </div>

          <div className="crops-grid" id="cropsGrid">
              {filteredCrops.length > 0 ? (
                  filteredCrops.map((crop, index) => (
                      <CropCard 
                          key={index}
                          icon={crop.icon}
                          name={crop.name}
                          price={crop.price}
                          status={crop.status}
                          onSellClick={openSellModal}
                      />
                  ))
              ) : (
                  <p style={{textAlign: "center", width: "100%", fontSize: "18px"}}>No crops found matching your filters.</p>
              )}
          </div>

          <div className="crops-footer">
              <p>Start listing your crops today and reach more buyers with ease. We ensure better pricing, transparency, and faster selling.</p>
          </div>
      </div>

      {isModalOpen && (
          <div className="modal" style={{display: 'flex'}} onClick={closeSellModal}>
              <div className="modal-content" onClick={e => e.stopPropagation()}>
                  <span className="close-btn" onClick={closeSellModal}>&times;</span>
                  <h2>List Crop for Sale</h2>
                  <p className="modal-desc">Enter the quantity of your crop and provide details. Buyers will contact you directly.</p>
                  
                  <form className="vertical-form" style={{gap: '15px'}} onSubmit={submitSell}>
                      <div className="input-group">
                          <label>Crop Name / फसल का नाम</label>
                          <input type="text" readOnly className="readonly-input skeuo-input" value={selectedCrop} />
                      </div>
                      <div className="input-group">
                          <label>Quantity / मात्रा (kg or quintal) <span className="required">*</span></label>
                          <input type="text" required placeholder="e.g. 50 quintal" className="skeuo-input" />
                      </div>
                      <div className="input-group">
                          <label>Asking Price / कीमत (Optional) </label>
                          <input type="text" placeholder="e.g. ₹2300/q (Leaves blank for market price)" className="skeuo-input" />
                      </div>
                      <div className="input-group">
                          <label>Location / स्थान <span className="required">*</span></label>
                          <input type="text" required placeholder="Village, District, State" className="skeuo-input" />
                      </div>
                      <div className="input-group">
                          <label>Contact Number / संपर्क नंबर <span className="required">*</span></label>
                          <input type="tel" required placeholder="+91 XXXXX XXXXX" className="skeuo-input" />
                      </div>
                      <button type="submit" className="login-button skeuo-button">Submit Listing / लिस्टिंग जमा करें</button>
                  </form>
              </div>
          </div>
      )}
    </>
  );
}
