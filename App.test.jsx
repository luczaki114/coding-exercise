import React, { memo } from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { List, ListItem } from './App';

const testItems = [
  { name: 'tiny navy apple', color: 'navy' },
  { name: 'tiny blue apple', color: 'blue' },
];

describe('Item selection', () => {
  beforeEach(() => {
    document.getElementById('root').innerHTML = '';
  });

  // Requirement 1: Clicking an item selects/unselects it.
  it('selects an item on click and unselects it on a second click', async () => {
    render(<List items={testItems} />);
    const item = screen.getByText('tiny navy apple');
    await userEvent.click(item);
    expect(item).toHaveClass('List__item--selected');
    await userEvent.click(item);
    expect(item).not.toHaveClass('List__item--selected');
  });

  // Requirement 2: Multiple items can be selected at a time.
  it('allows multiple items to be selected simultaneously', async () => {
    render(<List items={testItems} />);
    await userEvent.click(screen.getByText('tiny navy apple'));
    await userEvent.click(screen.getByText('tiny blue apple'));
    expect(screen.getByText('tiny navy apple')).toHaveClass('List__item--selected');
    expect(screen.getByText('tiny blue apple')).toHaveClass('List__item--selected');
  });

  // Requirement 3: Avoid unnecessary re-renders of each list item.
  test('unaffected ListItems do not re-render when a sibling is selected', () => {
    const renderCounts = {};

    const SpyItem = memo(({ item, onToggle }) => {
      renderCounts[item.name] = (renderCounts[item.name] || 0) + 1;
      return <li onClick={() => onToggle(item.name)}>{item.name}</li>;
    });

    const items = [
      { name: 'item-a', color: 'red' },
      { name: 'item-b', color: 'blue' },
      { name: 'item-c', color: 'green' },
    ];

    render(<List items={items} ItemComponent={SpyItem} />);

    expect(renderCounts).toEqual({ 'item-a': 1, 'item-b': 1, 'item-c': 1 });

    fireEvent.click(screen.getByText('item-a'));

    expect(renderCounts['item-a']).toBe(2);
    expect(renderCounts['item-b']).toBe(1);
    expect(renderCounts['item-c']).toBe(1);
  });

  // Requirement 4: Currently selected items should be visually highlighted.
  it('adds a selected CSS class to the clicked item and not to others', async () => {
    render(<List items={testItems} />);
    const target = screen.getByText('tiny navy apple');
    const other = screen.getByText('tiny blue apple');
    await userEvent.click(target);
    expect(target).toHaveClass('List__item--selected');
    expect(other).not.toHaveClass('List__item--selected');
  });

  // Requirement 5: Currently selected items' names should be shown at the top.
  it('shows selected item names at the top and removes them on deselect', async () => {
    render(<List items={testItems} />);
    expect(document.querySelector('.SelectedDisplay')).not.toBeInTheDocument();
    await userEvent.click(screen.getByText('tiny navy apple'));
    await userEvent.click(screen.getByText('tiny blue apple'));
    const display = document.querySelector('.SelectedDisplay');
    expect(display).toHaveTextContent('tiny navy apple');
    expect(display).toHaveTextContent('tiny blue apple');
    await userEvent.click(screen.getByText('tiny navy apple'));
    expect(display).not.toHaveTextContent('tiny navy apple');
    expect(display).toHaveTextContent('tiny blue apple');
  });
});
