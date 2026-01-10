import { useState, useMemo } from 'react';
import EditableGroceryItem from './EditableGroceryItem';



function GroceryListCard({ list, onDeleteItem, onUpdateItem, onAddItem }) {
  const [addingItem, setAddingItem] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemQty, setNewItemQty] = useState('');
  const [newItemUnit, setNewItemUnit] = useState('pcs');

  const handleAddItem = async (e) => {
    e.preventDefault();
    if (!newItemName.trim() || !newItemQty) return;

    try {
      await onAddItem(list._id, {
        name: newItemName.trim(),
        quantity: Number(newItemQty),
        unit: newItemUnit
      });
      setNewItemName('');
      setNewItemQty('');
      setNewItemUnit('pcs');
      setAddingItem(false);
    } catch (error) {
      console.error('Failed to add item:', error);
      alert('Failed to add item');
    }
  };

  return (
    <div className="grocery-list-card">
      <div className="grocery-list-card-header">
        <div className="grocery-list-card-info">
          <h2 className="grocery-list-card-title">Current Grocery List</h2>
          <span className="grocery-list-card-count">
            {list.items.length} {list.items.length === 1 ? 'item' : 'items'}
          </span>
        </div>
      </div>

      <div className="grocery-list-card-items">
        {list.items.map((item, index) => (
          <EditableGroceryItem
            key={item._id || index}
            item={item}
            listId={list._id}
            itemIndex={index}
            onDelete={onDeleteItem}
            onUpdate={onUpdateItem}
          />
        ))}

        {/* Add New Item Section */}
        {addingItem ? (
           <div className="editable-grocery-item editing" style={{ marginTop: '1rem' }}>
             <div className="edit-form">
               <input
                 type="text"
                 className="edit-input edit-name"
                 value={newItemName}
                 onChange={(e) => setNewItemName(e.target.value)}
                 placeholder="New item name"
                 autoFocus
               />
               <div className="edit-quantity-group">
                 <input
                   type="number"
                   className="edit-input edit-quantity"
                   value={newItemQty}
                   onChange={(e) => setNewItemQty(e.target.value)}
                   placeholder="Qty"
                   min="0.1"
                   step="0.1"
                 />
                 <select
                   className="edit-input edit-unit"
                   value={newItemUnit}
                   onChange={(e) => setNewItemUnit(e.target.value)}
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
                 onClick={handleAddItem}
                 title="Add"
               >
                 Add
               </button>
               <button 
                 className="cancel-btn" 
                 onClick={() => setAddingItem(false)}
                 title="Cancel"
               >
                 Cancel
               </button>
             </div>
           </div>
        ) : (
          <button 
            className="add-item-btn"
            onClick={() => setAddingItem(true)}
          >
            + Add new item
          </button>
        )}
      </div>
    </div>
  );
}

export default GroceryListCard;
