import { useState } from 'react';

function EditableGroceryItem({ item, listId, itemIndex, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editedName, setEditedName] = useState(item.name);
  const [editedQuantity, setEditedQuantity] = useState(item.quantity);
  const [editedUnit, setEditedUnit] = useState(item.unit || '');

  const handleSave = async () => {
    if (!editedName.trim() || !editedQuantity) {
      alert('Name and quantity are required');
      return;
    }

    try {
      await onUpdate(listId, item._id, {
        name: editedName.trim(),
        quantity: Number(editedQuantity),
        unit: editedUnit.trim()
      });
      setIsEditing(false);
    } catch (error) {
      console.error('Failed to update item:', error);
      alert('Failed to update item');
    }
  };

  const handleCancel = () => {
    setEditedName(item.name);
    setEditedQuantity(item.quantity);
    setEditedUnit(item.unit || '');
    setIsEditing(false);
  };

  const handleDelete = async () => {
    if (window.confirm(`Delete "${item.name}"?`)) {
      try {
        await onDelete(listId, item._id, item.name, item.quantity, item.unit);
      } catch (error) {
        console.error('Failed to delete item:', error);
        alert('Failed to delete item');
      }
    }
  };

  if (isEditing) {
    return (
      <div className="editable-grocery-item editing">
        <div className="edit-form">
          <input
            type="text"
            className="edit-input edit-name"
            value={editedName}
            onChange={(e) => setEditedName(e.target.value)}
            placeholder="Item name"
            autoFocus
          />
          <div className="edit-quantity-group">
            <input
              type="number"
              className="edit-input edit-quantity"
              value={editedQuantity}
              onChange={(e) => setEditedQuantity(e.target.value)}
              placeholder="Qty"
              min="0"
              step="0.1"
            />
            <select
              className="edit-input edit-unit"
              value={editedUnit}
              onChange={(e) => setEditedUnit(e.target.value)}
            >
              <option value="pcs">pcs</option>
              <option value="kg">kg</option>
              <option value="g">g</option>
              <option value="ltr">ltr</option>
              <option value="pkt">pkt</option>
            </select>
          </div>
        </div>
        <div className="edit-actions">
          <button 
            className="save-btn" 
            onClick={handleSave}
            title="Save"
          >
            Save
          </button>
          <button 
            className="cancel-btn" 
            onClick={handleCancel}
            title="Cancel"
          >
            Cancel
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="editable-grocery-item">
      <div className="custom-checkbox"></div>
      <div className="item-info">
        <span className="item-name">{item.name}</span>
        <span className="item-quantity">
          {item.quantity} {item.unit}
        </span>
      </div>
      <div className="item-actions">
        <button 
          className="edit-btn" 
          onClick={() => setIsEditing(true)}
          aria-label="Edit item"
          title="Edit"
        >
          ✎
        </button>
        <button 
          className="delete-btn" 
          onClick={handleDelete}
          aria-label="Delete item"
          title="Delete"
        >
          ×
        </button>
      </div>
    </div>
  );
}

export default EditableGroceryItem;
