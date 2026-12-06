import React, { Component } from 'react';

// Module 2: Stateful counter component updated through setState()
class Counter extends Component {
    constructor(props) {
        super(props);

        this.state = {
            count: 5
        };
    }

    incrementCount = () => {
        this.setState(previous => ({
            count: previous.count + 1
        }));
    };

    render() {
        return (
            <section className="counter task-card" aria-label="Interactive counter">
                <h2>Counter</h2>
                <p className="count-display">{this.state.count}</p>
                <button
                    type="button"
                    className="counter-btn"
                    onClick={this.incrementCount}
                >
                    Increment
                </button>
            </section>
        );
    }
}

export default Counter;
