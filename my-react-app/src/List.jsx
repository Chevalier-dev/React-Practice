import React from 'react'

const List = (props) => {
    
 

    // fruits.sort((a,b) => a.name.localeCompare(b.name));//Sorting Alphabetically
    // fruits.sort((a,b) => b.name.localeCompare(a.name));//Sorting Reverse Alphabetically
    // fruits.sort((a,b) => b.calories - a.calories);//Sorting reverse Numerically
    // fruits.sort((a,b) => a.calories -b.calories);//Sorting Numerically

    // const lowCalFruits = fruits.filter(fruit => fruit.calories < 60);
    // const highCalFruits = fruits.filter(fruit => fruit.calories > 50);

    const itemLists = props.items;
    const category = props.category;

    const ListItems = itemLists.map(itemList => 
    <li key= {itemList.id}>{itemList.name}: &nbsp;{itemList.calories}</li>)

    return (<><h3>{category}</h3><ol>{ListItems}</ol></>)
}

export default List  