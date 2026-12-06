import React, { Component } from 'react';
import { DropdownButton, MenuItem } from 'react-bootstrap';
import List from './List';

// Module 4: Search and category dropdown filter combined with AND logic
class FilteredList extends Component {
    constructor(props) {
        super(props);

        this.state = {
            search: "",
            type: "All"
        };
    }

    // Updates search state whenever the user types in the search input
    onSearch = (event) => {
        this.setState({ search: event.target.value.trim().toLowerCase() });
    };

    // Updates selected produce category from DropdownButton eventKey
    onFilter = (eventKey) => {
        this.setState({ type: eventKey });
    };

    // Uses literal .includes() and requires both search and category to match
    filterItem = (item) => {
        const matchesSearch = item.name.toLowerCase().includes(this.state.search);
        const matchesType = this.state.type === "All" || item.type === this.state.type;
        return matchesSearch && matchesType;
    };

    render() {
        const filteredItems = this.props.items.filter(this.filterItem);
        const activeLabel = this.state.type === "Vegetable" ? "Vegetables" : this.state.type;

        return (
            <section className="filter-list task-card" aria-label="Produce filter">
                <h2>Produce Directory</h2>

                <div className="filter-controls">
                    <DropdownButton
                        id="produce-type"
                        title="Filter"
                        onSelect={this.onFilter}
                    >
                        <MenuItem eventKey="All">All</MenuItem>
                        <MenuItem eventKey="Fruit">Fruit</MenuItem>
                        <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
                    </DropdownButton>

                    <input
                        type="text"
                        className="search-input"
                        placeholder="Search produce (e.g. app)"
                        aria-label="Search produce"
                        onChange={this.onSearch}
                    />
                </div>

                <p className="filter-summary">
                    Showing {filteredItems.length} of {this.props.items.length} items (Category: {activeLabel})
                </p>

                {filteredItems.length === 0 ? (
                    <p className="empty-state">No produce items match your search and filter.</p>
                ) : null}

                <List items={filteredItems} />
            </section>
        );
    }
}

export default FilteredList;
