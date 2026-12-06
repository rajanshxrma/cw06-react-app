import React, { Component } from 'react';

// Module 3: Stateless display list receiving filtered items via props
class List extends Component {
    renderList() {
        const items = this.props.items.map(item => {
            return (
                <li key={item.name} className="produce-item">
                    {item.name}
                </li>
            );
        });

        return items;
    }

    render() {
        return (
            <ul className="produce-list">
                {this.renderList()}
            </ul>
        );
    }
}

export default List;
