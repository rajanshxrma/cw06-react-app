import React, { Component } from 'react';
import './App.css';
import HelloWorld from './HelloWorld';
import Counter from './Counter';
import FilteredList from './FilteredList';

// Produce dataset with unique names and singular type values ("Fruit" / "Vegetable")
const produce = [
    { name: "Apple", type: "Fruit" },
    { name: "Pineapple", type: "Fruit" },
    { name: "Banana", type: "Fruit" },
    { name: "Pear", type: "Fruit" },
    { name: "Strawberry", type: "Fruit" },
    { name: "Orange", type: "Fruit" },
    { name: "Carrot", type: "Vegetable" },
    { name: "Broccoli", type: "Vegetable" },
    { name: "Spinach", type: "Vegetable" },
    { name: "Lettuce", type: "Vegetable" },
    { name: "Cucumber", type: "Vegetable" },
    { name: "Bell pepper", type: "Vegetable" }
];

// Module 5: Top-level container composing HelloWorld, Counter, and FilteredList
// References: CSC 4370 React lecture notes, React 16 docs, and React-Bootstrap 0.32 docs
class App extends Component {
    render() {
        return (
            <div className="App">
                <main className="app-shell">
                    <HelloWorld />
                    <Counter />
                    <FilteredList items={produce} />
                </main>
            </div>
        );
    }
}

export default App;
