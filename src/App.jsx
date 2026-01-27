import React from 'react';

const App = () => {
  const now = new Date()
  const a = 10
  const b = 20
  console.log(now, a, b, a + b)

  return React.createElement(
    'div',
    null,
    React.createElement(
      'p', null, `Hello world. It is ${now.toString()}`
    ),
    React.createElement(
      'p', null, `The sum of ${a} and ${b} is ${a + b}`
    )
  )
}

export default App