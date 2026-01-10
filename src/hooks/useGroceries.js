import { useState, useEffect } from 'react';

const API_URL = '/api/groceries';

export function useGroceries() {
  const [groceryLists, setGroceryLists] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchGroceries();
  }, []);

  const fetchGroceries = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error('Failed to fetch groceries');
      }
      const data = await response.json();
      // Sort by date descending (most recent first)
      const sortedLists = data.sort((a, b) => new Date(b.date) - new Date(a.date));
      setGroceryLists(sortedLists);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Get the current (most recent) list
  const currentList = groceryLists.length > 0 ? groceryLists[0] : null;
  
  // Get items from the current list
  const groceries = currentList ? currentList.items.map((item, index) => ({
    ...item,
    _id: `${currentList._id}_${index}`, // Create a unique ID for each item
    listId: currentList._id,
    itemIndex: index
  })) : [];

  const addGrocery = async (grocery) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...grocery, action: 'add' }),
      });

      if (!response.ok) {
        throw new Error('Failed to create grocery list');
      }

      const newList = await response.json();
      // Add the new list to the beginning (most recent)
      setGroceryLists((prev) => [newList, ...prev]);
      return newList;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const addItemToList = async (listId, item) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ ...item, listId, action: 'update' }),
      });

      if (!response.ok) {
        throw new Error('Failed to add item to list');
      }

      // Refresh to show new item
      await fetchGroceries();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteGrocery = async (listId) => {
    try {
      const response = await fetch(`${API_URL}/${listId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete grocery list');
      }

      setGroceryLists((prev) => prev.filter((list) => list._id !== listId));
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateGroceryItem = async (listId, itemId, updatedItem) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'updateItem',
          listId,
          itemId,
          ...updatedItem
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to update grocery item');
      }

      // Refresh the list to get updated data
      await fetchGroceries();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const deleteGroceryItem = async (listId, itemId, name, quantity, unit) => {
    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          action: 'deleteItem',
          listId,
          itemId,
          name,
          quantity,
          unit
        }),
      });

      if (!response.ok) {
        throw new Error('Failed to delete grocery item');
      }

      // Refresh the list to get updated data
      await fetchGroceries();
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return { 
    groceries, 
    groceryLists,
    currentList,
    loading, 
    error, 
    addGrocery, 
    addItemToList,
    deleteGrocery,
    updateGroceryItem,
    deleteGroceryItem,
    refresh: fetchGroceries 
  };
}

