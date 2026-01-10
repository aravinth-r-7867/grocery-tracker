import { useMemo } from 'react';

const CARD_COLORS = [
  'yellow', 'red', 'orange', 'green', 'teal', 
  'blue', 'purple', 'pink', 'brown', 'gray'
];

function PreviousLists({ isOpen, onClose, groceryLists = [] }) {
  if (!isOpen) return null;

  // Skip the first list (current list) and show only previous lists
  const previousLists = useMemo(() => {
    return groceryLists.slice(1).map((list) => {
      // Assign a consistent color based on the list's ID
      const hash = list._id.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
      const color = CARD_COLORS[hash % CARD_COLORS.length];
      
      return {
        ...list,
        color
      };
    });
  }, [groceryLists]);

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <div className="previous-lists-overlay">
      <div className="previous-lists-container">
        <div className="previous-lists-header">
          <h2 className="previous-lists-title">📋 Previous Lists</h2>
          <button 
            className="close-btn" 
            onClick={onClose}
            aria-label="Close previous lists"
          >
            ✕
          </button>
        </div>
        
        <div className="previous-lists-grid">
          {previousLists.length === 0 ? (
            <div className="status-msg">No previous lists yet. Keep adding groceries!</div>
          ) : (
            previousLists.map((list) => (
              <div key={list._id} className={`previous-list-card color-${list.color}`}>
                <div className="previous-list-date">{formatDate(list.date)}</div>
                <div className="previous-list-items">
                  {list.items.map((item, index) => (
                    <div key={index} className="previous-list-item">
                      <span className="item-name">{item.name}</span>
                      <span className="item-qty">{item.quantity} {item.unit}</span>
                    </div>
                  ))}
                </div>
                <div className="previous-list-footer">
                  {list.items.length} {list.items.length === 1 ? 'item' : 'items'}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default PreviousLists;
