import { useState } from 'react';
import { useGroceries } from './hooks/useGroceries';
import GroceryListCard from './components/GroceryListCard';
import AddGroceryForm from './components/AddGroceryForm';
import PreviousLists from './components/PreviousLists';

function App() {
  const { groceryLists, loading, error, addGrocery, deleteGrocery, updateGroceryItem, deleteGroceryItem, addItemToList } = useGroceries();
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Get the latest (current) grocery list
  const currentList = groceryLists.length > 0 ? groceryLists[0] : null;

  const handleAddGrocery = async (item) => {
    await addGrocery(item);
  };

  return (
    <div className="container">
      <div className="header-container">
        <h1 className='header'>RUDHRA GROCERY LIST</h1>
        {!isHistoryOpen && (
          <button 
            className="header-link"
            onClick={() => setIsHistoryOpen(true)}
            aria-label="View old lists"
          >
            Old lists
          </button>
        )}
      </div>
      
      {loading && <div className="status-msg">Loading groceries...</div>}
      
      {error && <div className="status-msg" style={{ color: '#f87171' }}>{error}</div>}
      
      {!loading && !error && (
        <div className="grocery-list">
          {!currentList || currentList.items.length === 0 ? (
            <div className="status-msg">No groceries yet. Click the + button to add some!</div>
          ) : (
            <GroceryListCard 
              list={currentList} 
              onDeleteItem={deleteGroceryItem}
              onUpdateItem={updateGroceryItem}
              onAddItem={addItemToList}
            />
          )}
        </div>
      )}

      <AddGroceryForm 
        onAdd={handleAddGrocery} 
        isHistoryOpen={isHistoryOpen} 
      />
      <PreviousLists 
        isOpen={isHistoryOpen} 
        onClose={() => setIsHistoryOpen(false)}
        groceryLists={groceryLists}
      />
    </div>
  );
}

export default App;
