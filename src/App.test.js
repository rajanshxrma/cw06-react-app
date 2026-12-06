import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import App from './App';

describe('CW-06 React Fundamentals App', () => {
    test('renders HelloWorld heading and initial Counter state of 5', () => {
        render(<App />);
        expect(screen.getByText('Hello World!')).toBeInTheDocument();
        expect(screen.getByText('5')).toBeInTheDocument();
    });

    test('increments counter when Increment button is clicked', () => {
        render(<App />);
        const button = screen.getByRole('button', { name: /increment/i });
        fireEvent.click(button);
        expect(screen.getByText('6')).toBeInTheDocument();
        fireEvent.click(button);
        fireEvent.click(button);
        expect(screen.getByText('8')).toBeInTheDocument();
    });

    test('filters produce by search, category dropdown, and both combined', () => {
        render(<App />);
        const searchInput = screen.getByPlaceholderText(/search/i);

        // Initial render includes both fruits and vegetables
        expect(screen.getByText('Apple')).toBeInTheDocument();
        expect(screen.getByText('Carrot')).toBeInTheDocument();

        // Filter by Fruit category
        fireEvent.click(screen.getByRole('button', { name: /filter/i }));
        fireEvent.click(screen.getByText('Fruit'));
        expect(screen.getByText('Apple')).toBeInTheDocument();
        expect(screen.queryByText('Carrot')).not.toBeInTheDocument();

        // Combined search ("app") + Fruit -> Apple and Pineapple only
        fireEvent.change(searchInput, { target: { value: 'app' } });
        expect(screen.getByText('Apple')).toBeInTheDocument();
        expect(screen.getByText('Pineapple')).toBeInTheDocument();
        expect(screen.queryByText('Banana')).not.toBeInTheDocument();

        // Switch dropdown to Vegetables while search is "app" -> 0 matches
        fireEvent.click(screen.getByRole('button', { name: /filter/i }));
        fireEvent.click(screen.getByText('Vegetables'));
        expect(screen.queryByText('Apple')).not.toBeInTheDocument();

        // Clear search while Vegetables is selected -> Vegetables appear
        fireEvent.change(searchInput, { target: { value: '' } });
        expect(screen.getByText('Carrot')).toBeInTheDocument();
        expect(screen.getByText('Broccoli')).toBeInTheDocument();
        expect(screen.queryByText('Banana')).not.toBeInTheDocument();

        // Punctuation input does not crash literal .includes()
        fireEvent.change(searchInput, { target: { value: '[+' } });
        expect(screen.getByText(/no produce items match/i)).toBeInTheDocument();
    });
});
