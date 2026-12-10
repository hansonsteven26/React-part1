import React from 'react';

const Hello = () => {
  return (
    <div>
      <p>Hello World</p>
    </div>
  )
}

const App = () => {
  const now = new Date()
  const a = 10
  const b = 20
  console.log(now, a, b, a + b)
  let nowString = now.toString()
  let nowArray = nowString.split('GMT')

  return React.createElement(
    'div',
    null,
    React.createElement(
      'p', null, `Hello world. It is ${nowArray[0]}`
    ),
    React.createElement(
      'p', null, `The sum of ${a} and ${b} is ${a + b}`
    )
  )
}

export default App