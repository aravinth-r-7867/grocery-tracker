import { useState } from 'react';

function AddGroceryForm({ onAdd, isHistoryOpen }) {
  const [name, setName] = useState('');
  const [quantity, setQuantity] = useState('');
  const [unit, setUnit] = useState('pcs');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || !quantity) return;

    setIsSubmitting(true);
    try {
      await onAdd({ name, quantity, unit });
      setName('');
      setQuantity('');
      setUnit('pcs');
      setIsExpanded(false); // Collapse after adding
    } catch (error) {
      console.error("Failed to add grocery", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    setIsExpanded(false);
    // Reset form when closing
    setName('');
    setQuantity('');
    setUnit('pcs');
  };

  if (!isExpanded) {
    // Hide FAB button when history is open
    if (isHistoryOpen) return null;
    
    return (
      <div className="add-grocery-form">
        <button 
          className="fab-button" 
          onClick={() => setIsExpanded(true)}
          aria-label="Create new list"
          title="Create new list"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <div className="add-grocery-form">
      <div className="form-overlay" onClick={handleClose}></div>
      <form className="form-expanded" onSubmit={handleSubmit}>
        <div className="form-header">
          <h2 className="form-title">
            Create New List
          </h2>
          <button 
            type="button" 
            className="close-btn" 
            onClick={handleClose}
            aria-label="Close form"
          >
            ✕
          </button>
        </div>
        
        <div className="form-group">
          <input
            type="text"
            placeholder="First item name (e.g., Milk)"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="form-input"
            autoFocus
          />
        </div>
        
        <div className="form-row">
          <input
            type="number"
            placeholder="Qty"
            value={quantity}
            onChange={(e) => setQuantity(e.target.value)}
            required
            min="0.1"
            step="0.1"
            className="form-input qty-input"
          />
          <select
            value={unit}
            onChange={(e) => setUnit(e.target.value)}
            className="form-select"
          >
            <option value="pcs">pcs</option>
            <option value="kg">kg</option>
            <option value="g">g</option>
            <option value="ltr">ltr</option>
            <option value="pkt">pkt</option>
          </select>
        </div>
        
        <button type="submit" className="submit-btn" disabled={isSubmitting}>
          {isSubmitting ? 'Creating...' : 'Create List'}
        </button>
      </form>
    </div>
  );
}

export default AddGroceryForm;
