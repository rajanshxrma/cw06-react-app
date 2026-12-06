import React, { Component } from 'react';

// Module 1: Reusable header component rendered via JSX
class HelloWorld extends Component {
    render() {
        return (
            <header className="hello-card">
                <h1>Hello World!</h1>
                <p className="hello-subtitle">
                    CSC 4370 CW-06: React Components, State, Props, and Filtering
                </p>
            </header>
        );
    }
}

export default HelloWorld;
