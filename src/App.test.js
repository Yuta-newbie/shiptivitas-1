import React from 'react';
import ReactDOM from 'react-dom';
import App from './App';
import Board from './Board';

jest.mock('dragula', () => jest.fn(() => ({ destroy: jest.fn() })));

it('renders without crashing', () => {
  const div = document.createElement('div');
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});

it('initializes dragula for the swimlane columns', () => {
  const Dragula = require('dragula');
  const div = document.createElement('div');

  ReactDOM.render(<Board />, div);

  expect(Dragula).toHaveBeenCalledTimes(1);
  const dragulaArgs = Dragula.mock.calls[0][0];
  expect(dragulaArgs).toHaveLength(3);
  expect(dragulaArgs[0]).toBeInstanceOf(Element);
  expect(dragulaArgs[1]).toBeInstanceOf(Element);
  expect(dragulaArgs[2]).toBeInstanceOf(Element);

  ReactDOM.unmountComponentAtNode(div);
});
